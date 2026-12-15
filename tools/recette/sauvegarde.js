const {chromium}=require('playwright');const fs=require('fs');
const U=process.env.BRAINER_URL||'http://127.0.0.1:8765/brainer-test/index.html';
const A='profil:'+'a'.repeat(32), B='profil:'+'b'.repeat(32);
let ok=0,ko=0;function check(c,m){if(c){ok++;console.log('OK ',m)}else{ko++;console.log('KO ',m)}}
(async()=>{
 const br=await chromium.launch();const ctx=await br.newContext({acceptDownloads:true,viewport:{width:390,height:844}});
 const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto(U);
 await pg.evaluate(([A])=>{localStorage.clear();
  const p={pts:1200,flamme:1,flammes:5,jour:'2026-12-14',defi:'',qcm:7,parfaits:2,badges:['b1','b2'],fiches:{'geo-c1':{}},ech:1,sem:'',joursSem:0,jetons:3,jeuxJour:'2026-12-14',jeuxParties:2,v2:1,v3:1,v4:1,v5:1,sdNom:'Testa',champInconnu:{x:1}};
  localStorage.setItem('brainertest:'+A,JSON.stringify(p));localStorage.setItem('brainertest:'+A+':quiz','{"q":1}');
  localStorage.setItem('brainertest:Alix',JSON.stringify({pts:600,flammes:4,badges:[],sdNom:'Alix'}));
  localStorage.setItem('brainertest:qui',A);},[A]);
 const snap=()=>pg.evaluate(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=localStorage.getItem(k)}return o});
 await pg.goto(U+'#sauvegarde');await pg.waitForSelector('#sdSauvExport');
 const avant=await snap(); // après la visite du jour (flammes/badges du jour déjà comptés par l'app)
 check(await pg.$$eval('#sdSauvExport option',o=>o.length)===2,'export : deux profils proposés');
 await pg.fill('#sdSauvExport [name=secret]','phrase secrete test');await pg.fill('#sdSauvExport [name=secret2]','phrase differente');
 await pg.click('#sdSauvExport button[type=submit]');
 check((await pg.textContent('#sdSauvExport [role=status]')).includes('pas identiques'),'export : phrases différentes refusées');
 await pg.fill('#sdSauvExport [name=secret2]','phrase secrete test');
 const [dl]=await Promise.all([pg.waitForEvent('download'),pg.click('#sdSauvExport button[type=submit]')]);
 const fichier=require('os').tmpdir()+'/test.brainer';await dl.saveAs(fichier);
 check(/^brainer-\d{4}-\d{2}-\d{2}\.brainer$/.test(dl.suggestedFilename()),'export : nom de fichier daté sans prénom '+dl.suggestedFilename());
 await pg.waitForFunction(()=>document.querySelector('#sdSauvExport [role=status]').textContent.includes('1200 étoiles'));
 check(true,'export : résumé affiché');
 {const n=await snap();const d=Object.keys(Object.assign({},n,avant)).filter(k=>n[k]!==avant[k]);console.log('DIFF',d.map(k=>k+' '+String(avant[k]).slice(0,200)+' => '+String(n[k]).slice(0,200)));check(d.length===0,'export : stockage inchangé');}
 // divergence locale
 await pg.evaluate(([A])=>{const p=JSON.parse(localStorage.getItem('brainertest:'+A));p.pts=1500;localStorage.setItem('brainertest:'+A,JSON.stringify(p));},[A]);
 const refA=await pg.evaluate(([A])=>localStorage.getItem('brainertest:'+A),[A]);
 async function ouvrir(secret){
  await pg.goto(U+'#sauvegarde');await pg.waitForSelector('#sdSauvImport');
  await pg.setInputFiles('#sdSauvImport [name=fichier]',fichier);await pg.fill('#sdSauvImport [name=secret]',secret);
  await pg.click('#sdSauvImport button[type=submit]');
  await pg.waitForFunction(()=>!/Ouverture/.test(document.querySelector('#sdSauvImport [role=status]').textContent),null,{timeout:30000});
 }
 const n0=Object.keys(await snap()).length;
 await ouvrir('mauvaise phrase!!');
 check((await pg.textContent('#sdSauvImport [role=status]')).includes('Impossible'),'import : mauvaise phrase refusée');
 check(Object.keys(await snap()).length===n0,'import : rien écrit après échec');
 await ouvrir('phrase secrete test');
 check(await pg.isVisible('.sd-sauv-compare'),'aperçu : tableau de comparaison');
 const ec=await pg.$$eval('.sd-sauv-compare tr.ecart th',t=>t.map(x=>x.textContent));
 check(ec.length===1&&ec[0].includes('Étoiles'),'aperçu : seul l’écart d’étoiles signalé '+JSON.stringify(ec));
 check(await pg.isDisabled('.sd-sauv-appliquer'),'aperçu : bouton désactivé sans choix');
 check(Object.keys(await snap()).length===n0,'aperçu : rien écrit');
 await pg.screenshot({path:require('os').tmpdir()+'/sauv-apercu.png',fullPage:true});
 // choix sauvegarde
 await pg.check('input[value=sauvegarde]');await pg.click('.sd-sauv-appliquer');
 await pg.waitForFunction(()=>/C’est fait/.test(document.querySelector('#sdSauvImport [role=status]').textContent));
 let st=await pg.evaluate(()=>({qui:localStorage.getItem('brainertest:qui'),arch:JSON.parse(localStorage.getItem('brainertest:profils-archives')),j:JSON.parse(localStorage.getItem('brainertest:restaurations')),liste:profilsLocaux().map(e=>e.id)}));
 const copie=st.j[0].copie;
 check(st.qui===copie&&copie!==A,'référence sauvegarde : copie active');
 check(st.arch.includes(A)&&!st.liste.includes(A),'référence sauvegarde : ancien profil mis de côté et masqué');
 check(await pg.evaluate(([A])=>localStorage.getItem('brainertest:'+A),[A])===refA,'référence sauvegarde : ancien profil intact');
 const cp=await pg.evaluate(c=>JSON.parse(localStorage.getItem('brainertest:'+c)),copie);
 console.log(JSON.stringify(cp));check(cp.pts===1200&&cp.jetons===3&&cp.flammes===6&&cp.badges.length===6&&cp.champInconnu&&cp.sdOrigine.type==='restauration','copie : compteurs du fichier, champ inconnu gardé, origine notée');
 check(await pg.evaluate(c=>localStorage.getItem('brainertest:'+c+':quiz'),copie)==='{"q":1}','copie : annexe quiz restaurée');
 // annuler
 await pg.click('.sd-sauv-annuler');
 await pg.waitForFunction(()=>/annulée/.test(document.querySelector('#sdSauvImport [role=status]').textContent));
 check((await pg.textContent('#sdSauvImport [role=status]')).includes('identique à avant'),'annulation : profil d’origine vérifié identique');
 st=await pg.evaluate(c=>({qui:localStorage.getItem('brainertest:qui'),arch:JSON.parse(localStorage.getItem('brainertest:profils-archives')),c:localStorage.getItem('brainertest:'+c),cq:localStorage.getItem('brainertest:'+c+':quiz')}),copie);
 check(st.qui===A&&st.arch.length===0&&st.c===null&&st.cq===null,'annulation : pointeur rétabli, copie inutilisée retirée');
 const apres=await snap();delete apres['brainertest:restaurations'];delete apres['brainertest:profils-archives'];
 const attendu=Object.assign({},avant,{['brainertest:'+A]:refA});
 check(JSON.stringify(Object.keys(apres).sort())===JSON.stringify(Object.keys(attendu).sort())&&Object.keys(attendu).every(k=>apres[k]===attendu[k]),'annulation : stockage identique à avant restauration');
 // garder les deux, puis jouer sur la copie, puis annuler
 await ouvrir('phrase secrete test');await pg.check('input[value=deux]');await pg.click('.sd-sauv-appliquer');
 await pg.waitForFunction(()=>/Copie créée/.test(document.querySelector('#sdSauvImport [role=status]').textContent));
 st=await pg.evaluate(()=>({qui:localStorage.getItem('brainertest:qui'),j:JSON.parse(localStorage.getItem('brainertest:restaurations'))}));
 const c2=st.j[0].copie;check(st.qui===A,'garder les deux : profil actif inchangé');
 await pg.evaluate(c=>{const p=JSON.parse(localStorage.getItem('brainertest:'+c));p.pts+=50;localStorage.setItem('brainertest:'+c,JSON.stringify(p));},c2);
 await pg.goto(U+'#sauvegarde');await pg.waitForSelector('.sd-sauv-annuler');await pg.click('.sd-sauv-annuler');
 await pg.waitForFunction(()=>/annulée/.test(document.querySelector('#sdSauvImport [role=status]').textContent));
 st=await pg.evaluate(c=>({c:localStorage.getItem('brainertest:'+c),arch:JSON.parse(localStorage.getItem('brainertest:profils-archives'))}),c2);
 check(st.c!==null&&JSON.parse(st.c).pts===1250&&st.arch.includes(c2),'annulation après usage : copie conservée et mise de côté');
 check(await pg.isVisible('.sd-sauv-reactiver'),'profils mis de côté listés avec « Remettre dans la liste »');
 // appareil
 const n1=await snap();
 await ouvrir('phrase secrete test');
 // désormais deux "Testa" (A + c2 archivée) => ambigu
 check(await pg.isVisible('select[name=compare]'),'ambiguïté : choix du profil à comparer exigé');
 check(await pg.$eval('.sd-sauv-choix',f=>f.disabled),'ambiguïté : choix bloqué tant que rien n’est sélectionné');
 await pg.selectOption('select[name=compare]',A);
 check(await pg.isVisible('.sd-sauv-compare'),'ambiguïté : tableau après sélection');
 await pg.check('input[value=appareil]');await pg.click('.sd-sauv-appliquer');
 await pg.waitForFunction(()=>/Rien n’a été importé/.test(document.querySelector('#sdSauvImport [role=status]').textContent));
 const n2=await snap();
 check(Object.keys(n2).every(k=>k==='brainertest:restaurations'||n2[k]===n1[k])&&Object.keys(n2).length===Object.keys(n1).length,'référence appareil : rien importé, seul le journal change');
 // ancien format (sans meta)
 const ancien=await pg.evaluate(async([A])=>{const s=instantaneProfil(A);delete s.meta;const sel=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  const k=await cleSauvegarde('phrase secrete test',sel);const c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(JSON.stringify(s))));
  const t=JSON.stringify({format:FORMAT_SAUVEGARDE,sel:encoderSauvegarde(sel),iv:encoderSauvegarde(iv),contenu:encoderSauvegarde(c)});const r=await lireFichierProfil(t,'phrase secrete test');return r.meta.exporte===''&&r.profil.pts===1500;},[A]);
 check(ancien,'compatibilité : fichier sans date d’export accepté');
 // nouveau profil (aucune correspondance)
 await pg.evaluate(()=>{const ks=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('brainertest:profil:'))ks.push(k)}ks.forEach(k=>{const p=JSON.parse(localStorage.getItem(k));if(p&&p.sdNom==='Testa'){p.sdNom='Autre';localStorage.setItem(k,JSON.stringify(p))}})});
 await ouvrir('phrase secrete test');
 check(await pg.isVisible('input[value=nouveau]'),'sans correspondance : proposition de restaurer');
 await pg.goto(U+'#profils');await pg.waitForSelector('.quib');
 check(errs.length===0,'aucune erreur JS '+errs.join('|'));
 console.log(`\n${ok} OK, ${ko} KO`);await br.close();
})();
