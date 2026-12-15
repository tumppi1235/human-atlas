import * as T from 'three';
import {defaults,explosionPlan} from './explode.js';
import {regions,centers} from './anatomy.mjs';

export const spread={...defaults,amount:0,open:false,moving:false,fit:1};
export const offsets={value:null};
export const opened={value:0};
let parts,state,camera,redraw,track,groups=[],paths,pose,initial,previous='',start=0,animation=0;
let width,progress=0,goal=0,from=0,fade=1,notify=()=>{};
const right=new T.Vector3(),up=new T.Vector3();
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
export function bindSeparation(context){
 ({parts,state,camera,redraw,track}=context);
 width=parts.length+1;
 pose=new Float32Array(width*4);
 initial=pose.slice();
 const tex=new T.DataTexture(pose,width,1,T.RGBAFormat,T.FloatType);
 tex.needsUpdate=true;
 offsets.value=tex;
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.BufferAttribute(new Float32Array(6*72),3).setUsage(T.DynamicDrawUsage));
 geo.setDrawRange(0,0);
 paths=new T.LineSegments(geo,new T.LineBasicMaterial({color:0x8ddfd4,transparent:true,opacity:.46,depthWrite:false}));
 paths.frustumCulled=false;paths.visible=false;
 context.scene.add(paths);
}
export function onSeparationChange(fn){notify=fn}
export function showPaths(enabled){paths.visible=enabled&&spread.lines&&spread.amount>0}
function setFit(next){
 if(Math.abs(spread.fit-next)<1e-6)return;
 camera.zoom=T.MathUtils.clamp(camera.zoom*spread.fit/next,.26,95);
 camera.updateProjectionMatrix();spread.fit=next;
}
function apply(){
 const value=spread.amount;
 opened.value=Math.min(1,value*2);
 const lines=paths.geometry.attributes.position;
 let index=0,reach=0;
 const r=state.region,span=r?regions[r][3]/1000:1;
 const pivot=r?centers(r,state.side):[0,.852,0];
 pose.fill(0);
 for(const g of groups){
  const t=Math.max(0,(value-g.delay)/(1-g.delay));
  const dx=g.delta.x*t,dy=g.delta.y*t,dz=g.delta.z*t;
  for(const p of g.members){
   const i=(p.id+1)*4;
   pose[i]=dx;pose[i+1]=dy;pose[i+2]=dz;
  }
  if(spread.lines&&index<lines.count&&t>0&&g.delta.lengthSq()>1e-8){
   const c=g.guide;
   lines.setXYZ(index++,c.x,c.y,c.z);
   lines.setXYZ(index++,c.x+dx,c.y+dy,c.z+dz);
  }
 }
 for(const p of parts){
  const i=(p.id+1)*4;
  if(fade<1)for(let k=i;k<i+3;k++)pose[k]=initial[k]+fade*(pose[k]-initial[k]);
  const {obj}=p;
  const x=pose[i],y=pose[i+1],z=pose[i+2];
  if(obj.visible&&value>0){
   if(r){
    const shift=Math.hypot(x,y,z);
    reach=Math.max(reach,shift/span*1.65);
   }else{
    const aspect=camera.right/camera.top;
    const w=Math.max(.89,1.84*aspect);
    reach=Math.max(reach,Math.abs(y)*1.25,2.18*(Math.abs(x+p.center[0]-pivot[0])+.075)/w-1,
     2.18*(Math.abs(z+p.center[2]-pivot[2])+.06)/w-1);
   }
  }
  if(obj.position.x===x&&obj.position.y===y&&obj.position.z===z)continue;
  if(p===state.pick&&track)track(p,x-obj.position.x,y-obj.position.y,z-obj.position.z);
  obj.position.set(x,y,z);obj.updateMatrix();obj.matrixWorld.copy(obj.matrix);
 }
 setFit(1+reach);
 offsets.value.needsUpdate=true;
 paths.geometry.setDrawRange(0,index);
 lines.needsUpdate=true;
 showPaths(fade===1);
 notify(spread.amount);
 redraw();
}
function cancel(){
 if(animation)cancelAnimationFrame(animation);
 animation=0;spread.moving=false;
}
function animate(target,change){
 cancel();initial.set(pose);from=spread.amount;goal=target;
 start=performance.now();spread.moving=true;
 const duration=reduced()?0:(change?330:Math.max(230,670*Math.abs(goal-from)))/spread.speed;
 function step(now){
  const t=duration?T.MathUtils.clamp((now-start)/duration,0,1):1;
  progress=t*t*(3-2*t);
  spread.amount=from+(goal-from)*progress;
  fade=change?progress:1;
  if(t===1){cancel();spread.amount=goal}
  apply();
  if(t<1)animation=requestAnimationFrame(step);
 }
 step(start);
}
export function planSpread(force=false,transition=true){
 if(!spread.open)return;
 const visible=parts.filter(p=>p.obj.visible);
 const signature=[state.region,state.side,spread.mode==='focus'||spread.lock?state.pick?.id:'',...visible.map(p=>p.id)].join('/');
 if(!force&&previous===signature)return;
 previous=signature;
 camera.updateMatrixWorld();
 right.setFromMatrixColumn(camera.matrixWorld,0);up.setFromMatrixColumn(camera.matrixWorld,1);
 groups=explosionPlan(visible,state,spread,right,up);
 if(transition&&spread.amount>0)animate(spread.moving?goal:spread.amount,true);
 else if(!spread.moving){fade=1;apply()}
}
export function setSpread(value,smooth=false){
 const next=T.MathUtils.clamp(value,0,1);
 if(smooth)animate(next,false);
 else{cancel();spread.amount=next;goal=next;fade=1;apply()}
}
export function clearSpread(){
 spread.open=false;previous='';groups=[];
 setSpread(0);
}
export function toggleSpread(){setSpread((spread.moving?goal:spread.amount)>.001?0:1,true)}
export function resizeSpread(){if(spread.open&&spread.amount>0)apply()}
