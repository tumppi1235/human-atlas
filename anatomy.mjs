import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
export const regions={
 shoulder:[165,1378,-32,335],elbow:[230,1096,-27,266],wrist:[264,855,16,207],
 hip:[85,864,-9,365],knee:[78,438,-28,300],ankle:[78,76,-40,235],
 ac:[150,1414,-38,220],si:[45,939,-48,307],tmj:[47,1574,9,175]
};
export const keyBones={shoulder:/^(Humerus|Scapula|Clavicle)$/,ac:/^(Scapula|Clavicle)$/,elbow:/^(Radius|Ulna|Humerus)$/,wrist:/^(Radius|Ulna|Lunate bone|Scaphoid bone|Triquetrum bone|Pisiform bone|Trapezium bone|Trapezoid bone|Hamate bone|Capitate bone)$/,hip:/^(Hip bone|Femur|Sacrum)$/,si:/^(Hip bone|Sacrum|Vertebra L5)$/,knee:/^(Femur|Tibia|Patella|Fibula)$/,ankle:/^(Talus|Tibia|Fibula|Calcaneus|Navicular bone)$/,tmj:/^(Mandible|Temporal bone)$/};
export const centers=(k,s)=>regions[k].slice(0,3).map((v,i)=>v*(i===0&&s==='r'?-1:1)/1000);
// Match the named structures in these assets. A centroid near the ankle, for
// example, does not make an intercuneiform ligament an ankle ligament.
const jointTissues={
 shoulder:/glenohumeral|glenoid labrum|coracohumeral|transverse humeral|coraco-acromial|transverse scapular/i,
 ac:/acromioclavicular|^conoid ligament$|^trapezoid ligament$/i,
 elbow:/^(oblique cord|radial collateral ligament|ulnar collateral ligament|annular ligament of radius|quadrate ligament)$/i,
 wrist:/radio-ulnar|wrist|carpal ligament|scaphotriquetral|scaphotrapeziotrapezoidal|scaphocapitate|triquetrocapitate|triquetrohamate|pisotriquetral|capitohamate|trapezoideocapitate|lunotriquetral|scapholunate|trapeziotrapezoidal|pisohamate|radiocapitate|ulnocapitate|ulnopisiform|ulnotriquetral|ulnolunate/i,
 hip:/iliofemoral|acetabular|pubofemoral|zona orbicularis|ischiofemoral|ligament of head of femur|frenula capsulae/i,
 knee:/menisc|tibial collateral|fibular collateral|ligament of knee|cruciate|popliteal|popliteofibular|patellar|ligament of fibular head/i,
 ankle:/tibiofibular|tibiotalar|tibiocalcaneal|tibionavicular|talofibular|calcaneofibular|talocalcaneal|retinaculum of ankle|fibular retinaculum/i,
 si:/sacro-iliac|sacrospinous|sacrotuberous|iliolumbar/i,
 tmj:/temporomandibular|stylomandibular|sphenomandibular/i
};
function jointRegion(label){
 if(/metacarp/i.test(label))return '';
 return Object.keys(jointTissues).find(key=>jointTissues[key].test(label))||'';
}
// Regional teaching sets. These include nearby stabilizers, not only prime
// movers. A two-joint muscle may be shown in both close-ups. The canonical
// label, side and original mesh remain shared across views.
// Sources: StatPearls NBK441844, NBK532948, NBK534779, NBK500017, NBK545158,
// NBK557988, plus PMC4223291 (hip), PMC7041664 (SI) and PMID 34311007 (AC).
const regionalMuscles={
 shoulder:/part of deltoid muscle|^(Supraspinatus|Infraspinatus|Subscapularis|Teres minor|Teres major|Coracobrachialis|Latissimus dorsi) muscle$|of pectoralis major muscle|head of biceps brachii|^Long head of triceps brachii$/,
 ac:/^(Acromial|Clavicular) part of deltoid muscle$|^(Descending|Transverse) part of trapezius muscle$/,
 elbow:/head of (biceps brachii|triceps brachii|pronator teres)$|^(Brachialis muscle|Brachioradialis muscle|Anconeus muscle|Supinator)$/,
 wrist:/carpi (ulnaris|radialis)|^(Palmaris longus muscle|Flexor digitorum profundus|Extensor digitorum|Flexor pollicis longus)$|head of flexor digitorum superficialis$/,
 hip:/^(Iliacus muscle|Psoas major|Gluteus (maximus|medius|minimus) muscle|Tensor fasciae latae|Piriformis muscle|Quadratus femoris muscle|(Inferior|Superior) gemellus muscle|Obturator (internus|externus)|Adductor (magnus|longus|brevis)|Pectineus muscle|Rectus femoris muscle|Gracilis muscle|Sartorius muscle|Long head of biceps femoris|Semitendinosus muscle|Semimembranosus muscle|Iliotibial tract)$/,
 knee:/^(Rectus femoris muscle|Vastus (medialis|lateralis|intermedius) muscle|Gracilis muscle|Sartorius muscle|Semitendinosus muscle|Semimembranosus muscle|Popliteus muscle|Plantaris muscle|Iliotibial tract)$|head of (biceps femoris|gastrocnemius)$/,
 ankle:/head of gastrocnemius$|^(Calcaneal tendon|Soleus muscle|Plantaris muscle|Tibialis (anterior|posterior) muscle|Fibularis (longus|brevis|tertius) muscle|(Flexor|Extensor) (digitorum|hallucis) longus|Tendon of extensor digitorum longus)$/,
 si:/^(Gluteus maximus muscle|Piriformis muscle|Multifidus lumborum muscle|Quadratus lumborum muscle|Coccygeus muscle)$/,
 tmj:/part of masseter$|pterygoid muscle$|^Temporalis muscle$/
};
function partInfo(node,src,mat){
 const raw=node.name,center=node.translation,sideMatch=raw.match(/\.(l|r)$/);
 let side=sideMatch?.[1]||'',label=raw.replace(/\.[lr]$/,'');
 if(side&&Math.abs(center[0])>.01)side=center[0]>0?'l':'r';
 if(!side&&/^(Iliocostalis colli muscle|Intra-articular ligament of head of rib)$/.test(label))side='l';
 if(label==='Ulnopisiform ligament'&&!side)side='r';
 if(/part of trapezius/i.test(label))label=(center[1]>1.45?'Descending':center[1]<1.36?'Ascending':'Transverse')+' part of trapezius muscle';
 if(label==='Bucinator')label='Buccinator';
 let bone=src===0&&['bone','tooth','organ'].includes(mat);
 let layer=bone?'bone':src===1?'muscle':'joint',kind=mat;
 if(/ligament/i.test(label)) {kind='ligament';layer='joint'}
 if(/retinacul|aponeurosis|Iliotibial|Linea alba|arch of|Iliopectineal|fibrous sheath|Trochlea of/i.test(label))kind='fascia';
 if(/retinaculum/i.test(label))layer='joint';
 // Eyelid tarsal plates are dense connective tissue (StatPearls NBK482304).
 if(/^(Superior|Inferior) tarsus$/.test(label))kind='fibrous';
 if(layer==='joint'&&kind==='tendon')kind='fibrous';
 if(/disc of distal|meniscus$|labrum$|symphysis|nucleus pulposus/i.test(label))kind='cartilage';
 if(/sinus of|cells of/i.test(label))kind='cavity';
 const region=side&&layer==='joint'?jointRegion(label):'';
 const related=side&&layer==='muscle'?Object.keys(regionalMuscles).filter(k=>regionalMuscles[k].test(label)):[];
 return {label,raw,side,center,kind,layer,region,related};
}
export async function decode(bytes,src){
 await MeshoptDecoder.ready;
 let dv=new DataView(bytes.buffer,bytes.byteOffset),len=dv.getUint32(12,true),offset=len+28;
 const g=JSON.parse(new TextDecoder().decode(bytes.subarray(20,20+len)));
 const views=g.bufferViews.map(v=>{
   const e=v.extensions.EXT_meshopt_compression,dst=new Uint8Array(v.byteLength);
   MeshoptDecoder.decodeGltfBuffer(dst,e.count,e.byteStride,bytes.subarray(offset+(e.byteOffset||0),offset+(e.byteOffset||0)+e.byteLength),e.mode,e.filter);
   return dst;
 });
 function attr(id){
   const a=g.accessors[id],v=g.bufferViews[a.bufferView],b=views[a.bufferView];
   if(a.type==='SCALAR')return new (a.componentType===5125?Uint32Array:Uint16Array)(b.buffer,a.byteOffset||0,a.count).slice();
   const input=new Int16Array(b.buffer,a.byteOffset||0),out=new Float32Array(3*a.count),stride=v.byteStride/2;
   for(let i=0;i<a.count;i++)for(let j=0;j<3;j++)out[i*3+j]=input[i*stride+j]/32767;
   return out;
 }
 return g.nodes.map(n=>{
   const p=g.meshes[n.mesh].primitives[0],m=g.materials[p.material].name.slice(2);
   if(n.rotation||!n.scale||!n.translation||g.accessors[p.attributes.NORMAL].componentType!==5122)throw Error(n.name);
   let pos=attr(p.attributes.POSITION),normal=attr(p.attributes.NORMAL),idx=attr(p.indices);
   for(let i=0;i<pos.length;i++)pos[i]=pos[i]*n.scale[i%3]+n.translation[i%3];
   return {...partInfo(n,src,m),pos,normal,idx};
 });
}
export function tint(p){
 const palette={bone:'efe1c9',tooth:'fff6e2',cavity:'d5bda3',cartilage:'74cee1',ligament:'699fba',fibrous:'92bdca',tendon:'eedbc6',fascia:'dcbcae',fat:'efc27f'};
 if(p.kind==='muscle'){
  let seed=0;for(let ch of p.label)seed=(seed*31+ch.charCodeAt(0))%997;
  return ['c95648','d66253','ce5245','d96151','c94c42','d96154'][seed%6];
 }
 return palette[p.kind]||'e0bfa5';
}
