import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import * as T from 'three';
import {centers,regions,keyBones} from './anatomy.mjs';
import {collect} from './parts.mjs';
import {makeBatches} from './batches.js';
const html=fs.readFileSync('Human-Atlas.html','utf8');
const embedded=html.match(/id="data">([^<]+)<\/script>/)[1].split(' ').map(b=>Buffer.from(b,'base64'));
assert.equal(embedded.length,3);
assert.doesNotMatch(html,/<script[^>]+src=|FONT_DATA|\/\*BUNDLE\*\//);
new vm.Script(html.match(/<script>([\s\S]+?)<\/script>/)[1]);
const parts=await collect(embedded);
parts.forEach((p,i)=>p.id=i);
const batches=makeBatches(parts,()=>new T.MeshBasicMaterial());
for(const visible of [()=>true,p=>p.layer!=='muscle'||p.side!=='r',p=>p.region==='knee'&&p.side==='r',()=>false]){
 let drawn=0,groups=0;
 for(const {mesh,update} of batches){
  update(visible);
  if(mesh.visible){
   groups++;
   const g=mesh.geometry;drawn+=g.drawRange.count;
   const ids=g.getAttribute('labelID');
   for(let j=0;j<g.drawRange.count;j+=3){
    const vertex=g.index.array[j];
    assert.ok(vertex<ids.count&&visible(parts[ids.getX(vertex)-1]));
   }
  }
 }
 assert.equal(drawn,parts.filter(visible).reduce((sum,p)=>sum+p.idx.length,0));
 assert.ok(groups<=36);
 console.log(parts.filter(visible).length,'structures in',groups,'draw groups');
}
const bytes=fs.readFileSync('Human-Atlas.glb');
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
scene.updateMatrixWorld(true);
const meshes=[];
scene.traverse(o=>{if(o.isMesh)meshes.push(o)});
assert.equal(meshes.length,parts.length);
assert.equal(scene.children.length,3);
const keys=new Set();
let triangles=0;
for(const m of meshes){
 const g=m.geometry;
 const {position,normal,color}=g.attributes;
 assert.equal(position.count,normal.count);assert.equal(position.count,color.count);
 assert.equal(g.index.count%3,0);
 triangles+=g.index.count/3;
 for(const i of g.index.array)assert.ok(i<position.count);
 assert.ok(position.array.every(Number.isFinite)&&normal.array.every(Number.isFinite));
 assert.ok(m.userData.fi&&m.userData.source&&!keys.has(m.userData.source));
 keys.add(m.userData.source);
}
for(const p of parts){
 assert.ok(keys.has(p.raw));
 if(p.side==='r')assert.ok(p.center[0]<=.01,p.raw);
 if(p.side==='l')assert.ok(p.center[0]>=-.01,p.raw);
}
for(const r in regions)for(const side of ['r','l']){
 const target=new T.Vector3(...centers(r,side));
 const near=parts.filter(p=>(!p.side||p.side===side)&&(p.region===r||keyBones[r].test(p.label)));
 for(const layer of ['bone','joint']){
  assert.ok(near.filter(p=>p.layer===layer).length>=2,r+' '+side);
  const candidates=new Set(near.filter(p=>p.layer===layer).map(p=>p.raw));
  assert.ok(meshes.some(m=>candidates.has(m.userData.source)&&m.geometry.boundingBox.distanceToPoint(target)<regions[r][3]/2500));
 }
}
const ray=new T.Raycaster(new T.Vector3(-.09,.65,2),new T.Vector3(0,0,-1));
const atThigh=ray.intersectObjects(meshes,false).map(i=>i.object.userData.source);
assert.ok(atThigh.includes('Femur.r'));
assert.ok(atThigh.some(i=>/muscle/.test(i)));
console.log({parts:parts.length,triangles,pairedJoints:Object.keys(regions).length,height:new T.Box3().setFromObject(scene).getSize(new T.Vector3()).y,verified:'embedded data, syntax, geometry, hierarchy, sides, joint regions, ray selection'});
