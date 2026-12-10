# Brainer — Remise à plat du Learning : audit et architecture minimale

Date : 7 décembre 2026 · Auteur : Claude Code · Statut : **proposition à valider par Sarah, aucun code de l'application modifié**
Prototype : `design/learning-boucle-prototype.html` (autonome, données du cours `fr-theatre`, clé locale `brainer-proto-boucle-v1`, ne touche à aucune donnée Brainer).

## 1. Audit de l'existant (branche `stardust`, lecture du code)

### Ce qui sert la boucle
- Niveaux par question (`fiches[id].q[qi]` 0–4) et échéances (`etat`, `majQ`, `prioriteQ`) : base réutilisable pour le rappel espacé.
- Plan du jour (`#plan-jour`) et brouillons de quiz (`:quiz`) : pause / reprise déjà possibles.
- Cours complet accessible (`#cours-complet-<id>`), audio, A−/A+, PWA hors ligne.
- Composants Learning B (en-tête, dialogue, pause, tokens couleur) : identité visuelle à conserver.

### Ce qui gêne la boucle
| Constat | Effet sur l'enfant |
|---|---|
| 8 modèles de chapitre en parallèle (fiche classique + QCM, respiration 5 étapes, learning-semaine, fiches théâtre, vocab box, parcours Christmas, Scapin, lecon-quiz) | Entrées incohérentes, il ne sait pas « par où commencer » |
| Maîtrise déduite d'un score de QCM (`etat`) | Contraire à la règle « pas de maîtrise après un simple QCM » |
| Correction révélée dès la 1re erreur dans le QCM classique | Pas de 2e essai → indice → explication |
| Séries (`PALIERS_SERIE`, remise à zéro), x2 / défi | « Série perdue », répétition mécanique pour les points |
| Rappel learning-semaine = dépliant sans auto-évaluation enregistrée | Le rappel ne nourrit pas « ce que je reprends demain » |
| Dates et listes en dur (`meta.eval==='2026-12-08'`, `CHAPITRES_SEMAINE`) | Maintenance fragile |
| Manifest : `fr-scapin` éval 2026-12-07 / `fr-theatre` 2026-12-08 | Incohérence à corriger |

## 2. Architecture minimale proposée
1. **Un seul contrat de chapitre** : source (`prof` / `complément Brainer` signalé), notions → essentiel, exemples, tâches de rappel (type dire/choisir/écrire/ordonner/calculer/schéma, attendu, indice, explication). Des **adaptateurs** lisent les JSON existants (lexique, mémos, qcm, cours) : rien n'est perdu ni réécrit.
2. **Un seul moteur de boucle** : Je vois → Je retrouve → Je corrige (essai 2, indice, explication) → Je reprends (rappel court plus tard). État par notion dans une **nouvelle clé de profil** ; aucune clé existante migrée.
3. **Accueil Learning à 3 entrées** : À réviser aujourd'hui · Reprendre · Tous mes cours. Les anciennes routes redirigent vers la vue chapitre.
4. **Récompenses conservées** (points, étoiles, jetons) pour l'effort et la séance terminée, jamais pour la vitesse ; maîtrise seulement après un rappel différé réussi.

## 3. Pilote
Chapitre « Le vocabulaire du théâtre » (éval mardi 8 décembre). Sacha et Louka testent séparément ; grille d'observation intégrée au prototype (`#observation`). Documenter avant toute généralisation.

## 4. Points à valider par Sarah avant code
- Le déroulé d'écrans et les messages du prototype.
- Le calendrier de rappel (hypothèse : J+1 puis J+3).
- L'ordre de migration : théâtre → maths → anglais, puis retrait progressif des anciens modèles.
