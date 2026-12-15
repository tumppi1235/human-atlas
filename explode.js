import {Vector3,Box3} from 'three';
import {regions,centers} from './anatomy.mjs';

export const defaults={mode:'smart',direction:'auto',depth:'auto',speed:1,spacing:1,lines:false,lock:false,avoid:true};
const vec=(x=0,y=0,z=0)=>new Vector3(x,y,z);
const axis={x:vec(1),y:vec(0,1),z:vec(0,0,1)};
const bodyOrigin=vec(0,.852,0);
const asVector=a=>vec(...a);
const clamp=(a,b,c)=>Math.max(b,Math.min(c,a));
const lanes={bone:0,joint:-1,muscle:1};

// Use broad body segments first, so teeth, digits and individual ribs do not
// scatter independently at whole-body scale. All lengths are in model metres.
function segment(p,local){
 const [x,y]=p.center;
 if(local)return p.layer;
 const s=p.side||'';
 if(y>1.515)return 'head';
 if(Math.abs(x)>.164&&y>.66){
  return s+(y>1.095?'arm':y>.847?'forearm':'hand');
 }
 return y>1.006?'torso':y>.787?'pelvis':s+(y>.442?'thigh':y>.104?'leg':'foot');
}
function nominalSize(p){
 const b=p.obj?.geometry.boundingBox;
 return b?b.getSize(vec()).length():.02;
}
function unit(v,i){
 if(v.lengthSq()<1e-10)return vec(Math.cos(i*2.4),Math.sin(i*2.4),0);
 return v.normalize();
}
function groupsFor(parts,opts,local,anchor){
 const groups=new Map();
 let depth=opts.depth;
 if(depth==='auto')depth=local?'part':opts.mode==='structural'?'region':'tissue';
 for(const p of parts){
  const seg=segment(p,local);
  const family=local?p.kind:p.layer;
  let key=depth==='part'?'id'+p.id:depth==='region'?seg:seg+'/'+family;
  if(opts.mode==='structural')key=depth==='region'?p.layer:depth==='tissue'?p.layer+'/'+p.kind:key;
  if(p===anchor)key='anchor';
  if(!groups.has(key))groups.set(key,{members:[],bounds:new Box3(),center:vec(),id:p.id});
  const g=groups.get(key);
  g.members.push(p);
  g.center.add(asVector(p.center));
  const b=p.obj?.geometry.boundingBox;
  if(b)g.bounds.union(b);else g.bounds.expandByPoint(asVector(p.center));
 }
 return [...groups.values()];
}

// Resolve intersections of projected footprints in a fixed view. A spatial
// hash keeps the cost local even with over a thousand individual structures.
function separate(gs,side,up,span,amount,limit){
 const cell=span*.15;
 for(const g of gs){
  const c=g.center.clone().add(g.delta);
  g.u=c.dot(side);g.v=c.dot(up);
  const d=g.bounds.getSize(vec());
  const half=v=>(Math.abs(v.x)*d.x+Math.abs(v.y)*d.y+Math.abs(v.z)*d.z)*.5;
  g.rx=clamp(half(side)+span*.011,span*.026,cell*.5);
  g.ry=clamp(half(up)+span*.011,span*.026,cell*.5);
  g.dx=0;g.dy=0;
 }
 for(let pass=0;pass<(gs.length>240?4:10);pass++){
  const buckets=new Map();
  for(const g of gs){
   const u=g.u+g.dx,v=g.v+g.dy;
   const cellId=Math.floor(u/cell)+Math.floor(v/cell)*8192;
   for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
    const near=buckets.get(cellId+j*8192+i);
    if(!near)continue;
    for(const a of near){
     const x=u-a.u-a.dx,y=v-a.v-a.dy;
     const overlapX=g.rx+a.rx-Math.abs(x),overlapY=g.ry+a.ry-Math.abs(y);
     if(overlapX<=0||overlapY<=0)continue;
     const horizontal=overlapX<overlapY;
     const attr=horizontal?'dx':'dy';
     const push=(horizontal?overlapX*Math.sign(x||1):overlapY*Math.sign(y||1))*.68;
     if(!g.fixed)g[attr]=clamp(g[attr]+push*(a.fixed?1:.5),-limit,limit);
     if(!a.fixed)a[attr]=clamp(a[attr]-push*(g.fixed?1:.5),-limit,limit);
    }
   }
   if(!buckets.has(cellId))buckets.set(cellId,[]);
   buckets.get(cellId).push(g);
  }
 }
 for(const g of gs)g.delta.addScaledVector(side,g.dx*amount).addScaledVector(up,g.dy*amount);
}

export function explosionPlan(visible,state,opts,side=axis.x,up=axis.y){
 const local=!!state.region;
 const span=local?regions[state.region][3]/1000:1;
 const origin=local?asVector(centers(state.region,state.side)):bodyOrigin;
 const selected=visible.includes(state.pick)?state.pick:null;
 const anchor=(opts.lock||opts.mode==='focus')?selected:null;
 const pivot=opts.mode==='focus'&&selected?asVector(selected.center):origin;
 const gs=groupsFor(visible,opts,local,anchor);
 const explicit=axis[opts.direction];
 const radial=opts.direction==='radial';
 const mode=opts.mode;
 const partScale=local?1:opts.depth==='part'?.44:1;
 for(const g of gs){
  const p=g.members[0],layer=p.layer;
  g.center.multiplyScalar(1/g.members.length);
  g.fixed=p===anchor||gs.length===1;
  const rel=g.center.clone().sub(pivot);
  const len=rel.length(),ray=unit(rel.clone(),g.id);
  const lane=lanes[layer];
  const index=(p.id*.61803398875%1)-.5;
  const tiny=g.members.length===1&&nominalSize(p)<span*.16;
  const horizontal=unit(vec(rel.x,0,rel.z*.8),g.id);
  g.delay=0;
  if(mode==='structural'){
   // An aligned comparison of skeleton, joint tissue and muscle.
   g.delta=vec(lane*span*(local?.41:.76));
   if(opts.depth==='part'||opts.depth==='tissue'||(local&&opts.depth==='auto'))
    g.delta.addScaledVector(ray,span*(tiny?.085:.045));
  }else if(mode==='hierarchy'){
   // Trunk and bones lead, followed by connective tissue and muscle.
   g.delay=layer==='bone'?0:layer==='joint'?.24:.46;
   g.delta=local?ray.clone().multiplyScalar(span*(layer==='bone'?.19:layer==='joint'?.32:.44)):
    vec(rel.x*1.03,rel.y*.22,rel.z*.95).addScaledVector(horizontal,layer==='bone'?.015:layer==='joint'?.105:.21);
  }else if(mode==='focus'){
   const near=local?span*.38:.22;
   // Raise the clearance near the target and preserve distant context.
   g.delta=ray.clone().multiplyScalar(span*(local?.42:.31)/(1+(len/near)**2));
  }else if(mode==='visibility'){
   g.delta=side.clone().multiplyScalar(rel.dot(side)*(local?.93:.9))
    .addScaledVector(up,rel.dot(up)*(local?.52:.16));
   g.delta.clampLength(0,span*(local?.29:.37));
  }else if(local){
   // A local fan opens long bones along their long axis and spreads soft
   // tissue around the cavity. Retain a smaller out-of-plane component.
   g.delta=ray.clone().multiplyScalar(span*(layer==='bone'?.19:layer==='muscle'?.34:.24));
   g.delta.addScaledVector(side,(index*.042)*span);
  }else{
   const width=layer==='bone'?.035:layer==='joint'?.104:.19;
   g.delta=vec(rel.x*.77,rel.y*.135,rel.z*.7).addScaledVector(horizontal,width);
   if(opts.depth==='part')g.delta.addScaledVector(ray,index*.09);
  }
  if(radial){
   const distance=Math.max(span*.065,g.delta.length());
   g.delta.copy(ray).multiplyScalar(distance);
  }
  if(g.fixed)g.delta.set(0,0,0);
 }
 if(opts.avoid&&!explicit&&!radial&&gs.length>1){
  const visibility=mode==='visibility';
  separate(gs,side,up,span*partScale,visibility?1:mode==='structural'?.24:.52,
    span*partScale*(visibility?.35:.155));
 }
 if(explicit){
  const order=[...gs].sort((a,b)=>a.center.dot(explicit)-b.center.dot(explicit)||a.id-b.id);
  order.forEach((g,i)=>{
   if(g.fixed)return;
   const rank=i/Math.max(1,order.length-1)-.5;
   const distance=g.center.clone().sub(pivot).dot(explicit);
   const sign=Math.sign(distance||rank||1);
   const slope=(opts.avoid?.41:.22)*rank;
   const base=mode==='structural'?lanes[g.members[0].layer]*(local?.36:.68):
    sign*Math.min(.34,g.delta.length()/span)*.74;
   g.delta.copy(explicit).multiplyScalar(span*(base+slope));
  });
 }
 for(const g of gs){
  g.delta.multiplyScalar(opts.spacing);
  // A guide starts at the original resting location, close to the joint
  // even when a long bone has its centroid outside a close-up.
  g.guide=local?g.center.clone().sub(origin).clampLength(0,span*.23).add(origin):g.center.clone();
 }
 return gs;
}
