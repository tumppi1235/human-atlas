import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {collect} from './parts.mjs';
import {regions} from './anatomy.mjs';

const parts=await collect(['skeleton.glb','muscles.glb','ao.bin'].map(f=>readFileSync('assets/'+f)));
const named=new Map(parts.map(p=>[p.label+'|'+p.side,p]));
assert.equal(named.size,parts.length,'Each structure has one entry per side');
const part=(label,side)=>named.get(label+'|'+side);
for(const p of parts){
 assert.ok(p.fi&&p.fi!==p.label,'Missing Finnish name for '+p.raw);
 assert.doesNotMatch(p.en,/finger of (foot|hand)/);
 if(p.region)assert.ok(regions[p.region]&&p.layer==='joint',p.raw);
 for(const r of p.related)assert.ok(regions[r]&&p.layer==='muscle',p.raw);
 if(!p.side)continue;
 const q=part(p.label,p.side==='r'?'l':'r');
 assert.ok(q,'Missing pair for '+p.raw);
 assert.ok(p.side==='r'?p.center[0]<0:p.center[0]>0,p.raw);
 assert.ok(Math.hypot(p.center[0]+q.center[0],p.center[1]-q.center[1],p.center[2]-q.center[2])<.004,p.raw);
 for(const key of ['region','related','layer','kind','en','fi'])assert.deepEqual(p[key],q[key],p.raw+' '+key);
}
for(const side of ['r','l']){
 const get=label=>part(label,side);
 for(const r of Object.keys(regions)){
  assert.ok(parts.some(p=>p.side===side&&p.related.includes(r)),r+' lacks relevant muscles');
 }
 assert.equal(get('Sacrotuberous ligament').region,'si');
 assert.equal(get('Dorsal intercuneiform ligaments').region,'');
 assert.equal(get('Intercuneiform interosseous ligaments').region,'');
 assert.equal(get('Medial patellar retinaculum').region,'knee');
 assert.equal(get('Flexor retinaculum of wrist').region,'wrist');
 assert.equal(get('Flexor retinaculum of ankle').region,'ankle');
 assert.equal(get('Superior tarsus').kind,'fibrous');
 assert.equal(get('Inferior tarsus').kind,'fibrous');
 assert.match(get('Anterior tibiofibular ligament').en,/AITFL/);
 assert.match(get('Distal phalanx of first finger of hand').en,/thumb/);
 assert.deepEqual(get('Short head of biceps femoris').related,['knee']);
 assert.deepEqual(get('Long head of biceps femoris').related,['hip','knee']);
 assert.deepEqual(get('Medial head of gastrocnemius').related,['knee','ankle']);
 assert.deepEqual(get('Calcaneal tendon').related,['ankle']);
 assert.deepEqual(get('Supraspinatus muscle').related,['shoulder']);
}
console.log('Anatomy checks passed for',parts.length,'meshes and',parts.filter(p=>p.side==='r').length,'bilateral pairs.');
