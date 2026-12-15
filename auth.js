import {createHash,createHmac,timingSafeEqual} from 'node:crypto';

const ttl=12*3600, cookie='__Host-atlas';
const base={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'same-origin'};
function digest(text){return createHash('sha256').update(text).digest()}
function form(message=''){
 const html=`<!doctype html><html lang="en"><head><meta charset="utf-8">
 <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
 <meta name="theme-color" content="#101820"><title>Sign in · Human Atlas</title>
 <style>
 *{box-sizing:border-box}body{margin:0;display:grid;min-height:100vh;min-height:100svh;place-items:center;padding:24px;color:#e8f2f6;background:radial-gradient(ellipse at 50% 32%,#253b4c,#101820 72%);font:16px/1.45 system-ui,sans-serif;color-scheme:dark}
 main{width:min(360px,100%)}h1{display:flex;align-items:center;font-size:26px;letter-spacing:-.05em;gap:12px;margin:0 0 30px}
 form{display:grid;gap:17px}label{display:grid;gap:7px;font-size:14px;color:#c2d0db}
 input,button{appearance:none;display:block;width:100%;padding:14px 15px;border-radius:12px;background:#111b26;border:1px solid #465969;color:#fff;font:inherit;font-size:16px}
 input:focus{outline:2px solid #77e1d0;outline-offset:1px}button{background:#77e1d0;border:none;color:#0a2b2b;font-weight:650;cursor:pointer;margin-top:8px}
 button:hover{background:#9ef5e4}p{color:#ffb3a5;margin:0;font-size:14px}
 </style></head>
 <body><main><h1><svg width="37" height="37" viewBox="0 0 36 36" fill="none" stroke="#77e1d0" stroke-linecap="round" stroke-width="3"><path d="M4 28 16 6Q18 2 20 6L32 28M11 28 18 15.5 25 28"/><circle cx="18" cy="27.3" r="2" fill="#77e1d0" stroke="none"/></svg>Human Atlas</h1>
 <form method="post" action="/login">
 <label>Username<input name="username" required autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="100"></label>
 <label>Password<input name="password" type="password" required autocomplete="current-password" maxlength="256"></label>
 ${message?'<p role="alert">'+message+'</p>':''}<button type="submit">Sign in</button></form></main></body></html>`;
 return new Response(html,{status:message?401:200,headers:{...base,'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'"}});
}
function redirect(value,maxAge){
 return new Response(null,{status:303,headers:{...base,Location:'/', 'Set-Cookie':cookie+'='+value+'; Path=/; Max-Age='+maxAge+'; Secure; HttpOnly; SameSite=Lax'}});
}
const deny=(status=401)=>new Response(status===503?'Sign-in is unavailable.':'Please open the Human Atlas home page and sign in.',{status,headers:base});
export async function authorize(req,credential,key){
 if(!credential||!key||!/^.+:.+$/.test(credential))return deny(503);
 const url=new URL(req.url);
 const now=Math.floor(Date.now()/1000);
 const signature=expiry=>createHmac('sha256',key).update(credential+'|'+expiry).digest('hex');
 if(req.method==='POST'){
  // Prefer browser-provided fetch metadata. Older browsers must send the exact Origin.
  const site=req.headers.get('sec-fetch-site');
  if(site!==null ? site!=='same-origin' : req.headers.get('origin')!==url.origin)return deny(403);
  if(url.pathname==='/logout')return redirect('',0);
  if(url.pathname!=='/login'||!req.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded'))return deny(400);
  if(Number(req.headers.get('content-length'))>4096)return deny(413);
  const fields=new URLSearchParams(await req.text());
  const user=fields.get('username')||'',pass=fields.get('password')||'';
  if(user.includes(':')||!timingSafeEqual(digest(user+':'+pass),digest(credential))){
   await new Promise(resolve=>setTimeout(resolve,450));
   return form('Check your username and password.');
  }
  const expiry=now+ttl;
  return redirect(expiry+'.'+signature(expiry),ttl);
 }
 if(!['GET','HEAD'].includes(req.method))return deny(405);
 const token=(req.headers.get('cookie')||'').split(';').map(c=>c.trim()).find(c=>c.startsWith(cookie+'='));
 if(token){
  const [exp,mac,...rest]=token.slice(cookie.length+1).split('.');
  if(!rest.length&&/^\d{10}$/.test(exp)&&Number(exp)>now&&Number(exp)<=now+ttl&&/^[a-f0-9]{64}$/.test(mac)
    &&timingSafeEqual(Buffer.from(mac),Buffer.from(signature(exp))))return null;
 }
 return ['/','/index.html','/login'].includes(url.pathname)?form():deny();
}
