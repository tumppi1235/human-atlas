import {decode} from './anatomy.mjs';
import muscleFi from './fi-muscles.json' with {type:'json'};
import boneFi from './fi-skeleton.json' with {type:'json'};
export async function collect(binary){
 let parts=(await Promise.all([decode(binary[0],0),decode(binary[1],1)])).flat(),at=0;
 const dict={...boneFi,...muscleFi,Buccinator:'Poskilihas'};
 parts.forEach(p=>{
  const end=at+p.pos.length/3;
  p.ao=binary[2].subarray(at,end);
  at=end;
  p.fi=dict[p.label]||p.label;
  p.en=p.label.replace('finger of foot','toe').replace(/^\((.*)\)$/,'$1');
 });
 if(at!==binary[2].length)throw Error('Shading data mismatch');
 return parts.filter(p=>p.label!=='Triradiate cartilage');
}
