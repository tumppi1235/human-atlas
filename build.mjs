import fs from 'node:fs';
import {build} from 'esbuild';
import {collect} from './parts.mjs';
import {tint} from './anatomy.mjs';
import joints from './joints.json' with {type:'json'};
const read=(path)=>fs.readFileSync(path,'utf8');
const blobs=['skeleton.glb','muscles.glb','ao.bin'].map(f=>fs.readFileSync('assets/'+f));
const notice=read('NOTICE.txt');
const parts=await collect(blobs);
const gltf={
 asset:{version:'2.0',generator:'Human Atlas',copyright:notice},scene:0,scenes:[{name:'Human Atlas',nodes:[]}],
 nodes:[],meshes:[],materials:[],accessors:[],bufferViews:[],buffers:[]};
let chunks=[],size=0;
function add(array,type,componentType,target,opts={}){
 let bytes=Buffer.from(array.buffer,array.byteOffset,array.byteLength);
 const bufferView=gltf.bufferViews.push({buffer:0,byteOffset:size,byteLength:bytes.length,target})-1;
 const count=array.length/(type==='VEC3'?3:type==='VEC4'?4:1);
 const acc=gltf.accessors.push({bufferView,type,componentType,count,...opts})-1;
 const pad=(4-bytes.length%4)%4;
 chunks.push(bytes,Buffer.alloc(pad));size+=bytes.length+pad;return acc;
}
const groups=new Map();
function group(name,parent,extras){
 if(!groups.has(name)){
  const id=gltf.nodes.push({name,children:[],extras})-1;
  groups.set(name,id);
  if(parent===undefined)gltf.scenes[0].nodes.push(id);
  else gltf.nodes[parent].children.push(id);
 }
 return groups.get(name);
}
const roots={bone:group('01   Bones & teeth'),joint:group('02   Joints & connective tissues'),muscle:group('03   Muscles & tendons')};
const sides={r:'Right',l:'Left','':'Midline'};
const mat=new Map();
for(const p of parts){
 const {label,en,fi,pos,normal,idx,ao,layer,kind,side,region}=p,name=en+(side?' · '+sides[side]:'');
 const values=tint(p).match(/../g).map(s=>Math.pow(parseInt(s,16)/255,2.2));
 const mk=kind+tint(p);
 if(!mat.has(mk))mat.set(mk,gltf.materials.push({name:kind+' · '+tint(p),doubleSided:true,pbrMetallicRoughness:{baseColorFactor:[...values,1],metallicFactor:0,roughnessFactor:.68}})-1);
 const col=new Uint8Array(ao.length*4);
 const min=[Infinity,Infinity,Infinity],max=min.map(x=>-x);
 for(let i=0;i<ao.length;i++){
  const c=Math.round(255-ao[i]*.66);col.set([c,c,c,255],i*4);
  for(let j=0;j<3;j++){
   min[j]=Math.min(min[j],pos[3*i+j]);max[j]=Math.max(max[j],pos[3*i+j]);
  }
  let n=Math.hypot(normal[i*3],normal[i*3+1],normal[i*3+2]);
  if(!n){normal[i*3+1]=1;n=1}
  for(let j=0;j<3;j++)normal[i*3+j]/=n;
 }
 const attributes={POSITION:add(pos,'VEC3',5126,34962,{min,max}),NORMAL:add(normal,'VEC3',5126,34962),COLOR_0:add(col,'VEC4',5121,34962,{normalized:true})};
 const indices=add(idx,'SCALAR',idx.BYTES_PER_ELEMENT===4?5125:5123,34963);
 const mesh=gltf.meshes.push({name,primitives:[{attributes,indices,material:mat.get(mk)}]})-1;
 let parent=roots[layer];
 if(region)parent=group(sides[side]+' · '+joints[region].en+' · nearby tissues',parent,{joint:joints[region].latin,fi:joints[region].fi});
 else parent=group(layer+' · '+sides[side],parent);
 gltf.nodes[parent].children.push(gltf.nodes.push({name,mesh,extras:{layer,kind,fi,side:sides[side],source:p.raw,relatedJoints:region?[region]:p.related}})-1);
}
gltf.buffers.push({byteLength:size});
let json=Buffer.from(JSON.stringify(gltf));json=Buffer.concat([json,Buffer.alloc((4-json.length%4)%4,32)]);
const u32=(...nums)=>Buffer.from(new Uint32Array(nums).buffer);
fs.writeFileSync('Human-Atlas.glb',Buffer.concat([u32(0x46546c67,2,28+json.length+size,json.length,0x4e4f534a),json,u32(size,0x004e4942),...chunks]));
console.log(parts.length,'meshes,',size,'bytes,',parts.filter(p=>p.fi===p.label).map(p=>p.label));
if(process.argv.includes('--model'))process.exit(0);
const {outputFiles:[js]}=await build({entryPoints:['viewer.js'],bundle:true,format:'iife',minify:true,write:false,target:'es2022'});
const mit=read('node_modules/three/LICENSE').replace('Copyright © 2010-2025 three.js authors','Copyright © 2010-2025 three.js authors\nMeshoptimizer, copyright © 2016-2024 Arseny Kapoulkine');
const common=read('template.html').replace('/*STYLES*/',()=>read('style.css'))
 .replace('<!--LICENSES-->',()=>notice+'\n\n'+mit+'\n\n'+read('assets/OFL.txt'));
const web=common.replace('data:font/ttf;base64,FONT_DATA','assets/DMSans.ttf')
 .replace(/<script type="application\/octet-stream"[^>]+>.*?<\/script>/,'')
 .replace('<script>/*BUNDLE*/</script>','<script defer src="atlas.min.js"></script>');
fs.writeFileSync('index.html',web);
fs.writeFileSync('atlas.min.js',js.text);
const html=common.replace('FONT_DATA',()=>fs.readFileSync('assets/DMSans.ttf').toString('base64'))
 .replace('<!--ASSETS-->',()=>blobs.map(b=>b.toString('base64')).join(' ')).replace('/*BUNDLE*/',()=>js.text.replaceAll('</script','<\\/script'));
fs.writeFileSync('Human-Atlas.html',html);
console.log('HTML bytes',Buffer.byteLength(html));
