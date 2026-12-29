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
function dessinBilan(mode,values=[]){
  const complet=mode===0, partiel=mode===1;
  function texte(x,y,s){return '<text x="'+x+'" y="'+y+'">'+esc(s)+'</text>';}
  const labels=bilanChamps.map((c,i)=>complet||partiel&&[0,1,5].includes(i)?c[1]:values[i]||'…');
  const rouge=labels[1].startsWith('Rouge'),vide=labels[1]==='…';
  function fleche(x,i){
    if(labels[i]==='…')return texte(x,114,'?');
    return '<path transform="translate('+x+' 110) scale(1 '+(labels[i].startsWith('↓')?1:-1)+')" d="M0 -21V20 M-8 12L0 21L8 12" stroke="#382f50" stroke-width="4" fill="none"/>';
  }
  return '<svg viewBox="0 0 310 255" role="img" aria-label="'+labels.map(esc).join(', ')+'">'+
    '<rect x="3" y="27" width="304" height="225" rx="33" fill="#fbe5df" stroke="#aa554e" stroke-width="2"/>'+
    '<path d="M10 72H155" stroke="'+(vide?'#756c80':rouge?'#ba2c40':'#28559f')+'" stroke-width="24"/>'+
    '<path d="M155 72H300" stroke="'+(vide?'#756c80':rouge?'#28559f':'#ba2c40')+'" stroke-width="24"/>'+
    texte(155,19,labels[0])+texte(155,48,complet||partiel?'Cellule musculaire':'…')+
    '<g fill="white">'+texte(155,77,vide?'→':'Sang entrant  →  Sang sortant')+'</g>'+
    fleche(78,2)+fleche(232,3)+texte(78,149,labels[2]==='…'?'…':'Glucose + O₂')+texte(232,149,labels[3]==='…'?'…':'CO₂ + déchets')+
    '<rect x="12" y="160" width="286" height="32" fill="#fff" rx="9"/>'+texte(155,181,labels[4])+
    '<g fill="#a24b09">'+texte(110,213,'★')+texte(200,213,'★')+'</g>'+texte(155,239,labels[5])+'</svg>';
}
function ficheBilan(){
  return '<h2>Schéma-bilan</h2><div class="modes">'+['Complet','Partiel','Muet','Reconstruire'].map(t=>'<button>'+t+'</button>').join('')+'</div><div id="dessin"></div>'+
    '<details><summary>Sur papier · ma grille</summary>Refais le schéma sans modèle, puis compare avec le dessin complet.'+
    bilanChamps.map(c=>'<label><input type="checkbox"> '+c[0]+' · '+c[1]+'</label>').join('')+'</details>'+
    '<details><summary>Complément facultatif · expérience</summary><p id="experience"></p><a href="#f-svt-c3">Besoins du muscle</a> · <a href="#f-svt-methode">Méthode expérimentale</a></details>';
}
function brancherBilan(root){
  const zone=root.querySelector('#dessin'),buttons=root.querySelectorAll('.modes button');
  buttons.forEach((b,i)=>b.onclick=()=>{
    buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    zone.innerHTML=dessinBilan(i)+(i===0?'<p><b>Légende</b> · Rouge à gauche, bleu à droite selon le code du cours. Le sang reste rouge. Il apporte glucose et O₂ ↓ et emporte CO₂ et déchets ↑. Il reste du glucose et de l’O₂ à la sortie, en quantités réduites. La cellule transforme le glucose et le dioxygène en CO₂ et en eau. Les étoiles indiquent l’énergie libérée, dont une partie en chaleur.</p><aside><b>Autres déchets de l’organisme</b> · L’urée est éliminée dans les urines. Elle ne vient pas directement de cette réaction.</aside>':i===3?atelierRentree(bilanChamps):'<p>Complète sur papier, puis retrouve le modèle avec « Complet ».</p>');
    if(i===3){
      verifierRentree(zone,bilanChamps);
      zone.onchange=()=>{zone.querySelector('svg').outerHTML=dessinBilan(i,Array.from(zone.querySelectorAll('select'),s=>s.value));};
    }
  });
  buttons[0].click();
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
