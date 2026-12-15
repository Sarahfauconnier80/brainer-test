# Brainer

Brainer est une application de révision destinée à une commercialisation nationale, pour les 10–15 ans, adaptée aux TDAH et DYS.

## Contraintes non négociables

- Développer et tester uniquement dans `brainer-test`, sur la branche de travail `stardust`. Utiliser le checkout existant de la tâche Cloud. Ne créer un worktree que sur demande explicite.
- Ne rien modifier dans le dépôt du site officiel. Aucune publication ou mise en production officielle sans accord explicite. N’engager aucune dépense supplémentaire.
- Préserver les profils historiques, leurs sauvegardes, acquis, scores, récompenses et cours. Tester avec des profils fictifs dans un espace navigateur isolé. Vérifier la compatibilité des données existantes avant toute migration.
- ChatGPT pilote la direction artistique. Réutiliser le logo et les neuf avatars existants. Présenter le résultat de chaque écran avant de poursuivre. Une capture ou un test technique ne vaut pas accord graphique. Consigner l’accord explicite et sa portée.
- Garder les textes courts. Un libellé, une date ou une action directe suffisent lorsque le contexte est clair. Éviter les formulations infantilisantes, notamment « champion ».
- Séparer la présentation des données et des règles pédagogiques. Faciliter le remplacement des ressources graphiques définitives. Préserver les drapeaux et codes couleur des matières, ainsi que le choix des couleurs pour les fiches et exercices.
- Garder les étoiles, flammes, badges et rangs existants. Aucun nouveau système XP. Les évolutions de la monnaie de jeu doivent respecter les décisions produit et les soldes historiques.
- Réfléchir aux usages enfant, parent et professeur. Éliminer les étapes et doubles validations inutiles. Les futurs espaces adultes nécessitent une authentification sécurisée.
- Après chaque évolution, mettre à jour les documents permanents selon leur rôle et signaler les écarts entre proposition, réalisation, vérification et accord graphique.

- Dans Learning, ouvrir sur l’essentiel et donner un équivalent textuel aux schémas. Garder les indices en entraînement et les corrections au bilan d’un test autonome. Toute nouvelle collecte, évaluation IA ou règle de maîtrise requiert une validation distincte.

## Documents permanents

- [DIRECTIVES.md](DIRECTIVES.md) centralise les prochaines instructions de ChatGPT et de l’utilisateur.

- [BRAINER-PRODUIT.md](BRAINER-PRODUIT.md) contient la vision, les exigences, les parcours et les pistes.
- [BRAINER-DESIGN.md](BRAINER-DESIGN.md) contient la charte STARDUST, les composants et leur statut graphique.
- [BRAINER-SUIVI.md](BRAINER-SUIVI.md) contient les décisions, l’état de l’implémentation, les tests, les écarts et les étapes restantes.

## Règle permanente de qualité — audit à large spectre

Toute incohérence signalée ou détectée (contenu, pédagogie, méthode, processus, navigation, design, accessibilité, données) déclenche une recherche de cause racine et un audit de tous les éléments partageant le même mécanisme ou risque, au-delà de l'écran signalé. Inventorier les routes, composants, matières, formats et états concernés ; reproduire le défaut, rechercher les variantes et régressions, corriger la cause commune lorsque pertinent, vérifier les exceptions et rejouer des scénarios complets. Pour la navigation, contrôler toutes les entrées, retours, liens historiques, historique navigateur, accès directs, pauses, reprises, rechargements, hors ligne et profils ; vérifier destination moderne et préservation de l'état. Pour la pédagogie, comparer sources, contenu réellement affiché, exercices et corrections, sans généralisation non validée. Documenter périmètre, attendu/observé, preuves, anomalies, corrections, tests réussis/échoués/non exécutés et limites. Ne jamais déclarer une couverture exhaustive de toutes les combinaisons possibles sans preuve ; privilégier couverture systématique des routes et états, cas limites et tests de non-régression automatisés. Les corrections transversales respectent la charte et les modèles validés ; toute nouvelle décision de conception requiert validation. TEST uniquement, préserver données et récompenses. Cette règle s'applique à toutes les livraisons futures, pas uniquement à Scapin. Aucun audit navigateur ni déploiement effectué par ce commit documentaire.

## Moteur adaptatif — directive permanente

Lire [BRAINER-MOTEUR-ADAPTATIF.md](BRAINER-MOTEUR-ADAPTATIF.md) avant tout lot Learning. Audit initial prioritaire, moteur unique, aucune perte de points sur erreur, pause sans pression, PAP individuels, données mineurs privées, maintien des trois parties quotidiennes et des acquis. Pas de déploiement main avant validation.

## Répartition Claude Code / Codex — règle permanente (15 décembre 2026)

- **Claude Code** prend la main sur les tâches courantes qu'il peut réaliser seul, et dès que Codex rencontre une limite d'accès (création de dépôt, publication, connecteur refusé).
- **Codex** reste disponible pour la vérification indépendante, les sujets sensibles et les blocages où son intervention apporte quelque chose.
- On évite de travailler tous les deux sur les mêmes fichiers en même temps : avant d'intégrer, vérifier les commits récents de l'autre agent ; une branche ou un fichier en cours chez l'un n'est pas modifié par l'autre sans passage de relais écrit dans [DIRECTIVES.md](DIRECTIVES.md).
- GitHub reste la source de référence commune. Chaque relais est consigné dans [BRAINER-PILOTAGE.md](BRAINER-PILOTAGE.md).


## Qualité et continuité fonctionnelle — 15 décembre 2026
Le [protocole permanent de qualité et de livraison](BRAINER-QUALITE.md) est obligatoire avant chaque livraison. Inventaire de l'existant, matrice de traçabilité, recette exécutée, contrôle indépendant sur les points sensibles et validation produit. Une fiche isolée n'est pas un chapitre terminé. Aucune régression silencieuse ; tout contrôle non exécuté est déclaré. Priorité immédiate : pilote géographie complet avec tests existants et bilan, avant généralisation.
