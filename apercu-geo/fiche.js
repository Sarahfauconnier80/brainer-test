import {carte, esc, stabilo} from './composants/socle.js';
import entete from './composants/entete.js';
import motsCles from './composants/mots-cles.js';
import masquable from './composants/masquable.js';
import {lire, stop, voixDe} from './composants/audio.js';

const fiche = document.querySelector('#fiche');
const moins = document.querySelector('#moins');
const plus = document.querySelector('#plus');
let taille = 100;

function regler(delta) {
  taille += delta;
  document.documentElement.style.fontSize = taille + '%';
  moins.disabled = taille <= 100;
  plus.disabled = taille >= 140;
}
moins.onclick = () => regler(-10);
plus.onclick = () => regler(10);
regler(0);

// Le JSON historique contient du gras et de l’italique. Conserver ces
// emphases via le rendu textuel de V2 sans injecter son balisage original.
function texteOriginal(texte) {
  return stabilo(texte.replace(/<\/?b>/g, '**').replace(/<\/?i>/g, '__'));
}

function liste(items) {
  return '<ul class="cours">' + items.map(item => '<li>' + texteOriginal(item) + '</li>').join('') + '</ul>';
}

function repere([titre, lignes, note]) {
  const contenu = lignes.map(([cle, valeur]) =>
    '<div><dt>' + esc(cle) + '</dt><dd>' + esc(valeur) + '</dd></div>').join('');
  return carte({titre}, 'bleu', '<dl>' + contenu + '</dl>' + (note ? '<p>' + esc(note) + '</p>' : ''));
}

function graphique([titre, lignes]) {
  // Les années sont des catégories. La longueur des barres est proportionnelle
  // au nombre d’habitants et mesurée depuis zéro.
  const valeurs = lignes.map(([, libelle]) => Number(libelle.split(' ')[0]));
  const max = Math.max(...valeurs);
  return carte({titre}, 'bleu', '<p class="unite">En milliards d’habitants</p><ol class="graphique">'
    + lignes.map(([annee, libelle], index) => '<li><span>' + esc(annee) + '</span>'
      + '<span class="jauge" aria-hidden="true"><i style="width:' + valeurs[index] / max * 100 + '%"></i></span>'
      + '<b aria-label="' + esc(libelle) + '">' + valeurs[index] + '</b></li>').join('')
    + '</ol>');
}

function page(notions, titre, contenu) {
  return '<section class="page" id="' + notions + '" aria-labelledby="titre-' + notions + '" hidden>'
    + '<h2 tabindex="-1" id="titre-' + notions + '">' + titre + '</h2>' + contenu + '</section>';
}

function afficher(d) {
  const essentiels = d.essentiel.replace('augmente', '==augmente==');
  fiche.innerHTML = entete.rendre({titre:d.titre, sous:d.sous, img:'illustrations/cartoon-ville.webp'})
    + '<nav class="pages" aria-label="Pages de la fiche"><a href="#monde">1 · Le monde</a><a href="#chine">2 · La Chine</a></nav>'
    + '<div class="audio"><button id="ecouter" type="button" hidden>Écouter l’essentiel</button>'
    + '<button id="arreter" type="button" hidden>Arrêter</button><small id="audio-etat">Lecture audio indisponible sur cet appareil.</small></div>'
    + page('monde', 'La population mondiale', carte({titre:'L’essentiel'}, 'orange', '<p>' + stabilo(essentiels) + '</p>')
      + graphique(d.reperes[0])
      + motsCles.rendre({titre:'Mots-clés', items:d.lexique.slice(0, 3)})
      + '<a class="suite" href="#chine">Suivant · La Chine →</a>')
    + page('chine', 'La Chine', repere(d.reperes[2]) + repere(d.reperes[3])
      + masquable.rendre({titre:'Rappel actif', items:d.reperes[3][1]})
      + '<a class="suite" href="#monde">← Le monde</a>')
    + '<details class="integral"><summary>Cours intégral</summary>'
    + motsCles.rendre({titre:'Lexique', items:d.lexique})
    + d.reperes.map(repere).join('')
    + d.cours.map(c => carte({titre:c.titre}, 'vert', liste(c.items))).join('')
    + carte({titre:'Pièges'}, 'orange', liste(d.pieges))
    + d.extras.map(c => carte({titre:c.titre}, 'bleu', liste(c.items))).join('')
    + repere(['Mémos', d.memos]) + '</details>';
  masquable.brancher(fiche);

  const ecouter = document.querySelector('#ecouter');
  const arreter = document.querySelector('#arreter');
  const etat = document.querySelector('#audio-etat');
  function verifierVoix() {
    ecouter.hidden = !voixDe('fr');
    etat.hidden = !ecouter.hidden;
  }
  window.speechSynthesis?.addEventListener('voiceschanged', verifierVoix);
  verifierVoix();
  ecouter.onclick = () => {
    const texte = location.hash === '#chine' ? d.reperes[3][2] : d.essentiel;
    lire(texte, 'GEO');
    arreter.hidden = false;
  };
  arreter.onclick = () => { stop(); arreter.hidden = true; };

  function changerPage(focus) {
    const active = location.hash === '#chine' ? 'chine' : 'monde';
    arreter.click();
    fiche.querySelectorAll('.page').forEach(section => { section.hidden = section.id !== active; });
    fiche.querySelectorAll('.pages a').forEach(lien => {
      if (lien.hash === '#' + active) lien.setAttribute('aria-current', 'page');
      else lien.removeAttribute('aria-current');
    });
    if (focus) document.querySelector('#titre-' + active).focus();
  }
  window.addEventListener('hashchange', () => changerPage(true));
  window.addEventListener('pagehide', stop);
  changerPage(false);
}

try {
  const reponse = await fetch('../data/geo-c1.json');
  if (!reponse.ok) throw new Error('Cours indisponible');
  afficher(await reponse.json());
} catch (erreur) {
  fiche.innerHTML = '<p role="alert">La fiche est indisponible. Recharge la page.</p>';
  console.error(erreur);
} finally {
  fiche.removeAttribute('aria-busy');
}
