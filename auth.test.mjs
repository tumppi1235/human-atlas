import {authorize} from './auth.js';
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
const key=randomBytes(32).toString('hex'),password=randomBytes(20).toString('hex');
const origin='https://atlas.example',cred='tester:'+password;
const request=(path,options={})=>new Request(origin+path,options);
const login=(password,site=origin,headers={})=>request('/login',{method:'POST',headers:{origin:site,...headers},body:new URLSearchParams({username:'tester',password})});
const check=req=>authorize(req,cred,key);
assert.equal((await authorize(request('/'),undefined,key)).status,503);
const home=await check(request('/'));
assert.equal(home.status,200);
assert.equal(home.headers.get('referrer-policy'),'same-origin');
assert.equal((await check(login('incorrect'))).status,401);
assert.equal((await check(login(password,'https://different.example'))).status,403);
assert.equal((await check(login(password,'null'))).status,403);
assert.equal((await check(login(password,'null',{'sec-fetch-site':'same-origin'}))).status,303);
for(const site of ['cross-site','same-site','none']){
 assert.equal((await check(login(password,origin,{'sec-fetch-site':site}))).status,403);
 assert.equal((await check(request('/logout',{method:'POST',headers:{origin,'sec-fetch-site':site}}))).status,403);
}
const res=await check(login(password));assert.equal(res.status,303);
const set=res.headers.get('set-cookie');
for(const part of ['Secure','HttpOnly','SameSite=Lax','Max-Age=43200'])assert.ok(set.includes(part));
assert.ok(!set.includes(password));
const cookie=set.split(';')[0];
for(const path of ['/assets/ao.bin','/assets/skeleton.glb','/assets/muscles.glb','/atlas.min.js']){
 assert.equal((await check(request(path))).status,401);
 assert.equal(await check(request(path,{headers:{cookie}})),null);
 assert.equal((await check(request(path,{headers:{cookie:cookie+'1'}}))).status,401);
 assert.equal((await authorize(request(path,{headers:{cookie}}),cred,key+'new')).status,401);
}
const out=await check(request('/logout',{method:'POST',headers:{origin,cookie}}));
assert.match(out.headers.get('set-cookie'),/Max-Age=0/);
console.log('Sign-in, failed login, session cookies, protected assets and logout passed.');
