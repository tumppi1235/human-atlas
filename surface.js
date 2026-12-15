// One refinement pass for the coarse joint close-ups. Positions are metres.
// The original samples and straight open borders stay fixed. This interpolates
// the source surface, without adding thickness or claiming new measurements.
export function refineSurface(p){
 if(p.layer!=='joint'||!p.region)return;
 const {pos,normal,idx,ao}=p,n=pos.length/3;
 if(idx.length<24||idx.length>3600||n>2500)return;

 // The ACLs in the source repeat every face. Remove only identical winding,
 // keeping the order of the first occurrence and any deliberately reversed faces.
 const faces=[],seen=new Set();
 for(let i=0;i<idx.length;i+=3){
  const a=idx[i],b=idx[i+1],c=idx[i+2];
  const key=a<=b&&a<=c?(a*n+b)*n+c:b<=c?(b*n+c)*n+a:(c*n+a)*n+b;
  if(seen.has(key))continue;
  seen.add(key);faces.push(a,b,c);
 }
 if(faces.length>2400)return;

 const edges=new Map(),indices=new Uint16Array(faces.length*4);
 function edge(a,b,limit){
  const key=Math.min(a,b)*n+Math.max(a,b);
  let e=edges.get(key);
  if(!e){
   e={id:n+edges.size,a,b,count:1,limit};
   edges.set(key,e);
  }else{
   e.count++;
   e.limit=Math.min(e.limit,limit);
  }
  return e.id;
 }
 for(let i=0;i<faces.length;i+=3){
  const a=faces[i],b=faces[i+1],c=faces[i+2];
  const x=pos[3*b]-pos[3*a],y=pos[3*b+1]-pos[3*a+1],z=pos[3*b+2]-pos[3*a+2];
  const u=pos[3*c]-pos[3*a],v=pos[3*c+1]-pos[3*a+1],w=pos[3*c+2]-pos[3*a+2];
  const area=Math.hypot(y*w-z*v,z*u-x*w,x*v-y*u);
  const longest=Math.max(Math.hypot(x,y,z),Math.hypot(u,v,w),Math.hypot(x-u,y-v,z-w));
  // Keep the correction small even on very thin triangles.
  const limit=longest?Math.min(.00035,.1*area/longest):0;
  const d=edge(a,b,limit),e=edge(b,c,limit),f=edge(c,a,limit);
  indices.set([a,d,f,d,b,e,f,e,c,d,e,f],i*4);
 }
 const count=n+edges.size;
 const points=new Float32Array(count*3),normals=new Float32Array(count*3),shade=new Uint8Array(count);
 points.set(pos);normals.set(normal);shade.set(ao);
 for(const {a,b,id,count,limit} of edges.values()){
  const i=a*3,j=b*3,k=id*3;
  const x=normal[i]+normal[j],y=normal[i+1]+normal[j+1],z=normal[i+2]+normal[j+2];
  const len=Math.hypot(x,y,z);
  // Use the component of the cubic point-normal midpoint along the average
  // normal. Leave seams, non-manifold edges and steep normal changes straight.
  let offset=0;
  if(count===2&&len>1.5){
   for(let h=0;h<3;h++)offset+=(pos[j+h]-pos[i+h])*(normal[j+h]-normal[i+h]);
   offset=Math.max(-limit,Math.min(limit,offset*len/16));
  }
  for(let h=0;h<3;h++){
   const dir=len>1e-5?(normal[i+h]+normal[j+h])/len:normal[i+h];
   normals[k+h]=dir;
   points[k+h]=(pos[i+h]+pos[j+h])*.5+offset*dir;
  }
  shade[id]=Math.round((ao[a]+ao[b])*.5);
 }
 p.pos=points;p.idx=indices;p.normal=normals;p.ao=shade;
}
