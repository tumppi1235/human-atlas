import {decode} from './anatomy.mjs';
import {refineSurface} from './surface.js';
import muscleFi from './fi-muscles.json' with {type:'json'};
import boneFi from './fi-skeleton.json' with {type:'json'};
// Preserve the mesh lookup key (p.label) while removing source-file ambiguity
// in the display names. The tibiofibular ligaments below are at the ankle.
const english={
 'Inferior tarsus':'Lower eyelid tarsal plate',
 'Superior tarsus':'Upper eyelid tarsal plate',
 'Radial collateral ligament':'Radial collateral ligament of elbow',
 'Ulnar collateral ligament':'Ulnar collateral ligament of elbow',
 'Anterior tibiofibular ligament':'Anterior inferior tibiofibular ligament (AITFL)',
 'Posterior tibiofibular ligament':'Posterior inferior tibiofibular ligament (PITFL)',
 'Transverse tibiofibular ligament':'Transverse ligament of distal tibiofibular joint',
 'Upper medial incisor':'Upper central incisor',
 'Lower medial incisor':'Lower central incisor'
};
const digits={first:'thumb',second:'index finger',third:'middle finger',fourth:'ring finger',fifth:'little finger'};
function englishName(label){
 return english[label]||label.replace(/^\((.*)\)$/,'$1')
  .replace(/(first|second|third|fourth|fifth) finger of hand$/,(_,digit)=>digits[digit])
  .replace('first finger of foot','great toe').replace('fifth finger of foot','little toe')
  .replace('finger of foot','toe');
}
export async function collect(binary){
 let parts=(await Promise.all([decode(binary[0],0),decode(binary[1],1)])).flat(),at=0;
 const dict={...boneFi,...muscleFi};
 parts.forEach(p=>{
  const end=at+p.pos.length/3;
  p.ao=binary[2].subarray(at,end);
  at=end;
  refineSurface(p);
  p.fi=dict[p.label]||p.label;
  p.en=englishName(p.label);
 });
 if(at!==binary[2].length)throw Error('Shading data mismatch');
 return parts.filter(p=>p.label!=='Triradiate cartilage');
}
