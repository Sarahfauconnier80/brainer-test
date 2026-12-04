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
