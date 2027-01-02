# Brainer — pilotage des chantiers

Organisation validée le 6 décembre 2026. Une seule application, plusieurs conversations de conception, un référentiel commun. Ce fichier ne constitue pas un ordre de développement de tous les chantiers.

## Référentiel
- BRAINER-PRODUIT.md : vision et architecture.
- BRAINER-DESIGN.md : identité et choix graphiques.
- DIRECTIVES.md : décisions utilisateur explicitement validées et consignes de réalisation ; la directive la plus récente sur un sujet prévaut.
- BRAINER-SUIVI.md : réalisations, tests, limites et publications.
- design/learning-b-reference.html : référence interactive du pilote B compact ; prototype séparé, pas une intégration de production.

## Conversations du projet ChatGPT Brainer
| Conversation | Périmètre | Priorité de reprise |
| --- | --- | --- |
| 00 · Pilotage général | Architecture, arbitrages, dépendances, planning, validation transversale | Actif |
| 01 · Learning | Fiches visuelles, mini-défis, QCM, corrections, consolidation | Priorité : fidélité au modèle B sur respiration |
| 02 · Gaming | Huit jeux, récompenses, économie, qualité de jeu | Audit réel des huit jeux, pas de nouveau jeu avant revue |
| 03 · Mes méthodes | Outils d'autonomie, aide Je bloque | Reprendre après les trois méthodes validées en conception : Je décortique, Je construis, Je décompose |
| 04 · Ma bulle | Développement personnel et émotions | Refonte suspendue à la demande utilisateur |
| 05 · Design System | Composants communs, charte Learning et Stardust | Soutien au chantier Learning, pas de refonte globale non validée |
| 06 · IA et import de cours | Photo, PDF, structuration et génération | Étude ultérieure, aucun coût engagé |
| 07 · Parents et professeurs | Rôles, suivi, partage, confidentialité | Cadrage ultérieur |
| 08 · Business et financements | Modèle gratuit pour les familles, financement, partenaires, évaluation | Recherche indépendante possible |

## Règles communes
1. Lire les fichiers de référence et le code pertinent avant toute affirmation sur l'état réel. Vérifier main pour la publication, stardust pour les travaux de test.
2. Présenter des prototypes interactifs avec destinations des boutons, retours, cas d'erreur, reprise et conséquences sur les données. Ne pas confondre maquette et app déployée.
3. Ne transmettre aucune nouvelle décision ni modifier les directives avant validation explicite de l'utilisateur. Enregistrer ensuite uniquement le périmètre validé et signaler les arbitrages non résolus.
4. Fournir directement la consigne Codex lorsque la décision est enregistrée. Ne pas prétendre avoir lancé un agent Codex si aucune exécution n'a eu lieu.
5. Les tests fonctionnels ET la fidélité graphique mobile sont des critères de livraison. Comparer les captures réelles aux références ; signaler les limites des tests, notamment Safari iOS.
6. Les conversations peuvent concevoir en parallèle. Pour le développement concurrent, Codex doit partir d'une base commune et isoler chaque chantier dans une branche ou un worktree distinct, déclarer les fichiers partagés, intégrer les lots séquentiellement dans stardust après revue et tests de non-régression. Pas de modification simultanée non coordonnée des fichiers centraux, des routes, du stockage ou du service worker. Ne pas créer de branches de travail avant un lot concret ; aucune branche nouvelle n'est créée par ce document.
7. Brainer TEST uniquement. Main de brainer-test sert à la publication après intégration vérifiée et selon les instructions de l'utilisateur. Le dépôt officiel reste intact. Préserver profils, acquis, étoiles, jetons et clés de stockage. Pas de service payant ni d'API externe sans accord. Pas de données personnelles d'enfants dans le dépôt public.

## Démarrage
- Learning : intégrer fidèlement la référence B et comparer les captures avant généralisation.
- Gaming : les huit jeux figurent dans le code de main, le suivi rapporte leur publication et des tests Chromium. La qualité ludique/graphique et Safari iOS restent à vérifier.
- Mes méthodes : conception du quatrième outil « Je mémorise », puis revue des trois premiers en lien avec Learning.
- Ma bulle reste suspendue. Les autres sujets ne sont pas lancés automatiquement.

## 6 décembre — révisions urgentes et mémorisation

- Les révisions génériques sont livrables indépendamment des comptes : fractions, Noël au Canada et en Australie avec CAN, et évaluation de vocabulaire du théâtre le 8 décembre. Réemploi des chapitres sur les nombres premiers, la symétrie centrale, les cinq comiques et Scapin.
- Deux scènes de Scapin accessibles à tous depuis le plan du jour. Le rôle, le mode, la partie et le repère restent propres au profil local. Le texte dramatique est extrait de la transcription DraCor de l’édition ancienne référencée par la BnF (ark:/12148/btv1b8610792g). Seules les paroles de Molière sont reprises. Les notes éditoriales et le fichier TEI sous CC BY-NC-SA ne sont pas inclus.
- Les profils et soldes réels résident sur les appareils. Aucun nom, niveau individuel, lien d’accès ni valeur de compte de mineur ajouté au dépôt. Aucun solde récupéré ou écrit par cette livraison. Des liens individuels protégés et une réattribution parent exigent un accès authentifié et des données d’origine vérifiables. GitHub Pages fournit la PWA statique et son stockage local, sans authentification parent ni transfert de solde entre appareils.

## Tableau central — 6 décembre

| Chantier | Fonctionnalité | Dernière décision | Référence | État réel | Écart | Tests | Priorité | Prochaine action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Révisions | Fractions, premiers, symétrie, théâtre, Noël et CAN | Cahier consolidé | Learning B exécutable | Disponible sur TEST | Sources scolaires complémentaires non fournies | 320/390 px, indices, QCM | P0 | Faire essayer |
| Révisions | Scapin et calendrier avant le 8 | Cahier consolidé | Mémorisation active | Disponible sur TEST | Attribution manuelle par profil local | Découpage, rôle et reprise | P0 | Vérifier sur iPhone |
| Profils | Accès individuels et restauration parent | Authentification réelle requise | Aucune maquette serveur validée | En développement | Comptes individuels et parent bloqués sur GitHub Pages statique | Export chiffré, copie locale et rejet d’une phrase invalide | P1 | Choisir un serveur applicatif avec authentification, rôles vérifiés et base privée |
| Accueil | Deux portes Signature C | Modèle C validé | DIRECTIVES.md | Disponible sur TEST | Revue visuelle iPhone ouverte | Chromium 320/390, compteurs, destinations et cache | P2 | Faire essayer |
| Learning | Fiches claires, QCM, pause, consolidation | Référence B, retour immédiat | design/learning-b-reference.html | Disponible sur TEST | Catalogue compact ; consolidation ciblée et Masterclass limitées au pilote | Chromium 320/390, catalogue et reprise directe | P3 | Illustrations dédiées, consolidation ciblée et revue iPhone |
| Méthodes | Trois outils et Je bloque | Trois concepts validés, Je mémorise à concevoir | BRAINER-DESIGN.md | Maquette validée | Refonte détaillée en attente | Mission Décodage existante testée | P4 | Revue des maquettes |
| Gaming | Huit jeux, solde, régularité | 1 jeton/partie, 3/jour et 500 étoiles | Salle compacte | Disponible sur TEST | Qualité ludique et Safari à valider sur téléphone | Chromium huit jeux, crédits et plafond | P4 | Tester sur iPhone avant toute extension |
| Ma bulle | Nom, activités et jeux | Renommer l’espace, préserver clés | Signature C | Disponible sur TEST | Sous-espace homonyme à arbitrer | Sept activités et salle de jeux vérifiées en Chromium | P2/P4 | Revue iPhone ; aucun renommage interne à ce stade |
| Accessibilité | Zoom, audio natif, navigation, hors connexion | Lexend, clavier et absence de faux micro | Learning B | Disponible sur TEST | Voix réelle et installation Safari à vérifier | Chromium mobile et cache | P0–P4 | Recette iPhone |
| Récompenses | Jetons, rattrapage et Masterclass | Barème, seuils et crédits uniques | BRAINER-DESIGN.md | Disponible sur TEST | Masterclass limitée au pilote | Sauvegardes, seuils et non-doublon | P0–P4 | Vérifier à chaque lot |
| Sécurité/PWA | Aucun secret public, installation et persistance | Appareil local et comptes protégés distincts | Manifest et AGENTS.md | Disponible sur TEST (PWA statique) | Authentification et soldes réels indisponibles ; sauvegarde locale chiffrée vérifiée | Cache et profils fictifs | P1 | Recette d’installation et transfert chiffré |

### Je révise — suivi de la maquette ivoire

| Chantier | Fonctionnalité | Dernière décision validée | Référence graphique | État réel | Écarts constatés | Tests effectués | Priorité | Prochaine action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Learning | Je révise et thème ivoire | Directive `7aae600`, dix matières | Pièce jointe « PRIORITÉ DESIGN » | Disponible sur TEST | Illustrations recréées, grille conforme au référentiel | Chromium 320 et 390 px, persistance, hors ligne et 29 chapitres | Priorité design | Revue iPhone |

## 10 décembre — correctifs pop-up et quiz (Claude Code, publiés sur main)

- Source : audit du 8 décembre (`design/audit-brainer-test.html` sur `stardust`), problèmes encore présents en ligne le 10 décembre après les publications du 9.
- Pop-up « ça s'est bien passé ? » : boutons Non et × lisibles sur fond ivoire (contraste 1,05 → texte encre sur blanc) ; une seule pop-up par jour (`vuBilan`, qui pose aussi `vuRappel`) au lieu d'une nouvelle à chaque rechargement.
- Quiz : plus de cadre noir autour de la question ; le focus programmatique reste pour les lecteurs d'écran.
- Fichiers : `assets/learning-ivoire.css`, `assets/learning-b.css`, `assets/stardust-home.js`, versions `?v=63`, cache `brainertest-main-63` (nom distinct de `brainertest-stardust-63` pour éviter toute collision entre branches).
- Tests Chromium 390 et 320 px : contraste, réponse Non, rechargement, accueil, focus du quiz, 112 écrans sans erreur ni débordement, points et jetons inchangés, `tools/verifier-fiches.py` sans erreur. Non testé sur iPhone réel.
- Écart ouvert : `main` et `stardust` ont divergé depuis le 9 décembre (corrections de fiches sur `main`, format « fiche affiche » sur `stardust`). Réconciliation à faire avant la prochaine publication de `stardust`.

## 10 décembre — cours transmis le 10 décembre (Claude Code, publiés sur main)

- Sources : captures du cahier de texte et des documents de séance transmises par Sarah le 10 décembre. Aucune photo ni identité d'enseignant ajoutée au dépôt.
- SVT : nouveau chapitre `svt-digestion` (chapitre 4, I. composition, II. activité 1). Devoir du lundi 14 décembre (apprendre le début du chapitre 4, compléter le tableau de l'activité 1). Le tableau de vérification suit le texte de l'activité ; la bile est attribuée au foie (le texte source dit « pancréas et foie »).
- Technologie : nouvelle matière `TECH` (⚙️) et chapitre `tech-impression-3d` (séance du 9 décembre). Illustration `assets/learning-ivoire/technologie.webp` provisoire, à remplacer par une illustration validée. Compléments Brainer signalés comme tels (couche par couche, rôle de Cura). « Fiches révisions Évaluation Le Numérique » et « Ressources séance 4.1 » : contenu non transmis, non intégré.
- Français : nouveau chapitre `fr-scapin-sac` (acte III scène 2, séance 7). Réponses du questionnaire signalées « proposées par Brainer ».
- Physique-chimie : devoir du vendredi 18 décembre rattaché à `pc-c1` (consigne exacte). La fiche 6 et les pages 29 à 33 ne sont pas transmises ; le rattachement au chapitre est à confirmer.
- Anglais : la règle de doublement de consonne (CVC, sauf x, y, w ; ie → y) était déjà présente dans `ang-be-ing-20261211`. Géographie (démographie Europe/USA, 8 décembre) : aucun document, rien ajouté.
- Tests Chromium 390 px : routes fiche, révision, quiz, cours complet, matière Technologie, plan du jour (devoirs du 14 et du 18), 120 écrans sans erreur ni débordement, `tools/verifier-fiches.py` 35 fiches, 0 erreur. Cache `brainertest-main-64`.

## 10 décembre — suite de l'audit du 8 décembre (Claude Code, publiés sur main)

- Quiz de chapitre (entraînement, QCM d'au moins 3 choix) : une première erreur ne montre plus la réponse. Le choix faux est barré, message « Essaie encore » (indice `q.indice` s'il existe), puis second essai. Au second essai : « Bien rattrapé » ou la bonne réponse avec l'explication. Les étoiles, la série, la maîtrise et la liste d'erreurs restent calculées sur la première réponse : aucune règle de maîtrise ou de points modifiée. Le test autonome (« La première réponse compte ») et les Vrai/Faux ne changent pas. L'état du premier essai survit au rechargement (`S.premierEssai`).
- Respiration « Je consolide » avant le test : plus d'impasse, explication et bouton « Faire le test d'abord ».
- Défi flash : liens « Défi toutes matières » et « Voir les matières » en bouton au lieu du lien bleu souligné.
- Ancien défi (`#defimat-*`) et Mon cartable : le fond ivoire couvre tout l'écran. Cartable vide : message clair et bouton « Remplir mon emploi du temps ».
- Page matière : la case vide devient un bouton « ✓ Fait » (même libellé que le plan du jour).
- Plan du jour : contraste des cartes sombres vérifié (titres et « Fait » lisibles), rien à changer.
- Restent soumis à validation (lot D) : séries et défis à points doublés, « Acquis » après rappel différé, accueil unique, modèle unique de chapitre, choix du format main/stardust.
- Versions `?v=65` (`learning-b.css`, `learning-ivoire.css`, `stardust-planning.js`, `stardust-parcours.js`), cache `brainertest-main-65`.
- Tests Chromium 390 et 320 px : parcours du second essai (faux puis juste, faux deux fois, rechargement entre deux essais), bouton Fait, 120 écrans sans erreur ni débordement, points et jetons inchangés, `tools/verifier-fiches.py` 35 fiches, 0 erreur. Non testé sur iPhone réel.
## 10 décembre — audit, prototype et correctifs reportés sur stardust (Claude Code)

- Ajout des documents de conception : `design/audit-brainer-test.html` (+ `design/audit-test-img/`), `design/learning-boucle-audit.md`, `design/learning-boucle-prototype.html`. Aucun code applicatif dans ces fichiers.
- Correctifs publiés sur `main` le 10 décembre (pop-up de bilan lisible et une par jour, plus de cadre noir sur les questions) reportés à l'identique sur `stardust`, versions `?v=64`, cache `brainertest-stardust-64`.
- Écart ouvert : `main` et `stardust` ont divergé depuis le 9 décembre. À réconcilier avant toute publication de `stardust` sur `main`.
- Prochaines étapes proposées (audit du 8 décembre) : quiz avec deuxième essai puis indice puis explication en entraînement ; accueil Learning unique ; modèle de chapitre unique après essais du prototype par Sacha et Louka.

## 10 décembre — format B retenu : la fiche affiche pour tous les chapitres (Claude Code, publié sur main et stardust)

- Décision de Sarah le 10 décembre : format B (« fiche affiche » de `stardust`).
- `stardust` fusionnée dans `main` sans perte : données de `main` gardées (QCM complétés, essentiels corrigés, nouveaux cours), clé `affiche` de BE + ING reprise, consignes exactes des devoirs BE + ING et impératif reprises de `stardust`, formulations prudentes de `esp-comida-mexicana` reprises de `stardust`. Les deux branches pointent de nouveau sur le même commit.
- Chaque chapitre a sa fiche affiche (`#affiche-<id>`, bouton « Ma fiche ») : une affiche écrite à la main reste prioritaire ; sinon elle est construite depuis les données du chapitre (essentiel, réflexe, mots, repères, astuces, pièges), sans texte inventé. Code : `afficheDe()` dans `assets/affiche.js`.
- Technologie : nouveau chapitre `tech-numerique` (fiches de révision « Le Numérique » : fichier, extension, dossier, arborescence, lecteurs local et à distance, adresse IP), 15 questions. Date d'évaluation non transmise. Les animations techno-flash sont citées, pas intégrées.
- Impression 3D : compléments tirés du manuel Witbox (FFF couche par couche, extrudeuse, Hot-End, base d'impression, adhérence, Cura et .STL, sécurité), 5 questions de plus.
- Le correctif « LOT 1 » du 6 décembre (`lot1-learning-b.patch`) renvoyé par Sarah est déjà dépassé par les publications du 9 et du 10 : non appliqué.
- Versions `affiche.js?v=68`, `affiche.css?v=69`, cache `brainertest-main-69`.
- Tests Chromium 320 et 390 px : 36 fiches affiches sans erreur ni bloc qui déborde, 122 écrans sans erreur, quiz à second essai, points et jetons inchangés, `tools/verifier-fiches.py` 36 fiches, 0 erreur. Non testé sur iPhone réel.

## 10 décembre — le chapitre s'ouvre directement sur sa fiche (Claude Code, publié sur main et stardust)

- Demande de Sarah : plus de sommaire intermédiaire (« Ma fiche / Je révise / Je me teste / Je consolide ») à l'ouverture d'un chapitre.
- `#f-<id>` ouvre directement la fiche affiche pour les chapitres Learning B. Sous la fiche : « Je me teste → » et « Je consolide ». Dernière page : « Les fiches détaillées » (ancien Je révise, `#revision-<id>`) et impression. Retour : vers la page d'où l'on vient (matière ou plan du jour).
- Rien n'est supprimé : les routes `#revision-`, `#rappel-`, `#q-`, `#cours-complet-` restent. Respiration (pilote) et Vocab Box gardent leur écran propre.
- La bande de pages prend la hauteur de la page affichée (plus de grand vide sous une page courte).
- Versions `affiche.js` et `affiche.css` `?v=71`, cache `brainertest-main-71`.
- Tests Chromium 320 et 390 px : ouverture depuis la matière, les quatre boutons, retour, 36 fiches sans débordement, 122 écrans sans erreur, quiz, points et jetons inchangés, vérificateur 0 erreur. Non testé sur iPhone réel.

## 10 décembre — barre de pages de la fiche en haut (Claude Code, publié sur main et stardust)

- Demande de Sarah : la barre « Page 1 sur 6 » était en bas, il fallait faire défiler pour la voir.
- Elle passe sous le titre de la fiche, en version compacte : flèches, « 2 / 6 · Les mots », barre en segments (pages lues en violet clair, page en cours en violet). Elle reste collée en haut quand on fait défiler une page longue. Les flèches ramènent en haut de la nouvelle page.
- `affiche.js` et `affiche.css` `?v=72`, cache `brainertest-main-72`. Tests Chromium 390 et 320 px : 36 fiches sans débordement, 122 écrans sans erreur. Non testé sur iPhone réel.

## 10 décembre — fiche affiche : une page à la fois (Claude Code, publié sur main et stardust)

- Retour de Sarah sur iPhone : navigation « bizarre », pages à moitié visibles côte à côte, exemples BE + ING écrits un mot par ligne.
- Causes : la bande de pages défilante (scroll-snap) se décalait sur Safari iOS ; dans le bloc « Exemples », chaque morceau de phrase devenait une case de grille.
- Correctifs : une seule page affichée à la fois, changement par les flèches de la barre du haut ou par un glissement horizontal du doigt (un défilement vertical ne change pas de page) ; la phrase d'exemple est regroupée dans un seul élément. Impression : toutes les pages restent imprimées.
- `affiche.js` et `affiche.css` `?v=73`, cache `brainertest-main-73`. Tests Chromium en émulation iPhone 13 (glissement, flèches, Traduire), 36 fiches sans débordement, 122 écrans sans erreur, points et jetons inchangés. À confirmer sur l'iPhone de Sarah.

## 14 décembre — moteur adaptatif prioritaire

Chantier Learning prioritaire : [BRAINER-MOTEUR-ADAPTATIF.md](BRAINER-MOTEUR-ADAPTATIF.md). Audit initial par Claude Code, puis revue indépendante Codex. Un seul moteur cible ; arbitrer la convergence avec brainer-v2 avant développement. Les chantiers graphiques restent acquis, sans nouvelle interface prioritaire. Aucun déploiement main.

## 15 décembre — aperçu privé du pilote géographie (Claude Code, relais de Codex)

- Dépôt privé créé : `Sarahfauconnier80/brainer-apercu-prive` (visibilité vérifiée : privé). Il contient uniquement `apercu-geo/` du commit `1e5537a`, plus le logo, la police Lexend et `data/geo-c1.json` (contenu de cours, aucune donnée d'élève). Deux chemins de `fiche.js` résolus depuis le script pour fonctionner depuis la racine ; tout est décrit dans son `README.md`.
- URL HTTPS stable, protégée et gratuite : artefact Claude privé https://claude.ai/artifact/12XhjpgVpsm6H7dnetaL3e. Ouverture réservée au compte claude.ai de Sarah (connexion obligatoire), visible par elle seule tant qu'elle ne le partage pas.
- GitHub Pages écarté : indisponible pour un dépôt privé sur compte gratuit, et public même avec un compte payant.
- Vérifié : page chargée sans erreur dans la visionneuse (modules, données, police, illustrations), et en émulation iPhone 13 en local. Non vérifié depuis Safari sur l'iPhone de Sarah.
- Aucun changement sur `main`, le site des enfants, leurs données ou la branche `codex/graphique-geographie`.


## Qualité et continuité fonctionnelle — 15 décembre 2026
Le [protocole permanent de qualité et de livraison](BRAINER-QUALITE.md) est obligatoire avant chaque livraison. Inventaire de l'existant, matrice de traçabilité, recette exécutée, contrôle indépendant sur les points sensibles et validation produit. Une fiche isolée n'est pas un chapitre terminé. Aucune régression silencieuse ; tout contrôle non exécuté est déclaré. Priorité immédiate : pilote géographie complet avec tests existants et bilan, avant généralisation.

## 15 décembre — pilote géographie intégré (Claude Code, stardust)

Chapitre `geo-c1` complet : Je découvre (fiche graphique de Codex), Je mémorise, Je m'entraîne, Je me teste (autonome, correction au bilan), Je consolide, Je révise. Barre d'étapes avec accès direct. Règle des tableaux de mémorisation appliquée au pilote, à la fiche affiche et aux repères. Recette : [RECETTE-PILOTE-GEO.md](RECETTE-PILOTE-GEO.md) (49 contrôles du parcours, 15 sauvegarde, 28 récompenses, 127 routes sans erreur). Non testé : Safari et iPhone réels, hors connexion du pilote, lecteur d'écran. Suite : vérification indépendante de Codex, retour de Sarah sur l'aperçu, puis anglais, espagnol et Voca Box.


## 15 décembre — suspension de la généralisation Learning
Retour utilisateur : parcours à six boutons redondant, mini-QCM à placer après ensembles cohérents et consolidation ciblée. Voir [feuille de route pédagogique par matière](BRAINER-FEUILLE-DE-ROUTE-PEDAGOGIQUE.md). Proposition en attente de validation matière par matière, aucun ordre de développement ni généralisation du pilote actuel.

## 29 décembre — rentrée du 4 janvier 2027 : relais Claude Code
Lot validé : SVT chapitre 3 (évaluation sur le schéma-bilan), SVT chapitre 4 (révision sans évaluation), espagnol Día de Muertos (leçon et vocabulaire à apprendre). Mathématiques exclues par décision utilisateur. Contenu pédagogique détaillé et recette dans [DIRECTIVES.md](DIRECTIVES.md), section du 29 décembre, commit b4bf38badf0772c6933d8d821b46de3ad58b3421. Claude Code prend en charge l'intégration sur stardust ; Codex vérifie ensuite indépendamment. Aucun développement concurrent par ChatGPT ; aucun travail applicatif ni déploiement effectué à ce stade. Préserver l'adresse TEST habituelle, vérifier la publication seulement après recette et validation selon protocole. Aucune donnée individuelle ni photo scolaire dans le dépôt public.

### 29 décembre · reprise par Codex à la demande de l’utilisateur

Base stardust 755b805 et main 149bb45 vérifiées, sans développement concurrent visible. Codex a intégré le lot et effectué la [recette locale](RECETTE-RENTREE.md). La revue indépendante reste à confier à un autre intervenant. Publication TEST suspendue à la validation prévue.

## 2 janvier — complément SVT C3
Demande directe de Sarah : ajouter le schéma professeur désormais complet et le test interactif autonome. Reprise ciblée de Codex sur stardust après vérification des derniers commits ; aucun changement main, aucune publication. Périmètre et état dans DIRECTIVES.md et RECETTE-SCHEMA-C3-20270102.md. Les tests navigateur et la validation indépendante/visuelle restent ouverts.

### 2 janvier — photo originale
Échéance SVT du 4 janvier vérifiée dans data/manifest.json de stardust (type eval). Demande d'ajout de la capture originale : section d'import local dans la fiche, car le dépôt est public et ne doit pas contenir de photo de classe. Aucun fichier scolaire ni identifiant privé déposé. Import manuel nécessaire sur chaque appareil. Préversion non publiée ; tests navigateur et stockage réel à réaliser.
