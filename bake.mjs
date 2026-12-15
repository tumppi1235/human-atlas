import {decode} from './anatomy.mjs';
import fs from 'node:fs';
const meshes=(await Promise.all(['skeleton','muscles'].map((name,i)=>decode(fs.readFileSync('assets/'+name+'.glb'),i)))).flat();
const size=1700,frames=52;
function bake(parts){
 const depth=new Float32Array(size*size);
 for(const p of parts){
  const n=p.pos.length/3;
  p.sx=new Float32Array(n);p.sy=new Float32Array(n);p.sz=new Float32Array(n);
  p.occlusion=new Float32Array(n);p.weight=new Float32Array(n);
 }
 for(let frame=0;frame<frames;frame++){
  let cy=1-2*(frame+.5)/frames,sy=Math.sqrt(1-cy*cy),angle=frame*2.39996323,ux=Math.cos(angle),uz=Math.sin(angle);
  const ax=uz,az=-ux,bx=-ux*cy,by=sy,bz=-uz*cy,cx=ux*sy,cz=uz*sy;
  depth.fill(-1e5);
  for(let {pos,idx,sx,sy:y,sz} of parts){
   for(let j=0,i=0;j<pos.length;j+=3,i++){
    let a=pos[j]*918,b=(pos[j+1]-.85)*918,c=pos[j+2]*918;
    sx[i]=size/2+ax*a+az*c;
    y[i]=size/2+bx*a+by*b+bz*c;
    sz[i]=cx*a+cy*b+cz*c;
   }
   for(let j=0;j<idx.length;j+=3){
    const a=idx[j],b=idx[j+1],c=idx[j+2],x0=sx[a],y0=y[a],z0=sz[a],
    dx=sx[b]-x0,dy=y[b]-y0,ex=sx[c]-x0,ey=y[c]-y0,dz=sz[b]-z0,ez=sz[c]-z0;
    let det=dx*ey-dy*ex;
    if(Math.abs(det)<.001)continue;
    const minx=Math.ceil(Math.min(x0,sx[b],sx[c])),maxx=Math.floor(Math.max(x0,sx[b],sx[c])),
          miny=Math.ceil(Math.min(y0,y[b],y[c])),maxy=Math.floor(Math.max(y0,y[b],y[c]));
    for(let py=miny;py<=maxy;py++)for(let px=minx;px<=maxx;px++){
     const v=((px-x0)*ey-(py-y0)*ex)/det;
     if(v<0||v>1)continue;
     const w=((py-y0)*dx-(px-x0)*dy)/det;
     if(w<0||w+v>1)continue;
     let value=z0+dz*v+ez*w,k=py*size+px;
     if(value>depth[k])depth[k]=value;
    }
   }
  }
  for(const p of parts){
   let {sx,sy,sz,normal,occlusion,weight}=p;
   for(let i=0;i<sz.length;i++){
    let dot=cx*normal[i*3]+cy*normal[i*3+1]+cz*normal[i*3+2];
    if(dot<.02)continue;
    weight[i]+=dot;
    const gap=depth[Math.round(sy[i])*size+Math.round(sx[i])]-sz[i];
    if(gap>1.3+.6/dot)occlusion[i]+=dot*(.82+.18*Math.exp(-gap/80));
   }
  }
 }
 for(const p of parts){
  let {occlusion:o,weight,idx}=p;
  for(let i=0;i<o.length;i++)o[i]/=weight[i]||1;
  for(let n=0;n<2;n++){
   let sum=new Float32Array(o.length),count=new Uint32Array(o.length);
   for(let k=0;k<idx.length;k+=3){
    let a=idx[k],b=idx[k+1],c=idx[k+2];
    sum[a]+=o[b]+o[c];sum[b]+=o[c]+o[a];sum[c]+=o[a]+o[b];
    count[a]+=2;count[b]+=2;count[c]+=2;
   }
   for(let i=0;i<o.length;i++)o[i]=.52*o[i]+.48*(sum[i]/(count[i]||1));
  }
  p.ao=Buffer.from(o.map(v=>Math.round(255*Math.max(0,Math.min(v,1)))));
 }
}
for(let group of ['skeleton','muscle']){
 const parts=meshes.filter(p=>(p.layer==='muscle')===(group==='muscle')&&p.label!=='Triradiate cartilage');
 console.log('Baking',group,parts.length);
 bake(parts);
}
fs.writeFileSync('assets/ao.bin',Buffer.concat(meshes.map(p=>p.ao||Buffer.alloc(p.pos.length/3))));
console.log('Complete',meshes.length);
