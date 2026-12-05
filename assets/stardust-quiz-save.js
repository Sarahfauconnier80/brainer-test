function idQuiz(){
  return window.crypto&&crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
}
function brouillonsQuiz(){
  try{
    var sauves=JSON.parse(localStorage.getItem(CLE()+':quiz'));
    return sauves&&typeof sauves==='object'&&!Array.isArray(sauves)?sauves:{};
  }catch(e){return {};}
}
function ecrireBrouillonsQuiz(brouillons){
  try{localStorage.setItem(CLE()+':quiz',JSON.stringify(brouillons));return true;}catch(e){return false;}
}
function sauvegarderQuiz(S,remplace){
  var questions=[], sources=[];
  function source(d){
    if(!d)return -1;
    if(!sources.includes(d))sources.push(d);
    return sources.indexOf(d);
  }
  function ref(item){
    if(!questions.includes(item)){
      questions.push(item);
      if(item.origine)ref(item.origine);
    }
    return questions.indexOf(item);
  }
  function refs(liste){return Array.from(liste,ref);}
  var brouillon=Object.assign({},S,{
    d:source(S.d),items:refs(S.items),erreurs:refs(S.erreurs),corrections:refs(S.corrections),
    reponses:Array.from(S.reponses),racine:Object.assign({},S.racine,{
      erreurs:refs(S.racine.erreurs),reprises:refs(S.racine.reprises),corrigees:refs(S.racine.corrigees)
    })
  });
  var items=questions.map(function(it){
    return Object.assign({},it,{d:source(it.d),origine:it.origine?questions.indexOf(it.origine):-1});
  });
  var brouillons=brouillonsQuiz();
  if(remplace)delete brouillons[remplace];
  brouillons[S.id]={session:brouillon,items:items,sources:sources};
  return ecrireBrouillonsQuiz(brouillons);
}
function retirerBrouillonQuiz(id){
  var brouillons=brouillonsQuiz();
  if(!Object.prototype.hasOwnProperty.call(brouillons,id))return;
  delete brouillons[id];
  ecrireBrouillonsQuiz(brouillons);
}
function restaurerQuiz(sauve){
  var S=sauve.session, sources=sauve.sources;
  function refs(ids){return ids.map(function(i){return sauve.items[i];});}
  sauve.items.forEach(function(it){
    it.d=sources[it.d];
    it.origine=it.origine<0?undefined:sauve.items[it.origine];
  });
  S.d=sources[S.d];
  S.items=refs(S.items);
  S.erreurs=refs(S.erreurs);
  S.corrections=refs(S.corrections);
  S.reponses=new Set(S.reponses);
  ['erreurs','reprises','corrigees'].forEach(function(k){S.racine[k]=new Set(refs(S.racine[k]));});
  return S;
}
function reprendreQuiz(id){
  var sauve=brouillonsQuiz()[id];
  if(!sauve)return vueReprendreQuiz();
  SESSION=restaurerQuiz(sauve);
  if(SESSION.reponses.has(SESSION.pos)&&!SESSION.brouillonLearning)SESSION.pos++;
  if(SESSION.pos>=SESSION.total)bilan();
  else afficherQuestion();
}
function vueReprendreQuiz(){
  stopVoix();
  var brouillons=brouillonsQuiz();
  APP.innerHTML='<main class="sd-learning"><a class="sd-back" href="#">← Accueil</a><h1>Tests en pause</h1>'
    +Object.values(brouillons).map(function(b){
      var s=b.session;
      return '<p><button class="sd-back" data-reprendre="'+esc(s.id)+'">'+esc(s.titre)
        +' · '+s.reponses.length+'/'+s.total+'</button></p>';
    }).join('')+(Object.keys(brouillons).length?'':'<p>Aucun test en pause.</p>')+'</main>';
  APP.querySelectorAll('[data-reprendre]').forEach(function(b){b.onclick=function(){reprendreQuiz(b.dataset.reprendre);};});
  window.scrollTo(0,0);
}
