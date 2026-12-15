/* Recette du lot 1 (sauvegarde parent), profils fictifs uniquement. */
const {chromium}=require('playwright');const os=require('os');
const U=process.env.BRAINER_URL||'http://127.0.0.1:8765/brainer-test/index.html';
const A='profil:'+'a'.repeat(32), B='profil:'+'b'.repeat(32);
let ok=0,ko=0;function check(c,m){if(c){ok++;console.log('PASS',m)}else{ko++;console.log('FAIL',m)}}
(async()=>{
 const br=await chromium.launch();const ctx=await br.newContext({acceptDownloads:true,viewport:{width:390,height:844}});
 const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto(U);
 await pg.evaluate(([A,B])=>{localStorage.clear();
  const mk=(n,pts,x)=>JSON.stringify(Object.assign({pts,flamme:1,flammes:5,jour:'',defi:'',qcm:7,parfaits:2,badges:['b1','b2'],fiches:{'geo-c1':{}},ech:1,sem:'',joursSem:0,jetons:3,v2:1,v3:1,v4:1,v5:1,sdNom:n},x||{}));
  localStorage.setItem('brainertest:'+A,mk('Testa',1200,{champInconnu:{x:1}}));localStorage.setItem('brainertest:'+A+':quiz','{"q":1}');
  localStorage.setItem('brainertest:'+B,mk('Testb',300));localStorage.setItem('brainertest:qui',A);},[A,B]);
 const snap=()=>pg.evaluate(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=localStorage.getItem(k)}return o});
 const statut=()=>pg.textContent('form [role=status]');
 await pg.goto(U+'#sauvegarde');await pg.waitForSelector('#sdProfils button');
 const avant=await snap();
 await pg.click('#sdProposer');
 const phrase=await pg.inputValue('[name=secret]');
 check(/^[a-z]+(-[a-z]+){3}-\d{2}$/.test(phrase),'phrase secrète proposée : '+phrase);
 const [dl]=await Promise.all([pg.waitForEvent('download'),pg.click('button[value=exporter]')]);
 const fichier=os.tmpdir()+'/test.brainer';await dl.saveAs(fichier);
 check(dl.suggestedFilename().endsWith('.brainer'),'export : fichier '+dl.suggestedFilename());
 await pg.waitForFunction(()=>/téléchargée/.test(document.querySelector('form [role=status]').textContent));
 check(JSON.stringify(await snap())===JSON.stringify(avant),'export : stockage inchangé');
 async function ouvrir(secret){
  await pg.goto(U+'#');await pg.goto(U+'#sauvegarde');await pg.waitForSelector('#sdProfils');
  await pg.setInputFiles('[name=fichier]',fichier);await pg.fill('[name=secret]',secret);
  await pg.click('button[value=ouvrir]');
  await pg.waitForFunction(()=>/Fichier lu|Impossible/.test(document.querySelector('form [role=status]').textContent),null,{timeout:30000});
 }
 const n0=Object.keys(await snap()).length;
 await ouvrir('mauvaise phrase!!');
 check((await statut()).includes('Impossible')&&Object.keys(await snap()).length===n0,'mauvaise phrase : refus, rien écrit');
 await ouvrir(phrase);
 const ap=await pg.textContent('#sdApercu');
 check(/Testa/.test(ap)&&/1200/.test(ap)&&await pg.isVisible('#sdValiderCopie'),'aperçu avant import : contenu affiché');
 check(Object.keys(await snap()).length===n0,'aperçu : rien écrit');
 await pg.click('#sdValiderCopie');
 let s=await snap();const copie=Object.keys(s).find(k=>/^brainertest:profil:[0-9a-f]{32}$/.test(k)&&!avant[k]).slice(12);
 const cp=JSON.parse(s['brainertest:'+copie]);
 const src=JSON.parse(avant['brainertest:'+A]);
 check(['pts','jetons','flammes','qcm','parfaits'].every(k=>cp[k]===src[k])&&cp.badges.join()===src.badges.join()&&cp.champInconnu&&s['brainertest:'+copie+':quiz']==='{"q":1}','copie : compteurs, annexe et champ inconnu identiques');
 check(s['brainertest:'+A]===avant['brainertest:'+A]&&s['brainertest:'+B]===avant['brainertest:'+B]&&s['brainertest:qui']===A,'copie : profils existants et profil actif intacts');
 await pg.click('#sdAnnulerCopie');
 s=await snap();check(JSON.stringify(s)===JSON.stringify(avant),'annuler la copie : retour exact à l’état d’avant');
 // choix du profil de référence : la mémoire doit suivre
 await pg.click(`#sdProfils button[data-id="${B}"]`);
 const ref=await pg.evaluate(()=>({qui:localStorage.getItem('brainertest:qui'),mem:QUI}));
 check(ref.qui===B&&ref.mem===B,'profil de référence : pointeur stocké et profil en mémoire alignés');
 await pg.evaluate(()=>enregistrer('math-fractions',10,10,false,1,null,false,'r1'));
 s=await snap();
 check(s['brainertest:'+A]===avant['brainertest:'+A]&&JSON.parse(s['brainertest:'+B]).pts>300,'après choix, les étoiles vont au profil choisi, l’autre reste intact');
 // copie devenue référence puis utilisée : l'annulation la conserve
 await pg.click(`#sdProfils button[data-id="${A}"]`);
 await ouvrir(phrase);await pg.click('#sdValiderCopie');
 s=await snap();const c2=Object.keys(s).find(k=>/^brainertest:profil:[0-9a-f]{32}$/.test(k)&&k!=='brainertest:'+A&&k!=='brainertest:'+B).slice(12);
 await pg.click(`#sdProfils button[data-id="${c2}"]`);
 await pg.evaluate(()=>enregistrer('math-fractions',10,10,false,1,null,false,'r2'));
 await pg.click('#sdAnnulerCopie');
 s=await snap();
 check(s['brainertest:'+c2]!==undefined&&JSON.parse(s['brainertest:'+c2]).pts>1200,'annuler une copie qui a servi : elle est conservée');
 check(s['brainertest:qui']===A&&await pg.evaluate(()=>QUI)===(A),'annuler : le profil d’avant redevient actif (stockage et mémoire)');
 // ancien fichier sans date
 const ancien=await pg.evaluate(async([A])=>{const s=instantaneProfil();delete s.date;const sel=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  const k=await cleSauvegarde('phrase secrete test',sel);const c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(JSON.stringify(s))));
  const t=JSON.stringify({format:FORMAT_SAUVEGARDE,sel:encoderSauvegarde(sel),iv:encoderSauvegarde(iv),contenu:encoderSauvegarde(c)});
  const r=await lireFichierProfil(t,'phrase secrete test');return resumeSauvegarde(r).date==='date inconnue';},[A]);
 check(ancien,'ancien format sans date : accepté');
 check(errs.length===0,'aucune erreur JavaScript '+errs.join('|'));
 console.log(`\n${ok} PASS, ${ko} FAIL`);await br.close();process.exit(ko?1:0);
})();
