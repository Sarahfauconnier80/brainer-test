# SVT 5e — schéma-bilan complet du 2 janvier 2027 (préversion)
Base : stardust 4a31b760 ; main 149bb45. Modifications ciblées, sans publication.
| Exigence | Preuve / contrôle | État |
| --- | --- | --- |
| Source complète | Les deux côtés portent glucose, O₂, CO₂ ; quatre flèches d'échange et leur code couleur, opposition rouge/bleu, deux légendes, réaction et étoiles ; SVG original inspecté | PASS statique |
| Saisie sans banque de mots | 16 champs libres, 2 couleurs de vaisseau, 2 légendes texte + couleur, 4 flèches couleur + sens. Aucun modèle dans le mode initial vierge ; essentiel et détails de correction masqués pendant ce mode | PASS unitaire / visuel SVG |
| Évaluation locale | 0/24 vierge, 24/24 parfait, inversion des couleurs, flèche et légende fausses, variantes accentuées ; correction différée implémentée | PASS unitaire ; clics navigateur NON TESTÉS |
| Continuité | Modes historiques et QCM conservés ; ancien mode produit un dessin ; indices des questions inchangés ; aucun nouveau gain ni moteur de maîtrise | PASS statique/unitaire ; parcours global NON TESTÉ |
| Profils | Clé locale dérivée de CLE(), brouillons distincts, pas de nom ni de donnée réelle dans les fixtures | PASS unitaire ; rechargement/clics réels NON TESTÉS |
| Mobile, cache, hors ligne | Cache de branche incrémenté ; test Playwright a échoué au démarrage (exécutable Chromium absent derrière le script système). Aucun résultat navigateur revendiqué | NON TESTÉ |
| Validation | Inspection du SVG, pas d'accord graphique du rendu applicatif ; recette indépendante et Safari iPhone restent à faire | NON TESTÉ |

Commande : node tools/recette/schema-c3-unitaire.js (17 contrôles PASS, zéro échec après correction du test de compatibilité). node --check assets/rentree.js et JSON valide. Rendu SVG exporté puis vérifié sous Inkscape. Le test autonome est une activité de préparation à l'évaluation, pas une note officielle ni une preuve durable de maîtrise. Aucun changement de main ou du site officiel. Le contrôle complet des autres routes, récompenses et sauvegardes reste requis avant publication.
