import {state as s,init,parts,canvas,orbit,vis,zoom,frame,turn,face,hit,isRelated,thumbnails,invalidate,box,unitsPerPixel,stop} from './render.js';
import {schedule} from './labels.js';
import {icon} from './icons.js';
import joints from './joints.json' with {type:'json'};
import {regions,centers} from './anatomy.mjs';
import {detailFor} from './anatomy-details.js';
import {spread,clearSpread,setSpread} from './separation.js';
import {defaults} from './explode.js';
import {panel,dismissSettings} from './spread-panel.js';
const $=id=>document.getElementById(id),body=document.body;
const media=matchMedia('(max-width:900px),(max-height:550px)');
let fi=false,more=false,labels=true,present=false,drawing=false,imgs={},ready=false,pan=false;
const t=(a,b)=>fi?b:a;
const escape=str=>str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const lnames=()=>({bone:t('Bones','Luut'),joint:t('Joints','Nivelet'),muscle:t('Muscles','Lihakset')});
const letter=side=>side==='l'?t('Left','Vasen'):side==='r'?t('Right','Oikea'):'';
const views={front:[0,0,1],back:[0,0,-1],left:[1,0,0],right:[-1,0,0]};
const brief={
 'Acromial part of deltoid muscle':['Deltoid','Hartialihas'],'Clavicular part of deltoid muscle':['Deltoid','Hartialihas'],'Scapular spinal part of deltoid muscle':['Deltoid','Hartialihas'],
 'Sternocostal head of pectoralis major muscle':['Pectoralis major','Iso rintalihas'],
 'Long head of biceps brachii':['Biceps brachii','Hauislihas'],'Short head of biceps brachii':['Biceps brachii','Hauislihas'],
 'Long head of triceps brachii':['Triceps brachii','Ojentajalihas'],
 'Medial head of gastrocnemius':['Gastrocnemius','Kaksoiskantalihas'],'Lateral head of gastrocnemius':['Gastrocnemius','Kaksoiskantalihas'],
 'Descending part of trapezius muscle':['Upper trapezius','Epäkäslihas'],'Ascending part of trapezius muscle':['Lower trapezius','Epäkäslihas'],
 'Calcaneal tendon':['Achilles tendon','Akillesjänne'],'Anterior cruciate ligament':['ACL','Eturistiside'],'Posterior cruciate ligament':['PCL','Takaristiside']
};
const aka={
 'Tibia':'shinbone shin sääri','Fibula':'calf bone pohje','Humerus':'upper arm olkavarsi','Hip bone':'pelvis pelvic lantio','Femur':'thigh bone thighbone reisi',
 'Patella':'kneecap knee cap polvi','Mandible':'jaw leuka','Scapula':'shoulder blade scapular lapa','Clavicle':'collarbone shoulder solisluu',
 'Radius':'forearm kyynärvarsi','Ulna':'forearm kyynärvarsi','Calcaneus':'heel kantapää','Calcaneal tendon':'Achilles akilles',
 'Anterior cruciate ligament':'acl','Posterior cruciate ligament':'pcl','Fibular collateral ligament':'lcl','Superficial part of tibial collateral ligament':'mcl',
 'Anterior talofibular ligament':'atfl','Iliotibial tract':'IT band ITB','Sacrum':'risti selkä','Talus':'ankle nilkka'
};
function name(p,short=false){
 let str=fi?p.fi:p.en;
 if(short)str=brief[p.label]?.[+fi]||str.replace(/ muscle$/,'');
 return escape(str);
}
const kind=p=>({muscle:t('Muscle','Lihas'),bone:t('Bone','Luu'),ligament:t('Ligament','Nivelside'),tendon:t('Tendon','Jänne'),cartilage:t('Cartilage & discs','Rustot ja levyt'),fascia:t('Connective tissue','Sidekudos'),fibrous:t('Connective tissue','Sidekudos'),tooth:t('Tooth','Hammas'),cavity:t('Cavity','Ontelo'),fat:t('Fat pad','Rasvapatja')})[p.kind];
const jointName=r=>joints[r][fi?'fi':'en'];
const shortJoint=r=>({tmj:t('Jaw','Leuka'),ac:t('AC joint','AC-nivel'),si:t('SI joint','SI-nivel'),elbow:t('Elbow','Kyynärpää'),shoulder:t('Shoulder','Olkapää'),knee:t('Knee','Polvi'),wrist:t('Wrist','Ranne'),ankle:t('Ankle','Nilkka'),hip:t('Hip','Lonkka')})[r];
const btn=(a,ic,title,cls='',text='')=>'<button data-a="'+a+'" class="'+cls+'" aria-label="'+title+'" title="'+title+'">'+(ic?icon(ic):'')+text+'</button>';
const act=b=>b?'active':'';
const keys=Object.keys(regions),lastAlpha={bone:1,muscle:1,joint:1};
function ui(){
 document.documentElement.lang=fi?'fi':'en';$('lang').textContent=fi?'EN':'FI';
 $('lang').title=fi?'Switch to English':'Vaihda suomeksi';
 $('query').placeholder=t('Find a bone, muscle or joint','Hae luuta, lihasta tai niveltä');
 $('query').setAttribute('aria-label',$('query').placeholder);
 for(let [id,msg] of Object.entries({info:t('Help and sources','Ohjeet ja lähteet'),present:t('Present','Esitä'),mobileMenu:t('Layers and joints','Kerrokset ja nivelet'),openSearch:t('Search','Haku'),cancel:t('Close','Sulje'),exit:t('Exit presentation','Lopeta esitys')})){
  $(id).title=msg;$(id).setAttribute('aria-label',msg);
 }
 $('present').innerHTML=icon('expand',17)+$('present').title;
 $('exit').innerHTML=icon('x',17)+$('exit').title;
 $('hint').innerHTML=icon('orbit',17)+t('Drag to rotate · Scroll to zoom','Kierrä vetämällä · Zoomaa rullalla');
 $('layers').innerHTML='<div class="title">'+t('Model layers','Mallin kerrokset')+btn('reset','reset',t('Reset model','Palauta malli'),'plain')+'</div>'+
 ['muscle','bone','joint'].map(k=>'<div class="layer" data-layer="'+k+'"><div class="row">'+icon(k,20)+'<b>'+lnames()[k]+'</b><span class="percent"></span>'+btn('toggle-'+k,'eye',lnames()[k],'plain')+'</div><input type="range" min="0" max="100" step="1" aria-label="'+lnames()[k]+' '+t('opacity','peittävyys')+'"></div>').join('')+
 '<button id="split" role="switch" data-a="split">'+icon('split',19)+t('Split view','Jaettu näkymä')+'<span class="switch"></span></button>';
 $('views').innerHTML=Object.keys(views).map((k,i)=>btn(k,'',t(['Front','Back','Left','Right'][i],['Edestä','Takaa','Vasen','Oikea'][i]),'',t(['Front','Back','Left','Right'][i],['Edestä','Takaa','Vasen','Oikea'][i]))).join('');
 panel(t);refresh();
}
function updateSliders(){
 document.querySelectorAll('.layer').forEach(row=>{
  const k=row.dataset.layer,v=Math.round(s.a[k]*100),input=row.querySelector('input'),b=row.querySelector('button');
  input.value=v;input.style.setProperty('--p',v+'%');
  row.querySelector('.percent').textContent=v+'%';
  b.innerHTML=icon(v?'eye':'off',18);b.title=(v?t('Hide ','Piilota '):t('Show ','Näytä '))+lnames()[k];
  b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',v>0);
 });
 $('split').setAttribute('aria-checked',s.split);
 const exp=$('openSpread')||document.createElement('button');
 exp.id='openSpread';exp.dataset.a='explode';
 exp.innerHTML=icon('explode',18)+t('Exploded view','Räjäytyskuva')+'<span class="switch"></span>';
 exp.setAttribute('role','switch');exp.setAttribute('aria-checked',String(spread.open));
 if(!exp.isConnected)$('layers').append(exp);
}
function jumpPanel(){
 const card=(k,i)=>'<button data-a="joint-'+k+'" class="'+act(s.region===k)+'">'+(i<6?(imgs[k]?'<img alt="" src="'+imgs[k]+'">':'')+shortJoint(k):jointName(k)+icon('chev',15))+'</button>';
 $('jumps').innerHTML='<div class="title">'+t('Joint close-ups','Nivelet lähikuvassa')+icon('target',18)+'</div><div class="grid">'+keys.slice(0,6).map(card).join('')+'</div><button id="more" data-a="more">'+t(more?'Fewer joints':'More joints',more?'Näytä vähemmän':'Lisää niveliä')+icon(more?'minus':'down',15)+'</button><div id="extra">'+(more?keys.slice(6).map(k=>card(k,9)).join(''):'')+'</div>';
}
function tools(){
 $('tools').innerHTML=btn('plus','plus',t('Zoom in','Lähennä'))+btn('minus','minus',t('Zoom out','Loitonna'))+btn('fit','focus',t('Recenter','Keskitä'))+'<hr>'+btn('labels','labels',t('Labels','Nimet'),act(labels))+btn('pen','pen',t('Draw on screen','Piirrä näytölle'),act(drawing))+btn('pan','hand',t('Pan instead of rotate','Siirrä mallia'),act(pan))+'<hr>'+btn('reset','reset',t('Reset all','Palauta kaikki'));
 $('tools').querySelector('[data-a="labels"]').insertAdjacentHTML('beforebegin',btn('explode','explode',t('Exploded view','Räjäytyskuva'),act(spread.open)));
 if(s.hidden.size)$('tools').innerHTML+=btn('restore','eye',t('Restore hidden parts','Näytä piilotetut osat'));
}
function details(){
 const r=s.region,p=s.pick,el=$('details');
 const open=!!(p||r);body.classList.toggle('inspecting',open);el.hidden=!open;
 if(!open){body.classList.remove('readout');return}
 let side=p?p.side:s.side;
 const pair=r&&!p||side&&parts.some(q=>q.label===p.label&&q.side&&q.side!==side);
 const sideBar=pair?'<div class="sideTabs">'+['r','l'].map(k=>btn('side-'+k,'',letter(k),act(side===k),letter(k))).join('')+'</div>':'';
 let content='<div class="between"><div class="meta">'+icon(p?p.layer:'joint',18)+(p?kind(p):t('Joint','Nivel'))+(side?' · '+letter(side):'')+'</div>'+btn('close','x',t('Close','Sulje'),'plain')+'</div>';
 if(spread.open)content='<div class="peek"><button data-a="readout" aria-expanded="'+body.classList.contains('readout')+'">'+icon(p?p.layer:'joint',17)+'<span>'+(p?name(p):jointName(r))+(side?' · '+letter(side):'')+'</span>'+icon('down',16)+'</button>'+btn('close','x',t('Close','Sulje'),'plain')+'</div>'+content;
 if(p){
  const note=detailFor(p);
  content+='<h2>'+name(p)+'</h2><div class="sub">'+(fi?escape(p.en):escape(p.fi))+'</div>'+sideBar+
   (note?'<p class="note">'+escape(fi?note.fi:note.en)+' <a href="'+escape(note.url)+'" target="_blank" rel="noopener noreferrer">'+escape(note.source)+' ↗</a></p>':'')+
   '<div class="buttons">'+btn('focus','focus',t('Focus','Kohdista'),'',t('Focus','Kohdista'))+btn('solo','isolate',t('Isolate','Eristä'),act(s.solo),s.solo?t('Restore','Palauta'):t('Isolate','Eristä'))+'</div>'+
   '<div class="buttons">'+btn('hide','off',t('Hide','Piilota'),'',t('Hide','Piilota'))+btn('xray','layers',t('Show through other structures','Näytä peittävien rakenteiden läpi'),act(s.xray),t('X-ray','Läpivalaisu'))+'</div>';
  if(s.xray&&!s.solo)content+='<p class="sub">'+t('The highlight shows through overlying tissue.','Korostus näkyy peittävien kudosten läpi.')+'</p>';
  if(r||p.region)content+=btn('joint-'+(r||p.region),'arrow',jointName(r||p.region),'wide',jointName(r||p.region));
  else for(const k of p.related)content+=btn('joint-'+k,'joint',jointName(k),'wide',jointName(k));
 }else{
  let j=joints[r];
  content+='<h2>'+jointName(r)+'</h2><div class="sub"><em>'+j.latin+'</em></div>'+sideBar+'<p>'+j.description[fi?'fi':'en']+'</p>'+
    '<div class="buttons">'+btn('explode','explode',t('Exploded view','Räjäytyskuva'),act(spread.open),spread.open?t('Assemble','Kokoa'):t('Explode','Räjäytä'))+
    (spread.open?btn('toggle-muscle','muscle',lnames().muscle,act(s.a.muscle>0),lnames().muscle):btn('solo','isolate',t('Isolate joint','Eristä nivel'),act(s.solo),s.solo?t('Show context','Näytä ympäristö'):t('Isolate joint','Eristä nivel')))+'</div>';
  let nearby=parts.filter(isRelated).sort((a,b)=>rank(a)-rank(b)||a.label.localeCompare(b.label));
  for(const muscle of [false,true])content+='<div class="related"><div class="caption">'+(muscle?t('Related muscles and tendons','Lihakset ja jänteet'):t('Joint structures','Nivelen rakenteet'))+'</div>'+nearby.filter(q=>(q.layer==='muscle')===muscle).map(q=>'<button data-id="'+q.id+'" data-layer="'+q.layer+'">'+name(q)+icon('chev',14)+'</button>').join('')+'</div>';
 }
 el.innerHTML=content;el.scrollTop=0;
}
function rank(p){
 if(/^(Medial meniscus|Lateral meniscus|Anterior cruciate ligament|Posterior cruciate ligament|Glenoid labrum|Acetabular labrum|Anterior talofibular ligament|Articular disc of|Annular ligament of radius|Scapholunate|Anterior sacro-iliac)/.test(p.label))return 1;
 return p.layer==='bone'?0:2;
}
function refresh(){updateSliders();jumpPanel();tools();details();if(ready)vis()}
function repaint(){
 if(!ready)return;
 schedule(labels&&!drawing,name);
 const d=face();
 for(let b of $('views').children){let v=views[b.dataset.a];b.classList.toggle('active',v.reduce((n,x,i)=>n+x*d[i],0)>.998)}
}

let snapshot;
function prepare(){
 body.classList.remove('readout');
 if(!snapshot)snapshot={a:{...s.a},split:s.split};
 s.solo=false;s.pick=null;s.xray=true;
}
function close(refocus=true){
 let was=s.region||s.solo;
 if(snapshot)Object.assign(s,snapshot);snapshot=undefined;
 s.pick=null;s.region=null;s.solo=false;
 refresh();if(was&&refocus)requestAnimationFrame(()=>frame());
}
function joint(k,side=s.pick?.side||s.side){
 prepare();s.region=k;s.side=side||'r';s.split=false;s.a={bone:1,joint:1,muscle:0};
 for(let p of parts)if(isRelated(p))s.hidden.delete(p);
 refresh();requestAnimationFrame(()=>frame());
}
function pick(p,focus=false,fromSearch=false){
 if(!p)return;
 if(fromSearch&&s.region)close(false);
 prepare();s.pick=p;s.hidden.delete(p);
 if(p.side)s.side=p.side;
 if(s.region&&p.layer==='muscle'&&s.a.muscle===0)s.a.muscle=.28;
 refresh();
 if(focus)requestAnimationFrame(()=>frame(p));
}
function reset(){
 resumeSplit=false;
 clearSpread();Object.assign(spread,defaults);panel(t);
 snapshot=null;s.a={bone:1,muscle:1,joint:1};s.split=true;s.pick=null;s.region=null;s.solo=false;s.hidden.clear();s.side='r';labels=true;more=false;
 setPan(false);refresh();requestAnimationFrame(()=>frame());
}
function change(k,v){
 if(s.pick?.layer===k)s.pick=null;
 s.solo=false;s.a[k]=v;if(v>0)lastAlpha[k]=v;
 if(!s.a.muscle)s.split=false;
 if(!s.region&&snapshot){snapshot.a[k]=v;snapshot.split=s.split}
 if(!s.region&&!s.pick)snapshot=null;
 updateSliders();details();vis();
}
function setPan(value){pan=value;orbit.mouseButtons.LEFT=value?2:0;orbit.touches.ONE=value?1:0;tools()}
let resumeSplit=false;
function leaveExplosion(){
 if(resumeSplit&&!s.region&&s.a.muscle>0)s.split=true;
 resumeSplit=false;
 clearSpread();panel(t);
}
function toggleExplosion(){
 menu(false);body.classList.remove('readout');
 if(spread.open){
  leaveExplosion();refresh();
  if(s.region||s.pick)frame(s.region?null:s.pick);
  return;
 }
 if(s.solo&&s.pick)s.solo=false;
 if(!s.region&&s.pick?.region){
  const p=s.pick;
  prepare();s.region=p.region;s.pick=p;s.side=p.side;s.split=false;s.a={bone:1,joint:1,muscle:0};
 }
 resumeSplit=s.split;
 s.split=false;spread.open=true;panel(t);refresh();
 if(s.region)frame();
 else if(s.pick&&spread.mode!=='focus')frame();
 setSpread(.83,true);
}
function action(a){
 if(!ready)return;
 if(a==='pen'){draw(!drawing);return}
 if(['undo','clear','color0','color1','color2'].includes(a)){inkAction(a);return}
 if(drawing)draw(false);
 if(views[a])turn(views[a]);
 else if(a.startsWith('joint-'))joint(a.slice(6));
 else if(a.startsWith('toggle-')){const k=a.slice(7);change(k,s.a[k]?0:lastAlpha[k])}
 else if(a.startsWith('side-')){
  let side=a.slice(5);
  if(s.pick){
   const q=parts.find(p=>p.label===s.pick.label&&p.side===side);
   if(q){const solo=s.solo,xray=s.xray;pick(q,!s.region);s.solo=solo;s.xray=xray;refresh();if(s.region)frame()}
  }else joint(s.region,side)
 }else switch(a){
  case 'explode':toggleExplosion();break;
  case 'readout':body.classList.toggle('readout');details();break;
  case 'reset':reset();break;
  case 'fit':frame(s.pick);break;
  case 'focus':frame(s.pick);break;
  case 'labels':labels=!labels;tools();invalidate();break;
  case 'plus':zoom(1.43);break;
  case 'minus':zoom(.7);break;
  case 'pan':setPan(!pan);break;
  case 'split':resumeSplit=false;s.split=!s.split;s.solo=false;if(s.split)s.a={bone:1,muscle:1,joint:1};if(s.region||s.pick){s.region=null;s.pick=null;snapshot=null;requestAnimationFrame(()=>frame())}refresh();break;
  case 'close':if(s.region&&s.pick)joint(s.region);else close();break;
  case 'more':more=!more;jumpPanel();if(more)$('controls').scrollTop=$('controls').scrollHeight;break;
  case 'restore':s.hidden.clear();refresh();break;
  case 'solo':if(spread.open&&s.pick)leaveExplosion();s.solo=!s.solo;refresh();if(s.solo||s.region)frame(s.solo?s.pick:null);break;
  case 'xray':s.xray=!s.xray;s.solo=false;refresh();break;
  case 'hide':{
   let p=s.pick;s.hidden.add(p);s.solo=false;
   if(s.region){s.pick=null;refresh();frame()}else close(false);
   break;
  }
 }
}
function norm(s){return s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[-().·]/g,' ')}
let matches=[],at=0;
function search(){
 const q=norm($('query').value.trim()),tokens=q.split(/\s+/);
 const all=[];
 for(let r of keys)for(let side of ['r','l']){
  let text=norm(Object.values(joints[r]).slice(0,3).join(' ')+' '+shortJoint(r)+' '+(side==='r'?'right oikea':'left vasen'));
  if(tokens.every(k=>text.includes(k)))all.push({r,side,layer:'joint',text:jointName(r),score:0});
 }
 if(q)for(let p of parts){
  let x=norm(p.en+' '+p.fi+' '+p.label+' '+(aka[p.label]||'')+' '+(p.side==='r'?'right oikea':p.side?'left vasen':'')+' '+(p.region?shortJoint(p.region):'')+' '+p.related.map(shortJoint).join(' ')+
   (/^(Rectus femoris|Vastus )/.test(p.label)?' quadriceps quads etureisi':'')+
   (/biceps femoris|^Semitendinosus|^Semimembranosus/.test(p.label)?' hamstrings takareisi':'')+
   (/spinatus|Subscapularis|Teres minor/.test(p.label)?' rotator cuff kiertajakalvosin':'')+
   (/gastrocnemius|soleus/i.test(p.label)?' calf pohje':'')+
   (/^Vertebra|Intervertebral|Atlas \(|Axis \(/.test(p.label)?' spine selkaranka':''));
  if(tokens.every(k=>x.includes(k)))all.push({p,side:p.side,layer:p.layer,text:name(p),score:(x.startsWith(q)||norm(p.fi).startsWith(q)?1:2)+p.label.length/150});
 }
 matches=all.sort((a,b)=>a.score-b.score).slice(0,100);at=0;
 const row=(v,i)=>'<button data-match="'+i+'" data-layer="'+v.layer+'" class="'+act(!i)+'">'+icon(v.layer,17)+'<span>'+v.text+'</span><small>'+letter(v.side)+'</small></button>';
 $('results').innerHTML='<div class="caption">'+(q?(all.length?t('Results','Tulokset')+' · '+all.length:t('No matches','Ei tuloksia')):t('Jump to a joint','Siirry niveleen'))+'</div>'+matches.map(row).join('');
 $('results').hidden=false;body.classList.add('searching');
}
function endSearch(){
 $('query').blur();$('query').value='';$('results').hidden=true;body.classList.remove('searching');
}
function choose(i){
 const item=matches[i];if(!item)return;
 endSearch();if(drawing)draw(false);
 if(item.r)joint(item.r,item.side);else pick(item.p,true,true);
}
$('query').oninput=search;$('query').onfocus=search;
$('openSearch').onclick=()=>{search();$('query').focus()};
$('cancel').onclick=endSearch;
$('query').onkeydown=e=>{
 if(e.key==='Enter'){choose(at);return}
 if(!['ArrowDown','ArrowUp'].includes(e.key)||!matches.length)return;
 e.preventDefault();at=(at+(e.key==='ArrowDown'?1:-1)+matches.length)%matches.length;
 $('results').querySelectorAll('button').forEach((el,i)=>{el.classList.toggle('active',i===at);if(i===at)el.scrollIntoView({block:'nearest'})});
};
function showHelp(){
 $('legal').textContent=t('Credits and licenses','Tekijät ja lisenssit');
 $('instructions').innerHTML='<div class="title">Human Atlas'+btn('dialogClose','x',t('Close','Sulje'))+'</div><p>'+
 t('Drag to rotate. Scroll or pinch to zoom. Right-drag or use two fingers to pan. Tap a structure to highlight it, or double-click to focus.','Kierrä vetämällä ja zoomaa hiiren rullalla tai nipistämällä. Siirrä kahdella sormella tai hiiren oikealla painikkeella. Korosta rakenne napauttamalla tai kohdista kaksoisnapsauttamalla.')+'</p><p>'+
 t('Left and right refer to the model. Split view hides the muscles on its right side. Joint close-ups start with muscles hidden. Adjust any layer to see the surrounding tissue.','Vasen ja oikea viittaavat mallin puoliin. Jaettu näkymä piilottaa oikean puolen lihakset. Nivelten lähikuvissa lihakset ovat aluksi piilossa. Voit säätää kerroksia itse.')+'</p><p>'+
 t('Press E or choose Exploded view to separate the body or a joint. Tap the strategy name for settings. Slide to 0% to see the original position. Separation and guide lines are illustrative and do not show joint motion or attachments.','Paina E tai valitse Räjäytyskuva. Napauta menetelmän nimeä muuttaaksesi asetuksia. Palauta alkuperäinen asento liu’uttamalla säädin nollaan. Osien siirtymät ja yhdysviivat havainnollistavat erottelua. Ne eivät kuvaa nivelen liikettä tai kiinnityskohtia.')+'</p><p>'+
 t('Press / to search, D to draw and Esc to exit. Drawings clear when you leave drawing mode.','Haku avautuu näppäimellä / ja piirtotila näppäimellä D. Esc sulkee tilan. Piirrokset poistuvat piirtotilasta poistuttaessa.')+'</p><p>'+
 t('This simplified male model is for education. It has not been clinically validated. Check labels against your anatomy reference. Colors distinguish tissues and do not indicate injury.','Yksinkertaistettu miehen malli on tarkoitettu opetukseen. Sitä ei ole kliinisesti validoitu. Tarkista nimet anatomian lähteestä. Värit erottavat kudoksia eivätkä osoita vammoja.')+'</p><details><summary>'+t('Joint references','Nivelten lähteet')+'</summary><p>'+
 keys.map(k=>'<a target="_blank" rel="noopener noreferrer" href="'+joints[k].sources[0]+'">'+jointName(k)+'</a>').join(' · ')+'</p></details>';
 $('help').showModal()
}
$('info').onclick=$('about').onclick=showHelp;
$('lang').onclick=()=>{fi=!fi;ui();if(drawing)inkAction('redraw')};
const mobileMenu=$('mobileMenu');
mobileMenu.setAttribute('aria-controls','controls');
function menu(open){
 body.classList.toggle('menu',open);
 mobileMenu.setAttribute('aria-expanded',String(open));
 mobileMenu.innerHTML=icon(open?'x':'layers');
}
menu(false);
mobileMenu.onclick=()=>menu(!body.classList.contains('menu'));
media.addEventListener('change',()=>menu(false));
function keyboardHeight(){
 body.style.setProperty('--search-height',(window.visualViewport?.height||window.innerHeight)+'px');
}
keyboardHeight();
window.visualViewport?.addEventListener('resize',keyboardHeight);
function presentation(b){
 if(drawing)draw(false);
 dismissSettings();
 present=b;body.classList.toggle('presenting',b);menu(false);$('exit').hidden=!b;
 if(b)document.documentElement.requestFullscreen?.().catch(()=>{});
 else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
}
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&present)presentation(false)});
$('present').onclick=()=>presentation(true);$('exit').onclick=()=>presentation(false);
let color=0,strokes=[],stroke,ink=$('ink'),ctx=ink.getContext('2d');
const penColors=['#ffe376','#79fff0','#ff787f'];
function draw(b){
 if(b)stop();
 drawing=b;body.classList.toggle('drawing',b);$('drawbar').hidden=!b;
 if(!b){strokes=[];stroke=null}
 inkAction('redraw');tools();invalidate();
}
function inkAction(a){
 if(a==='clear')strokes=[];
 if(a==='undo')strokes.pop();
 if(a.startsWith('color'))color=Number(a.slice(5));
 $('drawbar').innerHTML=penColors.map((c,i)=>btn('color'+i,'',t('Color','Väri')+' '+(i+1),act(i===color),'<span style="background:'+c+'"></span>')).join('')+btn('undo','undo',t('Undo','Kumoa'))+btn('clear','trash',t('Clear','Tyhjennä'))+btn('pen','check',t('Done and clear','Valmis ja tyhjennä'));
 paintInk()
}
function paintInk(){
 if(!drawing){ink.width=ink.height=1;return}
 let b=ink.getBoundingClientRect();
 const ratio=Math.min(2,window.devicePixelRatio||1);
 ink.width=Math.round(b.width*ratio);ink.height=Math.round(b.height*ratio);
 const scale=1/unitsPerPixel(ink.width,ink.height);
 ctx.setTransform(scale,0,0,scale,ink.width/2,ink.height/2);
 ctx.lineCap=ctx.lineJoin='round';ctx.lineWidth=3.5*ratio/scale;
 for(let a of strokes){
  if(!a.points.length)continue;
  ctx.strokeStyle=a.color;ctx.beginPath();
  ctx.moveTo(...a.points[0]);
  for(let [x,y] of a.points)ctx.lineTo(x,y);
  if(a.points.length===1)ctx.lineTo(a.points[0][0]+.01/scale,a.points[0][1]);
  ctx.stroke()
 }
}
function dot(e){
 const b=ink.getBoundingClientRect();
 const unit=unitsPerPixel(b.width,b.height);
 const prev=stroke.points.at(-1),q=[(e.clientX-b.left-b.width/2)*unit,(e.clientY-b.top-b.height/2)*unit];
 stroke.points.push(q);
 const [x,y]=prev||q;
 ctx.strokeStyle=stroke.color;ctx.beginPath();ctx.moveTo(x,y);
 ctx.lineTo(q[0]+.01*unit,q[1]);ctx.stroke()
}
ink.onpointerdown=e=>{if(stroke)return;ink.setPointerCapture(e.pointerId);stroke={color:penColors[color],points:[],id:e.pointerId};strokes.push(stroke);dot(e)};
ink.onpointermove=e=>{if(stroke?.id===e.pointerId)dot(e)};
ink.onpointerup=ink.onpointercancel=e=>{if(stroke?.id===e.pointerId)stroke=null};
new ResizeObserver(()=>{if(drawing)paintInk()}).observe(ink);

document.addEventListener('pointerdown',e=>{
 if((body.classList.contains('menu')||!$('results').hidden)&&e.target.closest('#stage')){
  e.stopPropagation();e.preventDefault();menu(false);endSearch();return
 }
 if(!e.target.closest('#searchBox,#openSearch'))endSearch();
 if(body.classList.contains('menu')&&!e.target.closest('#mobileMenu,#controls'))menu(false);
 if(!e.target.closest('#drawbar,#ink,#tools')&&drawing)draw(false);
},true);
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(b.dataset.a==='dialogClose'){$('help').close();return}
 if(!ready)return;
 if(b.dataset.match!==undefined)return choose(+b.dataset.match);
 if(b.closest('#jumps')&&b.id!=='more')menu(false);
 if(b.dataset.id!==undefined){
  const p=parts[+b.dataset.id];
  if(p===s.pick)frame(p);else pick(p);
 }else if(b.dataset.a)action(b.dataset.a)
});
$('layers').addEventListener('input',e=>{if(ready)change(e.target.closest('.layer').dataset.layer,e.target.value/100)});
document.addEventListener('keydown',e=>{
 if($('help').open||!ready||e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.key==='Escape'){
  if(!$('results').hidden)endSearch();
  else if(dismissSettings())return;
  else if(drawing)draw(false);
  else if(present)presentation(false);
  else if(body.classList.contains('menu'))menu(false);
  else if(spread.open)action('explode');
  else if(s.pick||s.region)action('close');
  else if(pan)setPan(false);
  return;
 }
 if(e.target.matches('input,select'))return;
 if(e.key.toLowerCase()==='e'&&!present&&!e.repeat)action('explode');
 if(e.key==='/'&&!present){e.preventDefault();search();$('query').focus()}
 if(e.key.toLowerCase()==='d'&&!present)draw(!drawing);
 if(e.key.toLowerCase()==='r')action('reset');
 if(e.key.toLowerCase()==='l')action('labels');
 if(e.key==='+'||e.key==='=')action('plus');if(e.key==='-')action('minus');
});
function bind(){
 let pt,hoverTimer,tip=$('tip'),taps=0;
 function clear(){tip.hidden=true;clearTimeout(hoverTimer)}
 canvas.addEventListener('pointerdown',e=>{
  clear();taps++;pt=e.isPrimary&&e.button===0&&!pan&&taps===1?[e.clientX,e.clientY]:null;
 });
 canvas.addEventListener('pointercancel',()=>{pt=null;taps=0});
 canvas.addEventListener('pointerup',e=>{
  taps=Math.max(0,taps-1);
  if(!pt||Math.hypot(e.clientX-pt[0],e.clientY-pt[1])>(e.pointerType==='touch'?8:5)){pt=null;return}
  pt=null;
  const p=hit(e);
  if(p)pick(p);
  else if(s.pick){if(s.region)joint(s.region);else close(false)}
 });
 canvas.addEventListener('dblclick',e=>{const p=hit(e);if(p)pick(p,true)});
 canvas.addEventListener('pointermove',e=>{
  clear();if(pt&&Math.hypot(e.clientX-pt[0],e.clientY-pt[1])>8)pt=null;
  if(e.pointerType!=='mouse'||e.buttons||pan)return;
  hoverTimer=setTimeout(()=>{
   const p=hit(e);if(!p)return;
   tip.innerHTML=name(p)+(p.side?' · '+letter(p.side):'');
   tip.hidden=false;tip.style.left=Math.min(e.clientX+14,innerWidth-tip.offsetWidth-8)+'px';tip.style.top=Math.min(e.clientY+17,innerHeight-tip.offsetHeight-8)+'px';
  },165)
 });
 canvas.addEventListener('pointerleave',clear);canvas.addEventListener('wheel',clear);
}
document.querySelectorAll('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i));
ui();
init(repaint).then(()=>{
 ready=true;bind();$('loading').hidden=true;
 if(!media.matches)imgs=thumbnails();
 refresh();
}).catch(e=>{console.error(e);$('loading').hidden=false;$('loading').textContent='Unable to open the 3D view. Open the downloaded file in a browser with WebGL 2 enabled. '+e.message});
