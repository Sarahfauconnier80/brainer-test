/* Sauvegarde locale, pour le parent.
   Principes (AGENTS.md, AUDIT-CODEX-INDEPENDANT.md §4) :
   - on n'écrase jamais un profil existant, on ne fusionne jamais deux profils
     (ni maximum par compteur, ni addition des soldes, ni écrasement par prénom) ;
   - avant tout import, le parent voit les deux instantanés côte à côte et
     choisit lui-même le profil de référence ;
   - l'autre profil reste dans l'appareil, mis de côté (archivé), jamais effacé ;
   - chaque restauration est inscrite dans un journal local et peut être annulée :
     on réactive le pointeur précédent ; la copie n'est retirée que si personne
     n'a joué dessus depuis, sinon elle est mise de côté elle aussi. */
var FORMAT_SAUVEGARDE='brainer-sauvegarde-v1';
var LIMITE_SAUVEGARDE=4*1024*1024;
var SUFFIXE_SAUVEGARDE=/^:(?:quiz|constellation|pepites|planning|theatre|cartable:[0-9]{4}-[0-9]{2}-[0-9]{2})$/;
var CLE_JOURNAL_SAUVEGARDE='brainertest:restaurations';
var CLE_ARCHIVES_PROFILS='brainertest:profils-archives';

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
async function empreinteSauvegarde(texte){
  var h=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(texte||'')));
  return Array.from(h.subarray(0,12),function(b){return b.toString(16).padStart(2,'0');}).join('');
}
function idAleatoireSauvegarde(){
  return Array.from(crypto.getRandomValues(new Uint8Array(16)),function(b){return b.toString(16).padStart(2,'0');}).join('');
}

/* ---------- archives et journal (lecture tolérante, écriture prudente) ---------- */
function lireListeSauvegarde(cle){
  try{var v=JSON.parse(localStorage.getItem(cle)||'[]');return Array.isArray(v)?v:[];}catch(e){return [];}
}
function archivesProfils(){
  return lireListeSauvegarde(CLE_ARCHIVES_PROFILS).filter(function(id){return typeof id==='string';});
}
function profilArchive(id){return archivesProfils().indexOf(id)>=0;}
function ecrireArchives(liste){localStorage.setItem(CLE_ARCHIVES_PROFILS,JSON.stringify(liste));}
function journalSauvegarde(){
  return lireListeSauvegarde(CLE_JOURNAL_SAUVEGARDE).filter(function(e){return e&&typeof e.id==='string';});
}

/* ---------- instantanés ---------- */
function prefixeProfil(id){return 'brainertest:'+(id||'moi');}
function annexesDe(prefixe){
  var annexes={};
  for(var i=0;i<localStorage.length;i++){
    var cle=localStorage.key(i);
    if(cle&&cle.startsWith(prefixe)){
      var suffixe=cle.slice(prefixe.length);
      if(SUFFIXE_SAUVEGARDE.test(suffixe))annexes[suffixe]=localStorage.getItem(cle);
    }
  }
  return annexes;
}
function instantaneProfil(id){
  if(id===undefined)id=QUI;
  var prefixe=prefixeProfil(id), raw=localStorage.getItem(prefixe);
  if(!raw)throw Error('Profil absent');
  var profil=JSON.parse(raw);
  if(!profil||typeof profil!=='object'||Array.isArray(profil))throw Error('Profil invalide');
  profil.sdNom=nomProfil(profil,id);
  return {profil:profil,annexes:annexesDe(prefixe),meta:{exporte:new Date().toISOString()}};
}
/* ce que le parent doit pouvoir comparer d'un coup d'œil */
function resumeProfil(p,annexes){
  p=p||{};
  var auj=typeof jour==='function'?jour():'';
  return {
    etoiles:Number(p.pts)||0,
    flammes:Number(p.flammes)||0,
    badges:Array.isArray(p.badges)?p.badges.length:0,
    jetons:Number(p.jetons)||0,
    tests:Number(p.qcm)||0,
    parfaits:Number(p.parfaits)||0,
    fiches:p.fiches&&typeof p.fiches==='object'?Object.keys(p.fiches).length:0,
    parties:p.jeuxJour===auj?(Number(p.jeuxParties)||0):0,
    annexes:annexes?Object.keys(annexes).length:0,
    dernier:typeof p.jour==='string'?p.jour:''
  };
}
var LIGNES_RESUME=[['etoiles','Étoiles'],['flammes','Flammes (jours)'],['badges','Badges'],['jetons','Jetons'],
  ['tests','Tests faits'],['parfaits','Tests parfaits'],['fiches','Fiches travaillées'],['parties','Parties jouées aujourd’hui'],
  ['annexes','Données liées (quiz, planning…)'],['dernier','Dernier jour de travail']];

async function exporterProfil(secret,id){
  var sel=crypto.getRandomValues(new Uint8Array(16)), iv=crypto.getRandomValues(new Uint8Array(12));
  var contenu=new TextEncoder().encode(JSON.stringify(instantaneProfil(id)));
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
  Object.keys(sauvegarde.annexes).forEach(function(suffixe){
    if(!SUFFIXE_SAUVEGARDE.test(suffixe)||typeof sauvegarde.annexes[suffixe]!=='string')throw Error('Annexe');
  });
  /* les fichiers d'avant le 15 décembre n'ont pas de meta : on les accepte tels quels */
  var exporte=sauvegarde.meta&&typeof sauvegarde.meta.exporte==='string'&&sauvegarde.meta.exporte.length<=40?sauvegarde.meta.exporte:'';
  sauvegarde.meta={exporte:exporte};
  return sauvegarde;
}
function restaurerCopieProfil(sauvegarde,origine){
  var id='profil:'+idAleatoireSauvegarde();
  var prefixe='brainertest:'+id, clefs=Object.keys(sauvegarde.annexes).map(function(s){return prefixe+s;});
  clefs.push(prefixe);
  if(clefs.some(function(c){return localStorage.getItem(c)!==null;}))throw Error('Identifiant déjà présent');
  var profil=Object.assign({},sauvegarde.profil);
  /* d'où vient cette copie : une restauration, à telle date, depuis un export de telle date */
  profil.sdOrigine={type:'restauration',le:new Date().toISOString(),exporte:(sauvegarde.meta&&sauvegarde.meta.exporte)||'',choix:origine||''};
  try{
    Object.keys(sauvegarde.annexes).forEach(function(suffixe){localStorage.setItem(prefixe+suffixe,sauvegarde.annexes[suffixe]);});
    localStorage.setItem(prefixe,JSON.stringify(profil));
  }catch(e){clefs.forEach(function(c){localStorage.removeItem(c);});throw e;}
  return id;
}

/* ---------- correspondances : même prénom, accents et majuscules ignorés ---------- */
function normaliserNomSauvegarde(n){
  return String(n||'').normalize('NFD').replace(/[̀-ͯ]/g,'').trim().toLowerCase();
}
function correspondancesProfil(sauvegarde){
  var vise=normaliserNomSauvegarde(sauvegarde.profil.sdNom);
  return tousProfilsSauvegarde().filter(function(e){return normaliserNomSauvegarde(nomProfil(e.p,e.id))===vise;});
}
/* tous les profils de l'appareil, archivés compris (profilsLocaux masque les archivés) */
function tousProfilsSauvegarde(){
  var liste=profilsLocaux(), vus={};
  liste.forEach(function(e){vus[e.id]=1;});
  archivesProfils().forEach(function(id){
    if(vus[id])return;
    try{var p=JSON.parse(localStorage.getItem(prefixeProfil(id)));if(p)liste.push({id:id,p:p,archive:true});}catch(e){}
  });
  liste.forEach(function(e){if(profilArchive(e.id))e.archive=true;});
  return liste;
}

/* ---------- appliquer le choix du parent ---------- */
function activerProfilSauvegarde(id){
  QUI=id;
  localStorage.setItem('brainertest:qui',id);
  if(typeof appliquerEch==='function')appliquerEch();
  if(typeof appliquerTheme==='function')appliquerTheme();
}
/* choix : 'sauvegarde' (la sauvegarde devient la référence), 'appareil' (rien n'est importé),
   'deux' (copie sans choisir), 'nouveau' (aucun profil de ce prénom sur l'appareil) */
async function appliquerChoixSauvegarde(sauvegarde,choix,compareId){
  var entree={id:idAleatoireSauvegarde(),le:new Date().toISOString(),choix:choix,
    exporte:(sauvegarde.meta&&sauvegarde.meta.exporte)||'',precedent:QUI||'',compare:compareId||'',copie:'',annule:''};
  if(compareId)entree.empreinteCompare=await empreinteSauvegarde(localStorage.getItem(prefixeProfil(compareId)));
  var journal=journalSauvegarde();
  if(choix==='appareil'){
    journal.unshift(entree);
    localStorage.setItem(CLE_JOURNAL_SAUVEGARDE,JSON.stringify(journal.slice(0,30)));
    return entree;
  }
  var archives=archivesProfils(), id=restaurerCopieProfil(sauvegarde,choix);
  try{
    entree.copie=id;
    entree.empreinteCopie=await empreinteSauvegarde(localStorage.getItem('brainertest:'+id));
    if(choix==='sauvegarde'){
      if(compareId&&archives.indexOf(compareId)<0){ecrireArchives(archives.concat([compareId]));entree.archive=compareId;}
      activerProfilSauvegarde(id);
    }
    journal.unshift(entree);
    localStorage.setItem(CLE_JOURNAL_SAUVEGARDE,JSON.stringify(journal.slice(0,30)));
  }catch(e){
    /* rien de partiel : on retire la copie, on remet archives et pointeur comme avant */
    Object.keys(sauvegarde.annexes).concat(['']).forEach(function(s){localStorage.removeItem('brainertest:'+id+s);});
    try{ecrireArchives(archives);}catch(err){}
    if(entree.precedent!==QUI){try{activerProfilSauvegarde(entree.precedent);}catch(err){}}
    throw e;
  }
  return entree;
}
/* retour arrière : pointeur précédent réactivé, profil de référence d'avant remis en service,
   copie retirée seulement si elle n'a pas bougé depuis la restauration */
async function annulerRestauration(idEntree){
  var journal=journalSauvegarde(), entree=journal.find(function(e){return e.id===idEntree;});
  if(!entree||entree.annule||entree.choix==='appareil')throw Error('Rien à annuler');
  var rapport={copie:'',origineIntacte:null};
  if(entree.archive)ecrireArchives(archivesProfils().filter(function(a){return a!==entree.archive;}));
  if(entree.copie){
    var prefixe='brainertest:'+entree.copie, actuel=localStorage.getItem(prefixe);
    if(actuel!==null&&await empreinteSauvegarde(actuel)===entree.empreinteCopie){
      var aRetirer=[];
      for(var i=0;i<localStorage.length;i++){var c=localStorage.key(i);if(c===prefixe||(c&&c.startsWith(prefixe+':')))aRetirer.push(c);}
      aRetirer.forEach(function(c){localStorage.removeItem(c);});
      rapport.copie='retiree';
    }else if(actuel!==null){
      var arch=archivesProfils();
      if(arch.indexOf(entree.copie)<0)ecrireArchives(arch.concat([entree.copie]));
      rapport.copie='misedecote';
    }
  }
  if(QUI===entree.copie||entree.choix==='sauvegarde'){
    var cible=entree.precedent;
    if(cible&&localStorage.getItem(prefixeProfil(cible))===null)cible=entree.compare||'';
    activerProfilSauvegarde(cible);
  }
  if(entree.compare&&entree.empreinteCompare)
    rapport.origineIntacte=await empreinteSauvegarde(localStorage.getItem(prefixeProfil(entree.compare)))===entree.empreinteCompare;
  entree.annule=new Date().toISOString();
  entree.rapport=rapport;
  localStorage.setItem(CLE_JOURNAL_SAUVEGARDE,JSON.stringify(journal));
  return rapport;
}
function reactiverProfilArchive(id){
  ecrireArchives(archivesProfils().filter(function(a){return a!==id;}));
}

/* ---------- écran ---------- */
function dateCourteSauvegarde(iso){
  if(!iso)return 'date inconnue';
  var d=new Date(iso);if(isNaN(d))return iso;
  return d.toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'})+' à '+d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
}
function jourLisible(j){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(j||'');return m?m[3]+'/'+m[2]+'/'+m[1]:(j||'');}
function tableauComparaison(locale,fichier,titreLocal){
  var a=locale?resumeProfil(locale.p,annexesDe(prefixeProfil(locale.id))):null, b=resumeProfil(fichier.profil,fichier.annexes);
  return '<table class="sd-sauv-compare"><caption>Ce qui changerait</caption><thead><tr><th scope="col"></th>'
    +(a?'<th scope="col">'+esc(titreLocal||'Sur cet appareil')+'</th>':'')+'<th scope="col">Dans la sauvegarde</th></tr></thead><tbody>'
    +LIGNES_RESUME.map(function(l){
      var va=a?a[l[0]]:null, vb=b[l[0]], diff=a&&String(va)!==String(vb);
      if(l[0]==='dernier'){va=jourLisible(va);vb=jourLisible(vb);}
      return '<tr'+(diff?' class="ecart"':'')+'><th scope="row">'+l[1]+'</th>'
        +(a?'<td>'+esc(va===''?'—':va)+'</td>':'')+'<td>'+esc(vb===''?'—':vb)+(diff?' <span class="sd-visually-hidden">(différent)</span>':'')+'</td></tr>';
    }).join('')+'</tbody></table>';
}
function libelleChoix(e){
  return {sauvegarde:'La sauvegarde est devenue la référence',appareil:'Le profil de l’appareil est resté la référence',
    deux:'Les deux profils ont été gardés',nouveau:'Profil restauré (nouveau sur cet appareil)'}[e.choix]||e.choix;
}
function blocJournal(){
  var journal=journalSauvegarde(), archives=tousProfilsSauvegarde().filter(function(e){return e.archive;});
  var h='';
  if(journal.length){
    h+='<section class="sd-sauv-bloc"><h2>Restaurations</h2><ul class="sd-sauv-journal">'
      +journal.slice(0,8).map(function(e){
        return '<li><b>'+esc(libelleChoix(e))+'</b><small>'+dateCourteSauvegarde(e.le)
          +(e.exporte?' · export du '+dateCourteSauvegarde(e.exporte):'')+'</small>'
          +(e.annule?'<small>Annulée le '+dateCourteSauvegarde(e.annule)
              +(e.rapport&&e.rapport.copie==='misedecote'?' · la copie avait servi, elle est mise de côté':'')
              +(e.rapport&&e.rapport.origineIntacte===true?' · profil d’origine identique à avant':'')
              +(e.rapport&&e.rapport.origineIntacte===false?' · attention : le profil d’origine a changé depuis':'')+'</small>'
            :(e.choix!=='appareil'?'<button type="button" class="sd-sauv-annuler" data-id="'+esc(e.id)+'">Annuler cette restauration</button>':''))
          +'</li>';
      }).join('')+'</ul></section>';
  }
  if(archives.length){
    h+='<section class="sd-sauv-bloc"><h2>Profils mis de côté</h2><p>Ils ne sont plus proposés dans « Changer de profil », mais rien n’est effacé.</p><ul class="sd-sauv-journal">'
      +archives.map(function(e){
        var r=resumeProfil(e.p);
        return '<li><b>'+esc(nomProfil(e.p,e.id))+'</b><small>'+r.etoiles+' étoiles · '+r.flammes+' flammes · '+r.badges+' badges</small>'
          +'<button type="button" class="sd-sauv-reactiver" data-id="'+esc(e.id)+'">Remettre dans la liste</button></li>';
      }).join('')+'</ul></section>';
  }
  return h;
}
function vueSauvegardeProfil(){
  stopVoix();
  if(!window.isSecureContext||!crypto.subtle){
    APP.innerHTML=stardustSettings('Sauvegarde locale','<p>Le chiffrement est indisponible sur cet appareil.</p>','#qui');
    return;
  }
  var profils=profilsLocaux();
  if(!profils.some(function(e){return e.id===QUI;})&&localStorage.getItem(CLE()))profils.unshift({id:QUI,p:lire()});
  APP.innerHTML=stardustSettings('Sauvegarde locale',
    '<div class="sd-sauv">'
    +'<form class="sd-welcome-form sd-sauv-bloc" id="sdSauvExport"><h2>1. Sauvegarder un profil</h2>'
    +'<p>Un fichier chiffré, à garder hors de l’appareil. La phrase secrète se garde à part : sans elle, le fichier ne s’ouvre pas.</p>'
    +'<label>Profil <select name="profil">'+profils.map(function(e){
        return '<option value="'+esc(e.id)+'"'+(e.id===QUI?' selected':'')+'>'+esc(nomProfil(e.p,e.id))+'</option>';
      }).join('')+'</select></label>'
    +'<label>Phrase secrète (12 caractères au moins) <input name="secret" type="password" minlength="12" maxlength="160" autocomplete="new-password" required></label>'
    +'<label>La même, encore une fois <input name="secret2" type="password" minlength="12" maxlength="160" autocomplete="new-password" required></label>'
    +'<button type="submit">Télécharger la sauvegarde</button><p role="status"></p></form>'
    +'<form class="sd-welcome-form sd-sauv-bloc" id="sdSauvImport"><h2>2. Restaurer une sauvegarde</h2>'
    +'<p>Rien n’est modifié tant que tu n’as pas choisi. Aucun profil n’est effacé ni fusionné.</p>'
    +'<label>Fichier de sauvegarde <input name="fichier" type="file" accept=".brainer,application/json" required></label>'
    +'<label>Phrase secrète <input name="secret" type="password" minlength="12" maxlength="160" autocomplete="off" required></label>'
    +'<button type="submit">Voir ce que contient la sauvegarde</button><p role="status"></p>'
    +'<div class="sd-sauv-apercu" hidden></div></form>'
    +'<div id="sdSauvJournal">'+blocJournal()+'</div></div>','#qui');

  var fx=APP.querySelector('#sdSauvExport'), sx=fx.querySelector('[role=status]');
  fx.onsubmit=async function(e){
    e.preventDefault();
    var b=fx.querySelector('button[type=submit]');
    if(fx.elements.secret.value!==fx.elements.secret2.value){sx.textContent='Les deux phrases secrètes ne sont pas identiques.';return;}
    b.disabled=true;sx.textContent='Chiffrement en cours…';
    try{
      var id=fx.elements.profil.value, texte=await exporterProfil(fx.elements.secret.value,id);
      var url=URL.createObjectURL(new Blob([texte],{type:'application/json'}));
      var lien=document.createElement('a');lien.href=url;lien.download='brainer-'+jour()+'.brainer';
      document.body.appendChild(lien);lien.click();lien.remove();
      setTimeout(function(){URL.revokeObjectURL(url);},1000);
      var r=resumeProfil(JSON.parse(localStorage.getItem(prefixeProfil(id))),annexesDe(prefixeProfil(id)));
      sx.textContent='Sauvegarde téléchargée : '+r.etoiles+' étoiles, '+r.flammes+' flammes, '+r.badges+' badges, '+r.jetons+' jetons. Range le fichier et note la phrase secrète à part.';
      fx.elements.secret.value=fx.elements.secret2.value='';
    }catch(err){sx.textContent='Impossible de créer la sauvegarde. Le profil reste inchangé.';}
    finally{b.disabled=false;}
  };

  var fi=APP.querySelector('#sdSauvImport'), si=fi.querySelector('[role=status]'), ap=fi.querySelector('.sd-sauv-apercu');
  var sauvegarde=null;
  function fermerApercu(){sauvegarde=null;ap.hidden=true;ap.innerHTML='';}
  fi.elements.fichier.onchange=fermerApercu;
  fi.elements.secret.oninput=fermerApercu;
  fi.onsubmit=async function(e){
    e.preventDefault();
    var b=fi.querySelector('button[type=submit]');
    fermerApercu();b.disabled=true;si.textContent='Ouverture du fichier…';
    try{
      var fichier=fi.elements.fichier.files[0];
      if(!fichier||fichier.size>LIMITE_SAUVEGARDE*2)throw Error('Fichier absent ou trop volumineux');
      sauvegarde=await lireFichierProfil(await fichier.text(),fi.elements.secret.value);
      si.textContent='Fichier vérifié : '+nomProfil(sauvegarde.profil,'')+(sauvegarde.meta.exporte?', sauvegardé le '+dateCourteSauvegarde(sauvegarde.meta.exporte):'')+'.';
      montrerApercu();
    }catch(err){si.textContent='Impossible d’ouvrir la sauvegarde. Vérifie le fichier et la phrase secrète.';}
    finally{b.disabled=false;}
  };
  function montrerApercu(){
    var corres=correspondancesProfil(sauvegarde), h='';
    if(!corres.length){
      h+='<p>Aucun profil « '+esc(sauvegarde.profil.sdNom)+' » sur cet appareil.</p>'+tableauComparaison(null,sauvegarde)
        +'<fieldset class="sd-sauv-choix"><legend>Que faire ?</legend>'
        +'<label><input type="radio" name="choix" value="nouveau"> Restaurer ce profil sur cet appareil</label></fieldset>';
    }else{
      if(corres.length>1){
        h+='<p><b>Plusieurs profils portent ce prénom.</b> Choisis celui à comparer : rien ne sera relié automatiquement.</p>'
          +'<label>Profil à comparer <select name="compare"><option value="">— choisir —</option>'
          +corres.map(function(c,i){var r=resumeProfil(c.p);return '<option value="'+esc(c.id)+'">'+esc(nomProfil(c.p,c.id))+' n°'+(i+1)+' · '+r.etoiles+' étoiles'+(c.archive?' · mis de côté':'')+'</option>';}).join('')
          +'</select></label>';
      }else{
        h+='<p>Un profil « '+esc(nomProfil(corres[0].p,corres[0].id))+' » existe déjà ici. Compare, puis choisis la référence.</p>'
          +'<input type="hidden" name="compare" value="'+esc(corres[0].id)+'">';
      }
      h+='<div class="sd-sauv-tableau">'+(corres.length===1?tableauComparaison(corres[0],sauvegarde):'')+'</div>'
        +'<fieldset class="sd-sauv-choix"'+(corres.length>1?' disabled':'')+'><legend>Quel profil fait référence ?</legend>'
        +'<label><input type="radio" name="choix" value="sauvegarde"> <span><b>La sauvegarde.</b> Elle est restaurée et devient le profil actif. Le profil de l’appareil est mis de côté, intact.</span></label>'
        +'<label><input type="radio" name="choix" value="appareil"> <span><b>Le profil de cet appareil.</b> Rien n’est importé. Garde le fichier comme archive.</span></label>'
        +'<label><input type="radio" name="choix" value="deux"> <span><b>Garder les deux</b>, sans choisir pour l’instant. Les deux apparaissent dans « Changer de profil ».</span></label>'
        +'</fieldset>';
    }
    h+='<p class="sd-sauv-rappel">Aucune addition des soldes, aucun maximum par compteur : un seul profil fait foi.</p>'
      +'<button type="button" class="sd-sauv-appliquer" disabled>Appliquer ce choix</button>';
    ap.innerHTML=h;ap.hidden=false;
    var sel=ap.querySelector('select[name=compare]'), fs=ap.querySelector('fieldset'), go_=ap.querySelector('.sd-sauv-appliquer');
    function etat(){go_.disabled=!(ap.querySelector('input[name=choix]:checked')&&(!sel||sel.value));}
    if(sel)sel.onchange=function(){
      var c=corres.find(function(x){return x.id===sel.value;});
      ap.querySelector('.sd-sauv-tableau').innerHTML=c?tableauComparaison(c,sauvegarde):'';
      fs.disabled=!c;etat();
    };
    ap.querySelectorAll('input[name=choix]').forEach(function(r){r.onchange=etat;});
    go_.onclick=async function(){
      var choix=ap.querySelector('input[name=choix]:checked'), cmp=ap.querySelector('[name=compare]');
      if(!sauvegarde||!choix)return;
      go_.disabled=true;
      try{
        var entree=await appliquerChoixSauvegarde(sauvegarde,choix.value,cmp?cmp.value:'');
        fermerApercu();fi.reset();
        si.textContent={sauvegarde:'C’est fait : la sauvegarde est le profil actif. L’ancien profil est mis de côté, intact.',
          appareil:'Rien n’a été importé. Le profil de l’appareil reste la référence.',
          deux:'Copie créée. Les deux profils sont dans « Changer de profil ».',
          nouveau:'Profil restauré. Il est disponible dans « Changer de profil ».'}[entree.choix]
          +(entree.choix!=='appareil'?' Tu peux annuler plus bas.':'');
        APP.querySelector('#sdSauvJournal').innerHTML=blocJournal();brancherJournal();
      }catch(err){si.textContent='Espace insuffisant ou erreur d’écriture : rien n’a été modifié.';go_.disabled=false;}
    };
  }
  function brancherJournal(){
    APP.querySelectorAll('.sd-sauv-annuler').forEach(function(b){
      b.onclick=async function(){
        b.disabled=true;
        try{
          var r=await annulerRestauration(b.dataset.id);
          si.textContent='Restauration annulée.'+(r.copie==='misedecote'?' La copie avait servi : elle est mise de côté, pas effacée.':'')
            +(r.origineIntacte===true?' Le profil d’origine est identique à avant.':'')
            +(r.origineIntacte===false?' Attention : le profil d’origine a changé depuis la restauration.':'');
        }catch(e){si.textContent='Impossible d’annuler. Rien n’a été modifié.';}
        APP.querySelector('#sdSauvJournal').innerHTML=blocJournal();brancherJournal();
      };
    });
    APP.querySelectorAll('.sd-sauv-reactiver').forEach(function(b){
      b.onclick=function(){
        try{reactiverProfilArchive(b.dataset.id);si.textContent='Profil remis dans « Changer de profil ».';}
        catch(e){si.textContent='Impossible pour l’instant.';}
        APP.querySelector('#sdSauvJournal').innerHTML=blocJournal();brancherJournal();
      };
    });
  }
  brancherJournal();
}
