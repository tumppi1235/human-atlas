import * as T from 'three';
import {spread} from './separation.js';
import {parts,renderLabels,renderer,box,camera,state,compact as phone} from './render.js';
const ranks=[
 /^(Clavicle|Femur|Patella|Scapula|Humerus|Tibia|Hip bone|Sacrum|Calcaneal tendon|Sternocostal head of pectoralis major muscle|Acromial part of deltoid muscle|Long head of biceps brachii|Rectus femoris muscle|Tibialis anterior muscle|Gluteus maximus muscle|Latissimus dorsi muscle|Medial head of gastrocnemius|Anterior cruciate ligament|Lateral meniscus|Medial meniscus|Glenoid labrum|Acetabular labrum|Anterior talofibular ligament)$/,
 /^(Ulna|Radius|Talus|Calcaneus|Mandible|Fibula|Zygomatic bone|First rib|Sartorius muscle|Rectus abdominis muscle|Vastus lateralis muscle|Vastus medialis muscle|Long head of triceps brachii|Descending part of trapezius muscle|Gluteus medius muscle|Brachioradialis muscle|Posterior cruciate ligament|Infraspinatus muscle|Soleus muscle)/
];
const colors={muscle:'#ff9c89',bone:'#f5e1bd',joint:'#88d9f4'};
const target=new T.WebGLRenderTarget(1,1);
const el=document.getElementById('labels'),floor=document.getElementById('plane');
let timer=0,prev='';
const measure=document.createElement('canvas').getContext('2d');
export function schedule(show,name){
 const {w,h}=box;
 const k=new T.Vector3(0,.012,0).project(camera);
 const span=Math.min(.59*w, .49*h*camera.zoom/(camera.top-camera.bottom));
 floor.hidden=!!state.region||state.solo||spread.amount>0||Math.abs(k.y)>.99||Math.abs(camera.matrixWorld.elements[6])>.25;
 Object.assign(floor.style,{width:span+'px',left:w*(1+k.x)/2+'px',height:span*.18+'px',top:(1-k.y)*h/2-span*.076+'px'});
 clearTimeout(timer);
 const key=camera.matrixWorld.elements.join('/')+'/'+camera.zoom+'/'+w+'/'+h+'/'+spread.amount;
 if(key!==prev||!show||spread.moving)el.replaceChildren();prev=key;
 if(show&&!spread.moving)timer=setTimeout(()=>paint(name),phone.matches?210:115);
}
function paint(name){
 const {w,h}=box,sc=Math.min(1,(phone.matches?370:500)/h,(phone.matches?560:780)/w),W=Math.round(w*sc),H=Math.round(h*sc);
 if(!W||!H)return;
 target.setSize(W,H);
 renderLabels(target);
 const buf=new Uint8Array(W*H*4);
 renderer.readRenderTargetPixels(target,0,0,W,H,buf);
 let map=new Map();
 for(let i=0;i<buf.length;i+=4){
  const id=buf[i]+buf[i+1]*256-1;
  if(id<0||id>=parts.length)continue;
  let info=map.get(id);if(!info){info={p:parts[id],x:0,y:0,a:[],dist:1e10};map.set(id,info)}
  const j=i/4;info.x+=j%W;info.y+=Math.floor(j/W);info.a.push(j);
 }
 const small=w<560,compact=w<380;
 const font=innerWidth<=900||innerHeight<=550?12:14;
 measure.font='510 '+font+'px DM';
 const n=small?2:3;
 let list=[];
 for(let info of map.values()){
  let {p,a,x,y}=info,N=a.length;
  if(state.pick&&p!==state.pick)continue;
  if(N<(state.pick?2:Math.min(25,Math.max(4,H*W*.000045))))continue;
  x/=N;y/=N;
  let cap=name(p,true);
  let length=measure.measureText(cap).width+(font===14?18:10);
  if(length>w*.42)continue;
  let best=1e9,bx,by;
  for(let j of a){
   let u=j%W,v=Math.floor(j/W),diff=(u-x)**2+(v-y)**2;
   if(diff<best){best=diff;bx=u;by=v}
  }
  let rank=ranks[0].test(p.label)?3:ranks[1].test(p.label)?2:1;
  if(state.region&&p.layer==='joint')rank+=2;
  if(p.label==='Patella'&&!state.region&&p.side==='r')rank+=2;
  if(p.label==='Humerus'&&!state.region)rank+=2;
  if(/Acromial part of deltoid|Rectus femoris muscle/.test(p.label)&&!state.region)rank+=2;
  let score=rank+Math.log(N)*.45;
  list.push({p,cap,x:(bx+.5)/W*w,y:(1-(by+.5)/H)*h,length,score});
 }
 list.sort((a,b)=>b.score-a.score);
 let rows=[[],[]],names=new Set(),svg='',buttons='';
 for(let item of list){
  let {p,x,y,cap,length}=item,s=x>w/2?1:0,sgn=s?1:-1;
  if(names.has(cap)||rows[s].length>=n||y<20||y>h-15)continue;
  if(rows[s].some(b=>Math.abs(b.y-y)<Math.min(132,h*.17)))continue;
  const dy=(y<h*.47?-1:1)*Math.min(32,h*.046);
  let ty=Math.max(21,Math.min(h-21,y+dy));
  const pad=6;
  const max=(s?w-x:x)-length-pad-4;
  if(max<(compact?17:28))continue;
  const run=Math.min(max,Math.max(Math.abs(x-w/2)+65,Math.min(h*.305,w*.32))-Math.abs(x-w/2));
  if(run<18)continue;
  const end=x+sgn*run,join=x+sgn*Math.min(run*.47,Math.abs(ty-y)+9),color=state.pick?'#77e1d0':colors[p.layer];
  svg+='<path d="M'+x+' '+y+' L'+join+' '+ty+' H'+end+'" stroke="'+color+'" stroke-opacity=".62" stroke-width="1" fill="none"/><circle cx="'+x+'" cy="'+y+'" r="5.6" fill="'+color+'" opacity=".22"/><circle cx="'+x+'" cy="'+y+'" r="2.9" fill="'+color+'" stroke="#25343c" stroke-width=".8"/>';
  buttons+='<button data-id="'+p.id+'" style="left:'+(s?end:end-length)+'px;top:'+ty+'px;transform:translateY(-50%);width:'+length+'px">'+cap+'</button>';
  names.add(cap);rows[s].push(item);
 }
 el.innerHTML='<svg width="100%" height="100%">'+svg+'</svg>'+buttons;
}
