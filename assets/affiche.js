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
      var cache=x[1]?'<button type="button" data-aff-voir="'+i+'" aria-expanded="false">Je vérifie</button>'
        +'<span class="rep" hidden>'+x[1]+'</span>':'';
      return '<li>'+x[0]+cache+'</li>';
    }).join('')+'</ul>');
  },
  /* les erreurs frequentes : la faute, puis la forme juste, masquee */
  attention:function(b){
    return blocAffiche(b,'<div class="aff-faux">'+(b.paires||[]).map(function(p,i){
      return '<div><span class="non">'+p[0]+'</span>'
        +'<button type="button" data-aff-juste="'+i+'" aria-expanded="false">Et la bonne forme ?</button>'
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

function htmlAffiche(d){
  var a=d.affiche||{};
  var h='<div class="aff"><header class="aff-tete"><h1>'+(a.titre||esc(d.titre))+'</h1>'
    +(a.sous?'<p>'+esc(a.sous)+'</p>':'')+'</header>';
  var duo=[];
  (a.blocs||[]).forEach(function(b){
    var rendu=(RENDU_AFFICHE[b.type]||RENDU_AFFICHE.liste)(b);
    /* deux blocs marques « cote » se posent l'un a cote de l'autre sur grand ecran */
    if(b.cote){duo.push(rendu); if(duo.length===2){h+='<div class="aff-duo">'+duo.join('')+'</div>';duo=[];}}
    else{ if(duo.length){h+='<div class="aff-duo">'+duo.join('')+'</div>';duo=[];} h+=rendu; }
  });
  if(duo.length)h+='<div class="aff-duo">'+duo.join('')+'</div>';
  if(a.pied)h+='<p class="aff-pied">'+a.pied+'</p>';
  return h+'</div>';
}

/* Les reponses masquees. Un appui devoile, un deuxieme remasque : l'enfant
   peut se retester autant de fois qu'il veut sans rouvrir la fiche. */
function brancherAffiche(zone){
  zone.querySelectorAll('[data-aff-voir],[data-aff-juste]').forEach(function(b){
    b.onclick=function(){
      var rep=b.nextElementSibling, ouvert=b.getAttribute('aria-expanded')==='true';
      rep.hidden=ouvert;
      b.setAttribute('aria-expanded',String(!ouvert));
      if(b.hasAttribute('data-aff-juste'))b.textContent=ouvert?'Et la bonne forme ?':'Je masque';
      else b.textContent=ouvert?'Je vérifie':'Je masque';
    };
  });
}

function vueAffiche(meta,d){
  stopVoix();
  var francais=!{ANG:1,ESP:1}[meta.matiere];
  var h=enteteLearningB('retour',francais,titreRevisionSemaine(meta))
    +htmlAffiche(d)
    +'<div class="aff-noprint">'
    +bLearning('Je me teste →','test')
    +bLearning('J’imprime ma fiche','imprimer','quiet')
    +'</div>';
  APP.innerHTML='<main class="lb-main">'+h+'</main>';
  window.scrollTo(0,0);
  brancherReglages();
  brancherAffiche(APP);
  var actions={retour:function(){go('#f-'+meta.id);},test:function(){go('#q-'+meta.id);},
    imprimer:function(){window.print();}};
  APP.querySelectorAll('[data-lb]').forEach(function(b){
    b.onclick=function(){var a=actions[b.dataset.lb];if(a)a();};
  });
  if(francais)brancherAudioGlow(APP,txt(htmlAffiche(d)).replace(/\s+/g,' '));
}
