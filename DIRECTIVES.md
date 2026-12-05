# Brainer TEST · Directives

Point d’entrée pour transmettre les prochaines instructions entre ChatGPT et Codex. Les demandes nouvelles sont consignées ici. Après décision, reporter les règles durables et les résultats dans les documents de référence.

## Cadre de collaboration

- Dépôt **Brainer TEST**, branche **`stardust`**. Le site officiel reste hors périmètre.
- Aucun engagement de dépense supplémentaire.
- ChatGPT pilote la direction artistique. Présenter les écrans et consigner les décisions explicites avant de considérer un rendu comme validé.
- Mettre à jour [BRAINER-SUIVI.md](BRAINER-SUIVI.md) après chaque développement, avec ce qui a été fait, ce qui a été testé, les limites et les prochaines étapes.
- Les documents de référence sont consultables sur GitHub. Les liens ne modifient pas les droits existants sur le dépôt.

## Instructions en cours

| Instruction | État |
| --- | --- |
| Centraliser les quatre documents de référence et ce registre dans `stardust`. | Publié dans Brainer TEST. |
| Publier la version fonctionnelle actuelle sur GitHub Pages Brainer TEST pour le test sur téléphone. | Recette mobile terminée. Version de test livrée depuis `stardust`. Voir [BRAINER-SUIVI.md](BRAINER-SUIVI.md). |
| Arrêter les nouveaux développements pendant le test. | Les jeux historiques restent en place. |

## Prochaines instructions

Pour chaque instruction, noter sa date, sa source, le résultat attendu et le statut. Inscrire les décisions produit dans [BRAINER-PRODUIT.md](BRAINER-PRODUIT.md), les accords graphiques dans [BRAINER-DESIGN.md](BRAINER-DESIGN.md) et les contraintes durables dans [AGENTS.md](AGENTS.md).

### 4 décembre 2026 — retours utilisateur après test mobile

Statut : à intégrer sur TEST, sans interrompre la version utilisable. Ne pas modifier le site officiel.

- Rendre la case à cocher immédiatement identifiable : contour gris visible, coche grisée pour l'état non validé si utile, état validé distinct, accessible au clavier et aux lecteurs d'écran. Préserver son comportement.
- Correction explicite utilisateur : conserver l'ordre historique, avec « À faire aujourd'hui » SOUS le défi flash et la salle de jeux, jamais au-dessus. Bloc rouge rubis lumineux #C91E42, contour scintillant #FF8B92, texte blanc, sous-cartes claires. Effet lumineux doux et non clignotant, respecter prefers-reduced-motion. Garder les dates et accès fiche/QCM.
- Défi flash : accent orange #FFAD63, pictogramme éclair, libellé et multiplicateur existants bien visibles.
- Salle de jeux : grande pièce d'or reconnaissable (SVG local), compteur réel avec libellé explicite, présentation et chiffres de la maquette approuvés par l'utilisateur. Ne pas modifier l'économie historique dans ce lot. Accès consultable même avec solde nul.
- Ne pas modifier les profils, scores, cours, récompenses, thèmes ou fonctionnalités. Tester mobile et desktop ainsi que la persistance et le cache hors connexion. Présenter une capture avant validation graphique.
- Lot suivant proposé : harmoniser les fiches et exercices avec STARDUST, en gardant un fond clair, les couleurs personnalisables et les adaptations DYS/TDAH. Puis reprendre la salle de jeux et ses mécaniques séparément.
- Budget supplémentaire : 0 €. Ne pas lancer de chantier payant.

### 5 décembre 2026 — Learning : architecture pédagogique validée

Source : validation utilisateur dans ChatGPT. Statut : développement autorisé sur TEST uniquement, après préservation des corrections mobiles précédentes. Budget supplémentaire : 0 €.

- Première fiche de référence : SVT, respiration au collège. Préserver les données et fonctionnalités existantes. L'essentiel apparaît immédiatement, avec lecture audio ciblée et vitesse réglable si réalisable sans coût.
- Fond clair, aucun dégradé dans les fiches, pictogrammes cohérents, alignements réguliers, espaces utiles. Couleurs sémantiques constantes : essentiel #FFF1C9, définition #E5EEF9, méthode #E3EFE6, exemple #EDE6F7, attention #FBE5DF, mémoire #E1EFF0, repère #EAECEF. Dates en toutes lettres pour les mois.
- Chaque notion recherche un lien exact avec le quotidien : accroche concrète et intrigante visible, exemple dépliable sur place, ton chaleureux non infantilisant, expériences sûres si pertinentes. Préserver le vocabulaire scolaire. Ne pas forcer une analogie trompeuse.
- Cartes interactives, masquer/révéler les réponses, inversion lorsque pertinente, sans changer de page. Adapter les formats aux matières.
- « Avec mes mots » : reformulation orale ou écrite, proposée dans la fiche et dans « Je me teste » si non évaluée. Questions ouvertes, QCM avec distracteurs plausibles, réponses multiples, variations de consignes, transfert et justification.
- Après erreur en entraînement : nouvelle tentative, mot-clé ou consigne, indice progressif, puis explication. Ne pas bloquer le parcours. En évaluation autonome, différer les aides jusqu'au bilan. Distinguer réussite autonome et aidée, ne pas inférer une difficulté sur une seule erreur.
- Composants communs, accessibilité clavier et lecteurs d'écran, adaptations DYS/TDAH, audio facultatif, respect de la confidentialité des mineurs. Pas de service payant ni de nouvelle collecte sans validation. Les évaluations IA et indicateurs de maîtrise nécessitent validation pédagogique.
- Présenter la fiche mobile et desktop avant généralisation. Tester interactions, persistance, hors connexion, non-régression. Documenter les résultats et limites dans BRAINER-SUIVI.md. Reporter les règles durables dans les références produit/design/agents. Ne pas présenter une maquette ou un score fictif comme fonctionnalité validée.

## Learning — pilote respiration, nouvelle construction validée le 5 décembre

L'utilisateur valide le développement expérimental de la construction en trois temps Je découvre / Je m'entraîne / Je me teste. Cette directive prévaut sur les anciennes prescriptions de cours intégral affiché par défaut et de ratio 70/30. Conserver intégralement les connaissances sources et le cours détaillé, accessible à la demande sans quitter le chapitre. Dès l'ouverture, afficher l'essentiel sous forme de véritable synthèse illustrée, pas de paragraphe jaune volumineux. Pour la respiration : illustration anatomique exacte des voies respiratoires, trajet nez/bouche → trachée → bronches → bronchioles → alvéoles, zoom alvéole/capillaire avec flèches O2 air vers sang, CO2 sang vers air puis expiré ; distinguer anatomie et schéma fonctionnel, légendes lisibles et alternatives textuelles. DA B+D validée : photos détourées et illustrations pédagogiques exactes, assets locaux originaux ou licences compatibles, fond clair uni, code couleur sémantique du 5 décembre conservé. Pas de grand bandeau, de répétition des titres ou de paragraphes imposés.

Entraînement : une interaction à la fois, grandes zones cliquables, schéma à compléter, choix de gaz, trajet à remettre en ordre, rappel actif avec réponses masquées, reformulation orale/écrite facultative avec exemple et critères d'auto-évaluation. Réponse unique : feedback immédiat sans bouton Vérifier ; réponse multiple : confirmation unique si nécessaire. Un seul bouton d'aide contextuelle Je bloque, aides graduées, pas de boutons Indice/Explication répétés. Erreur : possibilité de retenter, de voir l'explication et de continuer sans blocage. Éviter les longs distracteurs et les questions empilées, sans supprimer les tâches de rédaction utiles. Pas de défilement obligatoire dans les questions courtes à taille standard, permettre agrandissement du texte et défilement si nécessaire. Pas de swipe obligatoire, pas d'auto-avance forcée. Je me teste : conserver évaluation variée, distinguer réponses autonomes/aidées, préserver barème, acquis, corrections, révision espacée et QCM existants. Ne pas prétendre évaluer automatiquement une réponse libre sans mécanisme fiable. Vérifier la source réelle du chapitre, ne pas inventer d'attendus du professeur.

Réaliser et tester ce pilote respiration uniquement avant généralisation. Produire captures réelles sur viewport mobile, vérifier fonctionnement des interactions, retour au cours, audio natif, navigation, accessibilité et conservation des données. Consigner les résultats dans BRAINER-SUIVI.md. Déployer sur Brainer TEST uniquement après recette. Aucun frais, aucun changement du site officiel. Cette directive autorise le développement du pilote, pas la généralisation ni une validation finale du rendu.

## Learning — tests courts et récompenses, 5 décembre

Retenir 10 questions maximum par test classique, moins si le chapitre court le justifie. Prioriser la couverture des notions essentielles et objectifs réels du cours, sans questions de remplissage ni répétitions inutiles. Varier connaissances, compréhension, application, analyse et rédaction selon la discipline ; conserver la banque complète et les identifiants historiques, sélectionner des questions équivalentes selon les notions et difficultés. Aucun acquis effacé. Supprimer la pause imposée à mi-parcours ; proposer une reprise facultative sauvegardée par profil, sans crédit prématuré ni perte du droit à la récompense après finalisation. Incident utilisateur : un QCM suivi d'un rattrapage n'a pas donné de jeton sur TEST, possiblement après « Je m'arrête ici » ; cause non reproduite. Vérifier les parcours complets et interrompus, reprise après fermeture, corrections successives, crédit unique d'une pièce par session sans faute ou entièrement corrigée, solde persistant. Afficher clairement le gain et les erreurs restantes. Ne pas modifier silencieusement le barème historique, les seuils de bonus ni les acquis lors du passage à des tests plus courts ; vérifier les conséquences et signaler les arbitrages nécessaires. Tester et publier TEST uniquement, aucun frais, site officiel intact. Directive enregistrée, développement et correction non confirmés.

## Récompenses — jetons de régularité et salle de jeux

Accord utilisateur : ajouter une pièce automatique par tranche de 500 nouvelles étoiles effectivement créditées, en complément de la pièce par session complète sans faute ou entièrement corrigée. Ne jamais déduire d'étoiles, modifier les rangs ni réinitialiser les soldes. Compteur indépendant persistant par profil ; proposition technique : démarrer le compteur des nouvelles étoiles à zéro lors de l'activation, conserver les étoiles historiques, pas de crédit rétroactif massif. Compter uniquement les gains réellement enregistrés après activation, traiter plusieurs seuils franchis et conserver le reliquat. Attribution idempotente et sauvegarde cohérente, y compris rattrapage, flash, bonus, interruption et rechargement. Conserver une pièce maximum par session au titre du sans-faute/correction ; le jeton de régularité est un mécanisme distinct. Salle de jeux : solde réel en gros, 1 jeton = 30 secondes de jeu, trois parties maximum par jour, solde inutilisé conservé. Explication visuelle concise : sans-faute OU toutes les erreurs corrigées = 1 jeton par session ; 500 nouvelles étoiles = 1 jeton supplémentaire. Jauge du prochain jeton avec reliquat réel sur 500, sans pression, urgence ou invitation à répéter artificiellement les exercices. Afficher le gain réel lors du crédit, sans animation imposée en mouvement réduit. Vérifier la lisibilité et conserver l'accès aux jeux. Tester seuils 499/500/501, plusieurs seuils, anciens profils, corrections, rechargement, isolation et hors ligne. Décision précédente sur bonus difficile +50 étoiles à confirmer séparément. TEST uniquement, aucun frais, site officiel intact. Directive enregistrée, développement non confirmé.

## Salle de jeux — priorité aux jeux

Ajustement validé par l'utilisateur : conserver la grille des huit jeux et leurs illustrations existantes au premier plan. En tête, afficher compactement le solde réel de jetons, 1 jeton = 30 secondes et les parties restantes sur 3. Ajouter un bouton « Comment gagner des jetons ? » fermé par défaut, dépliant sur place les règles et la jauge réelle des 500 nouvelles étoiles. Ne pas afficher le règlement complet en permanence ni repousser les jeux sous un long panneau. Préciser qu'un sans-faute OU une correction complète donne une seule pièce par session, et que la régularité est un gain distinct. Préserver les soldes, illustrations, jeux et accessibilité ; aucun frais, TEST uniquement. Maquette illustrative, compteurs fictifs dans la démonstration ; utiliser les valeurs réelles dans l'application. Développement non confirmé.

## Espace personnel — nom Ma bulle

L'utilisateur valide « Ma bulle » en remplacement de « Mon Glow » dans les libellés visibles, accueil, navigation et titre. Préserver les sept univers, les illustrations, les activités, les routes et clés de stockage existantes. Pour éviter le doublon avec l'univers interne actuellement appelé Ma bulle, proposition de renommage « Je souffle » ; proposition complémentaire « Mes émotions » au lieu de Mon Mood. Ces deux libellés internes restent à valider. Aucun changement de confidentialité, de données personnelles ou de récompenses. TEST uniquement. Directive enregistrée, développement non confirmé.

## Learning — temporalité et parcours progressif

Validation utilisateur de l'option B : une étape visible à la fois, navigation libre entre les cinq étapes Je découvre, Je comprends, Je m'entraîne, Je me teste, Je consolide. Pas de long défilement obligatoire ; conserver le défilement accessible si contenu ou zoom l'exige, et le cours détaillé à la demande. Repères temporels fondamentaux : avant de commencer, annoncer la durée indicative totale et par étape, adaptées au contenu réel, et offrir l'accès direct au test. Pendant le parcours, afficher l'étape actuelle sur 5, la progression réelle dans l'activité et une estimation du temps restant cohérente avec les activités restantes. Durées de la maquette respiration (12 min, 1/3/3/4/1 min) illustratives, non mesurées ; calibrer sur des essais réels sans imposer de cadence. Aucun compte à rebours, aucune pénalité de lenteur, aucun signal de retard. La progression distingue étape consultée, terminée et notion maîtrisée ; ne pas assimiler navigation à acquisition. Reprise facultative sauvegardée par profil, sans perte des réponses ou du droit à la récompense après finalisation. Priorité au pilote respiration, vérifier sur petit écran, zoom, clavier, reprise, navigation directe et hors ligne avant généralisation. Ma bulle : refonte mise de côté à la demande de l'utilisateur. TEST uniquement, aucun frais, site officiel intact. Directive enregistrée, développement non confirmé.
