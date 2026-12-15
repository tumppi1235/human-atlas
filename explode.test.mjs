import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as T from 'three';
import {regions,keyBones} from './anatomy.mjs';
import {collect} from './parts.mjs';
import {detailFor} from './anatomy-details.js';
import {defaults,explosionPlan} from './explode.js';
import {bindSeparation,clearSpread,offsets,planSpread,setSpread,spread} from './separation.js';

const parts=await collect(['skeleton.glb','muscles.glb','ao.bin'].map(f=>readFileSync('assets/'+f)));
let notes=0;
for(const [id,p] of parts.entries()){
 p.id=id;
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(p.pos,3));g.setIndex(new T.BufferAttribute(p.idx,1));g.computeBoundingBox();
 p.obj=new T.Mesh(g);p.obj.matrixAutoUpdate=false;
 const note=detailFor(p);
 if(note){
  assert.ok(note.en&&note.fi&&note.source&&new URL(note.url).protocol==='https:',p.raw);
  notes++;
 }
}
assert.equal(notes,720);
for(const p of parts){
 if(p.region||p.related.length||Object.values(keyBones).some(re=>re.test(p.label)))assert.ok(detailFor(p),p.raw);
}
const modes=['smart','structural','hierarchy','focus','visibility'];
const state={};
let layouts=0;
for(const region of [null,...Object.keys(regions)])for(const side of region?['l','r']:['r']){
 const visible=region?parts.filter(p=>(!p.side||p.side===side)&&(p.region===region||p.related.includes(region)||keyBones[region].test(p.label))):parts;
 const pick=visible.find(p=>p.kind==='ligament');
 assert.ok(pick);
 Object.assign(state,{side,region,pick});
 for(const mode of modes)for(const depth of ['auto','region','tissue','part']){
  const opts={...defaults,mode,depth,lock:true};
  const gs=explosionPlan(visible,state,opts);
  assert.equal(new Set(gs.flatMap(g=>g.members)).size,visible.length);
  assert.equal(gs.find(g=>g.members.includes(pick)).delta.length(),0);
  assert.ok(gs.some(g=>g.delta.length()>.001));
  for(const g of gs)assert.ok(g.delta.toArray().every(Number.isFinite)&&g.delay>=0&&g.delay<1);
  layouts++;
 }
}
const knee=parts.filter(p=>p.side==='r'&&(p.region==='knee'||keyBones.knee.test(p.label)));
Object.assign(state,{side:'r',region:'knee',pick:knee.find(p=>p.label==='Anterior cruciate ligament')});
for(const direction of ['x','y','z']){
 const groups=explosionPlan(knee,state,{...defaults,direction});
 for(const g of groups)for(const axis of ['x','y','z'])if(direction!==axis)assert.equal(Math.abs(g.delta[axis]),0);
}
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,10);
for(const p of parts)p.obj.visible=knee.includes(p);
bindSeparation({parts,state,scene,camera,redraw:()=>{}});
spread.open=true;spread.lines=true;
planSpread();setSpread(.83);
assert.ok(scene.children[0].visible);
const tex=offsets.value.image.data;
for(const p of knee)assert.deepEqual(p.obj.position.toArray(),[...tex.subarray((p.id+1)*4,(p.id+1)*4+3)]);
const patella=knee.find(p=>p.label==='Patella');
const start=new T.Vector3(...patella.center).add(patella.obj.position);
const ray=new T.Raycaster(start.clone().add(new T.Vector3(0,0,1)),new T.Vector3(0,0,-1));
assert.ok(ray.intersectObject(patella.obj).length>0);
clearSpread();
assert.equal(tex.some(Boolean),false);
assert.ok(parts.every(p=>p.obj.position.length()===0));
assert.ok(!scene.children[0].visible&&Math.abs(camera.zoom-1)<1e-8);
console.log({layouts,notes,verified:'five strategies, joint pairs, lock, directions, selection, original pose and zoom'});
