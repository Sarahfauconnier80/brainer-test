/* Rentrée du 4 janvier · profils fictifs */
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

 pg.setDefaultTimeout(7500);
 await pg.clock.setFixedTime(new Date('2027-01-03T10:00:00'));
 await pg.reload();await pg.waitForFunction(()=>MANIFESTE_PRET);
 const ids=['svt-c3-bilan','svt-digestion','esp-dia-de-muertos'];
 const link=h=>'a[href="#'+h+'"]';
 const route=async h=>{await pg.goto(BASE+'#'+h);await pg.waitForTimeout(200)};
 const shot=async n=>pg.screenshot({path:SHOTS+'/'+n+'.png',fullPage:true});
 for(const [date,attendu] of [['2026-12-29T09:00:00',3],['2027-01-04T09:00:00',3],['2027-01-04T18:00:00',0],['2027-01-05T08:00:00',0]]){
   await pg.clock.setFixedTime(new Date(date));
   check(await pg.evaluate(()=>planDuJour(lire()).afaire.filter(f=>f.rentree).length)===attendu,'échéances '+date);
 }
 await pg.clock.setFixedTime(new Date('2027-01-03T10:00:00'));
 await route('je-revise');
 check(await pg.locator('.iv-tasks a').first().getAttribute('href')==='#f-svt-c3-bilan','priorité du schéma sur accueil');
 await pg.locator(link('plan-jour')).first().click();
 await pg.waitForSelector('.sd-plan');
 await shot('plan');
 for(const id of ids){
  const card=pg.locator('.sd-plan .chapbloc').filter({has:pg.locator(link('f-'+id))});
  const t=await card.innerText();
  check(t.includes('4 janvier')&&t.includes('Évaluation')===(id===ids[0]),id+' date et consigne');
  await card.locator(link('f-'+id)).click();await pg.waitForSelector('.rentree');
  await pg.click('[data-lb=retour]');await pg.waitForSelector('.sd-plan');
  check(pg.url().endsWith('#plan-jour'),id+' retour plan');
 }
 for(const id of ids){
  const m=id.startsWith('svt')?'SVT':'ESP';
  await route('matieres-learning');await pg.click(link('m-'+m));await pg.click(link('f-'+id));
  await pg.waitForSelector('.rentree');
  await shot(id);
  for(const w of [320,390,430]){
   await pg.setViewportSize({width:w,height:820});
   for(const ech of [1,1.35]){
    await pg.evaluate(e=>document.documentElement.style.setProperty('--ech',e),ech);
    check(!await debordement(pg),id+' largeur '+w+' échelle '+ech);
   }
  }
  await pg.evaluate(()=>document.documentElement.style.setProperty('--ech',1));
  await pg.setViewportSize({width:390,height:844});
  if(id===ids[0]){
   for(const i of [1,2,3]){
    await pg.locator('.modes button').nth(i).click();
    check(await pg.locator('#dessin svg').count()===1,'schéma mode '+i);
    await shot('schema'+i);
   }
   for(const [i,x] of (await pg.evaluate(()=>bilanChamps)).entries())await pg.locator('#dessin select').nth(i).selectOption(x[1]);
   await pg.click('.verifier');check((await pg.innerText('#dessin')).includes('Tout est juste'),'reconstruction');
  }else if(id===ids[1]){
   await pg.click('#organes summary');check(await pg.locator('#organes select').count()===11,'légendage');
  }else{
   check(await pg.locator('.paire svg').count()===14,'illustrations prioritaires');
   for(const i of [1,2,3]){
    await pg.locator('.mots select').last().selectOption({index:i});await pg.locator('.voir').first().click();
    check(await pg.locator('.paire').first().locator('strong:visible,span:visible').count()===2,'rappel '+i);
   }
   check(!await pg.locator('.oir:visible').count(),'sans voix locale');
  }
  await pg.click('[data-lb=retour]');await pg.waitForSelector(link('q-'+id));
  check(pg.url().endsWith('#m-'+m),'retour '+m);
  await pg.click(link('q-'+id));await pg.waitForSelector('#cq');
  check(await pg.evaluate(()=>SESSION.autonome&&SESSION.correctionsAuBilan),'autonome '+id);
  await repondre(pg,false);check(/Réponse enregistrée/.test(await pg.innerText('#cq .expl')),'correction différée');
  await pg.click('#suivant');await pg.click('#pauseQuiz');await pg.click('[data-lb=plus-tard]');
  await pg.waitForSelector(link('plan-jour'));await pg.locator(link('plan-jour')).first().click();await pg.click('.sd-plan '+link('q-'+id));
  await pg.waitForSelector('#cq');await pg.reload();await pg.waitForSelector('#cq');
  check(await pg.evaluate(()=>SESSION.pos===1&&SESSION.autonome),'pause reprise et rechargement');
  const total=await pg.evaluate(()=>SESSION.total);
  for(let i=1;i<total;i++){await repondre(pg,true);await pg.click('#suivant');}
  await pg.waitForSelector('.lb-resultat');await shot(id+'-bilan');
  check(await pg.locator('.lb-reformulation li').count()===total,'correction intégrale');
  const pts=(await lireP(A)).pts;await pg.evaluate(()=>bilan());
  check((await lireP(A)).pts===pts,'gain unique');
  await pg.click('[data-lb=corriger]');await pg.waitForSelector('#cq');
  check(await pg.evaluate(()=>SESSION.mode==='reprise'),'consolidation');await repondre(pg,true);await pg.click('#suivant');
  await pg.waitForSelector('.lb-resultat');
  await route('f-'+id);await pg.click(link('cours-complet-'+id));await pg.waitForSelector('#rt');
  check(await pg.isVisible('#rt'),'cours intégral '+id);
  await route('e-'+id);await pg.waitForSelector('#cq');
  check(await pg.evaluate(()=>!SESSION.autonome),'entraînement '+id);
 }
 await route('m-ESP');await pg.click(link('voca-ESP'));await pg.waitForSelector('.paire');
 await pg.locator('.mots select').first().selectOption({label:'Tous les groupes'});
 check(await pg.locator('.paire').count()>24,'Voca Box cumulative');
 await pg.fill('.mots input','cempasúchil');check(await pg.locator('.paire').count()===1,'recherche');
 await ctx.setOffline(true);
 for(const id of ids){
  await route('f-'+id);await pg.reload();await pg.waitForSelector('.rentree');
  check(await pg.isVisible('.rentree'),'hors ligne '+id);
 }
 await ctx.setOffline(false);
 await route('voca-ESP');await pg.waitForSelector('.paire');
 const routes=['','je-revise','matieres-learning','cartable','glow','glow-bulle','jeux','preferences','mon-profil','recompenses-learning','x2','dico-ESP','reprendre','plan-jour','sauvegarde','emploi-du-temps'];
 const items=await pg.evaluate(()=>MAN.fiches.filter(f=>f.matiere!=='MATH').map(f=>f.id));
 for(const id of items)routes.push('f-'+id,'q-'+id,'revision-'+id,'rappel-'+id);
 for(const h of routes){
   await pg.goto(BASE+'#'+h);
   await pg.waitForTimeout(100);
   const screen=await pg.evaluate(()=>APP.innerText.trim());
   check(!!screen&&!/^(Chargement|Préparation|Fiche indisponible)/.test(screen),'ouverture '+h);
 }
 check(JSON.stringify(await lireP(B))===profil('Fictif B'),'profil B intact');
 check(!errs.length,'JavaScript '+errs.join(' '));
 console.log(ok+' PASS, '+ko+' FAIL');await br.close();process.exitCode=ko?1:0;
})().catch(e=>{console.error(e);process.exit(1)});
