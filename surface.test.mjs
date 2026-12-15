import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {decode} from './anatomy.mjs';
import {refineSurface} from './surface.js';

const read=file=>readFileSync(new URL('./assets/'+file,import.meta.url));
const parts=[...await decode(read('skeleton.glb'),0),...await decode(read('muscles.glb'),1)];
const shade=read('ao.bin');
function normal(pos,a,b,c){
 const x=pos[b*3]-pos[a*3],y=pos[b*3+1]-pos[a*3+1],z=pos[b*3+2]-pos[a*3+2];
 const u=pos[c*3]-pos[a*3],v=pos[c*3+1]-pos[a*3+1],w=pos[c*3+2]-pos[a*3+2];
 return [y*w-z*v,z*u-x*w,x*v-y*u];
}
let cursor=0,total=0,added=0,removed=0;
const checked=new Set();
for(const p of parts){
 const {pos,idx}=p,n=pos.length/3,ao=shade.subarray(cursor,cursor+n);
 p.ao=ao;cursor+=n;
 refineSurface(p);
 if(p.pos===pos)continue;
 total++;checked.add(p.raw);
 assert.equal(p.layer,'joint');
 assert.deepEqual(p.pos.subarray(0,pos.length),pos);
 assert.deepEqual(Array.from(p.ao.subarray(0,n)),Array.from(ao));
 assert.equal(p.pos.length,p.normal.length);
 assert.equal(p.pos.length,3*p.ao.length);
 assert.ok(p.normal.every(Number.isFinite));
 assert.ok(p.idx.every(i=>i<p.ao.length));
 const edges=new Map(),seen=new Set();
 let j=0;
 for(let i=0;i<idx.length;i+=3){
  const [a,b,c]=idx.subarray(i,i+3);
  const key=Math.min(a*n*n+b*n+c,b*n*n+c*n+a,c*n*n+a*n+b);
  if(seen.has(key)){removed++;continue}
  seen.add(key);
  const f=p.idx.subarray(j,j+12);
  j+=12;
  assert.deepEqual([f[0],f[4],f[8]],[a,b,c]);
  const before=normal(pos,a,b,c);
  for(let k=0;k<12;k+=3){
   const sub=normal(p.pos,f[k],f[k+1],f[k+2]);
   assert.ok(before[0]*sub[0]+before[1]*sub[1]+before[2]*sub[2]>0,'Flipped face in '+p.raw);
  }
  for(const [u,v,w] of [[a,b,f[1]],[b,c,f[5]],[c,a,f[2]]]){
   const key=Math.min(u,v)*n+Math.max(u,v);
   if(edges.has(key)){
    const e=edges.get(key);
    e.count++;
    assert.equal(w,e.w,'Crack in '+p.raw);
   }else{
    const gap=[0,1,2].map(h=>p.pos[3*w+h]-(pos[3*u+h]+pos[3*v+h])*.5);
    edges.set(key,{w,count:1,distance:Math.hypot(...gap)});
   }
  }
 }
 assert.equal(j,p.idx.length);
 assert.equal(p.ao.length,n+edges.size);
 let curved=0;
 for(const {distance,count} of edges.values()){
  assert.ok(distance<=(count===2 ? .00035 : 0)+1e-7,p.raw);
  if(distance>.000001)curved++;
 }
 if(/^(Medial meniscus|Lateral meniscus|Glenoid labrum|Anterior cruciate ligament)$/.test(p.label)){
  assert.ok(curved>0,p.raw);
 }
 added+=(p.idx.length-idx.length)/3;
}
for(const tissue of ['Medial meniscus','Lateral meniscus','Glenoid labrum','Anterior cruciate ligament']){
 for(const side of ['r','l'])assert.ok(checked.has(tissue+'.'+side),tissue);
}
assert.equal(cursor,shade.length);
assert.ok(added<65000);
console.log({refinedMeshes:total,additionalTriangles:added,duplicateFacesRemoved:removed});
