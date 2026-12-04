var GRAMMAIRE_5E=[
  {
    id:'be',titre:'BE',usage:'Âge, caractère, nationalité',exemple:'I <mark>am</mark> 12 years old.',
    picto:'profil',regles:[
      ['Affirmer','<mark>I am</mark> · <mark>he / she / it is</mark> · <mark>you / we / they are</mark>'],
      ['Nier','I <mark>am not</mark> (I’m not). She <mark>isn’t</mark> English.'],
      ['Interroger','<mark>Is</mark> she English? → Yes, she <mark>is</mark>. / No, she <mark>isn’t</mark>.']
    ],aide:'Pour une question avec BE, place am, is ou are avant le sujet.'
  },
  {
    id:'have',titre:'HAVE',usage:'Possession, traits physiques',exemple:'She <mark>has</mark> blue eyes.',
    picto:'cartes',regles:[
      ['Affirmer','I / you / we / they <mark>have</mark> · he / she / it <mark>has</mark>'],
      ['Nier','She <mark>doesn’t have</mark> freckles.'],
      ['Interroger','<mark>Does</mark> she <mark>have</mark> freckles? → Yes, she <mark>does</mark>. / No, she <mark>doesn’t</mark>.']
    ],aide:'Utilise HAVE pour ce qu’on a, comme des yeux bleus. Utilise BE pour un adjectif : She is tall.'
  },
  {
    id:'there',titre:'THERE IS / ARE',usage:'Ce qui se trouve dans un lieu',exemple:'<mark>There are</mark> two windows.',
    picto:'scene',regles:[
      ['Affirmer','<mark>There is</mark> a cat. · <mark>There is</mark> some water. · <mark>There are</mark> three cats.'],
      ['Nier','There <mark>isn’t</mark> a TV. · There <mark>aren’t</mark> three books.'],
      ['Interroger','<mark>Are there</mark> two windows? → Yes, there <mark>are</mark>. / No, there <mark>aren’t</mark>.']
    ],aide:'Regarde le nom juste après. Au singulier ou pour un nom indénombrable comme water, choisis is. Au pluriel, choisis are.'
  },
  {
    id:'present',titre:'Présent simple',usage:'Habitudes et faits généraux',exemple:'She <mark>plays</mark> every Monday.',
    picto:'graphique',regles:[
      ['Affirmer','I <mark>play</mark> · she <mark>plays</mark> · he <mark>watches</mark> · she <mark>studies</mark>'],
      ['Nier','I <mark>don’t play</mark>. · She <mark>doesn’t play</mark>.'],
      ['Interroger','<mark>Does</mark> she <mark>play</mark>? → Yes, she <mark>does</mark>. / No, she <mark>doesn’t</mark>.']
    ],aide:'Après do, does, don’t ou doesn’t, garde la base du verbe : play, have, study.'
  }
];
function grammairePremium(){
  return '<section class="sd-grammar sd-grammar-map" aria-labelledby="sdGrammarMap"><h2 id="sdGrammarMap">Carte mentale</h2>'
    +'<div class="sd-grammar-tree"><strong class="sd-grammar-root">Grammaire de 5e</strong>'
    +GRAMMAIRE_5E.map(function(b,i){
      return '<button type="button" class="sd-grammar-branch sd-grammar-'+b.id+'" data-grammaire="'+i+'">'
        +'<svg viewBox="0 0 28 28" aria-hidden="true"><path d="'+TRACES_CHAPITRES[b.picto]+'"/></svg>'
        +'<strong>'+b.titre+'</strong><span>'+b.usage+'</span><span lang="en">'+b.exemple+'</span></button>';
    }).join('')+'</div><button type="button" class="sd-back" id="sdMindDetail">Fiche détaillée ↓</button></section>'
    +'<section class="sd-grammar sd-grammar-rules"><h2>Les 4 règles</h2>'
    +GRAMMAIRE_5E.map(function(b){
      return '<details class="sd-grammar-'+b.id+'" id="sd-grammar-'+b.id+'"><summary>'+b.titre+'</summary>'
        +'<p>'+b.usage+'</p><dl>'+b.regles.map(function(r){
          return '<div><dt>'+r[0]+'</dt><dd lang="en">'+r[1]+'</dd></div>';
        }).join('')+'</dl><p>'+b.aide+'</p>'
        +'<button type="button" class="sd-back" data-glow-audio hidden>🔊 Écouter</button></details>';
    }).join('')
    +'<details><summary>Pièges et mots de liaison</summary>'
    +'<ul><li>Âge : <span lang="en">I <mark>am</mark> 12.</span></li>'
    +'<li>Après <span lang="en">does</span> : <span lang="en">Does she <mark>like</mark> pizza?</span></li>'
    +'<li><span lang="en"><mark>and</mark></span> ajoute · <span lang="en"><mark>but</mark></span> oppose · <span lang="en"><mark>because</mark></span> donne la raison.</li></ul>'
    +'<p lang="en">I like football, <mark>but</mark> I prefer tennis.</p></details>'
    +'<details><summary>Mini-défi</summary><p lang="en">Does she ___ blue eyes?</p>'
    +'<div class="sd-grammar-answers"><button type="button" class="sd-back" data-grammar-answer="yes" lang="en">have</button>'
    +'<button type="button" class="sd-back" data-grammar-answer="no" lang="en">has</button></div>'
    +'<p role="status"></p><details><summary>Je bloque</summary><p>Après <span lang="en">does</span>, le verbe reprend sa forme de base.</p></details></details>'
    +'</section><h2 id="sdFicheDetail" tabindex="-1">Fiche détaillée</h2>';
}
function brancherGrammairePremium(){
  APP.querySelectorAll('[data-grammaire]').forEach(function(b){
    b.onclick=function(){
      var cle=GRAMMAIRE_5E[Number(b.dataset.grammaire)].id;
      var cible=document.getElementById('sd-grammar-'+cle);
      cible.open=true;
      cible.querySelector('summary').focus();
      cible.scrollIntoView({block:'start'});
    };
  });
  GRAMMAIRE_5E.forEach(function(b){
    var bloc=document.getElementById('sd-grammar-'+b.id);
    brancherAudioGlow(bloc,b.usage+'. '+b.aide);
    bloc.addEventListener('toggle',function(){if(!bloc.open&&bloc.querySelector('[data-actif="1"]'))stopVoix();});
  });
  APP.querySelectorAll('[data-grammar-answer]').forEach(function(b){
    b.onclick=function(){
      var statut=b.closest('details').querySelector('[role=status]');
      statut.textContent=b.dataset.grammarAnswer==='yes'?encouragementFlow('bon'):encouragementFlow('essai');
    };
  });
}

function imageChapitreAnglais(id){
  if(!['ang-vocabbox','ang-c1','ang-c2','ang-c3','ang-c4'].includes(id))return pictoChapitre(id);
  return '<img class="sd-learning-art" src="assets/learning-anglais/'+id+'.svg" width="100" height="84" alt="">';
}
