# Recette Géographie · parcours validé et intégration au classeur habituel

15 décembre 2026. Production `Sarahfauconnier80/Sarahfauconnier80.github.io`, base `1fec2b7`, livraison `6625e80`. Validation suivie : [Feuille de route pédagogique](BRAINER-FEUILLE-DE-ROUTE-PEDAGOGIQUE.md), section Validation du 15 décembre, et [protocole de qualité](BRAINER-QUALITE.md). Le contenu de la révision urgente validée sur TEST a été intégré dans la version habituelle sans reprendre la barre à six étapes.

## Parcours livré

- Deux accès depuis Plan du jour et Géographie : Je révise d’abord / Je me teste direct. La fiche validée conserve sa charte et ses ressources. Deux blocs, Le monde et La Chine / effets sur les sociétés, avec trois questions facultatives en fin de chaque bloc. Carte légendée et muette, rédaction facultative avec critères et modèle, cours intégral, audio natif et mémorisation accessibles en contexte. Les anciennes routes techniques restent utilisables.
- Test blanc autonome de dix questions, bilan unique, explications et correction par notion, réponses des associations comprises. Pour chaque question du nouveau test blanc, une reformulation est fournie au rattrapage. Seuls les items manqués sont repris. Fin de consolidation sans nouveau score de test blanc. Rappel facultatif le lendemain dans le Plan du jour, vers les corrections sauvegardées si elles restent ouvertes. Calendrier historique conservé.
- Le Plan place la tâche avant les autres jusqu’à l’évaluation du 17 décembre, sauf si l’élève l’a déjà cochée. La fenêtre de débriefing existante est différée pendant cette priorité, afin que rien ne bloque l’accès.
- Le cours de production est enrichi, avec ses études de cas Chine, Nigeria, États-Unis et Europe, et les 38 positions historiques de questions. Huit questions ajoutées après la banque existante. Aucune modification du nom des clés, du manifeste PWA, du chemin du service worker, des liens habituels, du barème ou des sauvegardes. Aucun transfert des résultats obtenus sur TEST.

## Recette exécutée

Chromium local, trois contextes fictifs indépendants. D’abord l’ancien build et son service worker, puis le nouveau build sur la même origine. Le passage au cache `classeur5e-stardust-5` a été automatique, sans purge manuelle. L’ancien cache de production est remplacé, un cache TEST témoin survit. Les étoiles, jetons, flammes et les progressions des fixtures ont été comparés avant le premier exercice. Le même bilan a été rejoué sans re-crédit.

| Profil fictif | Scénario réellement exécuté | Résultat |
|---|---|---|
| Autonome, 320 px | Plan prioritaire → test direct → réponses sans correction pendant le test → bilan → retour par la matière | 10/10, un jeton, aucune consolidation proposée |
| Hésitant, 390 px | Fiche → premier mini-QCM ouvert volontairement, erreur puis bonne réponse → changement d’onglet au clavier → deuxième mini-QCM accessible → dix localisations → test | 9/10, seule l’erreur reprise sous une autre formulation, un jeton après correction, mini-QCM sans effet sur les soldes |
| En difficulté, 430 px | Blocs facultatifs → erreur au test → pause, rechargement et reprise à la question suivante → test terminé → rappel demain → avance d’un jour et clic dans le Plan → consolidation | 8/10, deux erreurs ciblées et reformulées, un jeton après correction. Fiche et carte accessibles hors connexion après installation |

Contrôles communs : absence de la barre des six étapes, actualisation de la matière Géographie, navigation et retour, ouvertures BE + ING, Voca Box et respiration. Contrôle du paquet de fichiers et du diff sans changement hors du périmètre. Safari sur iPhone réel, audio sur appareil et raccourci iOS installé non testés.

## Cohérence avec le cahier des charges Anglais et Voca Box

La structure de Géographie suit le socle commun validé (deux entrées, blocs, mini-QCM facultatifs, bilan, correction ciblée, rappels). Aucune généralisation graphique ou pédagogique dans cette publication. Contrôle réel des écrans existants : BE + ING s’ouvre toujours sur la fiche historique à six pages, alors que le cahier des charges demande deux blocs cohérents. La Voca Box existante demande encore de retourner les mots, alors que la lecture publique aux élèves doit montrer les deux langues dès l’ouverture. Ces écarts préexistants restent à traiter dans les lots dédiés et ne sont pas déclarés livrés.

Publication sur le [classeur habituel](https://sarahfauconnier80.github.io/). [Exécution GitHub Pages](https://github.com/Sarahfauconnier80/Sarahfauconnier80.github.io/actions/runs/49563502895).
