var CHAPITRES_SEMAINE=['math-fractions','math-c3','math-symetrie','fr-theatre','ang-christmas'];
function estRevisionSemaine(id){return CHAPITRES_SEMAINE.includes(id);}
function titreRevisionSemaine(meta){return nomMat(meta.matiere)+(estRevisionSemaine(meta.id)?' · 5e':'');}

function ideesRevisionSemaine(id){
  return {
    'math-fractions':['Même nombre de parts égales : compare les parts prises.','Simplifier : même division en haut et en bas.'],
    'math-c3':['Un nombre premier possède exactement deux diviseurs positifs.','1 n’est pas premier ; 2 est le seul nombre premier pair.'],
    'math-symetrie':['O est le milieu du segment qui relie un point et son image.','Pense à un demi-tour autour de O.'],
    'ang-christmas':['Canada : décembre en hiver. Australia : décembre en été.','CAN + base verbale : We can swim. We can’t swim. Can you swim?']
  }[id];
}
function estLearningBChapitre(id){
  return id!==PILOTE_LEARNING&&id!=='ang-c4'&&MAN.fiches.some(function(f){return f.id===id;});
}
/* Une consigne de devoir n'est pas une leçon. « Pour vendredi, finir l'exercice 1
   p. 51 » n'apprend rien : si on la met dans « À retenir », l'enfant ouvre sa
   révision et ne trouve aucun cours. On la reconnaît et on l'écarte. */
function estConsigneDevoir(t){
  return /^\s*(pour\s+(le\s+)?(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|demain)|devoir|travail\s+à\s+faire|à\s+faire\s+pour)\b/i.test(t)
      || /(exercice|ex\.)\s*\d|p\.\s*\d|page\s*\d|manuel|workbook|cahier/i.test(t);
}
function lignesCourtes(liste,combien){
  var out=[];
  (liste||[]).forEach(function(x){
    if(out.length>=combien)return;
    var t=txt(String(x)).replace(/\s+/g,' ').trim();
    if(!t||t.length<12||estConsigneDevoir(t))return;
    if(t.length>150)t=t.slice(0,147).replace(/\s+\S*$/,'')+'…';
    out.push(t);
  });
  return out;
}
/* Ce que l'enfant doit retenir, pris dans la fiche elle-même, dans cet ordre :
   les repères rédigés à la main, puis les repères du chapitre, puis les mémos,
   puis les phrases du cours. L'essentiel ne sert qu'en dernier recours, et
   jamais quand c'est une consigne de devoir. Aucune fiche ne peut plus s'ouvrir
   sur une page vide. */
/* Le bloc « Travail à faire pour jeudi » du cahier de texte n'est pas une
   leçon. Il reste affiché, mais toujours en dernier : l'enfant ouvre sa fiche
   sur ce qu'il doit comprendre, pas sur la liste des exercices à finir.
   On garde l'indice d'origine, parce que les repères et les mémos épinglés
   pointent dessus. */
function ordreCours(cours){
  var lecon=[],devoirs=[];
  (cours||[]).forEach(function(pa,i){
    (estConsigneDevoir(txt(String(pa&&pa.titre||'')))?devoirs:lecon).push({pa:pa,i:i});
  });
  return lecon.concat(devoirs);
}
function resumeSourceLearning(meta,d){
  var choisi=ideesRevisionSemaine(meta.id);
  if(choisi)return choisi;

  var reperes=[];
  (d.reperes||[]).forEach(function(r){
    if(!Array.isArray(r))return;
    var titre=txt(String(r[0]||'')).trim();
    var v=r[1];
    if(Array.isArray(v)){
      var paires=v.filter(function(x){return Array.isArray(x)&&x[0]&&x[1];})
                  .slice(0,3)
                  .map(function(x){return txt(String(x[0]))+' : '+txt(String(x[1]));});
      if(paires.length)reperes.push((titre?titre+' · ':'')+paires.join(' · '));
    } else if(typeof v==='string'&&v.trim()){
      reperes.push((titre?titre+' : ':'')+txt(v));
    }
  });
  var idees=lignesCourtes(reperes,2);

  if(idees.length<2){
    idees=idees.concat(lignesCourtes((d.memos||[]).map(function(m){
      return Array.isArray(m)?(txt(String(m[0]))+' : '+txt(String(m[1]||'')).replace(/<br>/g,' ')):String(m);
    }),2-idees.length));
  }
  if(idees.length<2){
    var duCours=[];
    (d.cours||[]).forEach(function(c){
      /* une partie « Travail à faire pour jeudi » est une liste de devoirs,
         pas une leçon : on ne pioche jamais dedans. */
      if(c&&estConsigneDevoir(txt(String(c.titre||''))))return;
      (c&&c.items||[]).forEach(function(i){duCours.push(i);});
    });
    idees=idees.concat(lignesCourtes(duCours,2-idees.length));
  }
  if(!idees.length){
    var essentiel=typeof d.essentiel==='string'?txt(d.essentiel).trim():'';
    if(essentiel&&!estConsigneDevoir(essentiel))
      idees=(essentiel.match(/[^.!?]+[.!?]?/g)||[essentiel]).slice(0,2).map(function(x){return x.trim();});
  }
  if(!idees.length)idees=(d.cours||[]).slice(0,2).map(function(c){return c.titre;}).filter(Boolean);
  return idees;
}
function cartesSourceLearning(d){
  var lexique=(d.lexique||[]).filter(function(x){return typeof x[0]==='string'&&typeof x[1]==='string';});
  if(lexique.length)return lexique.slice(0,6);
  return (d.cours||[]).filter(function(c){return c.items&&c.items.length;}).slice(0,5).map(function(c){return [c.titre,c.items[0]];});
}
function schemaSemaine(id){
  if(id==='math-fractions')return '<figure class="lb-schema-semaine"><svg width="288" height="70" viewBox="0 0 288 70" aria-hidden="true">'
    +'<path fill="#dceaf8" d="M56 3h168v24H56zm0 38h168v24H56z"/><path fill="#7052a0" d="M56 3h126v24H56zm0 38h126v24H56z"/>'
    +'<path stroke="#342950" fill="none" d="M56 3h168v24H56zM56 41h168v24H56zM98 3v24m42-24v24m42-24v24M77 41v24m21-24v24m21-24v24m21-24v24m21-24v24m21-24v24m21-24v24"/>'
    +'<g fill="#342950" font-size="15"><text x="4" y="20">3/4</text><text x="4" y="59">6/8</text></g></svg>'
    +'<figcaption>Deux barres de même longueur : 3 parts sur 4 et 6 parts sur 8 représentent la même quantité.</figcaption></figure>';
  if(id==='math-symetrie')return '<figure class="lb-schema-semaine"><svg width="288" height="69" viewBox="0 0 288 69" aria-hidden="true">'
    +'<path stroke="#7052a0" stroke-width="2" d="M46 51 242 17"/><g fill="#342950"><circle cx="46" cy="51" r="4"/><circle cx="144" cy="34" r="4"/><circle cx="242" cy="17" r="4"/>'
    +'<text x="33" y="36">A</text><text x="149" y="48">O</text><text x="249" y="22">A′</text></g></svg>'
    +'<figcaption>Les points A, O et A′ sont alignés et AO = OA′. O est leur milieu.</figcaption></figure>';
  return '';
}
function vueRevisionSemaine(meta,d,partie,depuisQuiz){
  if(meta.id==='ang-christmas'&&partie!=='chapitre')return vueChristmasLearning(meta,d,partie);
  var parcours=PARCOURS_FICHES_LEARNING[meta.id];
  if(parcours&&partie!=='chapitre')return vueFichesLearning(meta,partie,parcours,d);
  stopVoix();
  var idees=resumeSourceLearning(meta,d);
  var suivi=etat(lire(),meta.id);
  var h=enteteLearningB('retour',partie==='cours'&&idees.length>0,titreRevisionSemaine(meta))
    +'<h1>'+esc(d.titre)+'</h1>';
  if(partie==='chapitre'){
    /* On ne laisse plus la page d'accueil d'un chapitre vide : la première
       idée à retenir s'affiche tout de suite, avant même de cliquer. */
    h+='<p class="muted">Révision'+(meta.eval==='2026-12-08'?' · Évaluation mardi 8 décembre':'')+'</p>'
      +(idees.length?panneauLearningB('essential','À retenir','<p>'+esc(idees[0])+'</p>'):'')
      +bLearning('<strong>Je révise</strong>','cours','action-card definition')
      +bLearning('<strong>Je me teste</strong>','test','action-card example')
      +bLearning('<strong>Je consolide</strong>','rappel','action-card method');
  }else if(partie==='cours'){
    h+=schemaSemaine(meta.id)+panneauLearningB('essential','À retenir',idees.map(function(x){return '<p>'+esc(x)+'</p>';}).join(''))
      +bLearning('Je me teste →','test')
      +'<details open><summary>Cours détaillé</summary>'+ordreCours(d.cours).map(function(o){
        return '<h2>'+esc(o.pa.titre)+'</h2>'+(o.pa.items||[]).map(function(i){return '<p>'+i+'</p>';}).join('');
      }).join('')
      +'<a href="#cours-complet-'+meta.id+'">Ouvrir la fiche complète et ses ressources</a></details>';
  }else{
    var lexique=cartesSourceLearning(d);
    h+='<h2>Rappel actif</h2>'+(suivi.code==='du'?'<p>Ce chapitre est à revoir.</p>':suivi.dans?'<p>Prochain rappel le '+dateLearning(jour(suivi.dans))+'.</p>':'')
      +panneauLearningB('memory','Retrouve la réponse',lexique.map(function(x){
      return '<details><summary>'+esc(x[0])+'</summary><p>'+esc(txt(x[1]))+'</p>'
        +(meta.id==='ang-christmas'?'<button type="button" class="secondary" data-anglais-local hidden>Écouter</button>':'')+'</details>';
    }).join('')||'<a href="#cours-complet-'+meta.id+'">Voir le cours et ses repères</a>')+'<div id="lbSemaineExercice" class="sd-learning"></div>'+bLearning('Je me teste →','test');
  }
  APP.innerHTML='<main class="lb-main">'+h+'</main>';
  window.scrollTo(0,0);brancherReglages();
  var actions={retour:partie==='chapitre'?retourChapitre(meta):'#f-'+meta.id,
    cours:'#revision-'+meta.id,rappel:'#rappel-'+meta.id,test:'#q-'+meta.id};
  APP.querySelectorAll('[data-lb]').forEach(function(b){b.onclick=function(){go(actions[b.dataset.lb]);};});
  if(partie==='cours')brancherAudioGlow(APP,idees.join(' '));
  if(partie==='rappel'){
    if(VOIX)APP.querySelectorAll('[data-anglais-local]').forEach(function(b,i){
      function voixAnglaise(){
        return speechSynthesis.getVoices().find(function(v){return v.localService&&/^en(?:-|$)/i.test(v.lang);});
      }
      suivreVoixLocales(b,function(){b.hidden=!voixAnglaise();});
      b.onclick=function(){
        var v=voixAnglaise();if(!v)return;
        stopVoix();
        var u=new SpeechSynthesisUtterance(d.lexique[i][0]);
        u.voice=v;u.lang=v.lang;u.rate=reglagesVoix().debit;
        speechSynthesis.speak(u);
      };
    });
    var zone=APP.querySelector('#lbSemaineExercice'), a=(d.qcm||[]).find(function(q){return q.t==='qcm';});
    if(!a)return;
    var ex={question:a.q,choix:a.o,correct:[a.r],explication:a.e,indice:['Repère les mots de la consigne.','Reprends la règle de la fiche avant de choisir.']};
    var tentative={};
    zone.innerHTML=activiteLearning(ex,tentative,{aide:true});
    brancherActiviteLearning(zone,ex,tentative,{aide:true,reponse:function(){},choix:function(){}});
  }
}
