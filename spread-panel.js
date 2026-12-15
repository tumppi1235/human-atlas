import {icon} from './icons.js';
import {defaults} from './explode.js';
import {spread,planSpread,toggleSpread,setSpread,onSeparationChange} from './separation.js';

const $=id=>document.getElementById(id);
const dock=$('spreadDock'),settings=$('spreadSettings');
const modes=[
 ['smart','Smart','Älykäs','explode','Separate body regions or fan out the tissues of a joint.','Erottele kehon osat tai levitä nivelen rakenteet viuhkaksi.'],
 ['structural','Structural','Rakenteellinen','layers','Compare joints, bones and muscles side by side.','Vertaa niveliä, luita ja lihaksia rinnakkain.'],
 ['hierarchy','Hierarchical','Hierarkkinen','isolate','Open the model in stages, starting with the bones.','Avaa malli vaiheittain luista alkaen.'],
 ['focus','Focus','Kohdistettu','focus','Select a structure to hold it still and spread nearby tissues.','Valitse rakenne. Se pysyy paikallaan ja ympäröivät kudokset siirtyvät sivuun.'],
 ['visibility','Maximum visibility','Paras näkyvyys','eye','Spread structures across the current view. Tap again after rotating to rearrange.','Erottele rakenteet näkymän suunnassa. Napauta uudelleen kääntämisen jälkeen.']
];
let t=(a)=>a,lastPlay='';
function toggleSettings(open){
 settings.hidden=!open;
 document.body.classList.toggle('adjusting',open);
 $('modes')?.setAttribute('aria-expanded',String(open));
}
export function dismissSettings(){if(settings.hidden)return false;toggleSettings(false);return true}
export function panel(translate){
 t=translate;
 dock.hidden=!spread.open;
 document.body.classList.toggle('spreading',spread.open);
 if(!spread.open){toggleSettings(false);return}
 const select=(key,a,b,options)=>'<label>'+t(a,b)+'<select data-option="'+key+'">'+options.map(([k,a,b])=>'<option value="'+k+'" '+(spread[key]==k?'selected':'')+'>'+t(a,b||a)+'</option>').join('')+'</select></label>';
 const check=(key,a,b)=>'<label><input type="checkbox" data-option="'+key+'" '+(spread[key]?'checked':'')+'>'+t(a,b)+'</label>';
 const range=(id,label,min,max,step)=>'<input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" aria-label="'+label+'"><output for="'+id+'" id="'+id+'Value"></output>';
 const mode=modes.find(m=>m[0]===spread.mode);
 const label=t('Exploded view','Räjäytyskuva');
 dock.setAttribute('aria-label',label);
 dock.innerHTML='<button id="modes" aria-controls="spreadSettings" aria-expanded="'+!settings.hidden+'" title="'+t('Explosion settings','Räjäytyskuvan asetukset')+'">'+icon('settings',17)+'<span>'+t(mode[1],mode[2])+'</span></button>'+
 '<button id="spreadPlay"></button>'+range('distance',t('Separation','Etäisyys'),0,100,1)+
 '<button data-a="explode" aria-label="'+t('Exit exploded view','Sulje räjäytyskuva')+'" title="'+t('Exit exploded view','Sulje räjäytyskuva')+'">'+icon('x',18)+'</button>';
 const scroll=settings.scrollTop;
 settings.innerHTML='<div class="title">'+label+'<button id="dismiss" aria-label="'+t('Close settings','Sulje asetukset')+'">'+icon('x',18)+'</button></div>'+
 '<div class="strategies">'+modes.map(([k,a,b,ic])=>'<button data-mode="'+k+'" aria-pressed="'+(k===spread.mode)+'">'+icon(ic,17)+t(a,b)+'</button>').join('')+'</div>'+
 '<p class="modeHint">'+t(mode[4],mode[5])+'</p>'+
 '<div class="spreadOptions">'+select('depth','Depth','Syvyys',[['auto','Automatic','Automaattinen'],['region','Groups','Ryhmät'],['tissue','Tissues','Kudokset'],['part','Individual parts','Yksittäiset osat']])+
 select('direction','Direction','Suunta',[['auto','Automatic','Automaattinen'],['x','X · Left / right','X · Sivusuunta'],['y','Y · Up / down','Y · Pystysuunta'],['z','Z · Front / back','Z · Etu–taka'],['radial','Radial','Säteittäinen']])+
 select('speed','Speed','Nopeus',[.25,.5,1,1.5,2].map(n=>[n,n+'×']))+'</div>'+
 '<div class="gap"><label for="spacing">'+t('Spacing','Osien välit')+'</label>'+range('spacing',t('Spacing','Osien välit'),50,200,5)+'</div>'+
 '<div class="checks">'+check('lines','Connection lines','Yhdysviivat')+check('lock','Lock selection','Lukitse valinta')+check('avoid','Reduce overlap','Vähennä päällekkäisyyttä')+'</div>'+
 '<div class="explFoot"><span>'+t('Illustrative positions only','Sijainnit ovat havainnollistavia')+'</span><button id="defaultSpread">'+t('Reset settings','Oletukset')+'</button></div>';
 settings.scrollTop=scroll;
 $('modes').onclick=()=>toggleSettings(settings.hidden);
 $('dismiss').onclick=()=>toggleSettings(false);
 $('spreadPlay').onclick=()=>toggleSpread();
 $('defaultSpread').onclick=()=>{Object.assign(spread,defaults);planSpread(true);panel(t)};
 $('distance').oninput=e=>setSpread(+e.target.value/100);
 $('spacing').oninput=e=>{spread.spacing=+e.target.value/100;progress('spacing',spread.spacing);planSpread(true,false)};
 progress('spacing',spread.spacing);
 lastPlay='';update(spread.amount);
}
function progress(id,value){
 const v=Math.round(value*100),el=$(id);
 el.value=v;el.style.setProperty('--p',100*(v-el.min)/(el.max-el.min)+'%');
 $(id+'Value').textContent=v+'%';
}
function update(value){
 if(!spread.open||!$('distance'))return;
 progress('distance',value);
 const play=$('spreadPlay'),label=value>.001?t('Reassemble','Kokoa'):t('Explode','Räjäytä');
 if(label!==lastPlay){
  play.innerHTML=icon(value>.001?'assemble':'explode',19);
  play.title=label;play.setAttribute('aria-label',label);lastPlay=label;
 }
}
onSeparationChange(update);
settings.addEventListener('click',e=>{
 const button=e.target.closest('[data-mode]');
 if(!button)return;
 spread.mode=button.dataset.mode;
 planSpread(true);
 if(!spread.amount)setSpread(1,true);
 panel(t);
 if(matchMedia('(max-width:900px),(max-height:550px)').matches)toggleSettings(false);
});
settings.addEventListener('change',e=>{
 const el=e.target,k=el.dataset.option;
 if(!k)return;
 spread[k]=el.type==='checkbox'?el.checked:k==='speed'?Number(el.value):el.value;
 if(k!=='speed')planSpread(true,k!=='lines');
});
document.addEventListener('pointerdown',e=>{
 if(!settings.hidden&&!e.target.closest('#spreadSettings,#spreadDock'))toggleSettings(false);
},true);
