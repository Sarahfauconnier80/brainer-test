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
