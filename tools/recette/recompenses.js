const {chromium}=require('playwright');
const U=process.env.BRAINER_URL||'http://127.0.0.1:8765/brainer-test/index.html';
const A='profil:'+'c'.repeat(32);
let ok=0,ko=0;function check(c,m){if(c){ok++;console.log('PASS',m)}else{ko++;console.log('FAIL',m)}}
(async()=>{
 const br=await chromium.launch();const pg=await br.newPage({viewport:{width:390,height:844}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto(U);
 const init=async(extra)=>pg.evaluate(([A,extra])=>{localStorage.clear();
  const p=Object.assign({pts:400,flamme:1,flammes:2,jour:'',defi:'',qcm:0,parfaits:0,badges:['ancien-badge'],fiches:{},ech:1,sem:'',joursSem:0,jetons:0,v2:1,v3:1,v4:1,v5:1,sdNom:'Fictif'},extra||{});
  localStorage.setItem('brainertest:'+A,JSON.stringify(p));localStorage.setItem('brainertest:qui',A);},[A,extra]);
 await init();await pg.goto(U+'#');await pg.waitForTimeout(400);
 const r=await pg.evaluate(()=>{
  const L=()=>lire(), out={};
  const p0=L(); out.flammeJour=p0.flammes; out.jour=p0.jour;
  marquerVisite(); out.flammeApres2=L().flammes;           // 2e visite le même jour
  const a=enregistrer('math-fractions',10,10,false,1,null,false,'cred-1');
  out.a={gagne:a.gagne,jeton:a.jeton,regu:a.regularite,pts:L().pts,jetons:L().jetons,qcm:L().qcm,parf:L().parfaits,badges:L().badges.slice(),neufs:a.neufs.map(b=>b.id)};
  const b=enregistrer('math-fractions',10,10,false,1,null,false,'cred-1');
  out.b={gagne:b.gagne,deja:b.deja,pts:L().pts,jetons:L().jetons,qcm:L().qcm};
  enregistrer('math-fractions',5,10,false,1,null,false,'cred-2');enregistrer('math-fractions',5,10,false,1,null,false,'cred-3');
  const d=enregistrer('math-fractions',5,10,false,1,null,false,'cred-4');
  out.d={gagne:d.gagne,moitie:d.moitie};
  const f1=enregistrer('',3,3,false,2,null,false,'flash-1'), f2=enregistrer('',3,3,false,2,null,false,'flash-2');
  out.f={g1:f1.gagne,g2:f2.gagne,m2:f2.moitie};
  out.flammeFin=L().flammes; out.ptsFin=L().pts; out.badgesFin=L().badges.slice(); out.jetonsFin=L().jetons; out.prog=L().sdEtoilesJeton;
  return out;});
 check(r.flammeJour===3,'flamme : +1 à la première visite du jour ('+r.flammeJour+')');
 check(r.flammeApres2===3,'flamme : pas de +1 à la deuxième visite du même jour');
 check(r.a.gagne===200&&r.a.pts===600,'test 10/10 : 100 étoiles + bonus 100 ('+r.a.gagne+')');
 check(r.a.jeton===1,'test sans-faute : +1 jeton');
 check(r.a.regu===0||r.a.regu===1,'régularité calculée ('+r.a.regu+')');
 check(r.a.qcm===1&&r.a.parf===1,'compteurs QCM et parfaits');
 check(r.a.badges.includes('ancien-badge')&&r.a.neufs.includes('depart')&&r.a.neufs.includes('parfait'),'badges : nouveaux ajoutés, ancien conservé '+JSON.stringify(r.a.neufs));
 check(r.b.deja&&r.b.gagne===0&&r.b.pts===r.a.pts&&r.b.jetons===r.a.jetons&&r.b.qcm===r.a.qcm,'même test rejoué (même crédit) : aucun double gain');
 check(r.d.moitie===true,'4e QCM du jour : étoiles divisées par deux ('+r.d.gagne+')');
 check(r.f.g1===80&&r.f.m2===true&&r.f.g2===Math.round(60*0.15),'défi flash : bonus la 1re fois, 15 % ensuite ('+r.f.g1+' / '+r.f.g2+')');
 check(r.flammeFin===3,'flamme : les tests du jour ne rajoutent pas de flamme');
 check(r.badgesFin.includes('ancien-badge')&&r.badgesFin.includes('cent')===(r.ptsFin>=1000),'badges : « 1000 points » cohérent avec le solde ('+r.ptsFin+'), rien retiré');
 // régularité : 500 nouvelles étoiles = 1 jeton
 const rg=await pg.evaluate(()=>{const p={pts:0,sdEtoilesJeton:450,jetons:0};const j1=crediterEtoiles(p,40);const j2=crediterEtoiles(p,20);const j3=crediterEtoiles(p,1000);return [j1,j2,j3,p.jetons,p.sdEtoilesJeton];});
 check(rg[0]===0&&rg[1]===1&&rg[2]===2&&rg[3]===3&&rg[4]===10,'régularité : 1 jeton par tranche de 500 étoiles '+JSON.stringify(rg));
 // lendemain : flamme +1 une seule fois
 const lend=await pg.evaluate(()=>{const p=lire();p.jour=jour(-1);ecrire(p);marquerVisite();const a=lire().flammes;marquerVisite();return [a,lire().flammes];});
 check(lend[0]===r.flammeFin+1&&lend[1]===lend[0],'lendemain : +1 flamme, une seule fois');
 // limite de 3 parties
 await init({jetons:5});await pg.goto(U+'#jeux');await pg.waitForSelector('.sd-games-header');
 check((await pg.textContent('.sd-games-header p')).includes('3 / 3'),'salle : 3 / 3 parties disponibles');
 for(let i=1;i<=3;i++){
  await pg.goto(U+'#');await pg.goto(U+'#jeux');await pg.reload();await pg.waitForSelector('#jB');
  check(!(await pg.isDisabled('#jB')),'partie '+i+' : bouton actif');
  await pg.click('#jB');await pg.waitForSelector('.sd-game-view',{timeout:5000}).catch(()=>{});
  const st=await pg.evaluate(()=>({j:lire().jetons,r:partiesRestantes(lire())}));
  check(st.j===5-i&&st.r===3-i,'partie '+i+' : 1 jeton dépensé, '+st.r+' restante(s)');
 }
 await pg.goto(U+'#');await pg.goto(U+'#jeux');await pg.reload();await pg.waitForSelector('.sd-games-header');
 check((await pg.textContent('.sd-games-header p')).includes('0 / 3'),'après 3 parties : 0 / 3');
 check(await pg.$$eval('[data-game]',b=>b.every(x=>x.disabled)),'après 3 parties : tous les jeux bloqués');
 const q=await pg.evaluate(()=>{const ok=depenserJeton();return {ok,j:lire().jetons,pts:lire().pts};});
 check(q.ok===false&&q.j===2,'4e partie forcée par le code : refusée, jetons intacts (2)');
 check(q.pts===400,'jouer ne retire aucune étoile');
 const dem=await pg.evaluate(()=>{const p=lire();p.jeuxJour=jour(-1);ecrire(p);return partiesRestantes(lire());});
 check(dem===3,'lendemain : 3 parties à nouveau');
 await init({jetons:0});await pg.goto(U+'#jeux');await pg.waitForSelector('.sd-games-header');
 check(await pg.$$eval('[data-game]',b=>b.every(x=>x.disabled)),'sans jeton : jeux bloqués');
 check(errs.length===0,'aucune erreur JS '+errs.join('|'));
 console.log(`\n${ok} PASS, ${ko} FAIL`);await br.close();
})();
