# Recette — pilote géographie intégré (15 décembre 2026)

Chapitre : `geo-c1` · La croissance démographique et ses effets. Branche `stardust`.
Développeur : Claude Code. Vérification indépendante attendue : Codex (BRAINER-QUALITE.md §4).
Toutes les preuves viennent d'exécutions réelles en Chromium (Playwright) sur profils fictifs.
Scripts rejouables : `tools/recette/geo-parcours.js`, `sauvegarde.js`, `recompenses.js`.

## Ce qui a été livré

| Étape | Route | Ce qui la porte | Nouveau ou repris |
|---|---|---|---|
| Je découvre | `#f-geo-c1` | Fiche graphique de Codex (`apercu-geo/`, 1e5537a) portée dans l'app : en-tête illustré, 2 pages (Le monde, La Chine), graphique de population mesuré depuis zéro, Stabilo sur l'essentiel seulement, rappel actif masquable, cours intégral, audio | Graphisme repris, intégration nouvelle |
| Je mémorise | `#memo-geo-c1` | Tableaux de mémorisation (lexique, repères, astuces) : réponse à gauche en gras, explication à droite ; « Cacher les réponses » puis « voir » ligne par ligne ; questions masquables | Nouveau, sur les données du chapitre |
| Je m'entraîne | `#entrainement-geo-c1` | Quiz existant du chapitre, seconde tentative et indice, correction après chaque réponse | Moteur existant |
| Je me teste | `#q-geo-c1` | Même banque de questions, en test autonome : la première réponse compte, aucune correction pendant le test, correction complète au bilan | Moteur existant, mode autonome activé pour le pilote |
| Je consolide | `#rappel-geo-c1` + « Je corrige mes erreurs » au bilan | Rappel actif existant et reprise des erreurs avec jeton | Existant |
| Je révise | `#revision-geo-c1` | Fiches « Je révise » existantes, rappels espacés existants | Existant |

Barre d'étapes compacte (3 × 2) en tête de chaque écran : accès direct à chaque étape, aucun parcours imposé.
Brouillons séparés : un test autonome ne reprend jamais un entraînement, et inversement.

Règle des tableaux de mémorisation appliquée aussi hors pilote : fiche affiche (tableaux de mots et de
repères) et repères en colonnes de la fiche détaillée. Dans un repère « catégorie : valeur », la valeur
(ce qu'on retient) passe à gauche en gras.

## Matrice de conformité

| Exigence | Preuve | Statut |
|---|---|---|
| Accès au chapitre depuis la matière | clic réel `#m-GEO` → chapitre | PASS |
| 6 étapes, étape courante signalée, accès direct à chacune | barre d'étapes, accès direct `#rappel-`, `#revision-` | PASS |
| Fiche graphique, illustration, graphique, onglets, cours intégral | clics réels | PASS |
| Tableaux : gauche gras (700), droite normal (400) | styles calculés, pilote et fiche affiche SVT | PASS |
| Stabilo réservé à l'essentiel | 1 surlignage sur la page 1 | PASS |
| Réponses masquables (rappel actif, colonne de gauche) | clics réels | PASS |
| Entraînement : seconde tentative après erreur, rattrapage reconnu | clics réels | PASS |
| Test autonome distinct de l'entraînement | état de session | PASS |
| Aucune correction pendant le test | ni juste/faux ni explication affichés | PASS |
| Reprise après interruption (rechargement) | même question, toujours autonome | PASS |
| Bilan : score, correction ouverte de toutes les questions | 10/10 questions listées | PASS |
| Récompenses : étoiles créditées, test compté | profil fictif A | PASS |
| Pas de double gain au bilan rejoué | solde inchangé | PASS |
| Consolidation : reprise des erreurs, aide autorisée | clics réels | PASS |
| Profil fictif B intact | comparaison exacte | PASS |
| Retour vers la matière | lien « ← Géographie » | PASS |
| Ouverture directe de chaque étape par son lien, après rechargement | 6 routes | PASS |
| 320, 390, 430 px sans débordement, texte agrandi à 150 % | mesures + capture | PASS |
| Mots non coupés au milieu | césure française, lignes empilées si l'écran est trop étroit | PASS (vérifié en capture) |
| Non-régression : autres chapitres (SVT, Histoire) inchangés | fiche et test | PASS |
| Balayage 127 routes, aucune erreur JavaScript | crawl | PASS |
| Vérificateur des fiches | 36 fiches, 0 erreur | PASS |
| Sauvegarde, restauration, profil de référence | `sauvegarde.js` 15 contrôles | PASS |
| Étoiles, flammes, badges, jetons, limite de 3 parties | `recompenses.js` 28 contrôles | PASS |
| Safari et iPhone réels | — | NON TESTÉ (outil indisponible) |
| Hors connexion du pilote | fichiers ajoutés au cache, parcours hors ligne non rejoué | NON TESTÉ |
| Lecteur d'écran | — | NON TESTÉ |
| Comparaison pixel à pixel avec les maquettes | captures produites, comparaison visuelle par Sarah | NON TESTÉ |
| Moteur adaptatif (maîtrise par notion, échelle 1-3-7-16-35) | lot distinct, non activé, rien n'est simulé | NON APPLICABLE |

## Limites connues

- Les 20 questions de la banque sont les questions existantes : aucune nouvelle question inventée.
- Le test tire 10 questions couvrantes ; les questions d'association et à trous gardent leur format actuel.
- La réformulation guidée du bilan n'existe que pour les chapitres « learning » ; elle n'est pas affichée ici.
