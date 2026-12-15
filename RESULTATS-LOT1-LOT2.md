# Résultats des lots 1 et 2

Travaux du 14 au 15 décembre 2026 par Claude Code, sur `brainer-test`, branche `stardust`.
Recette Chromium à 320 et 390 px, profils fictifs uniquement. Aucun déploiement sur `main`,
aucune migration, aucune donnée supprimée, aucune dépense.

## LOT 2 — Stabilisation

### Retour de Scapin : corrigé

Le défaut signalé par Codex n'était pas isolé, c'était une classe de défauts. Le mécanisme
d'origine de navigation existait déjà (`go()` écrit `{chapitre, origine}` dans `history.state`,
`retourChapitre()` le relit), mais il ne s'appliquait qu'aux **routes de chapitre**. `#scapin`
n'en est pas une, donc aucune origine n'était enregistrée et le retour était écrit en dur.
S'ajoutait un second obstacle : l'interception des clics ignorait les liens non-chapitre, si
bien qu'un clic sur `#scapin` ne passait jamais par `go()`.

Correction : extension du mécanisme existant aux outils partagés, avec sa propre clé d'état
(`{outil, origine}`) pour ne pas se mélanger aux chapitres. Aucun nouveau système.

Audit transversal des retours, module par module. Deux outils étaient concernés, les autres
retours sont légitimes car à entrée unique.

| Module | Retour | Verdict |
|---|---|---|
| `stardust-scapin.js` | `#plan-jour` en dur | **Corrigé**, retour dynamique |
| `stardust-quiz-save.js` | `#plan-jour` en dur | **Corrigé**, même mécanisme |
| `stardust-glow.js` | `#glow`, `#glow-bulle`, `#jeux` | Navigation interne à Ma Bulle, correct |
| `stardust-planning.js` | `#emploi-du-temps`, `#je-revise` | Entrée unique, correct |
| `stardust-parcours.js` | `#reprendre` | Entrée unique, correct |
| `stardust-signature.js` | `#qui` | Entrée unique, correct |
| `learning-ivoire.js` | `#plan-jour` | Lien entrant, pas un retour |

Recette, quatre portes d'entrée, chacune par un clic réel sur la carte Scapin :

| Depuis | Retour obtenu | Libellé |
|---|---|---|
| Français `#m-FR` | `#m-FR` | « ← Français » |
| Plan du jour | `#plan-jour` | « ← Plan du jour » |
| Je révise | `#je-revise` | « ← Je révise » |
| Accueil | `#plan-jour` | « ← Plan du jour » |

Le cas Accueil retombe volontairement sur le défaut : l'accueil n'est pas une origine de retour
déclarée. Zéro erreur JavaScript.

### Hors connexion : défaut non reproduit, code durci

**Le parcours hors ligne complet a fonctionné dans ma recette**, accueil, Je révise, Français,
Plan du jour et la fiche BE + ING, avec 136 entrées en cache et zéro erreur. Je n'ai donc **pas**
reproduit l'échec décrit par Codex et je ne peux pas déclarer ce défaut corrigé. Les différences
d'environnement (serveur local, Chromium, pas d'iPhone réel) suffisent à expliquer l'écart.
À rejouer sur appareil réel.

Deux faiblesses réelles trouvées en chemin dans `sw.js`, corrigées par précaution :

1. **Le repli HTML s'appliquait à tout.** Toute requête « fraîche » échouant sans copie en cache
   recevait `index.html`. Un JSON recevait donc du HTML. Le repli est désormais réservé aux
   navigations ; un fichier de données obtient un échec honnête, que l'application sait rattraper.
2. **Les échecs de précache étaient tous avalés.** Si la page ou le manifeste manquaient,
   l'application démarrait cassée sans que rien ne le signale. Les fichiers vitaux sont désormais
   réessayés une fois.
3. Tolérance au paramètre de version (`ignoreSearch`) lors d'un repli, pour qu'un ancien cache
   serve encore après un changement de version.

**Limite assumée** : testé isolément, aucun de ces trois points ne change ce que voit l'enfant,
parce que l'application rattrape déjà l'erreur plus haut. C'est du durcissement, pas un correctif
démontré. Je le dis plutôt que de le compter comme une victoire.

### Un vrai défaut trouvé au passage : corrigé

En cherchant le défaut hors connexion, un plantage reproductible est apparu. Quand le manifeste
est introuvable (hors ligne et cache incomplet, ou première ouverture sans réseau), `MAN` restait
à `null` et sept accès non protégés à `MAN.matieres` levaient
`Cannot read properties of null`. L'écran « Oups » s'affichait, mais toute navigation ultérieure
plantait.

Pire après une première correction naïve : avec un manifeste vide, demander Français renvoyait
**silencieusement** à l'accueil, sans rien dire à l'enfant.

Correction retenue : manifeste vide par défaut, jamais nul, plus un drapeau `MANIFESTE_PRET`
que le routeur vérifie. Toute route demandée sans manifeste affiche un message clair, qui dit
quoi faire. Validé : zéro erreur, message correct sur toutes les routes testées.

### Non-régression

20 routes ouvertes à 320 px : aucune sans titre, aucun débordement horizontal, zéro erreur
JavaScript. `tools/verifier-fiches.py` : 36 fiches, 0 erreur, 1 point éditorial connu.

### Reste à faire dans le lot 2

Récompenses et limite de trois parties par jour : **non vérifiées**. À faire avant de clore
le lot.

## LOT 1 — Sécurisation

### Suppression globale des caches : correctif prêt, non publié

La page de redirection servie sur `brainer-test/main` désinscrivait **tous** les service workers
de l'origine et supprimait **tous** les caches. Or la racine du compte et `/brainer-test/`
partagent la même origine : ce nettoyage atteignait le site des enfants et leur faisait perdre
le hors connexion.

Correctif écrit : ne désinscrire que les enregistrements dont la portée est sous `/brainer-test/`,
et ne supprimer aucun cache, un cache orphelin étant inoffensif.

**Publié sur la branche `correctif-redirection`, pas sur `main`**, conformément à la consigne
« aucune publication sur main ». Attend un accord explicite pour être fusionné.

### Sauvegarde chiffrée : auditée, couverture complète

`assets/stardust-sauvegarde.js` est solide et n'a pas besoin d'être refait : AES-GCM,
PBKDF2 à 600 000 itérations, restauration dans une clé neuve tirée au hasard, refus si la clé
existe déjà, annulation propre si le quota saute.

Couverture vérifiée par recensement de toutes les écritures de stockage local du code :

| Donnée | Couverte | Par quoi |
|---|---|---|
| Profil entier : étoiles, flammes, badges, rangs, jetons, parties du jour, acquis, progressions | Oui | l'objet profil est exporté en entier |
| Brouillons de test `:quiz` | Oui | annexe |
| Planning `:planning` et cartable daté | Oui | annexes |
| Constellation, pépites | Oui | annexes |
| Théâtre `:theatre` | Oui | annexe |
| Sélection de l'enfant actif `brainertest:qui` | **Non, volontairement** | réglage de l'appareil, pas du profil : le restaurer changerait l'enfant actif |

Aucun manque à combler. Le seul point à documenter est l'exclusion ci-dessus, qui est un choix
correct et non un oubli.

### Reste à faire dans le lot 1

Export simple pour le parent, aperçu des effets avant import, retour arrière explicite, et choix
d'une source autoritaire par comparaison de deux instantanés. Conception arrêtée, développement
non commencé.

---

# Lot 1 terminé — 15 décembre 2026

## Correctif de redirection : fusionné

Diff vérifié avant fusion : un seul fichier, `index.html`, 11 lignes ajoutées, 5 retirées,
destination de la redirection inchangée. Fusionné en avance rapide, sans commit de fusion.
`794ef40..8762228`. Vérifié sur la version publiée : zéro `caches.delete`, deux filtres de portée
`/brainer-test/`. Le site officiel des enfants n'a pas été touché.

## Ce qui a été construit

Écran **Sauvegarde locale**, en trois temps numérotés.

1. **Sauvegarder.** Bouton « Me proposer une phrase secrète » : quatre mots tirés au hasard plus
   deux chiffres, 29 caractères, affichés en clair pour être notés. Le parent n'a plus à inventer
   une phrase de 12 caractères. Le fichier porte le prénom et la date.
2. **Restaurer.** Le fichier est d'abord lu et résumé : enfant, date de la sauvegarde, étoiles,
   flamme, badges, chapitres travaillés, jetons, éléments annexes. **Rien n'est écrit à cette
   étape.** La copie n'est créée qu'ensuite, sur un second bouton, dans une clé neuve.
   « Annuler cette copie » retire la copie et elle seule, et rend la main au profil de référence
   d'avant.
3. **Profil de référence.** Les profils sont listés avec leurs compteurs. Le parent en désigne un.
   Aucun compteur n'est combiné, aucune fusion automatique, les autres profils restent intacts.

La sauvegarde porte désormais une date. Les fichiers créés avant ce jour restent lisibles, la date
s'affiche alors « date inconnue ».

## Matrice de recette

Profils fictifs uniquement (Alix, Noa, Mia). Chromium, 320 et 390 px. Aucun profil réel.

| Exigence | Preuve | Statut |
|---|---|---|
| Correctif de redirection fusionné après vérification du diff | diff lu, 1 fichier, publication vérifiée | PASS |
| Caches de l'origine préservés | 0 `caches.delete` sur la version publiée | PASS |
| Export simple pour le parent | phrase proposée de 29 caractères, fichier de 600 octets | PASS |
| Export réellement chiffré | les compteurs du profil n'apparaissent pas en clair | PASS |
| Mauvaise phrase secrète refusée | déchiffrement rejeté | PASS |
| Aperçu avant import | résumé en 8 lignes affiché avant toute écriture | PASS |
| L'aperçu n'écrit rien | clés de stockage identiques avant et après lecture | PASS |
| Restauration sans écrasement | copie dans une clé neuve, profil source inchangé | PASS |
| Retour arrière | 2 clés retirées, profil source intact, référence rendue à Alix | PASS |
| Aucune fusion automatique des compteurs | choix explicite, aucun compteur combiné | PASS |
| Profil de référence choisi explicitement | `qui` pointe le profil désigné, les autres subsistent | PASS |
| Limite de trois parties par jour | 3 acceptées, 4e refusée, remise à zéro le lendemain | PASS |
| Sans jeton, la partie n'est pas décomptée | refus sans consommer de partie | PASS |
| Jetons jamais négatifs | 5 → 2 après trois parties, plancher respecté | PASS |
| Étoiles sans perte sur erreur | gain nul, total inchangé | PASS |
| Conversion étoiles vers jeton | 500 étoiles donnent 1 jeton, reste de 20 reporté | PASS |
| Flamme hebdomadaire | semaine consécutive 1 → 2, trou de 5 semaines → 1 | PASS |
| Badges jamais retirés | badge conservé après remise à zéro des compteurs | PASS |
| Retours de navigation depuis toutes les entrées | 4 portes testées par clic réel | PASS |
| Absence de débordement à 320 px | 20 routes plus l'écran de sauvegarde | PASS |
| Aucune erreur JavaScript | toutes les recettes ci-dessus | PASS |
| Hors connexion sur appareil réel | aucune exécution possible ici | NON TESTÉ |
| Safari réel sur iPhone | aucune exécution possible ici | NON TESTÉ |
| Défaut hors connexion décrit par Codex | non reproduit, voir lot 2 | NON REPRODUIT |

## Deux défauts trouvés pendant la recette

**Un module modifié restait invisible.** Le service worker servait l'ancienne version en cache.
Corrigé selon la convention du projet : `stardust-sauvegarde.js?v=2` dans `index.html` et dans
`sw.js`, cache porté à `brainertest-main-75`. À refaire à chaque modification d'un module.

**Des boutons conditionnels s'affichaient avant l'heure.** Une règle d'affichage du projet
écrasait l'attribut `hidden`, si bien que « Annuler cette copie » apparaissait dès l'ouverture.
Corrigé par une règle limitée au formulaire.

## Règle des tableaux de mémorisation

Inscrite dans `BRAINER-DESIGN.md` et `BRAINER-PRODUIT.md`. Elle rejoint, dans les mêmes termes,
la ligne ajoutée par Codex dans `BRAINER-QUALITE.md` le même jour.

Conséquence signalée dans les deux documents : le rendu à deux colonnes de la version 1 met
aujourd'hui la colonne de droite en gras. Sur les fiches de langue, la traduction française ressort
donc plus que le mot étranger, l'inverse de ce qu'il faut apprendre. Défaut relevé par Sarah le
14 décembre, toujours ouvert.
