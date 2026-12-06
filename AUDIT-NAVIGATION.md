# Recette de navigation Learning — 6 décembre 2026

Référentiel : directive « Recette transversale obligatoire » (`300b796`). Recettes sur copie locale de Brainer TEST, avec données fictives et des contextes de navigateur isolés.

| Écran | Bouton ou entrée | Destination attendue | Destination observée | Résultat |
| --- | --- | --- | --- | --- |
| Signature C et Je révise | Porte Je révise et logo | Je révise puis Signature C | `#je-revise` puis accueil | OK |
| Je révise | Matières, Cartable, Défi flash, Méthode, Progression, Profil | Outil correspondant | Dix cartes, cartable, quiz Flash, Mission Décodage, progression réelle et profil | OK |
| Progression | Chapitre acquis, à revoir ou à découvrir | Fiche Learning avec le bon chapitre | Les 29 liens ouvrent le même titre que depuis sa matière. Retour vers Progression | OK |
| Plan du jour | Je révise d’abord | Fiche Learning | Fiche puis plan avec le retour de l’historique | OK |
| Acquis | Déplier puis sélectionner un chapitre | Fiche Learning | Les 25 chapitres admissibles dans le jeu de recette ouvrent le bon titre | OK |
| Dix matières | Je révise / Je me teste | Fiche / QCM Learning | 29 fiches et 29 tests. Les chapitres sans banque QCM directe utilisent leurs questions existantes | OK |
| Ancien lien | `#e-…` | Test du chapitre en Learning | 29 tests affichés dans le composant Learning B, y compris grammaire anglaise | OK |
| Fiche | Ouvrir la fiche complète et ses ressources / Retour | Cours détaillé explicite / résumé Learning | Cours détaillé des fractions puis résumé moderne | OK |
| Résultat QCM | Revoir la fiche | Fiche Learning du chapitre | Fiche moderne des fractions depuis le résultat d’un test repris après sauvegarde | OK |
| QCM | Clavier, réponse, pause, reprendre plus tard | Correction puis plan du jour | Choix activé au clavier, correction conservée après rechargement et reprise | OK |
| Service worker | Mise à jour puis reprise hors connexion | Profil et brouillon conservés | Cache 49 → 50 avec 1 375 étoiles, 9 jetons fictifs et une réponse corrigée préservés | OK |
| Ma bulle | Sept activités, salle de jeux et retours | Espace Stardust, jeux et activité choisie | Sept destinations, huit jeux, plafonds et badges vérifiés | OK |
| Récompenses | Sans-faute, rattrapages successifs et interruption | Crédit unique selon le barème historique | Soldes et badges fictifs préservés, rattrapages vérifiés | OK |

## Écarts reproduits et corrigés

- Progression mettait les récompenses en avant sans liste de progression par chapitre. Les sections reprennent maintenant les états réels et pointent vers les mêmes fiches que les matières.
- Le test de grammaire anglaise passait par l’ancienne présentation. Ses entrées de test et de reprise utilisent Learning B, en conservant la fiche de grammaire spécifique et les indices existants.
- Le cours complet renvoyait directement à la matière. Son bouton Retour revient au résumé Learning, et le retour depuis une fiche peut retrouver son écran d’origine. Un chargement de chapitre devenu obsolète est ignoré lorsque l’utilisateur a changé d’écran.
- Acquis utilisait un clic sur un élément non navigable au clavier. Le dépliage utilise un bouton et chaque chapitre un lien. Le résultat d’un QCM de chapitre offre « Revoir la fiche ». Le bilan multichapitre lie les fiches du test.

## Périmètre et limites

Chromium desktop à 1 440 px et mobile simulé à 320 et 390 px. Contrôles de débordement horizontal, zoom des textes, contraste visuel et séparation Learning ivoire / Stardust violet. L’exécution WebKit a été bloquée par l’absence du binaire Playwright. Safari iPhone et les zones sûres sur un appareil réel restent à contrôler. Les cas conditionnels liés au système (partage, voix et dictée natives) requièrent un appareil compatible. Les recettes ont utilisé des soldes fictifs. L’interface de cours détaillé historique reste disponible à la demande.

La matrice détaillée contient 486 assertions de navigation réussies. Les 29 boutons de test depuis les matières ont été vérifiés séparément à 390 px. Les recettes complémentaires ont couvert l’édition et l’import du planning, Mission Décodage, et l’export puis la restauration d’une sauvegarde chiffrée dans un profil distinct.
