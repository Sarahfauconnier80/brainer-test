# Rentrée du lundi 4 janvier 2027

Brainer TEST · stardust · base 755b805 · Chromium Linux isolé, profils fictifs. Les captures jointes à la remise présentent les écrans pour validation. Aucune publication sur main.

## Matrice de recette

| Exigence | Contrôle et observation | État |
| --- | --- | --- |
| Plan normal et matières | Clics depuis Je révise, plan, SVT et espagnol, puis retours. Trois tâches du 29 décembre au 4 janvier avant 17 h, retrait après 17 h selon la règle existante. C3 prioritaire. | PASS |
| Échéances | Le matin du 4, seule l’évaluation C3 figure dans les rappels de contrôles du lot. C4 et espagnol sont des devoirs. Conservation des champs historiques du manifeste et des questions SVT à leurs indices. | PASS |
| SVT C3 | Modèle, partiel, muet et reconstruction sur le même SVG. Vérification des six choix, légende, sens des échanges, sang sortant, réaction et distinction de l’urée. Grille papier sans notation. Exemple expérimental facultatif dans svt-methode, renvoi à svt-c3. | PASS |
| SVT C4 | Onze repères et sélecteurs, trajet, actions, bile et nutriments. Cours intégral et test facultatif. | PASS |
| Espagnol | 14 illustrations du groupe prioritaire, expressions et complément séparés. Rappels dans les deux sens et par image, recherche de cempasúchil dans la Voca Box cumulative. Restitution libre avec modèle, sans note. | PASS |
| Parcours | Tests directs, correction différée complète, pause puis reprise depuis le plan et après rechargement, reprise des erreurs, entraînement, cours complet. Même session rejouée sans second gain. | PASS |
| Présentation et cache | Absence de débordement horizontal sur les trois fiches à 320, 390 et 430 px, échelles 1 et 1,35. Sans voix locale, aucun bouton espagnol actif. Cache main-80 et rechargement hors ligne des trois fiches. | PASS |
| Continuité | 148 ouvertures dont cartable, progression, Ma Bulle, jeux, préférences, fiches, tests, révisions et rappels hors mathématiques. Contrôle du rendu non vide et des erreurs JavaScript. Les ouvertures ne valident pas chaque interaction. | PASS |
| Sauvegardes et récompenses | Profils distincts, copie, restauration, ancien format, badges, étoiles, flammes, jetons et plafond de trois parties. | PASS |
| Appareils et accessibilité | Safari et iPhone physiques, lecteur d’écran, écoute native réelle, ensemble des combinaisons PAP, mise à niveau depuis une ancienne installation physique. | NON TESTÉ |
| Validation | Relecture indépendante et accord visuel et produit à recueillir avant publication sur l’adresse TEST habituelle. | NON TESTÉ |

## Exécution

Serveur local sur 127.0.0.1, port 8765, depuis le parent du dépôt. Playwright avec Chromium système via executablePath dans des copies temporaires des scripts. Les commandes de référence sont dans tools/recette/LISEZMOI.md.

| Suite | PASS | FAIL |
| --- | ---: | ---: |
| tools/recette/rentree.js | 221 | 0 |
| tools/recette/geo-parcours.js | 49 | 0 |
| tools/recette/recompenses.js | 28 | 0 |
| tools/recette/sauvegarde.js | 15 | 0 |
| Contrôle complémentaire du matin du 4 janvier après ajustement du rappel historique | 5 | 0 |

Les cinq assertions complémentaires couvrent la liste des interros, les trois types du plan dans l’ordre, la priorité SVT, le type espagnol et la présence des cinq ressources locales dans le cache. Vérificateur Python sur 37 fiches, zéro erreur, avertissement préalable sur l’essentiel absent de ang-vocabbox.

## Incidents corrigés

- Banque espagnole initialement trop courte. Ajout de la question sur « hay » et nouvelle vérification.
- Le passage à un fragment seul laissait un profil fictif non chargé. Le rechargement automatique du service worker pouvait interrompre le clic en géographie. Rechargement explicite et synchronisation des scripts, sans changer les règles de gains.
- Le schéma était hors des trois premières tâches sur un profil neuf. Priorité temporaire du lot et départage en faveur du contrôle. Les devoirs du lot sont exclus de la fenêtre historique d’interro et du débriefing d’évaluation.
