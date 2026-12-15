import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {makeBatches} from './batches.js';
import {centers,regions,keyBones} from './anatomy.mjs';
import {collect} from './parts.mjs';
import {spread,offsets,opened,bindSeparation,planSpread,showPaths,resizeSpread} from './separation.js';

const common='varying vec3 n; varying vec3 xyz; varying float occ; varying vec4 pigment; varying float tag; ';
const vert=common+'attribute float cavity; attribute vec4 tone; attribute float labelID; uniform highp sampler2D offsets; uniform float chosen; void main(){pigment=tone;tag=labelID;n=normalMatrix*normal;xyz=position;occ=cavity;vec3 delta=chosen>0.?vec3(0.):texelFetch(offsets,ivec2(int(labelID),0),0).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position+delta,1.0);}';
const frag=common+'uniform float alpha,cut,accent,dim,pass,chosen,opened;'+
'void main(){if(cut>0.5 && xyz.x<0.)discard;if(pass>0.){float id=chosen>0.?chosen:floor(tag+0.5);gl_FragColor=vec4(mod(id,256.)/255.,floor(id/256.)/255.,0.,1.);return;}vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;'+
'float top=dot(N,normalize(vec3(-0.55,0.72,0.7)));float fill=dot(N,normalize(vec3(0.7,0.18,0.4)));float rim=pow(1.-clamp(N.z,0.,1.),3.);'+
'float sheen=pow(max(0.,dot(N,normalize(vec3(-.25,.4,.82)))),18.);float bounce=dot(N,vec3(-.34,-.88,-.3));'+
'vec3 base=mix(pigment.rgb,vec3(.17,.95,.8),accent);float ao=1.-occ*(.56-.24*accent)*(1.-.7*opened);'+
'vec3 lit=base*(vec3(.64,.64,.68)+vec3(.49,.485,.46)*top+vec3(.21,.23,.27)*max(0.,fill)+.22*max(0.,bounce));'+
'lit+=sheen*(.068+pigment.a*.067)+rim*vec3(.16,.21,.23)+max(0.,-top)*vec3(.06,.07,.095);'+
'lit+=opened*base*(.045+.22*max(0.,-top));lit*=ao;lit+=accent*.08;lit=mix(lit,vec3(.16,.21,.26)+lit*.35,dim);gl_FragColor=vec4(lit,alpha);}';
const V=(a)=>new T.Vector3(...a);
const stage=document.getElementById('stage');
export const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,30),focusScene=new T.Scene();
export let renderer,orbit,parts=[],canvas;
export const state={a:{bone:1,muscle:1,joint:1},split:true,hidden:new Set(),pick:null,region:null,side:'r',solo:false,xray:true};
export let box={w:1,h:1},invalidate=()=>{},redraw=()=>{};
let transition=0,base=1.84,batches=[];
const labelPass={value:0};
export const compact=matchMedia("(pointer:coarse),(max-width:900px),(max-height:550px)");
export function isRelated(p){
 const {region:r,side}=state;
 return r&&(!p.side||p.side===side)&&(p.region===r||keyBones[r].test(p.label)||p.related?.includes(r));
}
function shader(){
 return new T.ShaderMaterial({vertexShader:vert,fragmentShader:frag,side:T.DoubleSide,forceSinglePass:true,
  defaultAttributeValues:{tone:[.85,.56,.45,0],labelID:[0]},
  uniforms:{pass:labelPass,offsets,opened,chosen:{value:0},cut:{value:0},alpha:{value:1},accent:{value:0},dim:{value:0}}});
}
let selectedMaterial;
export function vis(){
 const {region:r,side,pick,solo,split,hidden,a}=state;
 const pivot=r?V(centers(r,side)):null;
 for(const p of parts){
  const include=!r||isRelated(p)||(!spread.open&&!solo&&(!p.side||side===p.side)&&!(/^(Radius|Humerus|Ulna)$/.test(p.label)&&['hip','si'].includes(r))&&
   (p.layer!=='muscle'||p.obj.geometry.boundingBox.distanceToPoint(pivot)<regions[r][3]/2300));
  const half=split&&p.layer==='muscle'&&p!==pick;
  p.obj.visible=p===pick||(a[p.layer]>.001&&!hidden.has(p)&&include&&(!solo||!pick)&&!(half&&p.side==='r'));
  p.cut=half;
 }
 for(const {mesh,layer,update} of batches){
  mesh.frustumCulled=!spread.open;
  const mat=mesh.material,u=mat.uniforms;
  const alpha=a[layer],transp=alpha<.997;
  if(mat.transparent!==transp){mat.transparent=transp;mat.depthWrite=!transp;mat.needsUpdate=true}
  u.alpha.value=transp?alpha*.52:1;u.cut.value=split&&layer==='muscle'?1:0;
  u.dim.value=pick&&!solo?.5:0;
  update(p=>p.obj.visible&&p!==pick);
 }
 if(selection&&selection!==pick)selection.obj.removeFromParent();
 selection=pick;
 if(pick){
  selectedMaterial.uniforms.chosen.value=pick.id+1;
  selectedMaterial.uniforms.accent.value=1;
  const root=state.xray&&!solo?focusScene:scene;
  if(pick.obj.parent!==root)root.add(pick.obj);
 }
 planSpread();
 invalidate();
}
let selection=null;
export function renderLabels(target){
 labelPass.value=1;
 showPaths(false);
 for(const {mesh} of batches)if(mesh.material.transparent)mesh.layers.disable(0);
 try{
  renderer.setRenderTarget(target);render();
 }finally{
  labelPass.value=0;
  showPaths(true);
  for(const {mesh} of batches)mesh.layers.enable(0);
  renderer.setRenderTarget(null);
 }
}
function render(){
 renderer.clear();renderer.render(scene,camera);
 if(focusScene.children.length){renderer.clearDepth();renderer.render(focusScene,camera)}
}
// Both the camera and screen annotations fit the same view at any aspect ratio.
export function unitsPerPixel(w,h){return Math.max(1.84/h,.89/w)}
function resize(){

 box.w=Math.max(2,stage.clientWidth);box.h=Math.max(2,stage.clientHeight);
 let aspect=box.w/box.h;
 base=box.h*unitsPerPixel(box.w,box.h);
 camera.left=-base*aspect*.5;camera.right=-camera.left;camera.top=base*.5;camera.bottom=-camera.top;
 camera.updateProjectionMatrix();
 const maxPixels=compact.matches?950000:3200000;
 const ratio=Math.min(devicePixelRatio||1,compact.matches?1.65:2.2,Math.sqrt(maxPixels/(box.w*box.h)));
 renderer.setDrawingBufferSize(box.w,box.h,ratio);
 resizeSpread();
 invalidate();
}
export async function init(onDraw){
 renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:false,powerPreference:'high-performance'});

 renderer.autoClear=false;renderer.setClearColor(0,0);
 canvas=renderer.domElement;canvas.id='model';stage.prepend(canvas);
 camera.position.set(0,.852,4);
 orbit=new OrbitControls(camera,canvas);
 orbit.target.set(0,.852,0);orbit.minZoom=.26;orbit.maxZoom=95;orbit.rotateSpeed=.64;orbit.zoomSpeed=1.1;
 orbit.zoomToCursor=true;orbit.enableDamping=false;orbit.update();
 let pending=false;
 redraw=()=>{pending=false;camera.updateMatrixWorld();render();onDraw()};
 invalidate=()=>{if(!pending){pending=true;requestAnimationFrame(redraw)}};
 const dataEl=document.getElementById('data');
 let raw;
 if(dataEl){
  raw=dataEl.textContent.split(' ').map(str=>{
   if(Uint8Array.fromBase64)return Uint8Array.fromBase64(str);
   const data=atob(str),b=new Uint8Array(data.length);
   for(let i=0;i<b.length;i++)b[i]=data.charCodeAt(i);
   return b;
  });
  dataEl.remove();dataEl.textContent='';
 }else{
  let completed=0;
  raw=await Promise.all(['skeleton.glb','muscles.glb','ao.bin'].map(async file=>{
    const response=await fetch('assets/'+file);
    if(!response.ok)throw Error('Missing '+file);
    const bytes=new Uint8Array(await response.arrayBuffer());
    document.getElementById('loading').textContent='Loading anatomy '+(++completed)+' / 3';
    return bytes;
  }));
 }
 parts=await collect(raw);raw=null;
 selectedMaterial=shader();
 for(let [index,p] of parts.entries()){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(p.pos,3));
  g.setAttribute('normal',new T.BufferAttribute(p.normal,3));
  g.setAttribute('cavity',new T.BufferAttribute(p.ao,1,true));
  g.setIndex(new T.BufferAttribute(p.idx,1));g.computeBoundingBox();g.computeBoundingSphere();
  p.obj=new T.Mesh(g,selectedMaterial);p.obj.userData.id=p.id=index;p.obj.matrixAutoUpdate=false;
 }
 bindSeparation({parts,state,camera,scene,redraw:invalidate,track:(p,x,y,z)=>{
  if(tracked!==p)return;
  const delta=new T.Vector3(x,y,z);
  orbit.target.add(delta);camera.position.add(delta);
 }});
 batches=makeBatches(parts,shader);
 for(const batch of batches)scene.add(batch.mesh);
 canvas.addEventListener('webglcontextrestored',()=>{vis();invalidate()});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)invalidate()});
 orbit.addEventListener('change',invalidate);
 canvas.addEventListener('pointerdown',stop);canvas.addEventListener('wheel',stop);
 resize();new ResizeObserver(resize).observe(stage);vis();
}
let tracked=null;
export function stop(){transition++;tracked=null}
export function face(){return camera.position.clone().sub(orbit.target).normalize().toArray()}
export function fly(to,zoom,dir=face(),follow=null){
 tracked=follow;
 const id=++transition,start=performance.now(),duration=matchMedia('(prefers-reduced-motion:reduce)').matches?0:415;
 const from=orbit.target.clone(),z0=camera.zoom,fit0=spread.fit,goal=V(to),angle=new T.Spherical().setFromVector3(V(face())),end=new T.Spherical().setFromVector3(V(dir));
 let theta=end.theta-angle.theta;if(theta>Math.PI)theta-=Math.PI*2;if(theta< -Math.PI)theta+=Math.PI*2;
 function step(now){
  if(transition!==id)return;
  let t=duration?Math.min(1,(now-start)/duration):1;t=t*t*(3-2*t);
  orbit.target.copy(from).lerp(goal,t);
  if(follow)orbit.target.addScaledVector(follow.obj.position,t);
  camera.position.setFromSphericalCoords(4,angle.phi+(end.phi-angle.phi)*t,angle.theta+theta*t).add(orbit.target);
  camera.zoom=T.MathUtils.clamp(z0*Math.pow(zoom/z0,t)*fit0/spread.fit,.26,95);camera.updateProjectionMatrix();orbit.update();
  invalidate();if(t<1)requestAnimationFrame(step);
 }
 requestAnimationFrame(step);
}
export function frame(p){
 if(stage.clientWidth!==box.w||stage.clientHeight!==box.h)resize();
 if(p){
  let b=p.obj.geometry.boundingBox,d=b.getSize(new T.Vector3()),aspect=box.w/box.h;
  let span=Math.max(.028,d.length()*1.47,Math.hypot(d.x,d.z)*1.5/aspect);
  fly(b.getCenter(new T.Vector3()).toArray(),Math.min(95,base/span),face(),p);
 }else if(state.region){
  let r=state.region,s=state.side;
  let x=s==='r'?-1:1;
  let direction={si:[x*.38,.12,-1],tmj:[x,0,.24],ankle:[x*.82,.23,.78],elbow:[x*.4,.04,.94],shoulder:[x*.48,.18,1],wrist:[0,.16,1],ac:[x*.18,.55,1],knee:[x*.32,.09,1],hip:[x*.4,.04,1]}[r];
  fly(centers(r,s),base*1000/regions[r][3]*Math.min(1,box.w/box.h*1.17)/spread.fit,direction)
 }else fly([0,.852,0],1/spread.fit,[0,0,1]);
}
export function zoom(by){fly(orbit.target.toArray(),camera.zoom*by)}
export function turn(dir){fly(orbit.target.toArray(),camera.zoom,dir)}
const ray=new T.Raycaster();
export function hit(e){
 const b=canvas.getBoundingClientRect();
 ray.setFromCamera({x:2*(e.clientX-b.left)/b.width-1,y:1-2*(e.clientY-b.top)/b.height},camera);
 const hits=ray.intersectObjects(parts.filter(p=>p.obj.visible).map(p=>p.obj),false);
 const ok=hits.filter(h=>!parts[h.object.userData.id].cut||h.point.x>=h.object.position.x);
 const h=ok.find(h=>h.object.parent===focusScene)||ok.find(h=>{const p=parts[h.object.userData.id];return p===state.pick||state.a[p.layer]>=.997})||ok[0];
 return h?parts[h.object.userData.id]:null;
}
export function thumbnails(){
 const pics={},cam=new T.OrthographicCamera(-1,1,1,-1,.01,20);

 const target=new T.WebGLRenderTarget(148,130,{samples:4});
 renderer.setRenderTarget(target);
 for(const k of Object.keys(regions).slice(0,6)){
  const s='r',origin=V(centers(k,s)),d=regions[k][3]*.00032;
  cam.left=-d*1.14;cam.right=-cam.left;cam.top=d;cam.bottom=-d;
  cam.position.copy(origin).add(V([k==='ankle'?-3:-1.6,.64,2.4]));cam.lookAt(origin);cam.updateProjectionMatrix();
  for(const batch of batches)batch.update(p=>(!p.side||p.side===s)&&(keyBones[k].test(p.label)||p.region===k));
  renderer.clear();renderer.render(scene,cam);
  const c=document.createElement('canvas');c.width=148;c.height=130;
  const ctx=c.getContext('2d'),img=ctx.createImageData(c.width,c.height),buf=new Uint8Array(img.data.length);
  renderer.readRenderTargetPixels(target,0,0,c.width,c.height,buf);
  for(let i=0;i<c.height;i++)img.data.set(buf.subarray(i*592,(i+1)*592),(129-i)*592);
  ctx.putImageData(img,0,0);pics[k]=c.toDataURL();
 }
 renderer.setRenderTarget(null);target.dispose();
 vis();
 return pics;
}
