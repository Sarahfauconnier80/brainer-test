var FICHES_THEATRE=[
  {
    titre:'Comment se construit une pièce ?',
    image:'plateau',
    alt:'Des comédiens sur le plateau, face aux sièges des spectateurs.',
    chaine:['Pièce','Actes','Scènes','Répliques'],
    definitions:[
      ['Acte et scène','Un acte est une grande partie de la pièce. Une scène est généralement une subdivision de l’acte. Dans le théâtre classique, elle change souvent quand un personnage entre ou sort.'],
      ['Intrigue','Suite des événements de l’histoire. L’exposition présente la situation de départ. Le dénouement résout l’intrigue.'],
      ['Coup de théâtre','Événement inattendu qui change brusquement le cours de l’action.']
    ],
    exemple:'Scène inventée. Deux amis cherchent une clé. À la fin, une voisine la rapporte : c’est le dénouement.'
  },{
    titre:'Qui parle et qui entend ?',
    image:'aparte',
    alt:'Un comédien se tourne vers la salle pendant que son partenaire regarde ailleurs.',
    chaine:['Nom du personnage','Réplique à dire','Didascalie à jouer'],
    definitions:[
      ['Réplique et tirade','Une réplique est une prise de parole. Une tirade est une longue réplique.'],
      ['Monologue et aparté','Dans un monologue, un personnage parle seul, le plus souvent à lui-même. L’aparté est entendu du public et censé rester inaudible aux autres personnages.'],
      ['Didascalie','Indication écrite sur le jeu, le décor ou les déplacements, généralement non prononcée.'],
      ['Double énonciation','Le personnage parle dans la fiction. En même temps, ses paroles renseignent le public.']
    ],
    exemple:'Scène inventée. Lina (à voix basse) : « La clé est dans ma poche. » L’indication entre parenthèses se joue. Si Lina parle pour que la salle l’entende mais pas son partenaire, c’est un aparté.'
  },{
    titre:'Qu’est-ce qui fait rire ?',
    image:'valises',
    alt:'Deux comédiens se trompent de valise en prenant chacun celle de l’autre.',
    definitions:[
      ['Geste','Le rire vient d’un mouvement, d’une mimique ou d’un jeu physique. Exemple : un personnage salue, perd son chapeau et le rattrape du pied.'],
      ['Mots','Le rire vient de la façon de parler ou de jouer avec les mots. Exemple : « On prend la porte ? Elle est trop lourde ! »'],
      ['Situation','Le rire vient des circonstances et de leur enchaînement. Exemple : deux personnages échangent leurs valises sans s’en apercevoir. Un quiproquo, un hasard ou la présence d’un personnage caché peuvent créer cet effet.'],
      ['Caractère','Le rire vient d’un trait de personnalité mis en relief. Exemple : une personne si méfiante qu’elle verrouille sa boîte à biscuits.'],
      ['Répétition','Le rire vient du retour d’un geste, d’une phrase ou d’une situation. Exemple : chaque fois qu’une porte s’ouvre, le personnage annonce « C’est moi ! », même quand personne n’entre.']
    ],
    exemple:'Plusieurs formes peuvent coexister. Pour répondre, indique ce qui déclenche surtout le rire dans la scène.'
  },{
    titre:'Qui transforme le texte en spectacle ?',
    image:'plateau',
    alt:'Vue de la salle vers le plateau où se joue la pièce.',
    chaine:['Dramaturge : écrit','Metteur en scène : dirige','Troupe : joue','Spectateurs : regardent'],
    definitions:[
      ['Plateau et coulisses','La scène désigne aussi le plateau où jouent les comédiens. Les coulisses restent hors de la vue du public.'],
      ['Décor et accessoire','Le décor figure le lieu. Un accessoire est un objet utilisé en scène.'],
      ['Comédie et tragédie','La comédie cherche souvent à faire rire et se termine fréquemment de façon heureuse. La tragédie présente un conflit grave et mène souvent à une issue malheureuse.']
    ],
    exemple:'Scène inventée. Une table installée pour représenter la cuisine fait partie du décor. La clé que Lina prend sur la table est un accessoire.'
  }
];

var RAPPELS_THEATRE=[
  {sources:[0,1,6,7,19],question:'Que nous apprend l’exposition ?',choix:['La situation de départ','Le résultat final','Les entrées en coulisses'],correct:[0],indice:['Pense au début de la pièce.','On y découvre les personnages et le problème.'],explication:'L’exposition donne les éléments nécessaires pour comprendre la situation de départ.'},
  {sources:[2,3,4,5,8,9],question:'Le public entend Lina, mais son partenaire fait comme s’il ne l’entendait pas. Quel est le procédé ?',choix:['Une tirade','Un aparté','Une didascalie'],correct:[1],indice:['Qui est censé entendre les mots ?','C’est une parole, pas une indication écrite.'],explication:'L’aparté est adressé au public ou prononcé pour soi, hors de l’écoute des autres personnages.'},
  {sources:[12,14],question:'Deux personnages arrivent chacun avec la valise de l’autre et l’ignorent. Quel comique domine ?',choix:['De situation','De mots','De caractère'],correct:[0],indice:['Qu’est-ce qui rend la scène drôle ?','Observe les circonstances plutôt que les paroles.'],explication:'L’échange involontaire crée une situation comique.'},
  {sources:[10,11,13,14],question:'À chaque bruit, le personnage sursaute. Quel comique repose sur le retour du même sursaut ?',choix:['De caractère','De mots','De répétition'],correct:[2],indice:['Le sursaut est un geste. Que souligne la question ?','Regarde ce qui revient plusieurs fois.'],explication:'Le geste est drôle, et son retour crée aussi un effet de répétition.'},
  {sources:[15,16,17,18],question:'Qui décide où le comédien se place sur le plateau ?',choix:['Le dramaturge dans tous les cas','Le spectateur','Le metteur en scène'],correct:[2],indice:['On est pendant les répétitions.','Cherche la personne qui organise le jeu sur le plateau.'],explication:'Le metteur en scène dirige le jeu et organise les déplacements.'}
];

function vueFichesLearning(meta,partie,parcours){
  stopVoix();
  var index=0, flashVu=false, rappel=0;
  var profil=lire();
  var rappels=parcours.rappels.slice().sort(function(a,b){
    function priorite(ex){
      return Math.min.apply(null,ex.sources.map(function(qi){return prioriteQ(niveauQ(profil,meta.id,qi));}));
    }
    return priorite(a)-priorite(b);
  }).slice(0,3);
  function afficher(){
    var cours=partie==='cours';
    var carte=parcours.fiches[index];
    var h=enteteLearningB('retour',cours,parcours.titre);
    var actions={retour:function(){go('#f-'+meta.id);},test:function(){go('#q-'+meta.id);}};
    if(cours){
      h+=progressionLearningB(index+1,parcours.fiches.length)+'<h1>'+esc(carte.titre)+'</h1>'
        +(carte.diagramme?carte.diagramme():'<img class="lb-theatre-image" src="assets/learning-theatre/'+carte.image+'.webp" width="260" height="140" alt="'+esc(carte.alt)+'">');
      if(carte.chaine)h+=panneauLearningB('essential','À retenir','<ol class="lb-theatre-flow">'+carte.chaine.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ol>');
      h+='<section class="panel definition lb-theatre-definitions" aria-label="Définitions">'+carte.definitions.map(function(row){
        return '<div><h2>'+esc(row[0])+'</h2><p>'+esc(row[1])+'</p></div>';
      }).join('')+'</section>'
        +panneauLearningB('example','En scène','<p>'+esc(carte.exemple)+'</p>')
        +bLearning(index===parcours.fiches.length-1?'Je me teste':'Fiche suivante',index===parcours.fiches.length-1?'test':'suite')
        +(index?bLearning('Fiche précédente','precedente','quiet'):'')
        +'<a href="#cours-complet-'+meta.id+'">Cours détaillé et ressources</a>';
      actions.suite=function(){
        function avancer(){index++;afficher();}
        if(index!==0||flashVu){avancer();return;}
        miniatureFlashLearningB(parcours.rappels[0],function(){flashVu=true;avancer();});
      };
      actions.precedente=function(){index--;afficher();};
    }else{
      h+='<h1>Je consolide</h1>'+progressionLearningB(Math.min(rappel+1,rappels.length),rappels.length);
      if(rappel===rappels.length)h+=panneauLearningB('memory','Rappel terminé','<p>Tu peux revoir les fiches ou reprendre le test à ton rythme.</p>')
        +bLearning('Retour au chapitre','retour');
      else h+='<section class="sd-learning panel memory"><h2>Rappel actif</h2><div id="lbTheatreActivite"></div></section>';
    }
    APP.innerHTML='<main class="lb-main">'+h+'</main>';
    window.scrollTo(0,0);
    brancherReglages();
    APP.querySelectorAll('[data-lb]').forEach(function(b){b.onclick=actions[b.dataset.lb];});
    if(cours){
      brancherAudioGlow(APP,[carte.titre].concat(carte.definitions.map(function(x){return x.join('. ');}),carte.exemple).join('. '));
    }else if(rappel<rappels.length){
      var zone=document.getElementById('lbTheatreActivite'), ex=rappels[rappel], tentative={};
      var suivant=document.createElement('button');
      suivant.type='button';suivant.className='primary';suivant.hidden=true;
      suivant.onclick=function(){rappel++;afficher();};
      var options={aide:true,choix:function(){},reponse:function(bon){
        suivant.hidden=false;
        suivant.textContent=bon?(rappel+1===rappels.length?'Terminer':'Rappel suivant'):'Passer';
      }};
      zone.innerHTML=activiteLearning(ex,tentative,options);
      brancherActiviteLearning(zone,ex,tentative,options);
      zone.appendChild(suivant);
    }
  }
  afficher();
}

var PARCOURS_FICHES_LEARNING={'fr-theatre':{titre:'Français · Théâtre',fiches:FICHES_THEATRE,rappels:RAPPELS_THEATRE}};
