var FORMAT_SAUVEGARDE='brainer-sauvegarde-v1';
var LIMITE_SAUVEGARDE=4*1024*1024;
var SUFFIXE_SAUVEGARDE=/^:(?:quiz|constellation|pepites|planning|theatre|cartable:[0-9]{4}-[0-9]{2}-[0-9]{2})$/;

function encoderSauvegarde(octets){
  var blocs=[];
  for(var i=0;i<octets.length;i+=8192)blocs.push(String.fromCharCode.apply(null,octets.subarray(i,i+8192)));
  return btoa(blocs.join(''));
}
function decoderSauvegarde(texte){
  if(typeof texte!=='string')throw Error('Format');
  return Uint8Array.from(atob(texte),function(c){return c.charCodeAt(0);});
}
async function cleSauvegarde(secret,sel){
  var materiel=await crypto.subtle.importKey('raw',new TextEncoder().encode(secret),'PBKDF2',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2',salt:sel,iterations:600000,hash:'SHA-256'},
    materiel,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
function instantaneProfil(){
  var prefixe=CLE(), raw=localStorage.getItem(prefixe);
  if(!raw)throw Error('Profil absent');
  var profil=JSON.parse(raw);
  if(!profil||typeof profil!=='object'||Array.isArray(profil))throw Error('Profil invalide');
  profil.sdNom=nomProfil(profil,QUI);
  var annexes={};
  for(var i=0;i<localStorage.length;i++){
    var cle=localStorage.key(i);
    if(cle&&cle.startsWith(prefixe)){
      var suffixe=cle.slice(prefixe.length);
      if(SUFFIXE_SAUVEGARDE.test(suffixe))annexes[suffixe]=localStorage.getItem(cle);
    }
  }
  return {profil:profil,annexes:annexes,date:new Date().toISOString()};
}
async function exporterProfil(secret){
  var sel=crypto.getRandomValues(new Uint8Array(16)), iv=crypto.getRandomValues(new Uint8Array(12));
  var contenu=new TextEncoder().encode(JSON.stringify(instantaneProfil()));
  if(contenu.byteLength>LIMITE_SAUVEGARDE)throw Error('Taille');
  var cle=await cleSauvegarde(secret,sel);
  var chiffre=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:iv},cle,contenu));
  return JSON.stringify({format:FORMAT_SAUVEGARDE,sel:encoderSauvegarde(sel),iv:encoderSauvegarde(iv),contenu:encoderSauvegarde(chiffre)});
}
async function lireFichierProfil(texte,secret){
  var enveloppe=JSON.parse(texte);
  if(enveloppe.format!==FORMAT_SAUVEGARDE)throw Error('Format');
  var sel=decoderSauvegarde(enveloppe.sel), iv=decoderSauvegarde(enveloppe.iv), contenu=decoderSauvegarde(enveloppe.contenu);
  if(sel.length!==16||iv.length!==12||contenu.length>LIMITE_SAUVEGARDE+16)throw Error('Format');
  var cle=await cleSauvegarde(secret,sel);
  var clair=await crypto.subtle.decrypt({name:'AES-GCM',iv:iv},cle,contenu);
  var sauvegarde=JSON.parse(new TextDecoder().decode(clair)), profil=sauvegarde.profil;
  if(!profil||typeof profil.sdNom!=='string'||profil.sdNom.length<1||profil.sdNom.length>32
    ||!Number.isSafeInteger(profil.pts)||profil.pts<0)throw Error('Profil');
  if(!sauvegarde.annexes||Array.isArray(sauvegarde.annexes)||typeof sauvegarde.annexes!=='object')throw Error('Annexes');
  if(sauvegarde.date!==undefined&&typeof sauvegarde.date!=='string')throw Error('Date');
  Object.keys(sauvegarde.annexes).forEach(function(suffixe){
    if(!SUFFIXE_SAUVEGARDE.test(suffixe)||typeof sauvegarde.annexes[suffixe]!=='string')throw Error('Annexe');
  });
  return sauvegarde;
}
function restaurerCopieProfil(sauvegarde){
  var id='profil:'+Array.from(crypto.getRandomValues(new Uint8Array(16)),function(b){return b.toString(16).padStart(2,'0');}).join('');
  var prefixe='brainertest:'+id, clefs=Object.keys(sauvegarde.annexes).map(function(s){return prefixe+s;});
  clefs.push(prefixe);
  if(clefs.some(function(c){return localStorage.getItem(c)!==null;}))throw Error('Identifiant déjà présent');
  try{
    Object.keys(sauvegarde.annexes).forEach(function(suffixe){localStorage.setItem(prefixe+suffixe,sauvegarde.annexes[suffixe]);});
    localStorage.setItem(prefixe,JSON.stringify(sauvegarde.profil));
  }catch(e){clefs.forEach(function(c){localStorage.removeItem(c);});throw e;}
  return id;
}
var CSS_SAUVEGARDE='.sd-resume{margin:.6rem 0;display:grid;gap:.25rem}'
  +'.sd-resume>div{display:flex;justify-content:space-between;gap:1rem;padding:.3rem .5rem;border-radius:.5rem;background:rgba(255,255,255,.06)}'
  +'.sd-resume dt{font-weight:600}.sd-resume dd{margin:0;font-variant-numeric:tabular-nums}'
  +'.sd-bloc{margin:1.1rem 0;padding-top:.8rem;border-top:1px solid rgba(255,255,255,.14)}'
  +'.sd-bloc h2{font-size:1rem;margin:0 0 .4rem}'
  +'.sd-profil-choix{display:grid;gap:.4rem;margin:.5rem 0}'
  +'.sd-profil-choix button{text-align:left}'
  +'.sd-actif{opacity:.7}'
  /* une regle du projet affiche les boutons en display:block, ce qui annulait
     l'attribut hidden : les boutons de copie apparaissaient avant l'heure */
  +'.sd-welcome-form [hidden]{display:none!important}';

function styleSauvegarde(){
  if(document.getElementById('sdCssSauvegarde'))return;
  var s=document.createElement('style');s.id='sdCssSauvegarde';s.textContent=CSS_SAUVEGARDE;
  document.head.appendChild(s);
}

function vueSauvegardeProfil(){
  stopVoix();
  if(!window.isSecureContext||!crypto.subtle){
    APP.innerHTML=stardustSettings('Sauvegarde locale','<p>Le chiffrement est indisponible sur cet appareil.</p>','#qui');
    return;
  }
  styleSauvegarde();
  APP.innerHTML=stardustSettings('Sauvegarde locale','<form class="sd-welcome-form">'
    +'<div class="sd-bloc"><h2>1. Sauvegarder</h2>'
    +'<p>La sauvegarde concerne le profil actif. Elle est chiffrée.</p>'
    +'<label>Phrase secrète <input name="secret" type="password" minlength="12" maxlength="160" autocomplete="off" required></label>'
    +'<button type="button" id="sdProposer">Me proposer une phrase secrète</button>'
    +'<p id="sdPropose" hidden></p>'
    +'<button type="submit" name="action" value="exporter">Télécharger la sauvegarde</button></div>'
    +'<div class="sd-bloc"><h2>2. Restaurer</h2>'
    +'<p>Rien n\'est écrit tant que tu n\'as pas vu ce que contient le fichier.</p>'
    +'<label>Fichier de sauvegarde <input name="fichier" type="file" accept=".brainer,application/json"></label>'
    +'<button type="submit" name="action" value="ouvrir">Voir ce que contient le fichier</button>'
    +'<div id="sdApercu" hidden></div>'
    +'<button id="sdValiderCopie" type="button" hidden>Créer une copie du profil</button>'
    +'<button id="sdAnnulerCopie" type="button" hidden>Annuler cette copie</button></div>'
    +'<div class="sd-bloc"><h2>3. Profil de référence</h2>'
    +'<p>Aucun compteur n\'est combiné. Tu choisis un profil, les autres restent intacts.</p>'
    +'<div id="sdProfils" class="sd-profil-choix"></div></div>'
    +'<p role="status"></p>'
    +'</form>','#qui');

  var form=APP.querySelector('form'), statut=form.querySelector('[role=status]');
  var copie=form.querySelector('#sdValiderCopie'), annuler=form.querySelector('#sdAnnulerCopie');
  var apercu=form.querySelector('#sdApercu'), propose=form.querySelector('#sdPropose');
  var sauvegarde=null, derniereCopie=null, referenceAvant=null, copieInitiale;

  function listerProfils(){
    var actif=localStorage.getItem('brainertest:qui')||'';
    var zone=form.querySelector('#sdProfils');
    zone.innerHTML=profilsExistants().map(function(e){
      var p=e.profil, estActif=e.id===actif;
      return '<button type="button" data-id="'+esc(e.id)+'"'+(estActif?' class="sd-actif" disabled':'')+'>'
        +'<strong>'+esc(nomProfil(p,e.id))+'</strong>'+(estActif?' · profil de référence actuel':'')
        +'<br><small>'+accord(p.pts||0,'étoile')+' · '+accord((p.badges||[]).length,'badge')
        +' · '+accord(compterAcquis(p),'chapitre')+'</small></button>';
    }).join('')||'<p>Aucun profil enregistré.</p>';
    Array.prototype.forEach.call(zone.querySelectorAll('button[data-id]'),function(b){
      b.onclick=function(){
        try{
          definirProfilDeReference(b.getAttribute('data-id'));
          statut.textContent='Profil de référence choisi. Les autres profils sont intacts.';
          listerProfils();
        }catch(e){statut.textContent='Ce profil est introuvable.';}
      };
    });
  }
  listerProfils();

  form.querySelector('#sdProposer').onclick=function(){
    var mdp=phraseSecreteSuggeree();
    form.elements.secret.type='text';
    form.elements.secret.value=mdp;
    propose.hidden=false;
    propose.textContent='Note cette phrase ailleurs que sur le téléphone : '+mdp;
  };

  form.oninput=function(e){
    if(e&&e.target&&e.target.name==='secret')return;
    sauvegarde=null;copie.hidden=true;apercu.hidden=true;apercu.innerHTML='';
  };

  form.onsubmit=async function(e){
    e.preventDefault();
    var bouton=e.submitter, secret=form.elements.secret.value;
    sauvegarde=null;copie.hidden=true;apercu.hidden=true;bouton.disabled=true;
    try{
      if(bouton.value==='exporter'){
        var texte=await exporterProfil(secret);
        var url=URL.createObjectURL(new Blob([texte],{type:'application/json'}));
        var lien=document.createElement('a');lien.href=url;
        lien.download='brainer-'+(nomProfil(lire(),QUI)||'profil')+'-'+jour()+'.brainer';lien.click();
        setTimeout(function(){URL.revokeObjectURL(url);},1000);
        statut.textContent='Sauvegarde chiffrée téléchargée. Garde la phrase secrète à part.';
      }else{
        var fichier=form.elements.fichier.files[0];
        if(!fichier||fichier.size>LIMITE_SAUVEGARDE*2)throw Error('Fichier absent ou trop volumineux');
        sauvegarde=await lireFichierProfil(await fichier.text(),secret);
        apercu.innerHTML='<p>Ce fichier contient :</p>'+lignesResume(resumeSauvegarde(sauvegarde))
          +'<p>Créer la copie n\'écrase aucun profil existant.</p>';
        apercu.hidden=false;copie.hidden=false;
        statut.textContent='Fichier lu. Rien n\'a encore été écrit.';
      }
    }catch(err){statut.textContent='Impossible de traiter la sauvegarde. Vérifie le profil, le fichier et la phrase secrète.';}
    finally{bouton.disabled=false;}
  };

  copie.onclick=function(){
    if(!sauvegarde)return;
    try{
      referenceAvant=localStorage.getItem('brainertest:qui');
      derniereCopie=restaurerCopieProfil(sauvegarde);
      copieInitiale=localStorage.getItem('brainertest:'+derniereCopie);
      sauvegarde=null;copie.hidden=true;apercu.hidden=true;annuler.hidden=false;
      statut.textContent='Copie créée. Choisis-la en 3 si tu veux l\'utiliser.';
      listerProfils();
    }catch(e){statut.textContent='Espace insuffisant pour créer la copie. Le profil actif reste inchange.';}
  };

  annuler.onclick=function(){
    if(!derniereCopie)return;
    var n=supprimerCopieProfil(derniereCopie,referenceAvant,copieInitiale);
    derniereCopie=null;referenceAvant=null;copieInitiale=undefined;annuler.hidden=true;form.reset();
    statut.textContent=n<0?'Cette copie a servi depuis sa création : elle est conservée. Le profil d\'avant est de nouveau actif.':n?'Copie annulée. Rien d\'autre n\'a été touché.':'Cette copie n\'existe plus.';
    listerProfils();
  };
}

/* ---------- Lot 1 : export parent, apercu, retour arriere, profil de reference ---------- */

var ANNEXE_FIN=/:(?:quiz|constellation|pepites|planning|theatre|cartable:[0-9]{4}-[0-9]{2}-[0-9]{2})$/;

/* Le parent n'a pas a inventer une phrase secrete. On lui en propose une, lisible
   et assez longue, qu'il note une fois pour toutes. */
var MOTS_SECRET=['ancre','bougie','cerise','dauphin','echelle','falaise','girafe','hibou','igloo','jardin',
  'kayak','lanterne','mimosa','nuage','orage','prairie','quille','renard','sapin','tortue','vague','zebre'];
function phraseSecreteSuggeree(){
  var tire=new Uint32Array(4); crypto.getRandomValues(tire);
  var mots=[], libre=MOTS_SECRET.slice();
  for(var i=0;i<4;i++)mots.push(libre.splice(tire[i]%libre.length,1)[0]);
  var n=new Uint32Array(1); crypto.getRandomValues(n);
  return mots.join('-')+'-'+(10+n[0]%90);
}

function accord(n,mot){return n+' '+mot+(n>1?'s':'');}
function compterAcquis(profil){
  var f=profil&&profil.fiches, n=0;
  if(f&&typeof f==='object')for(var k in f)if(Object.prototype.hasOwnProperty.call(f,k))n++;
  return n;
}
function dateLisible(iso){
  if(!iso)return 'date inconnue';
  var d=new Date(iso);
  return isNaN(d)?'date inconnue':d.toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});
}
/* Apercu : ce que contient le fichier, sans rien ecrire. */
function resumeSauvegarde(sauvegarde){
  var p=sauvegarde.profil||{};
  return {
    nom:nomProfil(p,''),
    date:dateLisible(sauvegarde.date),
    etoiles:p.pts||0,
    flamme:p.flamme||0,
    badges:(p.badges||[]).length,
    chapitres:compterAcquis(p),
    jetons:p.jetons||0,
    annexes:Object.keys(sauvegarde.annexes||{}).length
  };
}
function lignesResume(r){
  return '<dl class="sd-resume">'
    +'<div><dt>Enfant</dt><dd>'+esc(r.nom)+'</dd></div>'
    +'<div><dt>Sauvegarde du</dt><dd>'+esc(r.date)+'</dd></div>'
    +'<div><dt>Étoiles</dt><dd>'+r.etoiles+'</dd></div>'
    +'<div><dt>Flamme</dt><dd>'+r.flamme+'</dd></div>'
    +'<div><dt>Badges</dt><dd>'+r.badges+'</dd></div>'
    +'<div><dt>Chapitres travaillés</dt><dd>'+r.chapitres+'</dd></div>'
    +'<div><dt>Jetons</dt><dd>'+r.jetons+'</dd></div>'
    +'<div><dt>Éléments annexes</dt><dd>'+r.annexes+'</dd></div>'
    +'</dl>';
}

/* Retour arriere : on retire la copie qu'on vient de creer, et elle seule.
   Si cette copie etait devenue le profil de reference, on rend la main au profil
   d'avant plutot que de laisser l'application sans reference du tout. */
function supprimerCopieProfil(id,precedent,initial){
  var prefixe='brainertest:'+id, aSupprimer=[];
  /* la copie a servi depuis sa création : on ne l'efface pas, on rend seulement la main */
  if(initial!==undefined&&localStorage.getItem(prefixe)!==null&&localStorage.getItem(prefixe)!==initial){
    if(localStorage.getItem('brainertest:qui')===id&&precedent&&localStorage.getItem('brainertest:'+precedent)!==null){
      localStorage.setItem('brainertest:qui',precedent);activerProfilEnMemoire(precedent);
    }
    return -1;
  }
  for(var i=0;i<localStorage.length;i++){
    var c=localStorage.key(i);
    if(c===prefixe||(c&&c.indexOf(prefixe)===0&&ANNEXE_FIN.test(c)))aSupprimer.push(c);
  }
  aSupprimer.forEach(function(c){localStorage.removeItem(c);});
  if(localStorage.getItem('brainertest:qui')===id){
    if(precedent&&localStorage.getItem('brainertest:'+precedent)!==null){
      localStorage.setItem('brainertest:qui',precedent);activerProfilEnMemoire(precedent);
    }else{localStorage.removeItem('brainertest:qui');activerProfilEnMemoire('');}
  }
  return aSupprimer.length;
}

function profilsExistants(){
  var out=[], vus={};
  for(var i=0;i<localStorage.length;i++){
    var c=localStorage.key(i);
    if(!c||c.indexOf('brainertest:')!==0)continue;
    var id=c.slice('brainertest:'.length);
    if(id==='qui'||ANNEXE_FIN.test(c)||vus[id])continue;
    try{
      var p=JSON.parse(localStorage.getItem(c));
      if(p&&typeof p==='object'&&!Array.isArray(p)){vus[id]=1;out.push({id:id,profil:p});}
    }catch(e){}
  }
  return out;
}
/* Choix explicite : aucune fusion, aucun compteur combine. On designe un profil,
   les autres restent intacts a cote. */
function definirProfilDeReference(id){
  if(localStorage.getItem('brainertest:'+id)===null)throw Error('Profil absent');
  localStorage.setItem('brainertest:qui',id);
  activerProfilEnMemoire(id);
  return id;
}
/* Correctif du 15 décembre (Claude Code) : changer le pointeur stocké ne suffisait pas.
   QUI restait sur l'ancien profil jusqu'au rechargement, et les étoiles gagnées
   juste après allaient à l'ancien profil. On aligne la mémoire sur le stockage. */
function activerProfilEnMemoire(id){
  QUI=id||'';
  if(typeof appliquerEch==='function')appliquerEch();
  if(typeof appliquerTheme==='function')appliquerTheme();
}
