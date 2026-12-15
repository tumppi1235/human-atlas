import * as T from 'three';
import {tint} from './anatomy.mjs';

// Each group shares one draw call. Keeping the groups local lets the camera
// skip distant areas of the body when the user focuses on a joint.
export function makeBatches(parts,material){
 const groups=new Map();
 for(const p of parts){
  const key=p.layer+'/'+Math.floor(p.center[1]*6);
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(p);
 }
 const out=[];
 for(const members of groups.values()){
  const count=members.reduce((n,p)=>n+p.pos.length/3,0);
  const bytes=members.reduce((n,p)=>n+p.idx.length,0);
  const positions=new Float32Array(count*3),normals=new Int16Array(count*3);
  const shade=new Uint8Array(count),tones=new Uint8Array(count*4),ids=new Uint16Array(count);
  const Index=count>65535?Uint32Array:Uint16Array;
  const indices=new Index(bytes);
  let head=0;
  for(const p of members){
   const n=p.pos.length/3;
   positions.set(p.pos,3*head);
   for(let j=0;j<p.normal.length;j++)normals[3*head+j]=Math.round(32767*Math.max(-1,Math.min(1,p.normal[j])));
   const color=parseInt(tint(p),16);
   for(let j=head;j<head+n;j++){
    tones[j*4]=color>>16;tones[j*4+1]=(color>>8)&255;tones[j*4+2]=color&255;
    tones[j*4+3]=p.kind==='muscle'?255:0;
   }
   ids.fill(p.id+1,head,head+n);shade.set(p.ao,head);
   p.baseVertex=head;
   head+=n;
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.BufferAttribute(positions,3));
  geo.setAttribute('normal',new T.BufferAttribute(normals,3,true));
  geo.setAttribute('cavity',new T.BufferAttribute(shade,1,true));
  geo.setAttribute('tone',new T.BufferAttribute(tones,4,true));
  geo.setAttribute('labelID',new T.BufferAttribute(ids,1));
  geo.setIndex(new T.BufferAttribute(indices,1).setUsage(T.DynamicDrawUsage));
  geo.computeBoundingSphere();
  const layer=members[0].layer;
  const m=new T.Mesh(geo,material(layer));
  m.matrixAutoUpdate=false;m.renderOrder={bone:1,joint:2,muscle:3}[layer];
  let prev='';
  function update(visible){
   const flags=members.map(p=>visible(p)?'1':'0').join('');
   if(flags===prev)return;
   prev=flags;
   let at=0;
   for(let k=0;k<members.length;k++)if(flags[k]==='1'){
    const {idx,baseVertex}=members[k];
    for(let i=0;i<idx.length;i++)indices[at++]=idx[i]+baseVertex;
   }
   m.visible=at>0;
   geo.setDrawRange(0,at);
   if(at){geo.index.clearUpdateRanges();geo.index.addUpdateRange(0,at);geo.index.needsUpdate=true}
  }
  out.push({mesh:m,layer,members,update});
 }
 return out;
}
