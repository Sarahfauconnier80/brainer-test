// Ne modifier que la vue du manifeste. Les dates historiques restent dans les données.
function appliquerRentree(man){
  if(jour()<'2026-12-29')return;
  man.fiches=man.fiches.map(f=>f.rentree?Object.assign({},f,f.rentree):f);
}
function choixRentree(titre,options){
  return '<label>'+esc(titre)+'<select><option value="">…</option>'+melange(options).map(x=>'<option>'+esc(x)+'</option>').join('')+'</select><output></output></label>';
}
function atelierRentree(champs){
  return champs.map(([titre,reponse,...autres])=>choixRentree(titre,[reponse,...autres])).join('')+
    '<button type="button" class="verifier">Vérifier</button><p role="status"></p>';
}
function verifierRentree(root,champs){

  root.querySelectorAll('select').forEach(el=>el.onchange=()=>{el.nextElementSibling.textContent='';root.querySelector('[role=status]').textContent='';});
  root.querySelector('.verifier').onclick=function(){
    let manque=0;
    root.querySelectorAll('select').forEach((el,i)=>{
      const bon=el.value===champs[i][1];
      el.nextElementSibling.textContent=bon?' ✓':' À revoir · '+champs[i][1];
      if(!bon)manque++;
    });
    this.nextElementSibling.textContent=manque?manque+' à revoir':'Tout est juste.';
  };
}
const bilanChamps=[
  ['Titre','Échanges sang-muscle','Trajet des aliments'],
  ['Entrée du sang','Rouge à gauche','Bleu à gauche'],
  ['Glucose et O₂','↓ vers le muscle','↑ vers le sang'],
  ['CO₂ et déchets','↑ vers le sang','↓ vers le muscle'],
  ['Réaction dans la cellule','Glucose + O₂ → CO₂ + H₂O','Glucose + CO₂ → O₂ + H₂O'],
  ['Légende des étoiles','Énergie dont chaleur','Glucose et dioxygène']
];
// Schéma du document de classe transmis le 2 janvier. Illustration originale, sans photo ni donnée individuelle.
const svtSchemaMots=[
 ['Glucose','glucose'],['O₂','o2|dioxygene|oxygene'],['CO₂','co2|dioxydedecarbone|gazcarbonique'],
 ['Muscle','muscle|cellulemusculaire'],['Vaisseau sanguin','vaisseausanguin|vaisseau'],
 ['Glucose','glucose'],['O₂','o2|dioxygene|oxygene'],['CO₂','co2|dioxydedecarbone|gazcarbonique'],
 ['Glucose','glucose'],['O₂','o2|dioxygene|oxygene'],['Réaction chimique','reactionchimique|respirationcellulaire'],
 ['CO₂','co2|dioxydedecarbone|gazcarbonique'],['H₂O','h2o|eau'],['Autres déchets','autresdechets|dechets|autredechet|dechet'],
 ['Énergie','energie'],['Chaleur','chaleur|energiethermique']
];
const svtSchemaPalette=[['rouge','#c92448'],['bleu','#126ab5'],['vert','#238744'],['marron','#855426'],['violet','#793eaa'],['jaune','#dbb30c']];
const svtSchemaFleches=[['vert','bas'],['rouge','bas'],['bleu','haut'],['marron','haut']];
const svtSchemaLegendes=['Sang riche en O₂ et pauvre en CO₂','Sang riche en CO₂ et pauvre en O₂'];
const svtSchemaNorm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/₂/g,'2').replace(/[^a-z0-9]/g,'');
function svtSchemaCouleur(c){return svtSchemaPalette.find(p=>p[0]===c)?.[1]||'#fff';}
function svtSchemaLegende(s,i){
 const n=svtSchemaNorm(s).replace(/dioxydedecarbone|gazcarbonique/g,'co2').replace(/dioxygene|oxygene/g,'o2');
 const riche=x=>new RegExp('(riche|beaucoup|fort|plus)(en|de|d)?'+x).test(n);
 const pauvre=x=>new RegExp('(pauvre|faible|peu|moins)(en|de|d)?'+x).test(n);
 return i===0?riche('o2')&&pauvre('co2'):riche('co2')&&pauvre('o2');
}
function svtSchemaEval(s){
 const a=svtSchemaMots.map((m,i)=>m[1].split('|').includes(svtSchemaNorm(s.mots[i])));
 return a.concat([s.v[0]==='rouge',s.v[1]==='bleu'],svtSchemaLegendes.map((_,i)=>svtSchemaLegende(s.leg[i],i)&&s.lc[i]===['rouge','bleu'][i]),svtSchemaFleches.map(([c,d],i)=>s.fc[i]===c&&s.fd[i]===d));
}
function svtSchemaNeuf(){return {mots:[],v:[],leg:[],lc:[],fc:[],fd:[],done:false};}
function svtSchemaCle(){return CLE()+':schema-c3-20270102';}
function svtSchemaLire(cle){
 try{
   const s=JSON.parse(localStorage.getItem(cle)||'null');
   if(s&&['mots','v','leg','lc','fc','fd'].every(k=>Array.isArray(s[k])))return s;
 }catch(e){}
 return svtSchemaNeuf();
}
function svtSchemaDessin(mode,s=svtSchemaNeuf(),ancien=[]){
 const complet=mode===0,partiel=mode===1,auto=mode===4,rec=mode===3;
 const grad='svt-schema-grad-'+mode;
 const v=complet||partiel?['rouge','bleu']:rec?(ancien[1]==='Rouge à gauche'?['rouge','bleu']:ancien[1]?['bleu','rouge']:[]):s.v;
 const couleur=(a)=>svtSchemaCouleur(a);
 const fc=complet?svtSchemaFleches.map(x=>x[0]):auto?s.fc:[];
 const fd=complet?svtSchemaFleches.map(x=>x[1]):rec?[ancien[2]?.startsWith('↓')?'bas':ancien[2]?'haut':'',ancien[2]?.startsWith('↓')?'bas':ancien[2]?'haut':'',ancien[3]?.startsWith('↑')?'haut':ancien[3]?'bas':'',ancien[3]?.startsWith('↑')?'haut':ancien[3]?'bas':'']:auto?s.fd:[];
 const lc=complet?['rouge','bleu']:auto?s.lc:[];
 const txt=(x,y,t,fill='#25213a',size=19)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+fill+'" text-anchor="middle" font-weight="700">'+esc(t)+'</text>';
 const label=(i,x,y,w=90)=>{
   let val=complet?svtSchemaMots[i][0]:partiel&&[3,4,14,15].includes(i)?svtSchemaMots[i][0]:'';
   if(rec&&ancien[4]&&i>=8&&i<=13)val=ancien[4]===bilanChamps[4][1]?svtSchemaMots[i][0]:({9:'CO₂',11:'O₂'}[i]||svtSchemaMots[i][0]);
   if(rec&&ancien[5]&&i>=14)val=ancien[5]===bilanChamps[5][1]?svtSchemaMots[i][0]:i===14?'Glucose':'O₂';
   const tone=complet?[0,5,8].includes(i)?couleur('vert'):[1,6,9].includes(i)?couleur('rouge'):[2,7,11].includes(i)?couleur('bleu'):i===13?couleur('marron'):'#25213a':'#25213a';
   const checked=auto&&s.done?svtSchemaEval(s)[i]:null;
   const stroke=checked===null?'#72687e':checked?'#218341':'#b52538';
   return '<rect x="'+(x-w/2)+'" y="'+(y-23)+'" width="'+w+'" height="32" rx="4" fill="white" stroke="'+stroke+'" stroke-width="1.8"/>'+txt(x,y,val||String(i+1),tone,i===10||i===13?14:i===4?15:19);
 };
 const path=(d,stroke='#4d465b',width=2)=>'<path d="'+d+'" stroke="'+stroke+'" stroke-width="'+width+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
 function arrow(x1,y1,x2,y2,c,w=3,tip=true){
  const cc=c?couleur(c):'#6b6574', angle=Math.atan2(y2-y1,x2-x1),l=10,k=5;
  return path('M'+x1+' '+y1+'L'+x2+' '+y2,cc,w)+(tip?'<path d="M'+x2+' '+y2+'L'+(x2-l*Math.cos(angle)+k*Math.sin(angle))+' '+(y2-l*Math.sin(angle)-k*Math.cos(angle))+'L'+(x2-l*Math.cos(angle)-k*Math.sin(angle))+' '+(y2-l*Math.sin(angle)+k*Math.cos(angle))+'Z" fill="'+cc+'"/>':'');
 }
 function echange(x,i){
  const haut=fd[i]==='haut',bas=fd[i]==='bas';
  return arrow(x,haut?192:140,x,haut?140:192,fc[i],4,haut||bas);
 }
 const ext=(x1,y1,x2,y2,i,w)=>arrow(x1,y1,x2,y2,fc[i],complet?w:3,true);
 const stars=(x,y,i)=>{
  const pts=Array.from({length:24},(_,j)=>{const a=j*Math.PI/12;const k=j%2?.77:1;return (x+56*k*Math.cos(a))+','+(y+26*k*Math.sin(a));});
  return '<polygon points="'+pts.join(' ')+'" fill="white" stroke="'+(complet?'#b84644':'#72687e')+'" stroke-width="2"/>'+label(i,x,y+4,88);
 };
 return '<svg class="svt-exact-svg" viewBox="0 0 900 392" role="img" aria-label="'+(complet?'Schéma corrigé des échanges entre sang et muscle, équivalent textuel ci-dessous.':'Schéma à compléter : trois repères à gauche, deux au-dessus, trois à droite, six pour la réaction, deux sous la réaction et deux légendes.')+'">'+
 '<path d="M92 218 L151 211 C253 198 308 65 450 63 C589 61 631 165 718 164 L798 153 L802 179 C786 237 615 298 452 305 C296 311 225 251 154 244 L96 248 Z" fill="'+(complet?'#f7d8d1':'#fff')+'" stroke="#514759" stroke-width="2.4"/>'+
 '<path d="M172 116 C330 145 576 145 730 114" stroke="#514759" stroke-width="30" stroke-linecap="round" fill="none"/>'+
 '<defs><linearGradient id="'+grad+'"><stop offset="0%" stop-color="'+couleur(v[0])+'"/><stop offset="100%" stop-color="'+couleur(v[1])+'"/></linearGradient></defs>'+
 '<path d="M172 116 C330 145 576 145 730 114" stroke="url(#'+grad+')" stroke-width="25" stroke-linecap="round" fill="none"/>'+
 ext(132,81,158,105,0,4)+ext(132,116,157,116,1,4)+ext(132,150,158,128,2,2)+
 ext(744,105,767,81,0,2)+ext(744,114,767,114,1,2)+ext(744,124,767,150,2,5)+
 label(0,69,86,120)+label(1,69,121,120)+label(2,69,156,120)+
 label(5,829,86,120)+label(6,829,121,120)+label(7,829,156,120)+
 path('M455 50L450 63')+label(3,455,40,120)+path('M630 75L610 130')+label(4,630,65,160)+
 echange(290,0)+echange(370,1)+echange(515,2)+echange(672,3)+
 label(8,290,215,84)+txt(342,215,'+')+label(9,390,215,53)+
 label(10,449,175,126)+arrow(420,210,475,210,null,3)+
 label(11,515,215,57)+txt(555,215,'+')+label(12,594,215,59)+txt(635,215,'+')+label(13,700,215,119)+
 path('M442 218Q450 232 409 242',complet?'#b84644':'#4d465b',3)+arrow(418,237,409,242,complet?'rouge':null,3)+
 path('M458 218Q450 232 503 242',complet?'#b84644':'#4d465b',3)+arrow(494,237,503,242,complet?'rouge':null,3)+stars(391,270,14)+stars(526,270,15)+
 [0,1].map(i=>'<rect x="28" y="'+(329+i*34)+'" width="23" height="23" stroke="#514759" fill="'+couleur(lc[i])+'"/>'+txt(66,347+i*34,String(19+i),'#25213a',19)+(complet?'<text x="90" y="'+(347+i*34)+'" font-size="17" text-anchor="start">'+esc(svtSchemaLegendes[i])+'</text>':path('M90 '+(350+i*34)+'H660','#9a92a4',1))).join('')+
 (rec&&ancien[0]?txt(195,27,ancien[0],'#25213a',17):'')+'</svg>';
}
function dessinBilan(mode,values=[]){return svtSchemaDessin(mode,svtSchemaNeuf(),values);}
function svtSchemaExercice(zone){
 const cle=svtSchemaCle();let s=svtSchemaLire(cle);
 const save=()=>{try{localStorage.setItem(cle,JSON.stringify(s));}catch(e){}};
 const palette=(type,i)=>'<div class="svt-pal" role="group" aria-label="Couleur '+(i+1)+'">'+svtSchemaPalette.map(([n,c])=>'<button type="button" class="svt-pastille" data-color="'+type+'" data-i="'+i+'" data-value="'+n+'" style="--svt-color:'+c+'" aria-label="'+n+'" aria-pressed="'+(s[type][i]===n)+'" '+(s.done?'disabled':'')+'></button>').join('')+'</div>';
 const val=(v)=>esc(String(v||'')).replace(/"/g,'&quot;');
 function feedback(i,answer){return s.done?'<output class="'+(svtSchemaEval(s)[i]?'svt-bon':'svt-faux')+'">'+(svtSchemaEval(s)[i]?'✓ Correct':'À revoir : '+esc(answer))+'</output>':'';}
 function render(){
  const score=svtSchemaEval(s).filter(Boolean).length;
  zone.innerHTML='<div class="svt-autonome"><p>Complète sans ton cours. Choisis les couleurs et le sens des flèches. Corrigé à la fin.</p><div class="svt-dessin">'+svtSchemaDessin(4,s)+'</div><h3>Éléments du dessin</h3><div class="svt-champs">'+svtSchemaMots.map((m,i)=>'<label>'+String(i+1)+'<input type="text" autocomplete="off" spellcheck="false" data-text="mots" data-i="'+i+'" value="'+val(s.mots[i])+'" '+(s.done?'disabled':'')+'>'+feedback(i,m[0])+'</label>').join('')+'</div>'+
  '<h3>Vaisseau</h3>'+['17 · Partie gauche','18 · Partie droite'].map((t,i)=>'<div><b>'+t+'</b>'+palette('v',i)+feedback(16+i,['rouge','bleu'][i])+'</div>').join('')+
  '<h3>Légendes</h3>'+svtSchemaLegendes.map((t,i)=>'<div><b>'+String(19+i)+'</b>'+palette('lc',i)+'<label><span class="sr-only">Légende '+(i+1)+'</span><input type="text" autocomplete="off" spellcheck="false" data-text="leg" data-i="'+i+'" value="'+val(s.leg[i])+'" '+(s.done?'disabled':'')+'></label>'+feedback(18+i,['Rouge : ','Bleu : '][i]+t)+'</div>').join('')+
  '<h3>Flèches entre le vaisseau et le muscle</h3>'+svtSchemaFleches.map(([c,d],i)=>'<div><b>'+String(21+i)+' · Flèche '+String(i+1)+' en partant de la gauche</b>'+palette('fc',i)+'<div class="svt-sens" role="group" aria-label="Sens de la flèche '+(i+1)+'">'+['haut','bas'].map(dir=>'<button data-dir="'+dir+'" data-i="'+i+'" type="button" aria-pressed="'+(s.fd[i]===dir)+'" '+(s.done?'disabled':'')+'>'+(dir==='haut'?'↑ Vers le sang':'↓ Vers le muscle')+'</button>').join('')+'</div>'+feedback(20+i,c+' · vers le '+(d==='haut'?'sang':'muscle'))+'</div>').join('')+
  (s.done?'<p role="status"><b>Résultat : '+score+'/24</b></p><button type="button" data-retry>Recommencer</button> <details><summary>Voir le schéma corrigé</summary>'+svtSchemaDessin(0)+'</details>':'<button type="button" class="verifier" data-submit>Valider mon schéma</button>')+'</div>';
 }
 function refresh(){zone.querySelector('.svt-dessin').innerHTML=svtSchemaDessin(4,s);}
 render();
 zone.oninput=e=>{const el=e.target;if(el.dataset.text&&!s.done){s[el.dataset.text][+el.dataset.i]=el.value;save();}};
 zone.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-retry')){s=svtSchemaNeuf();save();render();return;}
  if(s.done)return;
  if(b.hasAttribute('data-submit')){s.done=true;save();render();zone.querySelector('[role=status]')?.scrollIntoView({block:'nearest'});return;}
  if(b.dataset.color||b.dataset.dir){
   const type=b.dataset.color||'fd',i=+b.dataset.i;
   s[type][i]=b.dataset.value||b.dataset.dir;save();
   b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));refresh();
  }
 };
}

// Photo de cours importée sur l'appareil : aucun envoi réseau, aucune donnée dans Git.
let svtPhotoObjet='';
function svtPhotoDB(action,blob){
 return new Promise((resolve,reject)=>{
  if(!('indexedDB' in window)){reject(new Error('Stockage local indisponible'));return;}
  const req=indexedDB.open('brainer-test-documents-locaux-v1',1);
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('photos'))req.result.createObjectStore('photos');};
  req.onerror=()=>reject(req.error);req.onblocked=()=>reject(new Error('Stockage bloqué'));
  req.onsuccess=()=>{
   const db=req.result;
   try{
    const tx=db.transaction('photos',action==='lire'?'readonly':'readwrite'),os=tx.objectStore('photos');
    const r=action==='lire'?os.get('svt-c3-bilan'):action==='effacer'?os.delete('svt-c3-bilan'):os.put(blob,'svt-c3-bilan');
    tx.oncomplete=()=>{db.close();resolve(r.result);};
    tx.onerror=tx.onabort=()=>{db.close();reject(tx.error||new Error('Stockage indisponible'));};
   }catch(e){db.close();reject(e);}
  };
 });
}
function fichePhotoCours(){
 return '<details id="svt-photo-cours"><summary>Photo originale du cours</summary><p>Ajoute la photo du professeur pour la consulter à tout moment. Elle reste sur cet appareil.</p><label>Importer la photo<input type="file" accept="image/*" aria-label="Importer la photo du cours"></label><p class="svt-photo-status" role="status"></p><div class="svt-photo-preview" hidden><img alt="Photo originale du schéma-bilan du professeur"><nav><a target="_blank" rel="noopener noreferrer">Agrandir la photo</a><button type="button" class="svt-photo-supprimer">Retirer la photo</button></nav></div></details>';
}
function brancherPhotoCours(root){
 const details=root.querySelector('#svt-photo-cours');if(!details)return;
 const input=details.querySelector('input'),status=details.querySelector('[role=status]'),preview=details.querySelector('.svt-photo-preview'),img=preview.querySelector('img'),lien=preview.querySelector('a');
 let action=0;
 function afficher(blob){
  if(!root.isConnected)return;
  if(svtPhotoObjet){URL.revokeObjectURL(svtPhotoObjet);svtPhotoObjet='';}
  if(!blob){img.removeAttribute('src');lien.removeAttribute('href');preview.hidden=true;return;}
  svtPhotoObjet=URL.createObjectURL(blob);img.src=svtPhotoObjet;lien.href=svtPhotoObjet;preview.hidden=false;
 }
 img.onerror=()=>{status.textContent='Ce format ne peut pas être affiché. Essaie une photo PNG ou JPEG.';};
 svtPhotoDB('lire').then(blob=>{if(action===0&&root.isConnected&&blob){afficher(blob);status.textContent='Photo disponible sur cet appareil.';}}).catch(()=>{});
 input.onchange=async()=>{
  const file=input.files&&input.files[0];if(!file)return;
  if(!file.type.startsWith('image/')||file.size>10*1024*1024){status.textContent='Choisis une image de moins de 10 Mo.';input.value='';return;}
  const n=++action;input.disabled=true;afficher(file);
  try{await svtPhotoDB('ecrire',file);if(action===n&&root.isConnected)status.textContent='Photo enregistrée sur cet appareil.';}
  catch(e){if(action===n&&root.isConnected)status.textContent='Photo visible pour cette session. Le stockage permanent est indisponible.';}
  finally{input.disabled=false;input.value='';}
 };
 details.querySelector('.svt-photo-supprimer').onclick=async()=>{
  ++action;input.disabled=true;
  try{await svtPhotoDB('effacer');afficher(null);status.textContent='Photo retirée de cet appareil.';}
  catch(e){afficher(null);status.textContent='Photo masquée ; suppression du stockage non confirmée.';}
  finally{input.disabled=false;input.value='';}
 };
}
function ficheBilan(){
  return '<h2>Schéma-bilan</h2><div class="modes">'+['Complet','Partiel','Muet','Reconstruire','Test sans aide'].map(t=>'<button>'+t+'</button>').join('')+'</div><div id="dessin"></div>'+fichePhotoCours()+
    '<details><summary>Sur papier · ma grille</summary>Refais le schéma sans modèle, puis compare avec le dessin complet.'+
    bilanChamps.map(c=>'<label><input type="checkbox"> '+c[0]+' · '+c[1]+'</label>').join('')+'</details>'+
    '<details><summary>Complément facultatif · expérience</summary><p id="experience"></p><a href="#f-svt-c3">Besoins du muscle</a> · <a href="#f-svt-methode">Méthode expérimentale</a></details>';
}
function brancherBilan(root){
  const zone=root.querySelector('#dessin'),buttons=root.querySelectorAll('.modes button');
  buttons.forEach((b,i)=>b.onclick=()=>{
    buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    zone.onclick=zone.oninput=zone.onchange=null;
    const cle=root.querySelector('.cle');if(cle)cle.hidden=i===4;
    root.querySelectorAll('#dessin ~ details').forEach(el=>el.hidden=i===4);
    if(i===4){svtSchemaExercice(zone);return;}
    zone.innerHTML=dessinBilan(i)+(i===0?'<p><b>Légende</b> · Rouge à gauche : sang riche en O₂ et pauvre en CO₂. Bleu à droite : sang riche en CO₂ et pauvre en O₂. Ce sont des conventions : le sang reste rouge. Il apporte glucose et O₂ ↓ et emporte CO₂ et déchets ↑. À l’entrée comme à la sortie : glucose, O₂ et CO₂. À la sortie, il reste du glucose et de l’O₂ en quantités réduites et le sang contient davantage de CO₂. Les flèches du glucose sont vertes, celles de l’O₂ rouges, celles du CO₂ bleues et celle des autres déchets marron. La cellule transforme le glucose et le dioxygène en CO₂ et en eau. Les étoiles indiquent l’énergie libérée, dont une partie en chaleur.</p><aside><b>Autres déchets de l’organisme</b> · L’urée est éliminée dans les urines. Elle ne vient pas directement de cette réaction.</aside>':i===3?atelierRentree(bilanChamps):'<p>Complète sur papier, puis retrouve le modèle avec « Complet ».</p>');
    if(i===3){
      verifierRentree(zone,bilanChamps);
      zone.onchange=()=>{zone.querySelector('svg').outerHTML=dessinBilan(i,Array.from(zone.querySelectorAll('select'),s=>s.value));};
    }
  });
  buttons[0].click();
  brancherPhotoCours(root);
  charger('svt-methode').then(d=>root.querySelector('#experience').textContent=d.cours.at(-1).items.join(' ')).catch(()=>root.querySelector('#experience').textContent='Complément indisponible.');
}
const organes=['Bouche','Glandes salivaires','Œsophage','Estomac','Foie','Vésicule biliaire','Pancréas','Intestin grêle','Côlon','Appendice','Anus'];
const digestionChamps=organes.map((x,i)=>[String(i+1),x,...organes.filter(y=>y!==x)]);
function ficheDigestion(d){
  const points=[[109,19],[186,33],[109,67],[201,103],[57,95],[60,133],[208,151],[137,209],[229,184],[51,252],[169,280]];
  return '<svg viewBox="0 0 270 298" role="img" aria-label="Appareil digestif simplifié, repères numérotés">'+
  '<g stroke="#863e46" stroke-linecap="round" stroke-linejoin="round" fill="none"><path stroke-width="13" stroke="#cf7474" d="M132 20H155L144 37V91 Q149 111 170 99 Q202 118 166 135H118Q99 149 126 165V185"/>'+
  '<path fill="#f6ad99" d="M145 83Q150 112 182 91Q203 134 144 135L121 133Q161 129 145 83Z"/>'+
  '<path fill="#aa5143" d="M74 113Q65 67 138 88L132 108Z"/><ellipse cx="93" cy="117" rx="7" ry="11" fill="#82ae65"/>'+
  '<path fill="#f6ce6b" d="M119 146Q151 130 188 146Q148 163 119 146Z"/>'+
  '<path stroke="#e78b68" stroke-width="9" d="M126 182H168Q183 197 164 197H103Q88 211 105 211H166Q183 226 165 226H101L81 234"/>'+
  '<path stroke="#ad5758" stroke-width="16" d="M81 234V170H199V244H138V280"/><path stroke-width="5" d="M81 234Q81 255 68 247"/><circle cx="163" cy="36" r="9" fill="#eac25d"/></g>'+
  points.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="13" fill="#393250"/><text x="'+x+'" y="'+(y+5)+'" fill="white">'+(i+1)+'</text>').join('')+'</svg>'+
  '<details open><summary>Légende · masquer pour essayer</summary>'+organes.map((x,i)=>(i+1)+' '+x).join(' · ')+'</details>'+
  '<details id="organes"><summary>Je légende le dessin</summary>'+atelierRentree(digestionChamps)+'</details>'+
  '<h2>Le trajet des aliments</h2><p>Bouche → œsophage → estomac → intestin grêle → gros intestin → anus.</p><p>Appareil digestif = tube digestif + glandes digestives. Dans l’intestin grêle agissent le suc intestinal et le suc pancréatique.</p>'+
  '<table><thead><tr><th>Organe</th><th>Mécanique</th><th>Chimie et autres rôles</th></tr></thead><tbody>'+
  [['Bouche','Mastication','Salive'],['Œsophage','Progression','Transport'],['Estomac','Brassage','Suc gastrique'],['Intestin grêle','Contractions','Sucs digestifs et bile. Absorption des nutriments'],['Côlon','Contractions','Absorption d’eau, flore intestinale'],['Anus','Élimination','—']].map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table>'+
  d.cours.at(-1).items.map(x=>'<p>'+esc(x)+'</p>').join('');
}
// Dessins locaux associés aux entrées du lexique.
function vignetteES(mot){
  const fleur='<path d="M25 42V23M25 35L14 30" stroke="#367146"/><circle cx="25" cy="17" r="13" fill="#ee8227"/><circle cx="25" cy="17" r="6" fill="#ffdb59"/>';
  const crane='<path d="M15 38V32C-3 10 47 4 35 31L31 38Z" fill="ivory"/><circle cx="18" cy="24" r="3"/><circle cx="29" cy="24" r="3"/><path d="M19 33H28M23 31V36"/>';
  const vela='<rect x="19" y="19" width="11" height="24" fill="ivory"/><path d="M24 18Q15 16 26 3Q35 16 24 18" fill="orange"/>';
  const dibujos={
    'la foto':'<rect x="6" y="5" width="38" height="40" fill="white"/><circle cx="25" cy="17" r="7"/><path d="M12 37Q25 10 38 37Z"/>',
    'las flores':fleur.replace('#ee8227','#fb8696'),'las flores de cempasúchil':fleur,
    'el pan de muerto':'<path d="M4 35Q25 -8 46 35Q25 48 4 35" fill="#c67b35"/><path d="M10 31L35 17M14 17L39 31" stroke="#fff0b0" stroke-width="5"/><circle cx="25" cy="20" r="5" fill="#efb15f"/>',
    'la comida':'<path d="M4 24H46Q25 60 4 24M16 19Q9 15 16 7M26 19Q19 15 26 7M36 19Q29 15 36 7"/>',
    'el muerto':'<path d="M12 42V17A13 13 0 0 1 38 17V42ZM25 12V32M18 20H32"/>',
    'la vela':vela,'la calavera':crane,'el esqueleto':'<circle cx="25" cy="9" r="6"/><path d="M25 15V31L16 43M25 31L34 43M12 29L15 19H35L38 29M19 23H31M19 27H31"/>',
    'el altar':'<path d="M3 42V32H11V22H19V12H31V22H39V32H47V42Z" fill="#da607c"/><path d="M11 32H39M19 22H31" stroke="gold"/><circle cx="25" cy="8" r="5" fill="orange"/>',
    'el cementerio':'<path d="M3 43H47M10 42V19M4 25H16M26 42V7M18 15H34M41 42V25M36 31H46"/>',
    'el papel picado':'<path d="M1 8H49M3 9H23V32L13 40L3 32Z" fill="#bb3f85"/><path d="M27 9H47V32L37 40L27 32Z" fill="#21988a"/><path d="M13 17L18 23L13 29L8 23ZM37 17L42 23L37 29L32 23Z" fill="white"/>',
    'el Catrín':crane+'<path d="M6 15H43M14 14V3H35V14M16 41L32 47V41L16 47Z" fill="#433252"/>',
    'la Catrina':crane+'<ellipse cx="24" cy="13" rx="22" ry="5" fill="#be5589"/><circle cx="19" cy="9" r="6" fill="orange"/><circle cx="30" cy="8" r="6" fill="#e44b6f"/>'
  };
  const art=dibujos[mot.split(' / ')[0]];
  return art?'<svg aria-hidden="true" viewBox="0 0 50 50"><g stroke="#402e50" stroke-width="2" fill="#f3bf97">'+art+'</g></svg>':'';
}
function lexiqueES(root,groupes){
  const zone=root.querySelector('.mots');
  zone.innerHTML='<label>Groupe<select>'+groupes.map(g=>'<option>'+esc(g[0])+'</option>').join('')+'<option>Tous les groupes</option></select></label><label>Recherche<input type="search"></label><label>Rappel<select><option>Tout voir</option><option>Retrouver le français</option><option>Retrouver l’espagnol</option><option>Image → mot</option></select></label><div class="liste"></div>';
  const [groupe,sens]=zone.querySelectorAll('select'),rech=zone.querySelector('input'),liste=zone.querySelector('.liste');
  function afficher(){
    const n=sens.selectedIndex,group=groupes[groupe.selectedIndex];
    const mots=(group?[group]:groupes).flatMap(g=>g[2]).filter(x=>x.join(' ').toLowerCase().includes(rech.value.toLowerCase())&&(n!==3||vignetteES(x[0])));
    liste.innerHTML=(group?'<small>'+esc(group[1])+'</small>':'')+(n?melange(mots):mots).map(([es,fr])=>
      '<div class="paire">'+(n===2?'':vignetteES(es))+'<strong lang="es" '+(n>=2?'hidden':'')+'>'+esc(es)+'</strong><span '+(n===1||n===3?'hidden':'')+'>'+esc(fr)+'</span>'+(n?'<button class="voir">Vérifier</button>':'')+'<button class="oir" hidden>Écouter</button></div>').join('');
    audio();
  }
  function voix(){return VOIX&&speechSynthesis.getVoices().find(v=>v.localService&&/^es(-|$)/i.test(v.lang));}
  function audio(){const v=voix();root.querySelectorAll('.oir').forEach(b=>b.hidden=!v||b.parentNode.querySelector('[lang=es]').hidden);}
  root.addEventListener('click',ev=>{
    const b=ev.target;
    if(b.matches('.voir')){
      b.parentNode.querySelectorAll('strong,span').forEach(el=>el.hidden=false);
      b.remove();audio();
    }
    if(b.matches('.oir')&&voix()){
      stopVoix();
      const u=new SpeechSynthesisUtterance(b.parentNode.querySelector('[lang=es]').textContent);
      u.voice=voix();u.lang=u.voice.lang;u.rate=reglagesVoix().debit;speechSynthesis.speak(u);
    }
  });
  groupe.onchange=sens.onchange=rech.oninput=afficher;
  afficher();suivreVoixLocales(root,audio);
}
function ficheES(d){
  return d.cours.map((c,i)=>'<section><h2>'+esc(c.titre)+'</h2>'+c.items.map((t,j)=>'<p>'+(i===0&&!j||i===2?'<b lang="es">'+esc(t.split('. ')[0]+(i===2?'.':''))+'</b> <button class="oir" hidden>Écouter</button> '+esc(t.split('. ')[1]||''):esc(t))+'</p>').join('')+'</section>').join('')+
    '<details><summary>Avec mes mots · à l’oral ou à l’écrit</summary><label>Redis la phrase de la leçon. ¿Qué hay en el altar?<textarea></textarea></label><details><summary>Comparer avec un modèle</summary>'+esc(d.cours[0].items[0])+' En el altar hay flores y velas. D’autres réponses sont possibles.</details></details>';
}
function vueRentree(meta,d){
  const box=!meta,es=box||meta.matiere==='ESP',bilan=!box&&meta.id==='svt-c3-bilan';
  const id=box?'':meta.id;
  APP.innerHTML='<main class="lb-main rentree">'+enteteLearningB('retour',!es,es?'Espagnol':'SVT')+
    (box?'<h1>Voca Box · Espagnol</h1><a href="#dico-ESP">Mon dictionnaire</a>':
    '<h1>'+esc(d.titre)+'</h1><small>'+esc(quandInterro(meta.rentree.eval)?meta.rentree.consigne:'Révision')+'</small>'+
    '<p class="cle">'+d.essentiel+'</p><nav><a href="#q-'+id+'">'+(choisirBrouillonChapitre(id,true)?'Reprendre le test':'Je me teste direct')+'</a><a href="#cours-complet-'+id+'">Cours intégral</a></nav>'+
    (es?ficheES(d):bilan?ficheBilan():ficheDigestion(d)))+
    (es?'<h2>Vocabulaire</h2><p>Choisis un rappel pour te tester sans note. Dis ta réponse avant de la vérifier.</p><div class="mots"></div>':'')+
    (box?'':'<nav>'+(es?'<a href="#voca-ESP">Voca Box · Espagnol</a>':'')+'<a href="#e-'+id+'">Entraînement facultatif</a><a href="#revision-'+id+'">Cartes de révision</a></nav>')+'</main>';
  const root=APP.querySelector('.rentree');
  root.querySelector('[data-lb]').onclick=()=>go(box?'#m-ESP':retourChapitre(meta));
  brancherReglages();window.scrollTo(0,0);
  if(es)lexiqueES(root,groupesVocabBox(d));
  else{
    if(bilan)brancherBilan(root);
    else verifierRentree(root.querySelector('#organes'),digestionChamps);
    brancherAudioGlow(root,root.innerText);
  }
}
function ouvrirBoxES(){
  const fiches=MAN.fiches.filter(f=>f.matiere==='ESP');
  Promise.all(fiches.map(f=>charger(f.id))).then(ds=>{
    if(location.hash==='#voca-ESP')vueRentree(null,{vocab:ds.flatMap(d=>d.vocab||[[d.titre,'',d.lexique||[]]])});
  }).catch(()=>{if(location.hash==='#voca-ESP')APP.textContent='Vocabulaire indisponible. Reviens en arrière et réessaie.';});
}
