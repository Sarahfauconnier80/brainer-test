# Brainer · suivi et synchronisation

## Décisions et état au 4 décembre 2026

| Chantier | État |
| --- | --- |
| Dépôts et branche | Les quatre documents de référence et [DIRECTIVES.md](DIRECTIVES.md) sont publiés dans Brainer TEST sur `stardust`. La version fonctionnelle testée est livrée sur cette même branche pour GitHub Pages Brainer TEST, sur demande explicite. Le site officiel reste hors périmètre. |
| Aperçu mobile | GitHub Pages Brainer TEST utilise l’URL [sarahfauconnier80.github.io/brainer-test/](https://sarahfauconnier80.github.io/brainer-test/). Recette effectuée avant déploiement avec le préfixe `/brainer-test/` dans Chromium mobile. Aucun service supplémentaire. |
| Premier accueil STARDUST | Palette sombre, Lexend, progression, libellés, avatars et dispositions mobile/desktop réalisés et vérifiés à plusieurs reprises. L’utilisateur a demandé l’avatar à côté du prénom, puis son agrandissement de **30 %**. Visuels et code TEST à conserver comme référence, refonte de cet accueil suspendue. |
| Choix du profil | L’ancien « Qui es-tu ? » a été remplacé par une page sombre « Ton espace de révision » qui gardait trois entrées historiques. Cette proposition est dépassée pour l’écran public. Le nouveau parcours national commence par un champ unique et ne liste aucun prénom public. |
| Bienvenue premium | Base graphique validée, puis ajustements demandés intégrés dans Brainer TEST. Logo existant augmenté de **20 %**, cadre supprimé sur mobile, constellations discrètes et phrase sous le bouton. |
| Avatar, FLOW et réouverture | La saisie mène aux neuf avatars, un clic mène aux trois FLOWS mixtes et un clic crée le profil, affiche une courte célébration, puis ouvre l’accueil. Prénom, avatar et FLOW sont enregistrés localement. Les écrans suivant la bienvenue sont présentés pour revue graphique. |
| Appareil partagé et données | Ajout et sélection de profils dans les paramètres. Les nouveaux profils utilisent un identifiant local indépendant du blaze. Les profils historiques continuent d’utiliser leurs clés existantes et peuvent modifier leur avatar et leur FLOW. |
| Bilan d’un devoir | Passé d’une carte à trois réponses à une fenêtre **Oui / Non** fermable, une question par profil et chargement. Accent bleu-vert. Réponses stockées dans le bilan existant. Développement personnel reporté. |
| Phrase et raccourcis | Phrase du jour sous le prénom sans clic. Défi flash et salle de jeux accessibles par deux boutons compacts. Le jeu reste consultable avec un solde nul. |
| Plan du jour | Toutes les tâches regroupées. La carte d’un chapitre propose une fiche et le QCM direct, avec fallback de vocabulaire pour les chapitres sans QCM statique. **Éval. · 7 déc.** sur la symétrie axiale dans la version TEST vérifiée. Le **17 déc.** était un exemple de longueur du libellé, aucune date de cours n’a été modifiée. |
| Progression | Vérifiée sur **12 valeurs** de seuils dans Chromium. Exemple **600/1 000** avec **4** paliers atteints et **400** étoiles restantes. Résultat d’exercice avec gain contextualisé à étudier. |
| Jeux et pièces | Huit jeux retenus. Mot éclair et Ballons historiques conservés. Le prototype Demi-tour reste archivé. Une pièce par partie, maximum trois par jour, avec conservation du solde. Une pièce par session complétée avec sans-faute ou correction complète. |
| Espaces adultes | Parent et professeur sont des parcours distincts à développer ultérieurement, avec authentification sécurisée, import de cours, validation pédagogique et suivi des acquisitions. Les fonctionnalités locales de suivi existantes restent séparées de ces futurs espaces. |

- Petits mots fous ajoutés à la rotation des bonnes réponses des quiz, pour tous les FLOWS. Les deux expressions retenues sont « requin d’Espagne » et « béluga des îles ».

- Directives du 4 décembre appliquées sur `stardust`. Le plan reste sous le Défi flash et la salle de jeux. Nouveau rubis **#C91E42**, contour **#FF8B92**, titre blanc et cartes claires, avec halo doux désactivé en mouvement réduit. Le Défi flash utilise **#FFAD63**. La coche grisée garde ses deux états. Le solde réel est présenté dans une pièce d’or SVG locale, sans changement des règles historiques. Vérifié dans Chromium en **390 × 844** et **1440 × 1000**, au clavier, après rechargement et hors connexion. La version GitHub Pages reste en place pendant la revue. La maquette externe mentionnée n’était pas disponible pour une comparaison pixel à pixel.

- Accueil **Esprit gaming** et paramètres **C** intégrés sur `stardust` selon les décisions validées dans [BRAINER-DESIGN.md](BRAINER-DESIGN.md). Plan violet **#633DB5**, progression compacte, liens flash et salle sous les compteurs, et déroulé **Mes récompenses** fermé par défaut. Les paramètres regroupent profil, préférences et changement de profil. Vérifié dans Chromium mobile et ordinateur, y compris activation au clavier, modification du prénom sans changer d’identifiant, avatar, FLOW, taille du texte, couleur des fiches et conservation des **600 étoiles** de la simulation historique. La version GitHub Pages n’a pas été redéployée.

- Version **STARDUST Premium** pour GitHub Pages Brainer TEST. Les décisions Esprit gaming et paramètres C sont incluses. Pictogrammes agrandis, rang et jauge resserrés, retour tactile discret et mouvement réduit respecté. Le visuel externe annoncé n’était pas accessible dans la tâche. Le rendu s’appuie sur la charte et la capture de référence déjà intégrée. Recette Chromium sur mobile et desktop, avec inscription, fiche, QCM **20/20**, sauvegarde, jeux historiques et accès hors connexion vérifiés.

- Lot 1 — accueil et palette scolaire. Avatar agrandi de 50 %, salutation sur une ligne, halo tactile bref, pictogrammes de chapitre sans fond coloré et palette scolaire commune. Recette mobile passée avec inscription, sauvegardes, fiche, QCM et accès hors connexion. L’ajout de cours par appareil photo reste hors lot, son emplacement attend une validation.

- Lot 2 — emploi du temps. Raccourci C au-dessus des matières. Vues jour et semaine, parité ISO, créneaux libres, groupes, saisie et modification manuelles, périodes de vacances et import JSON privé. Les créneaux restent sur cet appareil, par profil. L’import PDF reste hors de ce lot. Tests Chromium mobile et desktop, parité à cheval sur deux années, import invalide, sauvegarde, isolation et hors connexion. Le lot 1 est confirmé publié sur Brainer TEST au commit `9e77401`.

- Lot 3 — cartable. Raccourci au-dessus des matières avec accès distinct à **Mon emploi du temps**. Checklist facultative du prochain jour scolaire, une ligne par matière, enregistrée par profil et date. Tests mobile/desktop pour le vendredi, l’alternance, les vacances, le regroupement des cours et la persistance hors connexion. Aucun changement de score. L’emplacement d’un autre rituel reste à confirmer. Le lot 2 est confirmé publié au commit `a8b5343`.

- Lot 4 — structure des cartes mentales option C. Vue d’ensemble verticale sur mobile, reliée à la fiche détaillée, avec l’audio existant quand il est proposé. La carte reprend les formulations des sections source ou une carte éditoriale lorsqu’elle existe. Essais de symétrie axiale et de México, mobile et desktop, avec navigation au clavier, sauvegarde et hors connexion. La recette complète (QCM **20/20** inclus) passe. Le lot 3 est confirmé publié au commit `da23ff0`. Aucun lot de rattrapage ni barème nouveau inclus.

## Livraison intermédiaire — Mon Glow et audio natif

- Mon mood propose une pause ou un lien volontaire, avec une invitation à parler à un adulte de confiance quand le moment est difficile. Mes super-pouvoirs permet de choisir des qualités sans évaluation et accueille six mini-découvertes « Mon cerveau et moi ». Mes victoires valorise sept types d’efforts scolaires ou extrascolaires, propose des gestes de gentillesse et une constellation personnalisable et effaçable.
- Mon énergie propose six pauses illustrées, des alternatives assises, un minuteur facultatif de 30 secondes et l’arrêt libre. « En garde » remplace le nom provisoire « Mode Rocky ». Les quatre durées de Ma bulle et le journal par date sont conservés.
- Dans Mes préférences, choix d’une voix française locale et du débit par profil, avec écoute avant enregistrement. Audio sur les découvertes, les pauses et Ma bulle quand une voix française locale est signalée. Pas de service ajouté. La dictée intégrée reste soumise à la recette Safari iOS et PWA. Le micro natif du clavier reste utilisable s’il est disponible.
- Les activités et la constellation ne créditent aucune récompense. Les émotions, qualités sélectionnées et victoires ne sont pas mémorisées. La constellation reste sur l’appareil, séparée des scores. Recette des soldes historiques, badges, barème, flash, interruption et rattrapage repassée. La refonte de Mes méthodes est reportée selon la demande.

Recette Chromium à 390 et 1 440 px : navigation, arrêt du minuteur, journal et constellation, mode hors connexion, réglages audio avec voix simulées et contrôle du cas sans voix locale. Écoute réelle Safari iOS et PWA à vérifier.

GitHub Pages a confirmé la publication de la version intermédiaire au commit `0222cc6`. [Déploiement](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47435338965).

## Livraison en six lots

1. **Accueil** : titres agrandis d’environ 30 % sur grand écran, ajustés sur mobile. L’avatar, la ligne de prénom, les couleurs scolaires et le retour tactile de la version précédente sont conservés. Recettes Chromium de l’accueil et des paramètres sur mobile et desktop, QCM historique 20/20 et hors connexion réussis.

2. **Planning et cartable** : rituel facultatif, replié par défaut, après 16 h ou le week-end lorsqu’un prochain cours est renseigné. Il reste séparé des raccourcis et se limite à un conseil. Recettes planning/cartable mobile et desktop réussies, avec import fictif, parité, vacances, persistance par profil et hors connexion.

3. **Fiches et QCM** : trois choix au plus sans écarter la réponse correcte, autres formats préservés. Rattrapage à deux choix ou saisie courte pour les questions enrichies. Deux exercices équivalents de symétrie servent de premiers exemples. Les autres questions restent disponibles et réutilisent leur exercice d’origine. Encouragement unique selon FLOW, pause et résultat raccourcis. Le barème historique est inchangé. Recettes fiches, trois choix, rattrapage, scores, sauvegarde et hors connexion passées en Chromium.

4. **Mission Décodage A** : premier parcours à quatre étapes, surlignage visible dans la consigne et l’amorce, exercices SVT, sport, animaux et musique, aide en ligne repliée et audio quand le navigateur le permet. Tests clavier, trois choix, absence de pénalité et hors connexion sur mobile et desktop.

5. **Salle, récompenses et résultats A** : huit jeux, illustrations locales, humour en rotation et trois parties par jour. Dépense d’une pièce par partie. Barème validé **10/2** au départ, **8/2** au rattrapage, une attribution par étape, crédit de l’essai à la fin ou à l’arrêt explicite, bonus historiques préservés. Un rechargement ne recrédite pas les résultats. Six badges complémentaires permanents, dédupliqués par activité. Le badge Fusée se base sur les meilleurs taux par chapitre, Force intérieure sur les notions distinctes revues, et Ninja du sac sur les dates de cours préparées. Résultat A centré sur le gain réel, détails dépliables. Recettes des huit jeux, chrono et solution de Miroir express, plafond, flash rejoué, sans-faute, correction répétée, interruption, badges, anciens soldes et hors connexion passées. Mission Décodage est publiée au commit `8236e84`.

6. **Mon Glow** : six espaces facultatifs en grille mobile 2 × 3, pause de mouvement de 30 secondes, quatre activités de recentrage dans Ma bulle (1, 2, 3 et 2 min) et journal **Mes pépites** par date avec pictogramme, note facultative, modification et effacement. Aucun score ni transmission, aucun enregistrement des émotions. Le journal est local par profil avec rappel des limites sur un appareil partagé. Ma bulle propose un arrêt immédiat, un orbe statique en mouvement réduit et une lecture facultative uniquement si une voix française locale est disponible. La dictée intégrée reste en attente de vérification sur Safari iOS et en PWA. Le journal indique le micro natif du clavier lorsqu’il est disponible. Recettes Chromium mobile/desktop, clavier, minuteries, confidentialité, sauvegarde, suppression et hors connexion passées. Le Service Worker TEST ne supprime plus les caches du site officiel lors de ses mises à jour. Le lot 5 est confirmé publié au commit `a9dcfa0`.

Déploiements confirmés des lots précédents : [Accueil (595750a)](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47431220051), [planning et cartable (63db2cf)](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47431352713), [révisions et QCM (7e36e78)](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47431869299), [Mission Décodage (8236e84)](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47432312948), [jeux et récompenses (a9dcfa0)](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47433052128).

Le lot 6 est publié au commit `2477dc2`. [Déploiement Mon Glow](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47433913319).

## Vérifications et limites

- GitHub Pages a confirmé la publication du commit `7dabddc` depuis `main` de **Brainer TEST**. [Exécution Pages réussie](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47403812601). L’intégration n’autorisait pas la modification de la source Pages. La branche de test `main` a été avancée sans réécriture jusqu’à la version issue de `stardust`. Le proxy du bureau Cloud refuse l’accès direct à l’hôte public. La recette fonctionnelle a donc été faite localement par Chromium sous le même préfixe.
- Recette de la version de test pour GitHub Pages, en Chromium mobile **390 × 844**. Création d’un profil fictif, neuf avatars, choix du FLOW, arrivée à l’accueil, fiche de symétrie axiale, QCM terminé à **20/20**, score et préférences conservés après réouverture, lancement des deux jeux historiques avec jetons de test, accueil et fiche relus hors connexion. Aucun nouveau jeu inclus.


- Le parcours complet a été vérifié dans Chromium en **390 × 844** et **1440 × 1000**. Logo existant chargé et agrandi de **20 %**, encadrement du formulaire supprimé sur mobile, validation des saisies vides, neuf images d’avatar chargées, trois FLOWS, création en deux sélections, célébration, accueil et conservation de l’avatar Singe et du FLOW VIBE après rechargement. Les paramètres permettent l’ajout et la sélection d’un profil. Le test d’un profil historique a conservé **1 350 étoiles** et un acquis à **8/10** en symétrie après passage à l’avatar Lune et au FLOW GAMER. Les versions historiques sans indicateurs de migration déclenchent encore le rattrapage de scores historique du code.
- Chromium a couvert sur les versions précédentes les tailles **390 × 844** et **1440 × 1000**, le choix de profil, l’ouverture d’une fiche et d’un QCM, le flash, la salle et ses jetons historiques, les badges, la personnalisation, le choix des couleurs et l’ouverture de fiches hors connexion. Les captures précédentes sont des éléments de suivi, pas des maquettes validées.
- Lexend est servie localement. Le Service Worker précache les ressources de la version TEST. Les tests fonctionnels ont utilisé des profils fictifs et des contextes de navigateur isolés.
- Les derniers `main` vus sur GitHub correspondaient aux révisions de départ. Une version présente uniquement dans une autre conversation ChatGPT ou ailleurs n’a pas pu être comparée. Centraliser les prochaines décisions dans ces quatre documents.
- Au démarrage, le site officiel local a renvoyé **404** pour l’icône et le manifeste qu’il référence, car ces deux fichiers sont absents de son checkout. Observation indépendante des modifications TEST.

## Ordre de reprise

1. Revoir les rendus de l’avatar, des FLOWS et de la célébration. Consigner les éventuels ajustements et accords graphiques.
2. Préparer les tests de profils historiques non migrés et les situations d’appareil partagé à couvrir avant une diffusion élargie.
3. Reprendre jeux et pièces, puis les améliorations de progression au résultat.
4. Cadrer les parcours adultes, l’authentification, les droits et la brique de développement personnel.

## Pages matières et fiche pilote

- Lot matières : composant STARDUST commun, pictos locaux sans cercle, repères scolaires, nombre réel de chapitres, score, coche, dates et accès directs. Recette Chromium à 390 et 1 440 px des dix matières et 26 cartes, défis, deux dictionnaires, coche clavier enregistrée et ouverture hors ligne. Mon Glow, les récompenses et les encouragements des lots précédents restent disponibles.
- Lot matières publié au commit `d1a18d1`. [GitHub Pages](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47437978492).
- Fiche pilote « La grammaire de 5e » : quatre branches reliées, pictogrammes vectoriels, exemples surlignés, règles en trois formes, pièges, mots de liaison et mini-défi facultatif sans score. La fiche détaillée préserve les exemples et le vocabulaire. Précisions sur « am not », BE et HAVE pour le physique, et les noms indénombrables. Les 20 questions sources ont été comparées à la version précédente et sont identiques.
- Recette pilote sous Chromium à 390 et 1 440 px : navigation au clavier, texte agrandi de 50 %, exemple audio avec voix locale simulée, mini-défi sans effet sur les acquis, accès à la fiche et au QCM complet hors connexion. Non-régression de l’inscription, du score historique de 20/20 et des jeux. La recette audio sur Safari iOS reste à faire.
- Attendre la validation de la fiche pilote dans l’application avant de décliner le modèle sur les 25 autres chapitres. La refonte de Mes méthodes reste reportée.
- Pilote publié au commit `301020c`. [GitHub Pages](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47438299332).
- Mon Glow enrichi : sept univers, « Mon Mood », « Mon cerveau » avec neuf découvertes et trois essais facultatifs, cristal et cerveau illustrés en SVG nacrés d’origine, et raccourci principal sur l’accueil. Les autres illustrations locales sont réutilisées. La barre permanente reste une maquette à vérifier. Recette Chromium à 390 et 1 440 px de l’accès, de la grille, des préférences audio simulées, de la confidentialité et de la lecture hors connexion. Non-régression de l’économie, des badges et des anciens soldes. Aucun nouveau stockage des réponses.
- Mon Glow enrichi publié au commit `d5ccc51`. [GitHub Pages](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47438607896). Recette fonctionnelle sur serveur local sous le même préfixe, l’accès HTTP public depuis Cloud étant bloqué par son proxy.
- Directive révisée : séparation STARDUST / LEARNING. Pilote anglais en surface claire cohérente, accent officiel pêche, cartes blanc nacré, carte mentale et règles sur fond clair. Le QCM pilote utilise le fond pêche clair avec le réglage de lecture par défaut. Les thèmes personnalisés de la fiche détaillée et du QCM restent accessibles. Le déploiement de cette nouvelle palette sur les autres matières attend la validation du pilote. Mes méthodes reste hors périmètre.
- Pilote LEARNING publié au commit `e194d1b`. [GitHub Pages](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47438932546). Recette Chromium à 390 et 1 440 px repassée, avec vérification d’un thème de lecture personnalisé.

## Pilote fonctionnel LEARNING anglais — piste nacrée

- Application de la dernière directive graphique au pilote anglais : fond clair pleine page, accent pêche officiel, surfaces blanc nacré, bandeaux compacts, logo existant et cinq illustrations vectorielles locales en relief propres aux chapitres. La fiche de grammaire reprend cette palette et conserve ses quatre branches et ses 20 questions.
- Captures de recette à 390 × 844 et 1 440 × 1 000 : `learning-anglais-nacre-{390,1440}.png` et `grammaire-nacre-{390,1440}.png`. Recette Chromium des listes et actions clavier, Dico, Défi, coche persistante, fiche, QCM, agrandissement du texte et cache des cinq illustrations. Contrôle du défilement et de l’absence de débordement à 320, 390 et 1 440 px.
- La navigation permanente attend la validation de la maquette mobile. La dictée intégrée attend la recette iOS/PWA et la vérification de confidentialité. Mes méthodes reste hors périmètre. Attendre la validation du rendu réel sur iPhone avant toute déclinaison LEARNING.
- Pilote nacré publié au commit `8bc62a6`. [GitHub Pages](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47439786961).

## Pilote grammaire — parcours Learning B+D

- Quatre branches illustrées avec des visuels photoréalistes originaux générés, détourés et exportés en WebP local. Chaque visuel accompagne son exemple. Les 41 éléments du cours sont repris dans quatre blocs avec surlignage. Les exemples, mémos, vocabulaire et exercices historiques restent accessibles dans la fiche détaillée.
- Dans chaque bloc, affirmation, négation et question transforment la phrase et son schéma. Un exercice donne un retour immédiat et une aide ciblée. Le rappel actif masque la réponse jusqu’à vérification. La consolidation reprend les échéances de maîtrise déjà calculées, sans modifier les acquis ni les scores.
- Le test de grammaire reprend les 20 questions d’origine, les mêmes règles et le même barème. Un tap valide un choix simple, les textes à trous gardent une validation après saisie. Correction dans le même écran, puis passage manuel sans écran de pause imposé. Les autres chapitres gardent leur fonctionnement.
- Chromium à 320, 390 et 1 440 px : quatre notions, rappel, photos hors connexion, test complet à 20/20 sauvegardé, aide clavier et verrouillage après erreur. La régression mobile du parcours historique a aussi passé. Captures : `learning-bd-carte-390.png`, `learning-bd-atelier-390.png` et `learning-bd-qcm-390.png`. Safari iPhone et validation artistique réelle restent à vérifier avant toute généralisation.
- Retour sur les captures 23h53/23h54 intégré avant mise en ligne du pilote B+D : synthèse resserrée, exemples alignés sur les quatre visuels, titre de chapitre unique en haut et accès au test dans le flux normal, sans barre fixe. Recette complète repassée aux trois largeurs. La proposition de nouvelle grille de chapitres attend toujours son accord graphique.
- Pilote B+D publié au commit `ab52483`. [GitHub Pages](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47442526858).

## 5 décembre — pilote Learning SVT, La respiration

- Nouveau chapitre autonome « La respiration » dans le catalogue SVT. Les trois fiches SVT antérieures et leurs identifiants sont conservés. Fond uni, couleurs sémantiques définies dans la charte, essentiel et audio local facultatif, schéma air–sang légendé et équivalent textuel.
- Trois notions reliées au quotidien, exemples dépliables, cartes de rappel sur place, inversion pertinente et reformulation libre en fiche et au bilan. Les mots saisis ne sont ni évalués ni conservés. L’entraînement propose choix multiples, nouvelle tentative, indices progressifs et explication, avec réussite autonome ou aidée.
- Test autonome de quatre questions, corrections différées jusqu’au bilan, formats existants et économie conservés. L’échéance de révision utilise le calcul existant. Composants communs, contenu SVT séparé. Aucun service ajouté.
- Recette Chromium à 320, 390 et 1 440 px : navigation depuis la matière, clavier, voix locale simulée, rappel et inversion, choix multiples, confidentialité, test complet dont un parcours avec erreur, sauvegarde et hors connexion. Régression du parcours ancien à 20/20. Captures : `learning-respiration-390.png`, `learning-respiration-1440.png`, `learning-respiration-entrainement-390.png`. Rendu et voix réelle sur iPhone restent à vérifier.
- Travaux ultérieurs : déclinaison sur les autres fiches après revue du pilote. Évaluation IA et nouveaux indicateurs de maîtrise en attente de validation pédagogique distincte.
- Publication Brainer TEST confirmée pour `429e80a`. [GitHub Pages](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47510057998). Vérification fonctionnelle sous serveur local au même préfixe, l’accès HTTP public étant bloqué par le proxy Cloud.

## 5 décembre — correctif jetons et rattrapage

- Terminer toutes les réponses puis utiliser Quitter ouvre un bilan complet éligible. Un arrêt avant la fin crédite les étoiles dues, mais n’ouvre pas le gain de fin. Le bouton de pause est renommé « Arrêter avant la fin ».
- Le compteur et le prochain rattrapage s’appuient sur les erreurs d’origine encore ouvertes. Une correction interrompue garde les questions non traitées et une variante de rattrapage reste la même d’un essai à l’autre. Le dernier succès attribue une seule pièce et enregistre le solde et l’acquis dans la même sauvegarde.
- Le bilan affiche le SVG de la pièce dorée avec « +1 jeton ! », animation courte avec mouvement réduit respecté, et le nombre d’erreurs encore ouvertes quand il en reste.
- Recettes Chromium de sans-faute, sortie après la dernière réponse, arrêt à la pause, reprises partielles ou répétées, correction complète, absence de double gain, formats existants et réouverture d’un vrai contexte navigateur persistant. Les comptes des enfants n’ont pas été utilisés et aucun ancien gain n’est recréé.
- Correctif publié au commit `76281fc`. [GitHub Pages](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47522848656).

## 5 décembre — tests courts, pause et jetons de régularité

- Tests classiques limités à 10 questions avec rotation et couverture des notions. Banque, identifiants, formats, règles de gains et seuils historiques conservés. Une question courte conserve le barème courant ; un test de moins de 10 questions reste en dehors du bonus de fin existant. Les anciens records gardent leur dénominateur, distinct du dernier résultat.
- Pause facultative, sans arrêt imposé à mi-parcours. Reprise depuis l’accueil, par profil, y compris après fermeture ou pour les erreurs qui restent à corriger. Une pause ne crédite rien. Quitter explicitement garde le traitement historique de l’arrêt partiel. Une session terminée peut donner un seul jeton au titre du sans-faute ou de la correction complète.
- Jeton de régularité distinct toutes les 500 étoiles effectivement créditées après cette version, y compris flash, rattrapage, primes historiques et jeux historiques. Reliquat local, aucun calcul rétroactif ou changement de rang. Le bilan affiche le gain réel. Salle compacte : solde, 30 secondes par jeton, compteur sur trois et règles repliées avec jauge. Huit jeux et illustrations conservés.
- Recette Chromium : limite de dix, conservation d’un 20/20, reprise et rattrapage après fermeture, absence de crédit pendant la pause ou au rejeu du même bilan, seuils 499/500/501 et trois seuils d’un coup, solde historique, grille et jauge hors ligne, huit jeux et plafond journalier. Le bonus Masterclass de 50 étoiles reste en attente de validation.
- Version publiée au commit `fcf327d`. [GitHub Pages](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47523907172).

## Pilote respiration — cinq étapes consolidées

- Navigation libre, une étape visible à la fois, durée globale indicative de 12 minutes sans compteur. Les étapes consultées et terminées sont distinctes et ne valent pas une mesure de maîtrise.
- Découverte par une hypothèse sur l’effort, puis synthèse air–sang. Compréhension par notion avec trajet respiratoire, zoom des échanges, surlignages, lecture native lorsque disponible et cours détaillé à la demande. Entraînement guidé puis plus autonome, avec indices progressifs, formulation équivalente, rappel et auto-vérification de la reformulation.
- Test autonome conservé à quatre questions, corrections au bilan, pause et rattrapage existants. Masterclass facultative à une question, +50 étoiles une seule fois par profil sur le pilote, sans changer l’attribution du jeton de test. Les étoiles réellement créditées comptent pour la régularité. Aucune notation automatique de la reformulation.
- Consolidation unique planifiée à trois jours (délai pilote ajustable), trois à cinq questions ciblées. Après une réussite, aucun rappel ; après une difficulté persistante, un item au plus dans un Défi flash terminé, sans ajouter de session.
- Recette Chromium à 320, 390 et 1 440 px : navigation, exercices et aides, reprise après rechargement, correction différée, Masterclass et seuil de régularité, consolidation, rappel flash et hors connexion. Anciennes fiches, sessions de rattrapage, scores et barèmes préservés. Durée indicative à affiner sur des essais utilisateurs ; rendu iPhone et toute généralisation restent à valider.
- Version publiée au commit `ce9cb85`. [GitHub Pages](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47532687959). Texte agrandi de 50 % et navigation clavier vérifiés à 320 px.

## Pilote respiration — correction immédiate

- Le premier choix simple est validé et verrouillé au toucher ou au clavier. Coche et croix complètent les couleurs, l’explication apparaît sous les choix, et le passage à la suite reste manuel. Les textes à trous et choix multiples gardent une validation explicite.
- Les quatre questions sources gardent leurs identifiants. Une cinquième question à réponses multiples met en pratique les échanges alvéolaires. Le bilan conserve les explications, le rattrapage et le jeton unique. Les anciens résultats gardent leur dénominateur.
- Reprise avant validation avec sélection conservée, ou après validation sur la même correction sans nouveau crédit. Recette Chromium à 320, 390 et 1 440 px, dont reprise hors connexion à 320 px ; sans-faute, erreur puis rattrapage, clavier, score et barème historique vérifiés.
- Changement limité à la correction sur le pilote respiration. La nouvelle présentation en trois accès relève d’un lot distinct.
- Correctif publié au commit `a1f60a2`. [GitHub Pages](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47574942992).

## Pilote respiration — référence graphique Learning B

- Composition, tokens, styles et transitions repris directement de `design/learning-b-reference.html`, avec périmètre CSS limité au pilote. Trois accès, trois fiches, mini-défi dans une modale sans effet sur les scores, choix du QCM et corrections immédiates reliés au moteur existant, pause à deux actions et reprise directe depuis le plan du jour. Le cours détaillé, l’entraînement, la consolidation et la Masterclass restent reliés aux données réelles.
- Les deux URL Wikimedia de la référence ont renvoyé 403 dans Cloud. Deux illustrations anatomiques originales générées, revues pour les structures représentées et optimisées en WebP, remplacent ces fichiers. Aucun crédit Wikimedia attribué à ces substituts.
- Captures comparées en Chromium à 320 et 390 px pour chapitre, fiche, QCM et pause. La référence a été ouverte avec la même Lexend et les mêmes images locales que l’application pour comparer le placement. Le pied de simulation a été masqué et l’alignement vertical de l’image normalisé pour exclure l’espace de ce pied. Les contrôles A−/A+ et la disponibilité de l’audio restent propres à l’application. Les écarts de marges, d’apparence des réponses et de hauteur de modale ont été corrigés. Vérification du clavier, du zoom et de la reprise hors ligne, du jeton après rattrapage et des destinations du cours, de la consolidation et de la Masterclass. Safari iPhone reste à vérifier.
- Version publiée au commit `287e7f8`. [GitHub Pages](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47616867355).

## 6 décembre — révisions de la semaine et Scapin

- Fractions, Christmas in Canada and Australia et construction avec CAN : fiches, cartes de rappel, entraînement avec indices et QCM. Date du chapitre de vocabulaire théâtral et des cinq formes du comique au 8 décembre. Nombres premiers, symétrie centrale et fiche historique Scapin préservés.
- Actes I.1 (29 répliques) et II.1 (22 répliques), avec Lire, Apprendre et Réciter. Six parties par scène, repère précis sauvegardé, indices, audio natif facultatif. Programme du 6 au 13 décembre avec rappels et répétition intégrale, intégré au plan du jour. Deux étoiles par passage terminé une seule fois par scène et par partie, sans pénalité. Score et activité sauvegardés par profil local.
- Recette Chromium à 390 px, profils fictifs et contexte isolé, texte intégral, rôles, rappel, repère, score borné, accès aux fiches et hors ligne. La PWA et son manifeste existants sont conservés. Installation réelle iPhone et soldes individuels non vérifiés.

- Publication confirmée au commit `e47b7b3`. [GitHub Pages](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47661322265).

## 6 décembre — P0, révisions compactes Learning B

- Cinq chapitres prioritaires utilisent les trois accès Learning B. Les fiches historiques complètes restent accessibles dans le cours détaillé. Fractions et symétrie disposent de schémas avec équivalent textuel. Le test réutilise le moteur, verrouille le premier choix et conserve pause, explication, score et rattrapage.
- Scapin suit le calendrier raccourci avant le 8 décembre. Apprendre ajoute le masquage et la révélation par bloc ; Réciter ajoute l’auto-évaluation locale. Les répliques, rôles, repères et règles de crédit restent conservés. Le manifeste d’installation affiche Brainer avec les icônes existantes.
- Chromium à 320 et 390 px : cinq accès, cours détaillé d’origine, indice, pause, dates et activité hors connexion. Pas de recette iPhone réelle. Sans document complémentaire du cours d’anglais, les révisions présentent des exemples généraux, sans prétendre reproduire le contenu exact du professeur.
- P0 publié au commit `a5f4763`. [GitHub Pages](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47661921395).

## P1 — récupération locale sans écrasement

- Paramètres → Sauvegarde locale. Export du profil actif et des données annexes présentes sur cet appareil vers un fichier chiffré AES-GCM, avec clé dérivée de la phrase secrète. Aucun envoi réseau. À l’import, aperçu du nombre d’étoiles puis confirmation pour créer une copie locale distincte. L’original et les autres profils restent intacts.
- Chromium mobile : export, absence des valeurs en clair dans le fichier, phrase erronée rejetée, 1 375 étoiles et repère de récitation restaurés dans une copie avec le profil de recette d’origine intact, puis ouverture hors connexion. Aucun point réel récupéré.
- Les comptes enfants protégés et la réattribution parent restent bloqués sur Pages statique. Solution à valider : un serveur applicatif avec authentification, comptes et rôles parent vérifiés côté serveur, base privée et accès strictement limités aux enfants associés. Prévoir ensuite un import local explicite des historiques, sans déduire de points à partir de documents publics.
- P1 local publié au commit `d476c0d`. [GitHub Pages](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47662136870).

## P2 — Accueil Signature C

- En-tête compact, logo original, signature, avatar et compteurs réels des étoiles, flammes et jetons. Deux portes de même importance avec illustrations originales locales WebP, palette validée et routes existantes préservées.
- Je révise ouvre le plan du jour, les reprises, le défi, les matières, le cartable, Mission Décodage et les récompenses. Ma bulle garde les sept activités et donne accès à la salle des huit jeux. L’intitulé interne de relaxation et les clés locales ne changent pas.
- Chromium à 320 et 390 px : accueil entier à taille standard, navigation aller-retour, compteurs et FLOW préservés, accès hors connexion. Captures `signature-c-320.png` et `signature-c-390.png`. Comparaison à la spécification écrite C uniquement, le visuel de conversation n’est pas dans le dépôt. Rendu et installabilité Safari iPhone restent à vérifier.
- P2 publié au commit `8030650`. [GitHub Pages](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47662363583).

## P3 — Learning B dans le catalogue et reprise directe

- Le catalogue offre des fiches compactes avec cours détaillé d’origine, révision, test et rappel actif. Les pilotes respiration et grammaire anglaise gardent leurs écrans spécifiques. Les QCM à choix simple corrigent dès le toucher, et les exercices de saisie ou à choix multiples demandent toujours une validation explicite.
- Le plan affiche une reprise principale selon l’échéance puis l’avancement. Les autres reprises restent accessibles sous le même bloc. La reprise retrouve les réponses et l’étape de correction.
- Recette Chromium à 320 et 390 px sur 29 chapitres, dont les pilotes existants. La consolidation ciblée avancée et la Masterclass restent propres au pilote respiration. Les illustrations pédagogiques dédiées restent à produire pour les autres chapitres. Revue Safari iOS ouverte.

## P4 — Contrôle des jeux existants

- Recette Chromium des huit jeux à 390 et 1440 px, avec contrôle du plafond et des badges. L’évaluation qualitative et la compatibilité Safari iOS restent ouvertes. Les jeux existants sont conservés.

### Publication et contrôle de non-régression P3

- Publication confirmée sur Brainer TEST au commit `a8539e5`. [GitHub Pages](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47662800145).
- Recette complémentaire : Défi flash, test sans faute, rattrapage répété, interruption, anciens soldes et badges. Aucun historique réel d’appareil n’a été utilisé.

## 6 décembre — Je révise ivoire

- Directive `7aae600`. Nouvelle page Je révise et palette ivoire sur les routes Learning, y compris les matières, le cartable, le planning et Mission Décodage. Le plan complet garde les reprises, Scapin, les chapitres terminés, les acquis et les récompenses. Aucune modification du moteur de crédits ni des clés de sauvegarde.
- Comparaison visuelle à la pièce jointe à largeur mobile : ordre et proportions des blocs, fonds pastel, liserés dorés et illustrations en relief. Les contrôles de la galerie photo n’appartiennent pas à l’application. Les illustrations 3D locales sont recréées. La grille de deux rangées de cinq suit la directive GitHub, et les échéances, rangs et nombres suivent les données réelles.
- Chromium à 320 et 390 px : navigation, cases du plan, zoom, avatar et compteurs persistants, illustrations hors ligne, vérification des 29 chapitres et reprise après correction. Safari iPhone reste à vérifier.
- Publication confirmée au commit `ee69207`. Recette complémentaire réussie pour le Défi flash, le test sans faute, les rattrapages répétés et les anciens soldes. Le domaine public n’est pas accessible depuis le proxy Cloud. GitHub Pages et les essais locaux ont été vérifiés. [Déploiement](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47678077572).

## 6 décembre — Audit navigation Learning

- Progression affiche les chapitres du profil et les liens Learning communs. Acquis est navigable au clavier. Les liens de test historiques affichent Learning B, dont le test de grammaire. Les résultats mènent aux fiches et les retours du cours détaillé et des reprises retrouvent leur contexte.
- Matrice, observations initiales, contrôles et limites dans [AUDIT-NAVIGATION.md](AUDIT-NAVIGATION.md). La recette de mise à jour du service worker 49 → 50 a conservé le profil fictif et sa correction sauvegardée hors ligne.
- GitHub Pages a confirmé la publication sur TEST au commit `eddb511`. L’accès HTTP public est bloqué depuis le proxy Cloud. [Déploiement](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47679374074).

## 6 décembre — Référentiel 5e, première cartographie

- Le [registre versionné](referentiel/5e-2026-2027.json) lie les 29 chapitres historiques à 124 entrées candidates. Le [tableau de couverture](referentiel/COUVERTURE-5E.md) distingue 30 entrées directement traitées, 16 partielles et 78 sans lien. Contrôle local des identifiants, preuves et correspondances réussi.
- Les hôtes de l’Éducation nationale et d’Éduscol ont été refusés par le proxy Cloud. Le BO français et mathématiques cité dans DIRECTIVES.md est une piste réglementaire à vérifier avec ses annexes. Exhaustivité officielle, dates d’effet par matière et relecture enseignante restent à établir. La bibliothèque est isolée du code, des profils, des cours et des sauvegardes.

## 6 décembre — Théâtre et audit des fiches Learning

- « Le vocabulaire du théâtre » conserve l’évaluation du 8 décembre. Quatre fiches couvrent la structure de la pièce, les prises de parole, les cinq comiques et les métiers de la scène, avec trois illustrations locales et des exemples originaux. Flash facultatif et consolidation de trois questions guidée par les réponses du QCM historique. Le cours source, l’audio natif lorsque disponible et le moteur du QCM restent accessibles. Le Flash et les rappels ne créditent aucun point.
- Recette Chromium 320 et 390 px : entrées Plan, Progression et Français, retours, quatre fiches, Flash, indices, reprise du QCM hors ligne, et conservation des soldes et du score précédent. Vérification du Flash respiration après mutualisation du composant. Comparaison avec la référence Learning B à 390 px. Safari iPhone et relecture enseignante non effectués.
- [Audit des 29 chapitres](AUDIT-QUALITE-LEARNING.md) : deux parcours pilotes, 27 chapitres restant à compléter selon ces critères. Les prochaines échéances du manifeste sont le 7 décembre pour les deux symétries et la fiche Scapin II.7. Le programme de récitation distinct est conservé.
- Publication TEST confirmée au commit `deae0bf`. Le contrôle du sans-faute, des rattrapages répétés et des anciens soldes a également réussi. [Déploiement](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47684793167).

## 6 décembre — Lot évaluations du 7 décembre

- Symétrie axiale, symétrie centrale et Scapin II.7 disposent chacune de trois fiches progressives, d’un mini-défi et de trois rappels avec indices. Les schémas de géométrie ont un équivalent textuel. Pour Scapin, l’illustration est un support explicatif, sans attribution à une mise en scène précise.
- Le composant du théâtre est réutilisé. Chromium 320 et 390 px : entrées depuis le plan, navigation, Flash, indices et accès aux QCM. Les soldes fictifs restent identiques après révision. Les identifiants, les textes détaillés et les QCM historiques sont conservés.
- Lot évaluations publié au commit `4221f2f`. [GitHub Pages](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47700686318).

## 6 décembre — Défi flash adaptatif en langues

- Le bouton existant ouvre un défi local anglais/espagnol, jusqu’à cinq questions par langue étudiée. La banque combine le vocabulaire des chapitres et des questions de grammaire et de construction sourcées par chapitre. Trois choix au toucher, feedback immédiat, suite manuelle, reprise et rappel à 1, 3, 7 ou 15 jours. Le rappel transversal historique reste possible et le défi général reste accessible depuis la première question.
- Recette Chromium 320/390 px : une et deux langues, banque vide, quotas, erreur en tête à échéance, changement de jour, correction verrouillée et rechargement hors ligne. Contrôle du crédit historique, du sans-faute et des rattrapages réussi. Aucun nouveau plafond, barème ou appel d’IA. Les variantes audio et la mesure de durée en famille restent à valider.

## 6 décembre — Sources du référentiel 5e

- [Registre des vérifications par matière](referentiel/SOURCES-A-VERIFIER.md) : liste des annexes, dates, classes, périmètres et références à relever. Les cinq points d’entrée officiels ont encore été bloqués par le proxy. Les 124 entrées restent provisoires ; aucun rapprochement n’a été promu au statut réglementaire sur cette base.
- Contrôle local des 124 identifiants, des 29 chapitres et des liens de preuve réussi. Lot documentaire indépendant, sans changement dans les profils ou contenus affichés.

## 6 décembre — Architecture audio

- Architecture produit et technique documentée pour les cinq NeuroRituels et les fiches audio. Cinq emplacements réservés, titres, scripts et enregistrements à valider. Aucun lecteur nouveau, aucune génération vocale et aucune intégration payante dans ce lot documentaire. [Décisions](BRAINER-AUDIO.md)
- Défi flash publié sur Brainer TEST au commit `9ad7423`. [GitHub Pages](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47700973827).

## 7 décembre — Stabilisation, théâtre, QCM et plan du jour

- Les fiches principales de théâtre présentent les 24 définitions, les quatre parties de cours, les cinq comiques, les repères et 20 exercices corrigés. Les sources, la date et les questions notées historiques sont préservées.
- Retour à la leçon et reprise exacte dans le moteur de quiz partagé. Les tâches cochées sortent instantanément du plan, avec compteur, annulation, historique et message de fin.
- Recette Chromium 320/390/430, contrôle des contrastes sur fonds unis, captures et [rapport de stabilisation](AUDIT-STABILISATION.md). Ma bulle, les profils et les barèmes sont préservés.
- GitHub Pages a confirmé la publication TEST du lot de stabilisation au commit `41e0ce6`. Le passage au jour suivant et le changement de profil préservent l’historique, les rappels, l’évaluation et le solde de recette. [Déploiement](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47776314787)

## 7 décembre — Anglais

- Intérieur de Ma Vocab Box modifié selon la disposition C explicitement choisie : liste bilingue compacte par groupe, traductions directement visibles, anglais et français en deux couleurs, test en haut et dictionnaire accessible. Les 71 paires sources réparties en sept groupes sont réutilisées sans changer les données. La liste de vocabulaire utilisée à l'intérieur des fiches Christmas garde son fonctionnement propre.
- Vérifications locales : syntaxe JavaScript, diff sans erreur d'espacement, rendu HTML simulé avec dix paires du premier groupe, sept groupes et 71 entrées, présence des liens test/dictionnaire et absence des commandes de tri. La capture réelle mobile et Safari iPhone ne sont pas vérifiés : Chromium présent dans cet environnement pointe vers un binaire absent. Accord graphique sur la version intégrée encore à recueillir.

- Ma Vocab Box est épinglée une seule fois en haut de la matière. Les sept listes conservent leurs 71 entrées et s’ouvrent de la plus récente à la plus ancienne. Révision active dans les deux sens, Défi flash relié aux mots du profil et accès indépendant au dictionnaire.
- Christmas propose quatre fiches, trois formes de CAN annotées, vocabulaire des listes de décembre, description d’image, exemples bilingues et réponse modèle Australia / France, distincte du cours Canada / Australia. Cinq questions ajoutées après les trois historiques, plus mini-défi non noté et consolidation. Les exemples nouveaux sont pédagogiques. Le document original du professeur Canada / Australia n’a pas été fourni.
- Chromium 320/390 px : première place de la Vocab Box après ajout fictif d’un cours, 71 entrées, recherche dans les deux sens et mot inconnu, vocabulaire du Flash, leçon/reprise du QCM hors ligne, points et jetons préservés. Le débordement du dictionnaire à 320 px a été corrigé puis recontrôlé. Les couleurs sujet/modal/verbe complètent les libellés, et les vérifications automatiques sur fonds unis n’ont signalé aucun écart sur les cinq écrans anglais testés. Voix réelle et Safari iPhone restent à vérifier.

# 7 décembre — retour de pause vers Learning

- Signalement sur iPhone : « Je reprends plus tard » conduisait au Plan du jour hérité, avec le raccourci « Reprendre un test » peu lisible. Le chemin venait de `pauseLearningB` vers `#plan-jour`.
- Le bouton conduit désormais à `#je-revise`. Les brouillons de tous les QCM sont présentés dans « Je reprends » sur cet accueil, avec lien direct à la session sauvegardée et autres reprises repliées. Le lien redondant de l'ancien Plan du jour est retiré. Contraste de la carte harmonisé sur le nouvel accueil.
- Vérification statique : syntaxe JavaScript et `git diff --check`. Recette navigateur locale et Safari iPhone à effectuer avant publication, le navigateur Chromium installé dans cet environnement ne démarre pas.
- Recette complémentaire après intégration du retour de pause : mise à jour du service worker 54 → 55, affichage de la Vocab Box sur un navigateur déjà installé, reprise exacte hors ligne depuis le nouvel accueil et conservation du solde fictif.
- Premier déploiement Anglais confirmé au commit `7dccb23`. La comparaison visuelle a repéré le lien Vocab Box trop pâle dans le dictionnaire. Son contraste et celui des compteurs de filtres ont été corrigés. Recette Chromium à 320 et 390 px passée, y compris migration directe du cache 54 vers 56 avec brouillon et récompenses préservés. [Premier déploiement](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47777253163)
- Version définitive du lot Anglais publiée sur TEST au commit `7d33948`, cache 56. Captures Chromium de la matière, de la Vocab Box, du dictionnaire et du cours CAN. Le proxy Cloud empêche la lecture directe de l’URL publique ; le déploiement a été confirmé côté GitHub Pages et la mise à jour du cache testée localement. [Déploiement](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47777467417)

## 7 décembre — Extraits à mémoriser de Scapin

- Acte I.1 : 23 répliques, 12 pour Octave, 11 pour Silvestre. Arrêt à la ligne 32 indiquée, sur « un orage soudain d’impétueuses réprimandes ». Variante « sait toutes nos affaires » d’après l’édition scolaire confirmée par l’utilisateur. Les photos des pages 15–17 ne sont pas présentes dans l’espace de travail ; le contrôle des autres variantes typographiques du manuel reste ouvert. Le texte présent avant ce changement a été comparé réplique par réplique à la transcription Théâtre Classique de Paul Fièvre (édition ancienne BnF).
- Acte II.1 : 18 répliques, arrêt après « On vous l’expliquera. ». Texte des répliques conservées vérifié dans la même transcription. Pour les deux extraits, six parties équilibrées, rôle, lecture, masquage et indices conservés.
- Recette Chromium à 320 et 390 px : texte comparé à chaque réplique rendue, quatre rôles, Lire/Apprendre/Réciter, texte transmis à une synthèse locale simulée. Mise à jour du cache 56 → 57, reprise hors ligne, anciens repères remappés et dernier repère supprimé ramené à la dernière réplique disponible. Étoiles, jetons et passages crédités préservés.
- Publication de `e3b9ba7` confirmée par GitHub Pages. Fichier distant vérifié par l’API du dépôt. Le proxy refuse l’accès direct au domaine Pages, et la mise à jour des extraits a été contrôlée dans Chromium avec une installation précédente. [Déploiement](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47847350208)

## 7 décembre — Intégration de l’activité de mémorisation Scapin

- « Les Fourberies de Scapin : apprendre mon rôle » est accessible depuis le tableau de bord Signature C, dans À faire aujourd’hui du tableau Learning et du plan complet, et dans les fiches de Français. Une seule activité `#scapin` et les mêmes repères et passages travaillés par profil. L’ancien lien isolé est retiré.
- Évaluation de la mémorisation le lundi 14 décembre 2026. Une partie par jour du 7 au 12, rappels des parties travaillées, répétition intégrale le 13 et rappel possible le 14. Chaque accès affiche la date et le nombre de parties travaillées dans la scène active.
- Chromium à 320 et 390 px : destinations, calendrier, progression synchronisée, rôle et repère historiques, attribution unique et reprise hors ligne.
- Publication sur Brainer TEST confirmée au commit `5c32779`. [GitHub Pages](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/47848677367)

## 8 décembre — Devoirs et séances transmis en photos

- Français : finir le résumé de la ruse de Scapin (II) en deux ou trois phrases et recopier la séance 8 sur l’impératif présent, pour le jeudi 10 décembre.
- Anglais : revoir BE + -ING et finir l’exercice 1, p. 51, pour le vendredi 11 décembre. Le mot « a stamp » est ajouté à un nouveau groupe daté de la Vocab Box. Christmas reçoit le vocabulaire et les activités de la séance.
- Espagnol : fiche sur les aliments mexicains issue de la séance du 7 décembre, sans échéance visible. SVT : consigne coupée sur la capture.
- Les exercices Brainer sont des exemples originaux. Les photos et les identités visibles restent hors dépôt. La publication TEST de ce lot isole les contenus validés des changements d’interface en attente.
- Recette Chromium 320/390 px sur la version destinée à Pages : échéances, accès aux trois fiches, QCM, lexique, reprise hors ligne et soldes fictifs. Publication confirmée sur Brainer TEST au commit `068ac69`. [GitHub Pages](https://github.com/Sarahfauconnier80/brainer-test/actions/runs/48172801285)
- Relecture complémentaire du même lot : les deux consignes exactes des devoirs figurent désormais dans le plan du jour ; les bilans « comment s’est passé » restent réservés aux évaluations. La liste d’ingrédients espagnols est signalée comme exemple d’entraînement, car la capture ne donne pas les mots du professeur. La scène de la ruse de Scapin demandée dans le résumé n’est pas identifiée par la capture : le lien vers II.7 est conditionnel. Ces ajustements font l’objet d’un commit distinct et n’ajoutent aucun stockage ni barème.

## 14 décembre — cadrage moteur adaptatif

Exigences utilisateur consignées dans [BRAINER-MOTEUR-ADAPTATIF.md](BRAINER-MOTEUR-ADAPTATIF.md). Statut : cadrage documentaire uniquement ; audit code, implémentation, tests navigateur et validation Codex non exécutés par cette livraison. Convergence stardust/brainer-v2 à arbitrer avant tout développement.

## Pilote graphique isolé — Géographie

- Origine : stardust au commit `b585c74`. Pilote dans `apercu-geo/` sur une branche dédiée, en attente d’avis graphique. La navigation de l’application ne charge pas cette route.
- Chapitre utilisé : « La croissance démographique et ses effets », seule fiche de géographie du manifeste de cette révision. Le prototype V2 sur l’urbanisation est une référence de présentation. Le pilote lit directement le cours Stardust et n’en modifie pas les formulations.
- Bibliothèque et composants repris de `brainer-v2@6196aa9:v2` : kit graphique et catalogue, entête, Stabilo, mots-clés, réponses masquables et audio. Graphique proportionnel à partir des chiffres du cours, avec valeurs lisibles. Deux pages de synthèse et accès au cours intégral. Lecture si une voix française est disponible. Les rappels sont sans score.
- Chromium en vue mobile 320 et 390 px : graphique, accès au cours complet, navigation et retour, révélation/masquage et absence de débordement avec texte à 140 %. Aucun accès au stockage des profils par le pilote. Audio réel sur iPhone et accord graphique à vérifier. Anglais, espagnol et Voca Box en attente de la revue du pilote.

## 15 décembre — Géographie, révision de l’évaluation

Chapitre existant et parcours validé actualisés selon les objectifs transmis le 15 décembre : 8,3 milliards en 2026, 9,7 milliards projetés en 2050, vocabulaire, carte des dix pays, mini-QCM, aide à la rédaction et test blanc. Rattrapage, jeton et accès au plan vérifiés sur trois profils fictifs. Publication TEST à la route dédiée revision-geo/ après vérification. [Recette](RECETTE-GEO-EVALUATION-15-DEC.md).

## 15 décembre — Géographie sur le classeur habituel

Parcours validé à deux entrées intégré dans le classeur habituel, sans barre permanente à six étapes. Priorité au plan et fiche actualisée en Géographie. Recette avec trois profils fictifs et une mise à jour automatique du service worker. [Rapport](RECETTE-GEO-PRODUCTION-15-DEC.md). Les écarts existants d’Anglais et de Voca Box sont documentés et restent dans leurs lots dédiés.

## 29 décembre 2026 · rentrée

Intégration sur stardust des trois échéances du 4 janvier dans le plan et les matières. Schéma-bilan C3, digestion C4 et Día de Muertos avec Voca Box cumulative. Aucun changement de devoir de mathématiques, de stockage ou de barème. [Recette et limites](RECETTE-RENTREE.md) · 313 contrôles des suites et 5 complémentaires réussis sous Chromium. Validation graphique, revue indépendante et essais physiques en attente. Aucune mise en production.

## 2 janvier — schéma-bilan C3 complet, préversion
Illustration originale reconstruite à partir de la capture complète : trois repères à l’entrée et trois à la sortie, quatre flèches colorées, légendes, réaction et deux étoiles. Ajout du mode « Test sans aide » à côté des quatre modes historiques, /24 local, saisie libre et correction différée ; isolation des brouillons par clé de profil, aucune modification du moteur de récompenses ni des identités. Voir RECETTE-SCHEMA-C3-20270102.md. Contrôles unitaires et inspection des SVG effectués ; recette navigateur et validation indépendante/visuelle non terminées, aucune publication.

## 2 janvier — modèle photographique local C3 (préversion)
Ajout de l'import de l'image d'origine dans « Photo originale du cours », stockage IndexedDB local par appareil, affichage/agrandissement et retrait. Aucun fichier image ni accès privé dans le dépôt. La fiche demeure rattachée à l'évaluation du 4 janvier dans le manifeste. Section masquée en test autonome. Contrôle syntaxique et 17 tests unitaires du schéma PASS ; import, rechargement, suppression, agrandissement, Safari et hors ligne non vérifiés en navigateur. Aucune publication main.
