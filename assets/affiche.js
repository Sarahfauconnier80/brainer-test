/* La fiche affiche. Une page de revision construite en composants, pas une image.
   Chaque bloc est un type reutilisable, decrit dans la cle "affiche" de la fiche.
   Les types servent toutes les matieres : une formule de maths, une conjugaison
   d'espagnol ou une frise d'histoire passent par les memes briques. */

var TONS_AFFICHE={violet:'aff-t-violet',bleu:'aff-t-bleu',vert:'aff-t-vert',
                  orange:'aff-t-orange',corail:'aff-t-corail'};

function blocAffiche(b,contenu){
  var ton=TONS_AFFICHE[b.ton]||'aff-t-violet';
  return '<section class="aff-bloc '+ton+'">'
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
      return '<tr><td>'+l[0]+'</td><td class="fleche" aria-hidden="true">→</td><td>'+l[1]+'</td></tr>';
    }).join('')+'</tbody></table>');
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
      return '<li>'+x[0]+cache+'</li>';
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
    case 'table':    return 1+(b.lignes||[]).length;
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

function htmlAffiche(d){
  var a=d.affiche||{}, pages=pagesAffiche(a);
  var h='<div class="aff"><header class="aff-tete"><h1>'+(a.titre||esc(d.titre))+'</h1>'
    +(a.sous?'<p>'+esc(a.sous)+'</p>':'')+'</header>'
    +'<div class="aff-pages" id="affPages">';
  pages.forEach(function(pg,i){
    h+='<section class="aff-page" aria-label="Page '+(i+1)+' sur '+pages.length+'">'
      +(pg.titre?'<h3>'+esc(pg.titre)+'</h3>':'')
      +pg.blocs.map(function(b){return (RENDU_AFFICHE[b.type]||RENDU_AFFICHE.liste)(b);}).join('')
      +(i===pages.length-1&&a.pied?'<p class="aff-pied">'+a.pied+'</p>':'')
      /* les deux boutons vivent sur la derniere page : sous chaque ecran ils
         mangeraient cent pixels de lecon pour rien. */
      +(i===pages.length-1?'<div class="aff-fin aff-noprint">'
          +bLearning('Je me teste \u2192','test')
          +bLearning('J\u2019imprime ma fiche','imprimer','quiet')+'</div>':'')
      +'</section>';
  });
  h+='</div>';
  if(pages.length>1){
    h+='<nav class="aff-nav aff-noprint">'
      +'<button type="button" data-aff-page="-1" aria-label="Page précédente">\u2039</button>'
      +'<span class="aff-points"><em id="affOu">Page 1 sur '+pages.length
          +(pages[0].titre?' \u00b7 '+esc(pages[0].titre):'')+'</em><span>'
          +pages.map(function(pg,i){return '<i'+(i?'':' class="on"')+'></i>';}).join('')+'</span></span>'
      +'<button type="button" data-aff-page="1" aria-label="Page suivante">\u203a</button></nav>';
  }
  return h+'</div>';
}

/* Les reponses masquees. Un appui devoile, un deuxieme remasque : l'enfant
   peut se retester autant de fois qu'il veut sans rouvrir la fiche. */
function brancherPages(zone,d){
  var bande=zone.querySelector('#affPages'); if(!bande)return;
  var pages=[].slice.call(bande.children), ou=zone.querySelector('#affOu'),
      points=zone.querySelectorAll('.aff-points i'),
      fleches=zone.querySelectorAll('[data-aff-page]'),
      titres=(d.affiche&&d.affiche.pages)||[], actuelle=0;
  function montrer(i){
    actuelle=Math.max(0,Math.min(pages.length-1,i));
    bande.scrollTo({left:pages[actuelle].offsetLeft-bande.offsetLeft,behavior:'smooth'});
    marquer();
  }
  function marquer(){
    points.forEach(function(p,i){p.className=i===actuelle?'on':'';});
    if(ou)ou.textContent='Page '+(actuelle+1)+' sur '+pages.length
      +(titres[actuelle]?' \u00b7 '+titres[actuelle]:'');
    fleches.forEach(function(b){
      var pas=Number(b.dataset.affPage);
      b.disabled=(pas<0&&actuelle===0)||(pas>0&&actuelle===pages.length-1);
    });
  }
  fleches.forEach(function(b){b.onclick=function(){montrer(actuelle+Number(b.dataset.affPage));};});
  /* le doigt fait foi : on suit le defilement plutot que de le contrarier */
  var attente;
  bande.onscroll=function(){
    clearTimeout(attente);
    attente=setTimeout(function(){
      var pos=bande.scrollLeft+bande.clientWidth/2, trouve=0;
      pages.forEach(function(p,i){if(p.offsetLeft-bande.offsetLeft<=pos)trouve=i;});
      if(trouve!==actuelle){actuelle=trouve;marquer();}
    },90);
  };
  zone.onkeydown=function(e){
    if(e.key==='ArrowRight')montrer(actuelle+1);
    else if(e.key==='ArrowLeft')montrer(actuelle-1);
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
  var actions={retour:function(){go('#f-'+meta.id);},test:function(){go('#q-'+meta.id);},
    imprimer:function(){window.print();}};
  APP.querySelectorAll('[data-lb]').forEach(function(b){
    b.onclick=function(){var a=actions[b.dataset.lb];if(a)a();};
  });
  if(francais)brancherAudioGlow(APP,txt(htmlAffiche(d)).replace(/\s+/g,' '));
}
