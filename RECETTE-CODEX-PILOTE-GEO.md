# Recette indépendante Codex — pilote de géographie

15 décembre 2026 · `brainer-test/stardust` · référence `f128cad56d605aaa741593e2774fe44d7d058ba2`.
Chapitre `geo-c1`, « La croissance démographique et ses effets ». Recette ciblée selon BRAINER-QUALITE, RECETTE-PILOTE-GEO, AGENTS, DIRECTIVES et les décisions pédagogiques, de design et de pilotage. Chromium local, copie Git détachée, stockage et profils fictifs isolés. **Décision technique proposée : différer la généralisation jusqu’aux corrections du bilan et des retours, puis faire valider le rendu.**

## Scripts existants et contrôles complémentaires

| Contrôle | Statut | Preuve |
|---|---|---|
| `geo-parcours.js` | PASS après adaptation de l’amorce | Exécution brute : 48 PASS, 1 FAIL à l’entrée Géographie. Le passage de l’URL nue à une ancre n’a pas relu le profil fictif écrit après le démarrage. Sur copie temporaire du script, rechargement complet et attente du lien effectif : 49 PASS, 0 FAIL. Entrée par clic confirmée indépendamment. |
| `sauvegarde.js` | PASS | 15 PASS. Export, import en copie, mauvais secret, profil de référence, annulation et ancien format. Aucune donnée réelle. |
| `recompenses.js` | PASS après adaptation de l’amorce | Exécution brute : 22 PASS, 6 FAIL sur l’état initial (flammes, solde, badges). Un rechargement complet après pose du profil fictif et attente de l’accueil rétablissent 28 PASS. Comparaison avant/après sur le même code. |
| `verifier-fiches.py` | PASS | 36 fiches, 0 erreur, un point éditorial existant pour Ma Vocab Box. |
| Six étapes et accès directs | PASS | `#f-`, `#memo-`, `#entrainement-`, `#q-`, `#rappel-`, `#revision-geo-c1`. Barre et étape active, accès direct après rechargement. Fiche via Page Géographie, cours intégral, onglets, lexique, masquage, entraînement, test, rattrapage et révision contrôlés. |
| Entraînement, test et reprise | PASS avec réserves | Clics faux puis juste sur un QCM, seconde tentative, aide générique, correction visible et rattrapage reconnu. Le test autonome est séparé du brouillon d’entraînement, enregistre la première réponse et tient la correction jusqu’au bilan sur le scénario testé. Au rechargement, même index et mode. Le bilan affiche le score et 10 corrections. Le rattrapage repart des erreurs. Voir lacunes pédagogiques ci-dessous. |
| Récompenses et profils | PASS sur scénarios exécutés | Étoiles créditées, QCM compté une fois, même bilan sans second gain, profil B inchangé. Le script récompenses confirme le jeton du sans-faute et les trois parties quotidiennes. L’achèvement d’un rattrapage intégral avec contrôle du jeton après fermeture mérite un scénario dédié sur ce pilote. |
| Mobile et accessibilité | PASS partiel | 18 ouvertures des six étapes à 320/390/430 px, sans débordement horizontal. Les écrans découverte et mémorisation ont été vérifiés aux trois tailles dans le script existant, texte à 150 % sur la découverte à 320 px. Après masquage d’un terme, le terme testé disparaît aussi de l’arbre d’accessibilité Chromium. Poids calculés 700/400 gauche/droite, pilote et affiche SVT. Voir anomalie clavier. |
| Hors connexion intégré | PASS ciblé | Après activation du service worker, passage hors ligne, rechargement de Découverte, accès au test par la barre, puis rechargement de la question. Cache et fichiers Géographie présents. Première installation sans réseau et révision complète des six étapes hors connexion non exécutées. |
| Autres matières | PASS ciblé | Fiche et affiche SVT, QCM Histoire non autonome, sans barre Géographie. Les modifications de tableaux concernent aussi les autres matières. Leur contrôle exhaustif, au-delà de l’échantillon, n’a pas été rejoué. |

Les adaptations d’amorce et les contrôles complémentaires ont été exécutés hors dépôt. Les captures Chromium de la recette permettent une revue, sans valoir validation graphique. Le fond ivoire avec accents Stardust, l’illustration d’origine et la police Lexend sont présents. Le profil de test et le stockage sont isolés.

## Fidélité des 20 questions et du cours

Le fichier `data/geo-c1.json` est identique avant et après intégration (SHA-256 `007a3dba1d8641bbfe6d70e0192a4c81d361d2509fe23c17417b52bfd74d3924`). Le cours, les repères et les formulations sont donc préservés à la source. Le graphique reprend les cinq jalons 1804/1927/1974/1999/2022 et 1/2/4/6/8 milliards. La longueur des barres est proportionnelle, avec valeurs textuelles. Concordance examinée à partir du cours du dépôt et du corrigé encodé.

| Questions dans l’ordre du JSON | Correspondance |
|---|---|
| 1, 10, 14, 15 | Effectifs mondiaux, recul de la mortalité, repères chiffrés et ralentissement, section « Une croissance très rapide, puis plus lente » et repères mondiaux. |
| 2, 6 | Naissances moins décès, lexique et repère de calcul. La phrase explicative de Q2 généralise à la population totale alors qu’il s’agit de la variation naturelle, indépendamment du solde migratoire. |
| 3, 5, 16, 18 | Densité, fécondité, transition démographique et association de définitions, conformes au lexique. Q5 formule l’explication de façon moins précise que sa bonne réponse. Q18 abrège les unités de natalité et mortalité. |
| 4, 11 | Rythmes continentaux, section « Une croissance inégale selon les régions ». |
| 7, 8, 9, 19 | Chine : environ 1,4 milliard, ancienne politique de limitation, diminution depuis 2022 et relance des naissances. Q8 reprend la simplification du cours, avec les dates déjà présentes. |
| 12, 13, 17, 20 | Vieillissement, retraites, besoins et développement durable, sections Chine et « Les effets sur les sociétés », lexique. |

**Contrôle interactif des 20 items :** deux sessions de recette injectées par le lanceur de quiz, sans modifier le code ni le tirage normal de 10 questions. Les 20 réponses justes puis les 20 réponses fausses ont été saisies par les contrôles visibles (QCM, V/F, menus des textes à trous et associations). Bilans observés : 20/20 et 0/20. Les 40 réponses ont été classées comme attendu, sans marqueur visuel juste/faux avant le bilan.

Aucun changement des corrigés historiques. Q2, Q5 et Q18 méritent une clarification éditoriale avec la source enseignante avant généralisation. La source primaire du professeur n’a pas été contrôlée.

## Anomalies et écarts

| Gravité | Constat reproductible et conclusion |
|---|---|
| Majeure | **Bilan autonome incomplet sur les associations.** Appel ciblé à `bilanLearning` avec une association fausse de la banque : la question et « Trois continents, trois situations très différentes » apparaissent, sans les paires à retrouver. `assets/stardust-learning.js` ne traite pas `assoc` dans le calcul de la réponse attendue. Même branche de rendu pour `vf` sans tableau `o`, donc pas de réponse structurée ; dans les trois V/F de ce chapitre, l’explication historique contient toutefois « Vrai » ou « Faux ». Corriger les rendus selon le format. |
| Majeure | **Retour à l’origine perdu entre étapes.** Depuis Accueil Learning, le retour sur Découverte mène à `#je-revise`. Après clic vers Mémorisation, il mène à `#m-GEO`. `chapitreRoute` ne reconnaît ni `memo-` ni `entrainement-`, et la barre affiche systématiquement « ← Géographie » même lorsque la destination enregistrée diffère. Retour vers Page Géographie réussi depuis cette matière. |
| Modérée | **Onglets et clavier.** Focus sur Le monde puis flèche droite : La Chine reste non sélectionnée. L’onglet reste utilisable au clic et via tabulation/activation ordinaire, mais le composant annoncé `tablist` ne gère pas les flèches. |
| Modérée | **Aide d’entraînement limitée.** La seconde tentative est confirmée pour les QCM à trois choix ou plus. Les 20 questions ne déclarent aucun `indice` spécifique : sur erreur le moteur affiche « Relis bien la question avant de choisir ». `secondEssaiPossible` exclut V/F, textes à trous et associations. C’est la couverture réelle du moteur historique, insuffisante si ce pilote doit servir de modèle d’indices gradués. |
| Écart de modèle | **Reformulation guidée au bilan.** Pas de régression de la fonction « Avec mes mots » dans Géographie : le chapitre historique n’avait pas de bloc `learning` et le rendu conditionnel conserve cette fonction dans les chapitres qui en disposent. Le cours de Géographie possède déjà « Rédiger le bilan sur la Chine » dans ses compléments, accessible sous Cours intégral. C’est une fonctionnalité à généraliser comme complément facultatif du bilan, ancré sur ces consignes et sans note simulée. Ne pas la présenter comme livrée sur ce pilote. |
| Écart de modèle | **PAP et audio.** Préférence de taille à 150 % testée. L’audio natif est proposé si l’API du navigateur est disponible, à partir de l’essentiel et de la synthèse Chine. Aucun réglage individuel de durée, de quantité ou d’indice PAP n’a été démontré dans ce pilote. Aucun essai d’écoute réelle ou de voix sur iPhone. |

## Cohérence avec l’aperçu privé

Dépôt privé vérifié : `Sarahfauconnier80/brainer-apercu-prive`, `0a6fee3393a98664d8e2ca0588f496f1b543ff2e`. Comparaison des arbres Git : les fichiers partagés de cours et les modules applicatifs de la copie privée sont identiques, hormis `index.html` et son habillage d’aperçu documenté. Le diff de l’index montre une ouverture sur Géographie, l’initialisation d’un profil fictif et la neutralisation du service worker, absent de l’arbre privé. Le hors connexion du chapitre intégré ne s’applique donc pas à cette copie d’aperçu.

**Version réellement servie à Sarah : non vérifiée.** `APERCU.md` dans le dépôt privé désigne encore `1e5537a` (fiche isolée) pour le lien Claude. L’arbre privé contient le parcours intégré, mais ces fichiers ne prouvent pas que l’artefact affiché au compte de Sarah a été actualisé. Confirmer sur le lien privé que la barre des six étapes et le bilan autonome sont accessibles, et consigner le commit réellement servi. Le compte authentifié de Sarah n’a pas été utilisé.

## Porte de sortie

Corriger le corrigé des associations et la chaîne de retours, compléter la recette de rattrapage jusqu’au jeton, confirmer la version de l’aperçu et faire arbitrer la reformulation et les PAP attendus du modèle. La conformité graphique définitive attend la revue de Sarah. Non exécutés : Safari/iPhone réel, lecteur d’écran réel, comparaison pixel à pixel et audio physique. Le moteur adaptatif reste hors périmètre. Aucun changement de code ni déploiement.
