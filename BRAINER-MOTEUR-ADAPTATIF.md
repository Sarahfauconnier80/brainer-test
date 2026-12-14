# BRAINER — Moteur pédagogique adaptatif

Décision utilisateur du 14 décembre 2026. Chantier prioritaire, cadrage validé ; implémentation non confirmée. Un seul moteur commun à toutes les matières. Auditer stardust et inventorier les modules de brainer-v2 dans le dépôt distinct avant de choisir la réutilisation ; aucun développement concurrent de deux moteurs, aucune fusion automatique.

## Exigences
- Répétition espacée individualisée par enfant et notion ; planning automatique selon échéances et acquis ; distinguer connaissances cumulatives (langues, méthodes, calcul) et chapitres ponctuels archivables après évaluation, sauf prérequis ou demande du professeur.
- Suivi de maîtrise par notion ; distinguer réponse autonome, réponse aidée et rappel différé. Détecter les erreurs récurrentes sans diagnostic médical.
- Flashcards, textes à trous, associations, schémas à compléter, questions ouvertes ; examens blancs adaptés au niveau et aux aménagements individuels. Ne pas inventer une notation fiable pour une réponse ouverte non évaluable.
- Indices progressifs, changement de méthode explicative, révision orale et lecture vocale, micro-sessions ajustables ; pause et reprise sans obligation de finir ni pression liée aux séries interrompues.
- Conserver le cours original, le vocabulaire du professeur, les fiches et les données historiques ; tableau parental orienté progression et autonomie, accès protégé.
- Respect des PAP individuels ; données des mineurs minimisées, privées, jamais dans le dépôt public. Aucun service payant ni API externe sans accord. Les comptes et la synchronisation distante ne doivent pas être présentés comme opérationnels sans preuve.
- Aucune perte de points liée aux erreurs. Préserver profils, étoiles, récompenses, progressions, STARDUST, FLOW, Ma Bulle, salle de jeux et limite de trois parties par jour. Ne remplacer aucune fonctionnalité validée sans justification et validation.

## Méthode et livrables
1. Audit réel du code, des données et des tests existants : inventaire avec chemins, preuves, lacunes, doublons, écarts entre dépôts. Les audits historiques ne suffisent pas à confirmer l'état actuel.
2. Proposer architecture commune (identifiants stables de notions, historique par profil, moteur de maîtrise, planificateur, banque d'exercices, adaptateur stockage, interface indépendante). Paramètres de maîtrise et intervalles à valider avant implémentation.
3. Prioriser le moteur adaptatif avant l'accumulation d'interfaces ; proposer lots et stratégie de migration réversible sans perte, sans modifier la charte.
4. Tester avec profils fictifs représentatifs des profils existants, puis recette sur appareils avec accord ; aucune donnée réelle dans les fixtures. Vérifier PAP, fatigue, pauses, reprise, échéances dépassées, langues cumulatives, absence de pénalité et non-doublon des récompenses.
5. Audit transversal des routes, retours, cache, hors ligne, rechargements, données et régressions. Documenter tests exécutés, échoués et non exécutés.
6. Rapport technique destiné à Codex pour validation indépendante. Aucun développement d'interface ni migration avant revue du rapport initial ; aucun déploiement sur main avant validation explicite.

## Premier livrable demandé à Claude Code
Créer AUDIT-MOTEUR-ADAPTATIF.md sur stardust : matrice existant/manquant/preuves, architecture proposée, réutilisation de brainer-v2, risques de migration, lots prioritaires, critères de recette et questions à arbitrer. Ne pas modifier le code applicatif dans ce premier lot.
