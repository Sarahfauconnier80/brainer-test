/* Contrôles unitaires déterministes ; aucune simulation d'une recette navigateur. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const base=path.join(__dirname,'../..');
const memo=new Map();
const c=vm.createContext({console,localStorage:{getItem:k=>memo.get(k)||null,setItem:(k,v)=>memo.set(k,v)},CLE:()=> 'brainertest:fictif',esc:v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;')});
vm.runInContext(fs.readFileSync(path.join(base,'assets/rentree.js'),'utf8'),c);
const run=s=>vm.runInContext(s,c);
let checks=0;
const check=(x,m)=>{assert(x,m);checks++;console.log('PASS '+m);};
check(run('svtSchemaMots.length===16'),'16 libellés, dont trois à la sortie');
check(run('svtSchemaEval(svtSchemaNeuf()).length===24'),'24 critères');
check(run('svtSchemaEval(svtSchemaNeuf()).every(x=>!x)'),'vierge = 0/24');
run("var parfait={mots:svtSchemaMots.map(x=>x[0]),v:['rouge','bleu'],leg:svtSchemaLegendes.slice(),lc:['rouge','bleu'],fc:svtSchemaFleches.map(x=>x[0]),fd:svtSchemaFleches.map(x=>x[1]),done:true}");
check(run('svtSchemaEval(parfait).every(Boolean)'),'sans faute = 24/24');
check(run("svtSchemaNorm('Dioxygène')==='dioxygene' && svtSchemaNorm('CO₂')==='co2'"),'symboles et accents');
check(run("svtSchemaLegende('Sang pauvre en dioxyde de carbone et riche en dioxygène',0)"),'légende équivalente');
check(!run("svtSchemaLegende('Sang riche en CO2 et pauvre en O2',0)"),'légende inversée rejetée');
check(run("svtSchemaEval({...parfait,v:['bleu','rouge']}).filter(Boolean).length===22"),'vaisseau inversé = deux erreurs');
check(run("svtSchemaEval({...parfait,fd:['haut','bas','haut','haut']}).filter(Boolean).length===23"),'sens incorrect = une erreur');
check(run("svtSchemaEval({...parfait,lc:['bleu','bleu']}).filter(Boolean).length===23"),'légende exige couleur et texte');
check(run("svtSchemaDessin(4).includes('stop-color=\"#fff\"')&&!svtSchemaDessin(4).includes('Glucose')"),'schéma vierge sans solution');
check(run("svtSchemaDessin(4,parfait).includes('stop-color=\"#c92448\"')"),'vaisseau coloré en direct');
check(run("svtSchemaDessin(0).includes('Autres déchets')&&svtSchemaDessin(0).includes('Sang riche en O₂')"),'modèle complet');
check(run("svtSchemaDessin(0).includes('svt-schema-grad-0')&&svtSchemaDessin(4).includes('svt-schema-grad-4')"),'identifiants SVG distincts');
check(run("ficheBilan().includes('Test sans aide')&&ficheBilan().includes('Reconstruire')"),'nouvelle activité et mode historique');
check(run("localStorage.setItem('a',JSON.stringify(parfait));svtSchemaLire('a').done&&!svtSchemaLire('b').done"),'brouillons séparés par clé');
check(run("dessinBilan(3, bilanChamps.map(x=>x[1])).includes('Glucose')"),'ancien mode compatible');
if(process.argv.includes('--export')){
 fs.writeFileSync(path.join(base,'modele.svg'),run('svtSchemaDessin(0)').replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));
 fs.writeFileSync(path.join(base,'vierge.svg'),run('svtSchemaDessin(4)').replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));
}
console.log(checks+' contrôles réussis');
