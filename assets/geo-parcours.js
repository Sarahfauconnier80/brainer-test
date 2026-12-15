/* Pilote Géographie (15 décembre 2026) : un chapitre complet, pas une fiche isolée.
   Je découvre → Je mémorise → Je m'entraîne → Je me teste → Je consolide → Je révise.
   Chaque étape est accessible directement, sans parcours imposé.

   Ce qui est repris :
   - la fiche graphique de Codex (apercu-geo/, commit 1e5537a) : en-tête illustré,
     encadrés à pastille, surlignage Stabilo réservé à l'essentiel, graphique de
     population mesuré depuis zéro, rappel actif à réponses masquées ;
   - le moteur existant pour tout le reste : quiz, seconde tentative et indices en
     entraînement, test autonome, bilan, correction des erreurs (reprise), jeton,
     étoiles, rappels espacés et fiches « Je révise ». Rien n'est simulé.
   Règle des tableaux de mémorisation : ce qu'on retient à gauche en gras, ce qui
   explique à droite en normal. */
var PILOTE_GEO='geo-c1';
var ETAPES_GEO=[
  ['decouvre','Je découvre','#f-'],
  ['memorise','Je mémorise','#memo-'],
  ['entraine','Je m’entraîne','#entrainement-'],
  ['teste','Je me teste','#q-'],
  ['consolide','Je consolide','#rappel-'],
  ['revise','Je révise','#revision-']
];
function estPiloteGeo(id){return id===PILOTE_GEO;}

/* --- briques graphiques reprises de apercu-geo/composants/socle.js --- */
function escGeo(s){
  return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});
}
/* ==texte== devient un surlignage Stabilo ; <b> et <i> du cours d'origine sont gardés */
function stabiloGeo(s){
  return escGeo(String(s||'').replace(/<br\s*\/?>/gi,' ').replace(/<\/?b>/g,'**').replace(/<\/?i>/g,'__'))
    .replace(/==([^=]+)==/g,'<mark class="b-stabilo">$1</mark>')
    .replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>')
    .replace(/__([^_]+)__/g,'<i>$1</i>');
}
function carteGeo(titre,couleur,corps){
  return '<section class="b-bloc"><h2 class="b-pastille b-'+couleur+'">'+escGeo(titre)+'</h2><div class="b-corps">'+corps+'</div></section>';
}
/* tableau de mémorisation : [à retenir, explication] */
function tableauMemoGeo(lignes,cacheable){
  return '<table class="geo-memo'+(cacheable?' geo-cacheable':'')+'"><tbody>'+lignes.map(function(l){
    return '<tr><td class="retenir"><span>'+stabiloGeo(l[0])+'</span>'
      +(cacheable?'<button type="button" class="geo-voir" aria-label="Voir la réponse">voir</button>':'')
      +'</td><td class="explique">'+stabiloGeo(l[1])+'</td></tr>';
  }).join('')+'</tbody></table>';
}
/* un repère est « catégorie : valeur » ; la valeur est ce qu'on retient */
function lignesRepere(r){return (r[1]||[]).map(function(x){return [x[1],x[0]];});}
function repereGeo(r,cacheable){
  return carteGeo(r[0],'bleu',tableauMemoGeo(lignesRepere(r),cacheable)+(r[2]?'<p class="geo-note">'+stabiloGeo(r[2])+'</p>':''));
}
function graphiqueGeo(r){
  var lignes=r[1], valeurs=lignes.map(function(x){return Number(String(x[1]).split(' ')[0].replace(',','.'));});
  var max=Math.max.apply(null,valeurs);
  return carteGeo(r[0],'bleu','<p class="unite">En milliards d’habitants</p><ol class="graphique">'
    +lignes.map(function(x,i){
      return '<li><span>'+escGeo(x[0])+'</span><span class="geo-jauge" aria-hidden="true"><i style="width:'+(valeurs[i]/max*100)+'%"></i></span>'
        +'<b aria-label="'+escGeo(x[1])+'">'+valeurs[i]+'</b></li>';
    }).join('')+'</ol>'+(r[2]?'<p class="geo-note">'+stabiloGeo(r[2])+'</p>':''));
}
function masquableGeo(titre,items){
  return carteGeo(titre,'violet','<ul class="b-masquable">'+items.map(function(it){
    return '<li><button type="button" class="b-devoiler" aria-expanded="false">'+stabiloGeo(it[0])
      +'<span class="b-oeil" aria-hidden="true">voir</span></button><p class="b-reponse" hidden>'+stabiloGeo(it[1])+'</p></li>';
  }).join('')+'</ul>');
}
function brancherMasquableGeo(racine){
  racine.querySelectorAll('.b-devoiler').forEach(function(b){
    b.onclick=function(){
      var p=b.nextElementSibling, ouvert=!p.hidden;
      p.hidden=ouvert;b.setAttribute('aria-expanded',String(!ouvert));
      b.querySelector('.b-oeil').textContent=ouvert?'voir':'cacher';
    };
  });
}
function suiteGeo(meta,etape){
  var i=ETAPES_GEO.findIndex(function(e){return e[0]===etape;}), s=ETAPES_GEO[i+1];
  return s?'<a class="geo-suite" href="'+s[2]+meta.id+'">Étape suivante · '+s[1]+' →</a>':'';
}

/* --- la barre d'étapes, posée en tête de chaque écran du chapitre --- */
function etapeGeoDepuisHash(h){
  for(var i=0;i<ETAPES_GEO.length;i++)if(h===ETAPES_GEO[i][2]+PILOTE_GEO)return ETAPES_GEO[i][0];
  if(/^#reprendre-quiz-/.test(h)&&SESSION&&SESSION.meta&&SESSION.meta.id===PILOTE_GEO)return SESSION.autonome?'teste':'entraine';
  return '';
}
function barreEtapesGeo(courante){
  var meta=MAN.fiches.find(function(f){return f.id===PILOTE_GEO;});
  return '<nav class="geo-etapes" aria-label="Étapes du chapitre"><a class="geo-retour" href="'+escGeo(retourChapitre(meta))+'">← Géographie</a><ol>'
    +ETAPES_GEO.map(function(e,i){
      return '<li><a href="'+e[2]+PILOTE_GEO+'"'+(e[0]===courante?' aria-current="step"':'')+'><span aria-hidden="true">'+(i+1)+'</span>'+e[1]+'</a></li>';
    }).join('')+'</ol></nav>';
}
function poserBarreEtapesGeo(){
  if(typeof MAN==='undefined'||!MAN||!MAN.fiches)return;
  var etape=etapeGeoDepuisHash(location.hash), premier=APP.firstElementChild;
  if(!etape||!premier||premier.classList.contains('geo-etapes'))return;
  /* au démarrage, le manifeste n'est pas encore chargé : la barre viendra au rendu suivant */
  if(!MAN.fiches.some(function(f){return f.id===PILOTE_GEO;}))return;
  /* pendant un test autonome, la barre reste : quitter garde le brouillon et la reprise */
  APP.insertAdjacentHTML('afterbegin',barreEtapesGeo(etape));
}
if(typeof MutationObserver!=='undefined'&&document.getElementById('app'))new MutationObserver(poserBarreEtapesGeo).observe(document.getElementById('app'),{childList:true});

/* --- Je découvre : la fiche graphique --- */
function vueDecouvreGeo(meta,d){
  stopVoix();
  var monde=d.reperes[0], chine=[d.reperes[2],d.reperes[3]];
  var lexique=(d.lexique||[]).map(function(x){return [x[0],x[1]];});
  var h='<main class="geo-pilote">'
    +'<section class="b-entete"><div class="b-entete-txt"><h1>'+stabiloGeo(d.titre)+'</h1><p class="b-sous">'+stabiloGeo(d.sous)+'</p></div>'
    +'<img class="b-entete-img" src="apercu-geo/illustrations/cartoon-ville.webp" alt="" width="97" height="97" onerror="this.remove()"></section>'
    +'<div class="geo-pages" role="tablist" aria-label="Pages de la fiche">'
    +'<button type="button" role="tab" id="geoTabMonde" aria-controls="geoMonde" aria-selected="true">1 · Le monde</button>'
    +'<button type="button" role="tab" id="geoTabChine" aria-controls="geoChine" aria-selected="false">2 · La Chine</button></div>'
    +(VOIX?'<div class="geo-audio"><button type="button" class="geo-ecouter">🔊 Écouter l’essentiel</button></div>':'')
    +'<section class="geo-page" id="geoMonde" role="tabpanel" aria-labelledby="geoTabMonde"><h2>La population mondiale</h2>'
    +carteGeo('L’essentiel','orange','<p>'+stabiloGeo(String(d.essentiel).replace('augmente','==augmente=='))+'</p>')
    +graphiqueGeo(monde)
    +carteGeo('Mots-clés','bleu',tableauMemoGeo(lexique.slice(0,3)))
    +'<button type="button" class="geo-suite geo-vers-chine">Page suivante · La Chine →</button></section>'
    +'<section class="geo-page" id="geoChine" role="tabpanel" aria-labelledby="geoTabChine" hidden><h2>La Chine</h2>'
    +repereGeo(chine[0])+repereGeo(chine[1])
    +masquableGeo('Rappel actif',chine[1][1])
    +'<button type="button" class="geo-suite geo-vers-monde">← Le monde</button></section>'
    +'<details class="integral"><summary>Cours intégral</summary>'
    +carteGeo('Lexique','bleu',tableauMemoGeo(lexique))
    +d.reperes.map(function(r){return repereGeo(r);}).join('')
    +(d.cours||[]).map(function(c){return carteGeo(c.titre,'vert','<ul class="cours">'+(c.items||[]).map(function(i){return '<li>'+stabiloGeo(i)+'</li>';}).join('')+'</ul>');}).join('')
    +carteGeo('Pièges','orange','<ul class="cours">'+(d.pieges||[]).map(function(i){return '<li>'+stabiloGeo(i)+'</li>';}).join('')+'</ul>')
    +(d.extras||[]).map(function(c){return carteGeo(c.titre,'bleu','<ul class="cours">'+(c.items||[]).map(function(i){return '<li>'+stabiloGeo(i)+'</li>';}).join('')+'</ul>');}).join('')
    +carteGeo('Mémos','violet',tableauMemoGeo(d.memos||[]))
    +'</details>'
    +suiteGeo(meta,'decouvre')+'</main>';
  APP.innerHTML=h;
  window.scrollTo(0,0);
  brancherMasquableGeo(APP);
  var onglets=[APP.querySelector('#geoTabMonde'),APP.querySelector('#geoTabChine')];
  function page(i){
    stopVoix();
    onglets.forEach(function(o,j){
      o.setAttribute('aria-selected',String(i===j));
      APP.querySelector('#'+o.getAttribute('aria-controls')).hidden=i!==j;
    });
  }
  onglets[0].onclick=function(){page(0);};onglets[1].onclick=function(){page(1);};
  APP.querySelector('.geo-vers-chine').onclick=function(){page(1);onglets[1].focus();onglets[1].scrollIntoView({block:'start'});};
  APP.querySelector('.geo-vers-monde').onclick=function(){page(0);onglets[0].focus();};
  var ecouter=APP.querySelector('.geo-ecouter');
  if(ecouter)ecouter.onclick=function(){
    var chineOuverte=onglets[1].getAttribute('aria-selected')==='true';
    dire(chineOuverte?chine[1][2]:d.essentiel,ecouter,'fr-FR');
  };
}

/* --- Je mémorise : tableaux à colonne de gauche masquable, rappel actif --- */
function vueMemoriseGeo(meta,d){
  stopVoix();
  var lexique=(d.lexique||[]).map(function(x){return [x[0],x[1]];});
  var h='<main class="geo-pilote"><h1 class="geo-titre-etape">Je mémorise</h1>'
    +'<p class="geo-consigne">Lis la colonne de droite, retrouve la réponse de gauche, puis vérifie.</p>'
    +'<button type="button" class="geo-bascule" aria-pressed="false">Cacher les réponses</button>'
    +carteGeo('Les mots à connaître','bleu',tableauMemoGeo(lexique,true))
    +d.reperes.slice(1).map(function(r){return repereGeo(r,true);}).join('')
    +carteGeo('Astuces mémoire','violet',tableauMemoGeo(d.memos||[],true))
    +masquableGeo('Je me pose la question',lignesRepere(d.reperes[0]).map(function(l){return ['Population mondiale en '+l[1]+' ?',l[0]];}))
    +suiteGeo(meta,'memorise')+'</main>';
  APP.innerHTML=h;
  window.scrollTo(0,0);
  brancherMasquableGeo(APP);
  var bascule=APP.querySelector('.geo-bascule');
  bascule.onclick=function(){
    var cache=bascule.getAttribute('aria-pressed')!=='true';
    bascule.setAttribute('aria-pressed',String(cache));
    bascule.textContent=cache?'Montrer toutes les réponses':'Cacher les réponses';
    APP.querySelectorAll('.geo-cacheable tr').forEach(function(tr){tr.classList.toggle('geo-cache',cache);});
  };
  APP.querySelectorAll('.geo-voir').forEach(function(b){
    b.onclick=function(){b.closest('tr').classList.remove('geo-cache');};
  });
}

/* --- Je m'entraîne : le quiz du chapitre avec seconde tentative et indices --- */
function vueEntrainementGeo(id){
  stopVoix();
  var brouillon=choisirBrouillonChapitre(id,false);
  if(brouillon){reprendreQuiz(brouillon.session.id);return;}
  var meta=MAN.fiches.find(function(f){return f.id===id;});
  if(!meta)return go('');
  APP.innerHTML='<p>Préparation…</p>';
  var route=location.hash;
  charger(id).then(function(d){
    if(location.hash!==route)return;
    var items=d.qcm.map(function(q,i){return {fid:id,d:d,qi:i,meta:meta};});
    lancer({titre:'Je m’entraîne · '+d.titre,items:selectionQuiz(items,d,lire()),mode:'chapitre',meta:meta,d:d,entrainement:true});
  }).catch(function(){if(location.hash===route)go(retourChapitre(meta));});
}

/* En test autonome, la correction attend le bilan : on retire les marques juste/faux
   et l'explication affichées par le correcteur commun. */
function masquerCorrectionGeo(cq){
  cq.querySelectorAll('.juste,.faux').forEach(function(x){x.classList.remove('juste','faux');});
  cq.querySelectorAll('.sd-quiz-correct').forEach(function(x){x.remove();});
  cq.classList.remove('ok','ko');
  var ex=cq.querySelector('.expl');
  if(ex){ex.className='expl geo-enregistre';ex.innerHTML='<b>Réponse enregistrée.</b> La correction t’attend à la fin du test.';}
}
