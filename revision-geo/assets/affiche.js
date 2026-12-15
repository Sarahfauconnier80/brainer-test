/* La fiche affiche. Une page de revision construite en composants, pas une image.
   Chaque bloc est un type reutilisable, decrit dans la cle "affiche" de la fiche.
   Les types servent toutes les matieres : une formule de maths, une conjugaison
   d'espagnol ou une frise d'histoire passent par les memes briques. */

var TONS_AFFICHE={violet:'aff-t-violet',bleu:'aff-t-bleu',vert:'aff-t-vert',
                  orange:'aff-t-orange',corail:'aff-t-corail'};

function blocAffiche(b,contenu){
  var ton=TONS_AFFICHE[b.ton]||'aff-t-violet';
  return '<section class="aff-bloc '+ton+(b.long?' aff-long':'')+'">'
    +(b.titre?'<h2>'+(b.ico?'<span class="ico" aria-hidden="true">'+b.ico+'</span>':'')+esc(b.titre)+'</h2>':'')
    +contenu+'</section>';
}

var RENDU_AFFICHE={
  /* l'idee cle : une phrase, et l'image mentale qui va avec */
  cle:function(b){
    return blocAffiche(b,'<p class="aff-cle">'+b.texte+'</p>'
      +(b.astuce?'<p class="aff-astuce"><b>Astuce mémoire :</b> '+b.astuce+'</p>':''));
  },
  /* une formule : des pastilles separees par des plus */
  formule:function(b){
    var f='<div class="aff-formule">'+(b.elements||[]).map(function(x,i){
      return (i?'<i aria-hidden="true">+</i>':'')+'<span>'+x+'</span>';
    }).join('')+'</div>';
    return blocAffiche(b,f
      +(b.note?'<p class="aff-note">'+b.note+'</p>':'')
      +(b.exemple?'<p class="aff-note"><b>Exemple :</b> '+b.exemple+'</p>':''));
  },
  /* un tableau de correspondances : conjugaison, unites, symboles */
  table:function(b){
    return blocAffiche(b,'<table class="aff-tbl"><tbody>'+(b.lignes||[]).map(function(l){
      /* tableau de mémorisation (règle du 15 décembre) : à retenir à gauche en gras,
         explication à droite en normal, sans flèche entre les deux */
      if(b.memo)return '<tr><td class="retenir">'+l[0]+'</td><td class="explique">'+l[1]+'</td></tr>';
      return '<tr><td>'+l[0]+'</td><td class="fleche" aria-hidden="true">→</td><td>'+l[1]+'</td></tr>';
    }).join('')+'</tbody></table>'+(b.note?'<p class="aff-note">'+b.note+'</p>':''));
  },
  /* une liste a pictos : quand l'utiliser, les etapes d'une methode */
  liste:function(b){
    return blocAffiche(b,'<ul class="aff-ico">'+(b.items||[]).map(function(i){
      return '<li><span aria-hidden="true">'+(i[0]||'•')+'</span><span>'+i[1]+'</span></li>';
    }).join('')+'</ul>');
  },
  /* des etiquettes : les mots qui mettent la puce a l'oreille */
  mots:function(b){
    return blocAffiche(b,'<div class="aff-mots">'+(b.mots||[]).map(function(m){
      return '<span>'+m+'</span>';
    }).join('')+'</div>');
  },
  /* une transformation : la forme de depart devient la forme d'arrivee */
  transfo:function(b){
    return blocAffiche(b,'<div class="aff-trans">'+(b.lignes||[]).map(function(l){
      return '<div><b>'+l[0]+'</b><i aria-hidden="true">→</i><b>'+l[1]+'</b>'
        +(l[2]?'<em>'+l[2]+'</em>':'')+'</div>';
    }).join('')+'</div>');
  },
  /* des exemples : la phrase, et sa traduction qu'on devoile */
  exemples:function(b){
    return blocAffiche(b,'<ul class="aff-ex">'+(b.items||[]).map(function(x,i){
      var cache=x[1]?'<button type="button" data-aff-voir="'+i+'" aria-expanded="false">Traduire</button>'
        +'<span class="rep" hidden>'+x[1]+'</span>':'';
      return '<li><span class="phrase">'+x[0]+'</span>'+cache+'</li>';
    }).join('')+'</ul>');
  },
  /* les erreurs frequentes : la faute, puis la forme juste, masquee */
  attention:function(b){
    return blocAffiche(b,'<div class="aff-faux">'+(b.paires||[]).map(function(p,i){
      return '<div><span class="non">'+p[0]+'</span>'
        +'<button type="button" data-aff-juste="'+i+'" aria-expanded="false">La bonne forme ?</button>'
        +'<span class="oui" hidden>'+p[1]+'</span></div>';
    }).join('')+'</div>');
  },
  /* l'essentiel a retenir, en fin de fiche */
  retenir:function(b){
    return blocAffiche(b,'<ul class="aff-retenir">'+(b.points||[]).map(function(p){
      return '<li>'+p+'</li>';
    }).join('')+'</ul>');
  }
};

/* --- Le decoupage en pages ---------------------------------------------
   Chaque fiche peut dire elle-meme ou couper, avec "page" sur ses blocs.
   Quand elle ne le dit pas, on calcule : on estime le poids de chaque bloc
   en nombre de lignes, et on remplit une page jusqu'a ce qu'elle soit pleine.
   Une page qui n'est pas encore a moitie pleine accepte un bloc de trop :
   mieux vaut une page un peu dense qu'un ecran avec trois lignes dessus. */
var PLEINE=14, MOITIE=9;

function poidsBloc(b){
  switch(b.type){
    case 'cle':      return 3+(b.astuce?2:0);
    case 'formule':  return 3+(b.note?1:0)+(b.exemple?1:0);
    case 'table':    return 1+(b.lignes||[]).length+(b.note?1:0);
    case 'liste':    return 1+1.4*(b.items||[]).length;
    case 'mots':     return 2;
    case 'transfo':  return 1+1.6*(b.lignes||[]).length;
    case 'exemples': return 1+2*(b.items||[]).length;
    case 'attention':return 1+2.5*(b.paires||[]).length;
    case 'retenir':  return 1+1.5*(b.points||[]).length;
    default:         return 4;
  }
}
function pagesAffiche(a){
  var blocs=a.blocs||[], titres=a.pages||[], pages=[];
  if(blocs.some(function(b){return b.page;})){
    blocs.forEach(function(b){
      var i=(b.page||1)-1;
      (pages[i]=pages[i]||{titre:titres[i]||'',blocs:[]}).blocs.push(b);
    });
    return pages.filter(Boolean);
  }
  var courante=null, poids=0;
  blocs.forEach(function(b){
    var pb=poidsBloc(b);
    if(!courante||(poids+pb>PLEINE&&poids>=MOITIE)){
      courante={titre:titres[pages.length]||'',blocs:[]};pages.push(courante);poids=0;
    }
    courante.blocs.push(b);poids+=pb;
  });
  return pages;
}

/* --- La fiche affiche fabriquee depuis les donnees du chapitre -----------
   Une fiche sans cle "affiche" ecrite a la main recoit une affiche construite
   avec ce qu'elle contient deja : l'essentiel, le reflexe, les mots, les reperes,
   les astuces et les pieges. Rien n'est invente : chaque bloc reprend le texte
   du chapitre. Une affiche ecrite a la main reste prioritaire. */
var AFFICHES_AUTO=new WeakMap();
function afficheDe(d){
  if(!d)return null;
  if(d.affiche)return d.affiche;
  if(AFFICHES_AUTO.has(d))return AFFICHES_AUTO.get(d);
  var sections=[], nom=[];
  function section(titre,blocs){blocs=blocs.filter(Boolean);if(blocs.length){sections.push(blocs);nom.push(titre);}}
  function paires(l){return (l||[]).filter(function(x){return Array.isArray(x)&&x.length>=2&&typeof x[1]==='string';}).map(function(x){return [x[0],x[1]];});}
  section('L’essentiel',[
    d.essentiel?{type:'cle',ton:'violet',titre:'Idée clé',ico:'💡',texte:d.essentiel}:null,
    paires(d.reflexe).length?{type:'liste',ton:'bleu',titre:'Le réflexe',ico:'⚡',
      items:paires(d.reflexe).map(function(x){return ['→',x[0]+' : '+x[1]];})}:null
  ]);
  var mots=paires(d.lexique);
  (d.vocab||[]).forEach(function(g){if(Array.isArray(g)&&Array.isArray(g[2]))mots=mots.concat(paires(g[2]).slice(0,6));});
  mots=mots.slice(0,21);
  for(var m=0;m<mots.length;m+=7)section('Les mots',[{type:'table',memo:true,ton:'vert',titre:m?'Les mots à connaître (suite)':'Les mots à connaître',ico:'📝',lignes:mots.slice(m,m+7)}]);
  section('Les repères',(d.reperes||[]).map(function(r){
    if(!Array.isArray(r))return null;
    /* un repère est « catégorie : valeur » ; la valeur est ce qu'on retient, elle passe à gauche */
    if(Array.isArray(r[1]))return {type:'table',memo:true,ton:'bleu',titre:r[0],ico:'📌',lignes:paires(r[1]).map(function(x){return [x[1],x[0]];}),note:r[2]||''};
    return {type:'liste',ton:'bleu',titre:r[0],ico:'📌',items:[['•',String(r[1]||'')]].concat(r[2]?[['💬',r[2]]]:[])};
  }));
  section('Pour ne pas se tromper',[
    paires(d.memos).length?{type:'liste',ton:'orange',titre:'Astuces mémoire',ico:'🧠',
      items:paires(d.memos).map(function(x){return ['💡','<b>'+x[0]+'</b> : '+x[1]];})}:null,
    (d.pieges||[]).length?{type:'liste',ton:'corail',titre:'Attention !',ico:'⚠️',
      items:d.pieges.filter(function(x){return typeof x==='string';}).map(function(x){return ['⚠️',x];})}:null
  ]);
  var blocs=[], pages=[];
  sections.forEach(function(sec,i){
    pagesAffiche({blocs:sec}).forEach(function(pg){
      pages.push(nom[i]);
      pg.blocs.forEach(function(b){b.page=pages.length;if(b.type!=='cle')b.long=true;blocs.push(b);});
    });
  });
  var a=blocs.length?{titre:esc(d.titre),sous:d.sous||'',pages:pages,blocs:blocs,auto:true}:null;
  AFFICHES_AUTO.set(d,a);
  return a;
}

function htmlAffiche(d){
  var a=afficheDe(d)||{}, pages=pagesAffiche(a);
  var nav=pages.length>1?'<nav class="aff-nav aff-noprint">'
      +'<button type="button" data-aff-page="-1" aria-label="Page précédente">\u2039</button>'
      +'<span class="aff-points"><em id="affOu">1 / '+pages.length
          +(pages[0].titre?' \u00b7 '+esc(pages[0].titre):'')+'</em><span>'
          +pages.map(function(pg,i){return '<i'+(i?'':' class="on"')+'></i>';}).join('')+'</span></span>'
      +'<button type="button" data-aff-page="1" aria-label="Page suivante">\u203a</button></nav>':'';
  var h='<div class="aff"><header class="aff-tete"><h1>'+(a.titre||esc(d.titre))+'</h1>'
    +(a.sous?'<p>'+esc(a.sous)+'</p>':'')+'</header>'
    +nav+'<div class="aff-pages" id="affPages">';
  pages.forEach(function(pg,i){
    h+='<section class="aff-page" aria-label="Page '+(i+1)+' sur '+pages.length+'">'
      +(pg.titre?'<h3>'+esc(pg.titre)+'</h3>':'')
      +pg.blocs.map(function(b){return (RENDU_AFFICHE[b.type]||RENDU_AFFICHE.liste)(b);}).join('')
      +(i===pages.length-1&&a.pied?'<p class="aff-pied">'+a.pied+'</p>':'')
      /* les deux boutons vivent sur la derniere page : sous chaque ecran ils
         mangeraient cent pixels de lecon pour rien. */
      +(i===pages.length-1?'<div class="aff-fin aff-noprint">'
          +bLearning('Je me teste \u2192','test')
          +bLearning('Les fiches détaillées','cours','secondary')
          +bLearning('J\u2019imprime ma fiche','imprimer','quiet')+'</div>':'')
      +'</section>';
  });
  h+='</div>';

  /* la fiche est la porte d'entree du chapitre : le test et le rappel restent a un appui */
  h+='<div class="aff-actions aff-noprint">'+bLearning('Je me teste \u2192','test')
    +bLearning('Je consolide','rappel','secondary')+'</div>';
  return h+'</div>';
}

/* Les reponses masquees. Un appui devoile, un deuxieme remasque : l'enfant
   peut se retester autant de fois qu'il veut sans rouvrir la fiche. */
function brancherPages(zone,d){
  /* Une page a la fois. La bande qui defilait sur le cote se decalait sur iPhone
     (pages a moitie visibles) : on montre maintenant une seule page, on change
     avec les fleches du haut ou d'un glissement du doigt. */
  var bande=zone.querySelector('#affPages'); if(!bande)return;
  var pages=[].slice.call(bande.children), ou=zone.querySelector('#affOu'),
      points=zone.querySelectorAll('.aff-points i'),
      fleches=zone.querySelectorAll('[data-aff-page]'),
      titres=(afficheDe(d)&&afficheDe(d).pages)||[], actuelle=0;
  bande.classList.add('aff-une');
  function montrer(i,remonter){
    var avant=actuelle;
    actuelle=Math.max(0,Math.min(pages.length-1,i));
    marquer();
    if(remonter&&avant!==actuelle){
      var nav=zone.querySelector('.aff-nav')||bande, haut=nav.getBoundingClientRect().top;
      if(haut<0)window.scrollBy({top:haut-8});
    }
  }
  function marquer(){
    pages.forEach(function(p,i){p.classList.toggle('on',i===actuelle);p.setAttribute('aria-hidden',String(i!==actuelle));});
    points.forEach(function(p,i){p.className=i===actuelle?'on':i<actuelle?'fait':'';});
    if(ou)ou.textContent=(actuelle+1)+' / '+pages.length
      +(titres[actuelle]?' · '+titres[actuelle]:'');
    fleches.forEach(function(b){
      var pas=Number(b.dataset.affPage);
      b.disabled=(pas<0&&actuelle===0)||(pas>0&&actuelle===pages.length-1);
    });
  }
  fleches.forEach(function(b){b.onclick=function(){montrer(actuelle+Number(b.dataset.affPage),true);};});
  /* glisser le doigt : seulement un vrai geste horizontal, pas un defilement vertical */
  var x0=null,y0=null;
  bande.addEventListener('touchstart',function(e){var t=e.touches[0];x0=t.clientX;y0=t.clientY;},{passive:true});
  bande.addEventListener('touchend',function(e){
    if(x0===null)return;
    var t=e.changedTouches[0], dx=t.clientX-x0, dy=t.clientY-y0; x0=null;
    if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)montrer(actuelle+(dx<0?1:-1),true);
  },{passive:true});
  zone.onkeydown=function(e){
    if(e.key==='ArrowRight')montrer(actuelle+1,true);
    else if(e.key==='ArrowLeft')montrer(actuelle-1,true);
  };
  marquer();
}

function brancherAffiche(zone){
  zone.querySelectorAll('[data-aff-voir],[data-aff-juste]').forEach(function(b){
    b.onclick=function(){
      var rep=b.nextElementSibling, ouvert=b.getAttribute('aria-expanded')==='true';
      rep.hidden=ouvert;
      b.setAttribute('aria-expanded',String(!ouvert));
      if(b.hasAttribute('data-aff-juste'))b.textContent=ouvert?'La bonne forme ?':'Masquer';
      else b.textContent=ouvert?'Traduire':'Masquer';
    };
  });
}

function vueAffiche(meta,d){
  stopVoix();
  var francais=!{ANG:1,ESP:1}[meta.matiere];
  var h=enteteLearningB('retour',francais,titreRevisionSemaine(meta))
    +htmlAffiche(d);
  APP.innerHTML='<main class="lb-main">'+h+'</main>';
  window.scrollTo(0,0);
  brancherReglages();
  brancherAffiche(APP);
  brancherPages(APP,d);
  var actions={retour:function(){go(retourChapitre(meta));},test:function(){go('#q-'+meta.id);},
    rappel:function(){go('#rappel-'+meta.id);},cours:function(){go('#revision-'+meta.id);},
    imprimer:function(){window.print();}};
  APP.querySelectorAll('[data-lb]').forEach(function(b){
    b.onclick=function(){var a=actions[b.dataset.lb];if(a)a();};
  });
  if(francais)brancherAudioGlow(APP,txt(htmlAffiche(d)).replace(/\s+/g,' '));
}
