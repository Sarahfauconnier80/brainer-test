/* Recette du pilote géographie (geo-c1), profils fictifs uniquement.
   Parcours complet par clics réels, de la fiche au bilan, plus non-régression. */
const {chromium,devices}=require('playwright');const os=require('os');
const BASE=process.env.BRAINER_URL||'http://127.0.0.1:8765/brainer-test/index.html';
const A='profil:'+'d'.repeat(32), B='profil:'+'e'.repeat(32);
const SHOTS=process.env.BRAINER_SHOTS||os.tmpdir();
let ok=0,ko=0;const lignes=[];
function check(c,m){if(c){ok++;console.log('PASS',m)}else{ko++;console.log('FAIL',m)}lignes.push([c?'PASS':'FAIL',m]);}
const profil=(n)=>JSON.stringify({pts:500,flamme:1,flammes:3,jour:'',defi:'',qcm:2,parfaits:0,badges:['depart'],fiches:{},ech:1,sem:'',joursSem:0,jetons:1,v2:1,v3:1,v4:1,v5:1,sdNom:n});

async function repondre(pg,juste){
  // répond à la question courante, juste ou fausse, par les vrais contrôles
  const info=await pg.evaluate(()=>{const c=itemCourant();return {t:c.q.t,r:c.q.r,n:(c.q.o||[]).length,sel:(c.q.sel||[]).map(s=>s.r),g:(c.q.g||[]).length};});
  if(info.t==='qcm'||info.t==='vf'){
    const ks=await pg.$$eval('#cq .opt',o=>o.map(x=>+x.dataset.k));
    const faux=ks.filter(x=>x!==info.r);
    const k=juste?info.r:faux[0];
    await pg.click(`#cq .opt[data-k="${k}"] .sd-direct`);
    if(!juste&&await pg.$('#cq .expl.essai')){ // seconde tentative en entraînement : on se trompe encore
      await pg.click(`#cq .opt[data-k="${faux[1]!==undefined?faux[1]:info.r}"] .sd-direct`);
    }
  }else{
    const sels=await pg.$$('#cq select');
    for(let i=0;i<sels.length;i++){
      const v=info.t==='trou'?info.sel[i]:i;
      const val=juste?v:(info.t==='trou'?(v+1)%2:(i+1)%sels.length);
      await sels[i].selectOption(String(val));
    }
    await pg.click('#valide');
  }
  await pg.waitForSelector('#suivant');
}
async function debordement(pg){return pg.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1);}

(async()=>{
 const br=await chromium.launch();
 const ctx=await br.newContext({viewport:{width:390,height:844},deviceScaleFactor:1});
 const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto(BASE);
 await pg.waitForFunction(()=>navigator.serviceWorker.controller&&performance.getEntriesByType('navigation')[0]?.type==='reload');
 await pg.evaluate(([A,B,pa,pb])=>{localStorage.clear();localStorage.setItem('brainertest:'+A,pa);localStorage.setItem('brainertest:'+B,pb);localStorage.setItem('brainertest:qui',A);},[A,B,profil('Fictif A'),profil('Fictif B')]);
 await pg.reload();await pg.waitForFunction(()=>MANIFESTE_PRET);
 const lireP=(id)=>pg.evaluate(id=>JSON.parse(localStorage.getItem('brainertest:'+id)),id);

 // 1. Accès depuis la matière
 await pg.goto(BASE+'#m-GEO');await pg.waitForTimeout(600);
 const lien=pg.locator('a[href="#f-geo-c1"]').first();
 check(await lien.isVisible(),'entrée : la matière Géographie propose le chapitre');
 await lien.click();
 await pg.waitForSelector('.geo-pilote .b-entete');
 check(await pg.$$eval('.geo-etapes ol a',a=>a.length)===6,'barre d’étapes : 6 étapes');
 check((await pg.textContent('.geo-etapes a[aria-current]')).includes('Je découvre'),'Je découvre : étape courante signalée');
 check(await pg.isVisible('.graphique'),'Je découvre : graphique de population');
 check(await pg.isVisible('.b-entete-img'),'Je découvre : illustration présente');
 const poids=await pg.evaluate(()=>{const r=document.querySelector('#geoMonde .geo-memo td.retenir'),e=document.querySelector('#geoMonde .geo-memo td.explique');return [getComputedStyle(r).fontWeight,getComputedStyle(e).fontWeight];});
 check(+poids[0]>=700&&+poids[1]<=400,'règle des tableaux : gauche gras '+poids[0]+', droite normal '+poids[1]);
 check(await pg.$$eval('#geoMonde .b-stabilo',m=>m.length)===1,'Stabilo réservé à l’essentiel (1 surlignage page 1)');
 await pg.screenshot({path:SHOTS+'/geo-decouvre.png',fullPage:true});
 await pg.click('.geo-vers-chine');
 check(await pg.isVisible('#geoChine')&&!(await pg.isVisible('#geoMonde')),'Je découvre : page La Chine');
 await pg.click('#geoChine .b-devoiler');
 check(await pg.isVisible('#geoChine .b-reponse'),'rappel actif : réponse dévoilée');
 await pg.click('#geoTabMonde');check(await pg.isVisible('#geoMonde'),'onglet Le monde');
 await pg.click('.integral summary');check(await pg.isVisible('.integral .b-bloc'),'cours intégral accessible');

 // 2. Je mémorise
 await pg.click('.geo-pilote a.geo-suite');await pg.waitForSelector('.geo-bascule');
 check(await pg.evaluate(()=>location.hash==='#memo-geo-c1'),'étape suivante → Je mémorise');
 await pg.click('.geo-bascule');
 check(await pg.$$eval('.geo-cacheable tr.geo-cache',t=>t.length)>20,'Je mémorise : réponses de gauche cachées');
 await pg.click('.geo-cacheable tr.geo-cache .geo-voir');
 check(await pg.$$eval('.geo-cacheable tr:not(.geo-cache)',t=>t.length)===1,'Je mémorise : une réponse dévoilée à la demande');
 await pg.screenshot({path:SHOTS+'/geo-memorise.png',fullPage:true});

 // 3. Je m'entraîne : seconde tentative
 await pg.click('.geo-etapes a[href="#entrainement-geo-c1"]');await pg.waitForSelector('#cq');
 let t=await pg.evaluate(()=>({auto:SESSION.autonome,ent:SESSION.entrainement}));
 check(!t.auto&&t.ent,'Je m’entraîne : session d’entraînement (non autonome)');
 for(let i=0;i<10;i++){const q=await pg.evaluate(()=>itemCourant().q);if(q.t==='qcm'&&q.o.length>=3)break;await repondre(pg,true);await pg.click('#suivant');}
 const qq=await pg.evaluate(()=>itemCourant().q);
 const fk=(await pg.$$eval('#cq .opt',o=>o.map(x=>+x.dataset.k))).find(x=>x!==qq.r);
 await pg.click(`#cq .opt[data-k="${fk}"] .sd-direct`);
 check(/Essaie encore/.test(await pg.textContent('#cq .expl')),'Je m’entraîne : seconde tentative proposée après une erreur');
 await pg.click(`#cq .opt[data-k="${qq.r}"] .sd-direct`);
 check(/rattrapé/.test(await pg.textContent('#cq .expl')),'Je m’entraîne : rattrapage reconnu, correction visible');
 await pg.screenshot({path:SHOTS+'/geo-entrainement.png',fullPage:true});

 // 4. Je me teste : test autonome distinct, correction au bilan, reprise
 await pg.click('.geo-etapes a[href="#q-geo-c1"]');
 await pg.waitForFunction(()=>location.hash==='#q-geo-c1'&&SESSION&&!SESSION.entrainement&&document.querySelector('#cq'));
 t=await pg.evaluate(()=>({auto:SESSION.autonome,bilan:SESSION.correctionsAuBilan,total:SESSION.total}));
 check(t.auto&&t.bilan,'Je me teste : test autonome, pas de reprise de l’entraînement '+JSON.stringify(t)+' '+await pg.evaluate(()=>location.hash));
 const avant=await lireP(A);
 await repondre(pg,false);
 const marque=await pg.evaluate(()=>({j:document.querySelectorAll('#cq .juste,#cq .faux,#cq .sd-quiz-correct').length,e:document.querySelector('#cq .expl').textContent}));
 check(marque.j===0&&/Réponse enregistrée/.test(marque.e),'Je me teste : aucune correction pendant le test');
 await pg.click('#suivant');await repondre(pg,true);await pg.click('#suivant');
 const pos=await pg.evaluate(()=>SESSION.pos);
 await pg.reload();await pg.waitForSelector('#cq');
 check(await pg.evaluate(()=>SESSION.pos)===pos&&await pg.evaluate(()=>SESSION.autonome),'reprise après interruption : même question, toujours autonome');
 let n=0;while(await pg.evaluate(()=>SESSION&&SESSION.pos<SESSION.total&&!SESSION.cloture)&&n<30){await repondre(pg,n%3!==0);n++;await pg.click('#suivant');await pg.waitForTimeout(80);}
 await pg.waitForSelector('.lb-resultat');
 check(/\d+\/\d+/.test(await pg.textContent('.lb-resultat h1')),'bilan : score affiché '+(await pg.textContent('.lb-resultat h1')));
 check(await pg.$eval('.lb-reformulation details[open] li',x=>!!x).catch(()=>false),'bilan : correction ouverte, explications visibles');
 check(await pg.$$eval('.lb-reformulation li',l=>l.length)===t.total,'bilan : toutes les questions corrigées');
 const apres=await lireP(A);
 check(apres.pts>avant.pts&&apres.qcm===avant.qcm+1,'récompenses : étoiles créditées ('+avant.pts+' → '+apres.pts+'), test compté');
 check(JSON.stringify(await lireP(B))===profil('Fictif B'),'profil fictif B intact');
 await pg.screenshot({path:SHOTS+'/geo-bilan.png',fullPage:true});
 // double gain : rejouer le bilan du même test ne recrédite pas
 const pts1=(await lireP(A)).pts;
 await pg.evaluate(()=>{try{bilan();}catch(e){}});
 check((await lireP(A)).pts===pts1,'pas de double gain au bilan rejoué');
 const corriger=await pg.$('[data-lb=corriger]');
 check(!!corriger,'bilan : « Je corrige mes erreurs » proposé');
 if(corriger){
  await corriger.click();await pg.waitForSelector('#cq');
  check(await pg.evaluate(()=>SESSION.mode==='reprise'),'consolidation : reprise des erreurs lancée');
  await repondre(pg,true);
  check(/Bonne réponse/.test(await pg.textContent('#cq .expl')),'reprise : correction visible (aide autorisée)');
 }

 // 5. Je consolide et 6. Je révise : accès direct
 await pg.goto(BASE+'#rappel-geo-c1');await pg.waitForSelector('.lb-main h2');
 check((await pg.textContent('.geo-etapes a[aria-current]')).includes('Je consolide'),'Je consolide : accès direct');
 await pg.goto(BASE+'#revision-geo-c1');await pg.waitForSelector('.lb-main h1');
 check((await pg.textContent('.geo-etapes a[aria-current]')).includes('Je révise'),'Je révise : accès direct');
 await pg.click('.geo-etapes .geo-retour');await pg.waitForTimeout(400);
 check(await pg.evaluate(()=>/^#m-GEO|^#$|^$/.test(location.hash)),'retour vers la matière : '+await pg.evaluate(()=>location.hash));

 // 7. Tailles d'écran et texte agrandi
 for(const w of [320,390,430]){
  await pg.setViewportSize({width:w,height:800});
  for(const r of ['#f-geo-c1','#memo-geo-c1']){await pg.goto(BASE+r);await pg.waitForSelector('.geo-pilote');check(!(await debordement(pg)),`${w} px ${r} : aucun débordement horizontal`);}
 }
 await pg.evaluate(()=>{const p=lire();p.ech=1.5;ecrire(p);});
 await pg.setViewportSize({width:320,height:800});
 await pg.goto(BASE+'#f-geo-c1');await pg.reload();await pg.waitForSelector('.geo-pilote');
 check(!(await debordement(pg)),'320 px texte agrandi : aucun débordement');
 await pg.screenshot({path:SHOTS+'/geo-320-texte-agrandi.png',fullPage:true});
 await pg.evaluate(()=>{const p=lire();p.ech=1;ecrire(p);});

 // 7 bis. Ouverture directe de chaque étape par son lien (rechargement complet)
 for(const r of ['#f-geo-c1','#memo-geo-c1','#entrainement-geo-c1','#q-geo-c1','#rappel-geo-c1','#revision-geo-c1']){
  await pg.goto(BASE+r);await pg.reload();await pg.waitForSelector('.geo-etapes',{timeout:8000}).catch(()=>{});
  check(await pg.$$eval('.geo-etapes',x=>x.length)===1,'lien direct '+r+' : écran et barre d’étapes');
 }
 // 8. Non-régression sur d'autres chapitres
 await pg.setViewportSize({width:390,height:844});
 await pg.goto(BASE+'#f-svt-c3');await pg.waitForSelector('.aff-page, .lb-main',{timeout:8000});
 check(!(await pg.$('.geo-etapes')),'SVT : pas de barre géo, fiche habituelle');
 await pg.goto(BASE+'#q-hist-h2');await pg.waitForSelector('#cq');
 check(await pg.evaluate(()=>!SESSION.autonome),'Histoire : test inchangé (non autonome)');
 await pg.goto(BASE+'#affiche-svt-c3');await pg.waitForSelector('.aff-tbl td.retenir',{state:'attached'});
 const pa=await pg.evaluate(()=>{const r=document.querySelector('.aff-tbl td.retenir'),e=document.querySelector('.aff-tbl td.explique');return [getComputedStyle(r).fontWeight,getComputedStyle(e).fontWeight];});
 check(+pa[0]>=700&&+pa[1]<=400,'fiche affiche : règle des tableaux appliquée '+pa.join('/'));
 check(errs.length===0,'aucune erreur JavaScript '+errs.join(' | '));
 console.log(`\n${ok} PASS, ${ko} FAIL`);
 require('fs').writeFileSync(SHOTS+'/geo-recette.json',JSON.stringify(lignes,null,1));
 await br.close();process.exit(ko?1:0);
})();
