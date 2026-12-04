var ESPACES_GLOW=[
  {id:'mood',titre:'Mon mood',picto:'mood'},
  {id:'pepites',titre:'Mes pépites',picto:'pepites'},
  {id:'pouvoirs',titre:'Mes super-pouvoirs',picto:'pouvoirs',questions:[
    'Quand as-tu fait preuve de patience ?','Quelle idée as-tu osé essayer ?','De quoi as-tu été curieux aujourd’hui ?'
  ]},
  {id:'bulle',titre:'Ma bulle',picto:'bulle'},
  {id:'energie',titre:'Mon énergie',picto:'energie'},
  {id:'victoires',titre:'Mes victoires',picto:'victoires',questions:[
    'Qu’est-ce qui est un peu plus facile ?','Quel petit pas as-tu fait ?','Quel essai mérite d’être retenu ?'
  ]}
];

function imageGlow(espace){
  return '<img src="assets/stardust-art/'+espace.picto+'.webp" width="160" height="160" alt="">';
}
function vueGlow(id){
  stopVoix();
  var espace=ESPACES_GLOW.find(function(e){return e.id===id;});
  if(!espace){
    APP.innerHTML='<main class="sd-glow"><a class="sd-back" href="#">← Accueil</a><h1>Mon Glow</h1>'
      +'<p class="sd-glow-signature">Fais grandir ta lumière</p><div class="sd-glow-grid">'
      +ESPACES_GLOW.map(function(e){
        return '<a href="#glow-'+e.id+'">'+imageGlow(e)+'<strong>'+esc(e.titre)+'</strong></a>';
      }).join('')+'</div></main>';
    window.scrollTo(0,0);
    return;
  }
  var contenu;
  if(espace.id==='bulle'){vueBulle(espace);return;}
  if(espace.id==='pepites'){
    vuePepites(espace);
    return;
  }
  if(espace.id==='mood'){
    contenu='<p>Comment tu te sens ?</p><div class="sd-glow-choices">'
      +['Plutôt bien','Mitigé','Difficile'].map(function(m,i){
        return '<button type="button" class="sd-back" aria-pressed="false" data-mood="'+i+'">'+m+'</button>';
      }).join('')+'</div><p class="sd-glow-status" role="status"></p>';
  }else if(espace.questions){
    contenu='<p id="sdGlowQuestion">'+espace.questions[0]+'</p>'
      +'<button type="button" class="sd-back" id="sdGlowSuivant">Autre idée</button>';
  }else{
    contenu='<p>'+'Bouge comme tu veux, assis ou debout.'+'</p>'
      +'<button type="button" class="sd-back" id="sdGlowPause">Démarrer · 30 s</button>'
      +'<p class="sd-glow-status" role="status"></p>';
  }
  APP.innerHTML='<main class="sd-glow"><a class="sd-back" href="#glow">← Mon Glow</a>'
    +'<div class="sd-glow-activity">'+imageGlow(espace)+'<h1>'+esc(espace.titre)+'</h1>'+contenu+'</div></main>';
  window.scrollTo(0,0);
  var statut=APP.querySelector('[role=status]');
  APP.querySelectorAll('[data-mood]').forEach(function(b){
    b.onclick=function(){
      APP.querySelectorAll('[data-mood]').forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});
      statut.textContent=['Prends ce moment pour toi.','Prends ton temps.','Tu peux faire une pause.'][Number(b.dataset.mood)];
    };
  });
  var suivant=document.getElementById('sdGlowSuivant');
  if(suivant){
    var i=0;
    suivant.onclick=function(){
      i=(i+1)%espace.questions.length;
      document.getElementById('sdGlowQuestion').textContent=espace.questions[i];
    };
  }
  var pause=document.getElementById('sdGlowPause');
  if(pause)brancherPauseGlow(pause,statut);
}
function brancherPauseGlow(bouton,statut){
  var minuterie, fin;
  function arreter(){
    clearInterval(minuterie);
    if(VOIX)speechSynthesis.cancel();
    minuterie=null;
    bouton.textContent='Démarrer · 30 s';
  }
  bouton.onclick=function(){
    if(minuterie){
      arreter();
      statut.textContent='Pause terminée.';
      return;
    }
    fin=performance.now()+30000;
    bouton.textContent='Arrêter';
    statut.textContent='C’est parti, à ton rythme.';
    minuterie=setInterval(function(){
      if(!bouton.isConnected){arreter();return;}
      if(performance.now()<fin)return;
      arreter();
      statut.textContent=encouragementFlow('pause');
    },250);
  };
}

var PICTOS_PEPITES=[['sourire','☺','Un sourire'],['entraide','♥','Un geste gentil'],['idee','✦','Une découverte'],['pause','☁','Un moment calme']];

function vuePepites(espace,iso){
  iso=datePlanning(iso)&&iso<=jour()?iso:jour();
  var cle=CLE()+':pepites';
  var journal={};
  try{
    var memorise=JSON.parse(localStorage.getItem(cle));
    if(memorise&&typeof memorise==='object'&&!Array.isArray(memorise))journal=memorise;
  }catch(e){}
  var souvenir=journal[iso]||{};
  var dates=Object.keys(journal).filter(function(d){return datePlanning(d)&&d<=jour();}).sort().reverse();
  APP.innerHTML='<main class="sd-glow"><a class="sd-back" href="#glow">← Mon Glow</a>'
    +'<div class="sd-glow-activity">'+imageGlow(espace)+'<h1>Mes pépites</h1>'
    +'<p>Quel petit moment veux-tu garder ?</p>'
    +'<form class="sd-pepites-form" aria-describedby="sdPepitesConfidentialite">'
    +'<label>Date <input name="date" type="date" value="'+iso+'" max="'+jour()+'"></label>'
    +'<fieldset><legend>Un picto, si tu veux</legend><div class="sd-glow-choices">'
    +PICTOS_PEPITES.map(function(o){
      return '<label class="sd-pepite-choice"><input type="radio" name="picto" value="'+o[0]+'"'
        +(souvenir.picto===o[0]?' checked':'')+'><span aria-hidden="true">'+o[1]+'</span><span class="sd-visually-hidden">'+o[2]+'</span></label>';
    }).join('')
    +'</div></fieldset><label>Quelques mots (facultatif)<textarea name="note" maxlength="160" rows="2"></textarea></label>'
    +'<p id="sdPepitesConfidentialite">Tes notes restent ici. Quelqu’un qui ouvre ton profil peut les lire. Tu peux utiliser le micro de ton clavier s’il est disponible.</p>'
    +'<div class="sd-glow-choices"><button type="submit" class="sd-back">Enregistrer</button>'
    +(journal[iso]?'<button type="button" class="sd-back" id="sdGlowEffacer">Supprimer cette pépite</button>':'')
    +'</div><p class="sd-glow-status" role="status"></p></form>'
    +(dates.length?'<h2>Mes souvenirs</h2><ul class="sd-pepites-dates">'+dates.map(function(d){
      return '<li><button type="button" class="sd-back" data-pepite-date="'+d+'"'
        +(d===iso?' aria-current="date"':'')+'>'+dateCourtePlanning(d)+'</button></li>';
    }).join('')+'</ul>':'')
    +'</div></main>';
  var formulaire=APP.querySelector('form'), champs=formulaire.elements, statut=formulaire.querySelector('[role=status]');
  champs.note.value=typeof souvenir.note==='string'?souvenir.note:'';
  champs.date.onchange=function(){if(datePlanning(this.value))vuePepites(espace,this.value);};
  function enregistrer(message,copie){
    try{
      if(Object.keys(copie).length)localStorage.setItem(cle,JSON.stringify(copie));
      else localStorage.removeItem(cle);
      vuePepites(espace,iso);
      APP.querySelector('[role=status]').textContent=message;
    }catch(e){if(statut.isConnected)statut.textContent='Impossible d’enregistrer sur cet appareil.';}
  }
  formulaire.onsubmit=function(e){
    e.preventDefault();
    var note=champs.note.value.trim(), picto=champs.picto.value;
    if(!note&&!picto){statut.textContent='Choisis un picto ou écris quelques mots.';return;}
    var copie=Object.assign({},journal);
    copie[iso]={picto:picto,note:note};
    enregistrer('Pépite enregistrée.',copie);
  };
  var effacer=document.getElementById('sdGlowEffacer');
  if(effacer)effacer.onclick=function(){
    var copie=Object.assign({},journal);
    delete copie[iso];
    enregistrer('Pépite supprimée.',copie);
  };
  APP.querySelectorAll('[data-pepite-date]').forEach(function(b){
    b.onclick=function(){vuePepites(espace,b.dataset.pepiteDate);};
  });
}

var ACTIVITES_BULLE=[
  {titre:'Je respire',secondes:60,consigne:'Inspire puis expire doucement, à ton rythme.'},
  {titre:'Je relâche la pression',secondes:120,consigne:'Relâche les épaules, les mains et la mâchoire, une zone à la fois.'},
  {titre:'Mon voyage intérieur',secondes:180,consigne:'Imagine un endroit agréable. Pense à un détail qui te plaît.'},
  {titre:'Mon instant calme',secondes:120,consigne:'Écoute les sons autour de toi. Tu peux garder les yeux ouverts.'}
];
function vueBulle(espace){
  APP.innerHTML='<main class="sd-glow"><a class="sd-back" href="#glow">← Mon Glow</a>'
    +'<div class="sd-glow-activity"><div class="sd-orbe" aria-hidden="true"></div><h1>'+espace.titre+'</h1>'
    +'<div class="sd-bulle-choices">'+ACTIVITES_BULLE.map(function(a,i){
      return '<button type="button" class="sd-back" data-bulle="'+i+'">'+a.titre+' · '+a.secondes/60+' min</button>';
    }).join('')+'</div><div class="sd-bulle-session"></div></div></main>';
  window.scrollTo(0,0);
  APP.querySelectorAll('[data-bulle]').forEach(function(b){
    b.onclick=function(){ouvrirActiviteBulle(ACTIVITES_BULLE[Number(b.dataset.bulle)]);};
  });
}
function ouvrirActiviteBulle(activite){
  var panneau=APP.querySelector('.sd-bulle-session'), orbe=APP.querySelector('.sd-orbe');
  if(typeof panneau.arreter==='function')panneau.arreter();
  panneau.innerHTML='<h2>'+activite.titre+'</h2><p>'+activite.consigne+'</p>'
    +'<p class="sd-bulle-chrono"></p><p class="sd-glow-status" role="status"></p><div class="sd-glow-choices">'
    +'<button type="button" class="sd-back" id="sdBulleStart">Démarrer</button></div>';
  var bouton=panneau.querySelector('#sdBulleStart'), chrono=panneau.querySelector('.sd-bulle-chrono');
  var statut=panneau.querySelector('[role=status]'), minuterie, fin;
  function afficher(secondes){
    chrono.textContent=Math.floor(secondes/60)+':'+String(secondes%60).padStart(2,'0');
  }
  panneau.arreter=function(){
    clearInterval(minuterie);
    if(VOIX)speechSynthesis.cancel();
    minuterie=null;
    orbe.classList.remove('en-cours');
    bouton.textContent='Démarrer';
  };
  afficher(activite.secondes);
  bouton.onclick=function(){
    if(minuterie){
      panneau.arreter();afficher(activite.secondes);statut.textContent='Pause terminée.';return;
    }
    fin=performance.now()+activite.secondes*1000;
    statut.textContent='';
    bouton.textContent='Arrêter';
    orbe.classList.add('en-cours');
    minuterie=setInterval(function(){
      if(!panneau.isConnected){panneau.arreter();return;}
      var reste=Math.max(0,Math.ceil((fin-performance.now())/1000));
      afficher(reste);
      if(!reste){panneau.arreter();statut.textContent=encouragementFlow('pause');}
    },250);
  };
  if(VOIX){
    var voix=speechSynthesis.getVoices().find(function(v){return v.localService&&v.lang.toLowerCase().startsWith('fr');});
    if(voix){
      panneau.querySelector('.sd-glow-choices').insertAdjacentHTML('beforeend','<button class="sd-back" type="button" id="sdBulleLire">Écouter</button>');
      var audio=panneau.querySelector('#sdBulleLire');
      audio.onclick=function(){
        speechSynthesis.cancel();
        var message=new SpeechSynthesisUtterance(activite.consigne);
        message.voice=voix;
        message.rate=.85;
        speechSynthesis.speak(message);
      };
    }
  }
  bouton.focus();
}
