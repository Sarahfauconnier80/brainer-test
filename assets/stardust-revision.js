/* La synthèse reprend les textes du chapitre. La fiche complète reste la référence. */
function texteCarteMentale(contenu){
  return typeof contenu==='string'?txt(contenu).trim():'';
}
function lignesCarteMentale(items){
  return (Array.isArray(items)?items:[]).map(function(item){
    if(!Array.isArray(item))return texteCarteMentale(item);
    return item.slice(0,2).map(texteCarteMentale).filter(Boolean).join(' · ');
  }).filter(Boolean);
}
function branchesCarteMentale(d){
  var personnalisees=Array.isArray(d.carteMentale)?d.carteMentale.map(function(b){
    return b&&{titre:texteCarteMentale(b.titre),lignes:lignesCarteMentale(b.items)};
  }).filter(function(b){return b&&b.titre&&b.lignes.length;}):[];
  if(personnalisees.length)return personnalisees;

  var carte=d.reperes.find(function(r){
    return Array.isArray(r)&&typeof r[0]==='string'&&/carte mentale/i.test(r[0])&&Array.isArray(r[1]);
  });
  if(carte){
    var lignes=lignesCarteMentale(carte[1]);
    if(lignes.length)return [{titre:texteCarteMentale(carte[0]),lignes:lignes}];
  }

  var branches=d.cours.slice(0,4).map(function(c){
    return c&&{titre:texteCarteMentale(c.titre),lignes:lignesCarteMentale(c.items).slice(0,2)};
  }).filter(function(c){return c&&c.titre&&c.lignes.length;});
  var mots=lignesCarteMentale(d.lexique).slice(0,4);
  if(mots.length)branches.push({titre:'Mots-clés',lignes:mots});
  var memos=lignesCarteMentale(d.memos).slice(0,2);
  if(memos.length)branches.push({titre:'Mémo',lignes:memos});
  if(!branches.length){
    branches=d.reperes.slice(0,3).map(function(r){
      return Array.isArray(r)&&{titre:texteCarteMentale(r[0]),lignes:lignesCarteMentale(Array.isArray(r[1])?r[1]:[r[1]]).slice(0,4)};
    }).filter(function(r){return r&&r.titre&&r.lignes.length;});
  }
  return branches;
}
function carteMentaleFiche(meta,d){
  var branches=branchesCarteMentale(d), essentiel=texteCarteMentale(d.essentiel);
  if(!branches.length&&!essentiel)return '';
  return '<section class="sd-mind-map" aria-labelledby="sdMindMapTitle" style="--sd-school-color:'+couleurMat(meta.matiere)+'">'
    +'<div class="sd-mind-heading"><h2 id="sdMindMapTitle">Carte mentale</h2>'+boutonLire()+'</div>'
    +'<div class="sd-mind-center"><strong>'+esc(d.titre)+'</strong>'
    +(essentiel?'<p>'+esc(essentiel)+'</p>':'')+'</div>'
    +(branches.length?'<div class="sd-mind-branches">'+branches.map(function(b){
      return '<div class="sd-mind-branch"><h3>'+esc(b.titre)+'</h3><ul>'
        +b.lignes.map(function(l){return '<li>'+esc(l)+'</li>';}).join('')+'</ul></div>';
    }).join('')+'</div>':'')
    +'<button type="button" class="mini" id="sdMindDetail">Fiche détaillée ↓</button></section>'
    +'<h2 id="sdFicheDetail" tabindex="-1">Fiche détaillée</h2>';
}
