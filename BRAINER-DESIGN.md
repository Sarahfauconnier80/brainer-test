# Brainer · charte STARDUST

ChatGPT pilote la direction artistique. Les prescriptions ci-dessous viennent de l’utilisateur. Les captures du dépôt TEST sont des propositions à revoir écran par écran. Aucun rendu n’est considéré comme validé graphiquement sans accord explicite.

## Palette et langage visuel

| Usage | Valeur |
| --- | --- |
| Fond violet profond | `#201B3C`, avec un dégradé léger |
| Cartes sombres | `#342950` |
| Or | `#E7B93F` |
| Lumière | `#FFE9A7` |
| Typographie | Lexend |

- Moderne, premium, mixte, adapté aux **10–15 ans** et sans vocabulaire infantilisant. « Champion » est à éviter dans les textes visibles.
- Quelques étoiles **discrètes et statiques**, sans décor fantasy excessif. Bordures fines, espacements harmonieux et boutons modernes. Conserver un thème sombre pour limiter la fatigue visuelle, avec des accents contrastés pour orienter le regard.
- Conserver les couleurs et drapeaux des matières. Laisser le choix des couleurs sur les fiches et exercices. Garder les réglages de taille du texte et vérifier mobile, clavier et réduction des animations.
- Concision sur toutes les vues, en particulier le plan du jour. Préférer un groupe nominal ou un verbe d’action à une phrase descriptive répétitive.

## Identité et ressources existantes

- Logo **cerveau et flamme dorée**. Utiliser le fichier existant [assets/logo.svg](assets/logo.svg) à grande taille pour la bienvenue. Si la conversation principale fournit un autre fichier explicitement validé, le rapprocher de la maquette. Ne pas inventer un nouveau logo.
- Nom **brainer.** et signature **« Apprends. Kiffe. Rayonne. »**.
- Neuf avatars existants au format WebP, à conserver. **Tigre blanc**, **Souris**, **Singe**, **Dragon argenté**, **Fusée**, **Planète**, **Lune**, **Étoile**, **Cœur**. Ne pas remplacer ces avatars par des émojis.
- Styles **GAMER**, **VIBE**, **FIRE**. Choix direct, sans bouton de validation supplémentaire. Les trois styles sont mixtes, avec le même fond `#342950` et les mêmes accents STARDUST. Aucun rose pour VIBE.
- Isoler la présentation et les ressources visuelles, pour faciliter leur remplacement par les assets définitifs de ChatGPT. L’accueil utilise [assets/stardust-home.css](assets/stardust-home.css) et [assets/stardust-home.js](assets/stardust-home.js). Lexend est servie localement.

## Composants et décisions d’interface

| Composant | Direction |
| --- | --- |
| Bienvenue publique | Grand logo, nom, signature, un seul champ **« Ton prénom ou ton blaze »**, bouton doré **« LET'S GOOOOO ! »**. Aucun profil historique affiché. Base graphique validée par l’utilisateur. Ajustements demandés et intégrés. Logo existant, Lexend et slogan conservés, logo **+20 %**, deux constellations fines, grand cadre supprimé sur mobile et **« Chaque cerveau est un univers. »** sous le bouton. |
| Avatar de l’accueil | À gauche de « Hello, [prénom] ! ». Cliquable pour revenir au choix d’avatar. Agrandissement **30 %** sur mobile et desktop. Une planète existante a servi de visuel par défaut dans la version TEST. |
| Phrase du jour | Affichée directement **dans le même bloc que le prénom et à droite de l’avatar**, après la demande de réduire les interactions au lancement. L’ancien bouton de dévoilement et l’ancien placement sous la progression sont des étapes remplacées. |
| Progression | Mettre en avant étoiles, flammes, badges, rang et cap suivant. Montrer les **4 paliers** déjà parcourus et une jauge lisible. Le changement de palier ne doit pas donner l’impression d’un retour à zéro sur l’ensemble du rang. |
| Bilan après un devoir | Petite fenêtre **Oui / Non** et croix de fermeture. Accent **bleu-vert** testé pour se distinguer de l’accueil violet. Garder le contraste sans éclaircir toute la page. |
| À faire aujourd’hui | Un bloc pour tous les chapitres. Le rouge rubis a été écarté par l’utilisateur. Accent violet électrique B `#633DB5`, bordure `#BCA5FF` retenu ; conserver les cartes de chapitres sombres et les pictogrammes existants. Le halo doux est désactivé si l’utilisateur préfère réduire les animations. Le plan reste sous le Défi flash et la salle de jeux. Coche grisée quand le chapitre reste à faire et verte quand il est terminé. Garder les accès concis **Je révise d’abord** en or et **Je me teste direct**, ainsi que la coche avec le libellé **Fait**. |
| Défi flash | Accès compact orange `#FFAD63` dans la proposition actuelle, avec indication du **×2**. |
| Salle de jeux | Accès permanent et solde lisible. Dans la proposition actuelle, pièce d’or SVG locale avec solde réel au centre sur l’accueil, agrandie dans la salle. Le compteur distinct des **parties restantes aujourd’hui** appartient au chantier jeux en pause. |
| Couleurs de révision | Le sélecteur conserve son fonctionnement et son habillage actuel. Le restylage des fiches, exercices et de leur choix de couleurs est un chantier suivant. |
| Mini-jeux | Animations courtes et légères, sons facultatifs, arrêt lisible à **30 s**, retour **Reprendre**. Aucune ressemblance imposée avec une app de référence. |

Les petits mots de réussite peuvent être décalés. Les formulations choisies pour les bonnes réponses sont **« Bravo, t’es un requin d’Espagne ! »** et **« Bravo, t’es un béluga des îles ! »**.

## Revues à livrer

- Captures de référence sur **mobile 390 × 844** et sur ordinateur. Le format desktop utilisé jusqu’ici est **1440 × 1000**.
- La bienvenue a reçu l’accord sur sa base graphique. Présenter les rendus mis à jour ainsi que les écrans avatar, FLOW et célébration. Ces nouveaux écrans restent à valider graphiquement.
- Vérification Chromium et retours de l’utilisateur à consigner séparément. Relever les points à reprendre et la version de la capture. L’acceptation d’une idée n’emporte pas l’acceptation de ses écrans ou ressources.

## Règles ergonomiques validées le 4 décembre — accueil compact

- Présenter au minimum trois variantes cohérentes avant toute validation graphique. Ne pas réinventer les éléments approuvés. Partir des captures réelles de la version utilisée.
- Grand avatar original, visible comme sur la capture mobile (ne pas réduire ni remplacer). Salutation « Hello, [prénom] ! », citation et auteur dans le même espace, sans colonne vide ni répétition d'emoji.
- Supprimer les libellés visuels redondants « Étoiles », « Flammes », « Badges » lorsque les pictogrammes de grande taille et leurs chiffres suffisent. Conserver des noms accessibles aux lecteurs d'écran. Garder les compteurs au-dessus de la jauge et compacter la progression ; emplacement exact du rang et des raccourcis à valider sur maquettes.
- Révision : bouton principal doré plutôt que vert. Garder l'action de test et rendre la validation manuelle explicite, avec coche et texte court « Fait » (état et disposition à confirmer visuellement).
- « Comment on gagne » et « Les rangs » repliés par défaut sur l'accueil ; conserver les règles et seuils exacts. Aucune modification de l'économie ou des données.
- La refonte détaillée du haut de page reste en revue : ne pas appliquer les variantes avant accord explicite. Aucun changement de production ni dépense.

## Validation utilisateur — Esprit gaming et paramètres C (4 décembre)

- Accueil C « Esprit gaming » validé : grand avatar original à gauche, Hello prénom et citation/auteur à droite, gros pictogrammes et chiffres sans libellés visuels redondants, compteurs au-dessus de la jauge, rang avec grand pictogramme, raccourcis Défi flash orange et Salle de jeux avec pièce dorée en dessous, puis plan du jour violet B. Conserver données et seuils exacts. La maquette ne définit pas la logique de progression.
- Regrouper badges, règles de gains et rangs dans un seul déroulé « Mes récompenses », fermé par défaut. Bandeau de six badges et compteur à l'état fermé. Conserver les détails et règles existants à l'ouverture, sans duplication.
- Paramètres C validés : trois entrées « Mon profil » (prénom, avatar, FLOW), « Mes préférences » (couleur des fiches, taille du texte et confort de lecture), « Changer de profil » (appareil partagé). Déplacer le sélecteur de couleurs des fiches dans Mes préférences, ne pas supprimer la fonctionnalité. Accueil violet sombre conservé.
- Ne pas modifier le site officiel ni engager de frais. Présenter trois variantes pour les éléments futurs non validés.

Les décisions Esprit gaming et paramètres C sont intégrées sur `stardust`. Leur réalisation est distincte du déploiement GitHub Pages et les captures de l’implémentation restent à examiner.

### STARDUST Premium

- Retour tactile discret sur les boutons de l’accueil, de la bienvenue et des paramètres, les liens d’action du plan et le résumé des récompenses. L’effet est désactivé si l’utilisateur préfère réduire les animations.
- Les pictogrammes de progression restent au-dessus de la jauge et gagnent en taille sans réintroduire de libellés visuels. L’avatar et la palette validés restent la référence.

## Ajustements utilisateur — avatar et interactions

- Agrandir l'avatar de l'accueil de 50 % par rapport à sa taille actuelle réellement affichée, conserver l'illustration originale. Adapter la mise en page responsive pour préserver la lisibilité et éviter les débordements.
- Prénom ou pseudo sur une seule ligne : dimensionnement adaptatif, sans couper les noms usuels ; prévoir une solution accessible pour les pseudos exceptionnellement longs. Pas d'emoji redondant.
- Micro-interactions au toucher validées : légère compression, halo bref au relâchement, transition 150–200 ms, sans animation permanente, respect de prefers-reduced-motion. Appliquer aux boutons interactifs.
- Ajout des cours : interface minimaliste, petit pictogramme appareil photo et plus, aucun grand bloc supplémentaire. Emplacement à valider avant intégration ; import IA non activé sans budget et sécurité validés.
- Conserver les fonctionnalités, les profils et le site officiel. Aucun frais supplémentaire.

## Pictogrammes du plan du jour et des chapitres terminés

- Demande explicite : dans « À faire aujourd'hui » et « C'est fait », reprendre exactement les pictogrammes de la grille des matières, sans rond coloré, sans fond ni encadrement. Agrandir leur taille ; cible graphique proposée +40 % par rapport à l'affichage actuel, à adapter au mobile. Ils constituent le repère principal en l'absence de libellé de matière.
- Conserver les titres condensés des cours, les dates réelles, les actions propres à chaque chapitre et la coche explicite. Ne pas modifier les pictogrammes de la grille des matières. Conserver les noms de matière accessibles aux lecteurs d'écran. Préserver la compacité et les réglages de taille du texte.
- TEST uniquement, aucun frais, aucune modification des données ou de la production.

## Palette scolaire de référence — PDF utilisateur

Les couleurs de matière doivent suivre les aplats exacts du document fourni, en remplacement des anciens codes : MATH #202124, FR #4E9ED4, ANG #E9C4B7, ESP #82CDBB (second groupe #70C1AE), HIST et GEO #8D5BB7, SVT #D85A5A, PC #79AFD0, EMC #C96F58, MUS #294F7A, Technologie #A7AFB5, Arts plastiques #3E7067, EPS #93D0D4, DS #F2F2F2, Accompagnement #D4DE76, Vie de classe #E5E2D5, FHS #EBC98E. Adapter uniquement la couleur du texte pour le contraste. Pas de rond derrière les pictos, conserver les pictos originaux. Appliquer les repères aux cartes matières, plan du jour, terminé, fiches et QCM sans supprimer les préférences de lecture. Ne pas inventer de chapitres pour les matières sans cours.

## Emploi du temps

Demande utilisateur : ajouter un emploi du temps avec alternance semaine paire/impaire, couleurs exactes, vue du jour et de la semaine. Proposition d'emplacement à valider avant intégration. Prévoir import privé par profil et édition manuelle, calcul ISO de la parité, distinction des groupes, respect des horaires et créneaux libres. Ne jamais publier le PDF fourni, le nom de l'établissement, les enseignants, salles, informations de garde ou horaires personnels dans un dépôt public ni les rendre accessibles aux autres profils. Utiliser des données fictives pour les maquettes publiques. TEST uniquement, aucune dépense.

## Validation emplacement emploi du temps — C

Choix explicite utilisateur : raccourci compact « Mon emploi du temps » juste au-dessus de la grille des matières, après les blocs de révision et acquis existants. Pictogramme calendrier doré, indication semaine paire/impaire calculée automatiquement, accès en un clic au planning. Ne pas ajouter de raccourci dans l'en-tête ni un troisième bloc à côté des jeux. Respecter les couleurs du PDF et la confidentialité des données scolaires ; aucun horaire individuel ni PDF dans le dépôt public. TEST uniquement, aucune dépense.

## Fiches de révision — option C validée

L'utilisateur choisit les cartes mentales et schémas, avec une vision globale du chapitre sur une seule page logique, sans carrousel ni défilement horizontal obligatoire. Privilégier les liens visuels, mots-clés, définitions courtes, exemples, pictogrammes, couleurs scolaires, audio. Adapter au mobile avec défilement vertical si nécessaire ; ne pas réduire la lisibilité ou supprimer du contenu pour tout faire tenir sur un écran. Préserver la fiche détaillée, les contenus existants, les réglages de lecture et les QCM. Flashcards complémentaires, non imposées. La maquette est une référence de design, pas une source de cours complète.

## Rituels contextuels — principe validé

Usage principalement après l'école et le week-end. Un rituel contextuel facultatif à la fois, sans pénalité ni obstacle aux révisions. Proposition de position entre le plan du jour et le raccourci cartable, emplacement exact à confirmer. Raccourci au-dessus des matières : « Je fais mon sac pour demain », sous-titre « Mon emploi du temps », accès au planning et checklist du prochain jour scolaire (vendredi/week-end inclus). Respecter parité, vacances et confidentialité. Ne pas publier les horaires personnels. Priorité au cartable et au décodage des consignes ; autres rituels et Mon Glow à concevoir progressivement. Aucun frais ni changement production.

## Microtextes et bienveillance — règle transversale validée

Réduire au minimum la lecture non pédagogique partout : accueil, cours, cartes mentales, QCM, corrections, résultats, jeux, rituels et cartable. Une seule expression d'encouragement courte (cible 2 à 5 mots), picto et animation légère si pertinente ; pas de doublon titre/message, ni paragraphe de félicitations. Ne jamais supprimer une consigne, règle ou explication nécessaire à la compréhension. Encouragements variés et contextualisés selon FLOW choisi GAMER, VIBE, FIRE (ex. GG !, Quel flow !, T'es un tigre !, La persévérance gagne !). Privilégier effort, stratégie, persévérance ; jamais culpabiliser ni comparer les enfants. Les microtextes doivent rester compréhensibles, non bloquants, accessibles, sans multiplication de popups. Conserver les avatars personnalisés ; ne pas imposer une nouvelle mascotte.

## QCM et rattrapage

Trois propositions par défaut, rattrapage à deux propositions ou saisie courte selon la compétence. Respecter les autres formats pédagogiques utiles et les contenus existants. Correction courte, règle et exemple adapté, puis nouvelle question équivalente. Tolérance orthographique hors compétence évaluée. Règle validée : aucune perte de points, valoriser toute tentative réelle, même incorrecte. Barème proposé +10 bonne réponse initiale, +2 tentative incorrecte, +8 rattrapage réussi, +2 rattrapage tenté sans réussite, plafonnement par question : montants encore à confirmer avant modification des récompenses existantes. Préserver scores, bonus et données. TEST uniquement, aucun frais.

## ADN Brainer — bienveillance transversale validée

Toute l'application, à chaque niveau, doit transmettre courage, confiance, patience, curiosité, respect, persévérance et bienveillance envers soi-même. Encourager dès l'accueil, pendant les cours, les essais, les erreurs, les corrections, les réussites, les jeux, les rituels, le cartable et la fin de session. Expressions courtes, variées, adaptées au FLOW choisi et à la situation : « À ton rythme ! », « Pas grave, on recommence ! », « Un petit pas à la fois », « T'es un tigre ! », « T'es incroyable ! », « Sois fier de toi ! ». Reconnaître les difficultés sans les minimiser, valoriser les efforts réels, offrir des stratégies et la possibilité de faire une pause. Ne jamais associer la valeur personnelle au score, imposer la positivité, culpabiliser, comparer ou retirer des points. Pas de surcharge de lecture, de popup répétitive ou de récompense liée aux confidences personnelles. Principe transversal applicable aux futurs écrans, aucun changement de barème non validé, TEST uniquement, aucun frais.

## Mission Décodage — méthodologie concrète

Demande utilisateur : enseigner les gestes nécessaires pour lire, comprendre et traiter une consigne, et non se limiter à des synonymes abstraits (ex. justifier = expliquer pourquoi). Approche adaptée aux difficultés attentionnelles, de lecture, d'orthographe et de calcul, sans supposer que tous les enfants ont les mêmes besoins. Pour une réponse rédigée : repérer/surligner le verbe d'action et les mots-clés utiles, reprendre ces mots en reformulant le début de la question à l'affirmative, ajouter l'information ou la preuve demandée, vérifier. Exemple pédagogique SVT : Pourquoi les muscles ont-ils besoin de glucose ? → Les muscles ont besoin de glucose car il leur permet de produire de l'énergie. Ne pas imposer de recopier chaque mot ni réutiliser cette méthode quand la consigne demande un calcul, une liste ou un dessin. Proposer des amorces de phrases, exemples résolus, aides visuelles, audio/relecture, consignes segmentées et une étape à la fois, puis retirer progressivement l'aide selon les besoins. Aides facultatives et accessibles directement pendant les exercices, sans pénalité. Ne pas confondre orthographe et maîtrise du contenu. Prévoir des stratégies concrètes par verbe (justifier, citer, décrire, comparer, déduire, calculer, expliquer, argumenter), par type de problème et pour les consignes multiples. Microtextes bienveillants adaptés au FLOW. Architecture détaillée et bibliothèque d'aides à valider avant développement ; TEST uniquement, aucun frais, préserver les contenus et scores.

## Mission Décodage — option A validée

Recette surlignée sur une même page, quatre pictogrammes stables : Je surligne, Je reprends, Je complète, Je relis. Effet réel de surligneur jaune sur les mots-clés utiles, repris avec le même surlignage dans la phrase-amorce. Exemple : Quels sont les besoins des muscles ? → Les muscles ont besoin de… → glucose et dioxygène (dans le contexte des besoins énergétiques). Ajouter un exercice guidé à trois propositions lorsque pertinent, sans dévoiler d'emblée la réponse en mode entraînement. Conseils courts transférables en classe : prendre son surligneur si autorisé, réutiliser les mots de la question, relire. Diversifier les thèmes : cours, sport, animaux, musique, culture générale, émotions, philosophie adaptée à l'âge ; ne pas imposer de réponse subjective unique. Adapter la recette au type de consigne. Encouragement bref selon FLOW, aide facultative sans pénalité. Maquette A validée, bibliothèque détaillée à compléter. TEST uniquement, aucun frais, préserver les données.

## Salle de jeux — huit jeux validés

Sélection validée : Ballons, Mot éclair, Découpe fruitée, Fléchettes, Constellation, Atelier glaçage, Galets, Miroir express. Retirer Demi-tour de la sélection future, sans effacer son prototype ni supprimer les cours/QCM de symétrie centrale. Grille mobile 2 colonnes × 4 lignes, grandes illustrations 3D propres à chaque jeu, titres courts, fond STARDUST Premium épuré, pièce dorée et solde réel, indication des parties restantes. Maximum trois parties par jour au total. Pas de nouvelle mascotte, de néons excessifs ou de navigation non validée. Jeux de détente authentiques, encouragements brefs adaptés au FLOW, aucune perte d'étoiles. Conserver les jeux historiques et les soldes ; nouvelle économie détaillée et mécaniques à confirmer avant modification. Vérifier les prototypes existants avant reprise. TEST uniquement, aucun frais, aucun changement du site officiel.

## Salle de jeux — humour validé

Conserver les huit titres fonctionnels. Ajouter des surnoms et encouragements courts, en rotation, adaptés au jeu et au FLOW, sans multiplier les textes : Ballons « Pop star ! », Mot éclair « Speedy Gonzales ! » (clin d'œil provisoire), Découpe fruitée « Ninja de la pastèque ! », Fléchettes « Œil de lynx ! », Constellation « Maître de la galaxie ! », Atelier glaçage « Cuistot dingo ! », Galets « Maître Zen ! », Miroir express « As du miroir ! ». Répartir aussi les expressions absurdes bienveillantes dans l'application : « Lama supersonique ! », « Béluga des îles ! », « Requin d'Espagne ! », « Cornichon cosmique ! ». Jamais de moquerie, ni de commentaire négatif sur les performances. Pour la diffusion commerciale, privilégier les expressions originales et vérifier les références protégées ; aucune illustration de personnage sous licence. Ne pas modifier les règles de points sans validation. TEST uniquement, aucun frais.

## Mon Glow — carte blanche graphique et feu vert utilisateur

Six espaces : Mon mood (émotions), Mes pépites (gratitude), Mes super-pouvoirs (qualités), Ma bulle (respiration et recentrage), Mon énergie (mouvement), Mes victoires (progrès personnels). Signature « Fais grandir ta lumière ». Grille mobile 2 × 3, illustrations 3D lumineuses et brillantes, reflets or/nacrés, fond STARDUST, peu de texte, titres lisibles. Carte blanche graphique dans ce cadre ; conserver logo et avatars validés, ne pas reprendre le personnage, les compteurs ou la navigation inventés de la maquette générée. Activités courtes, facultatives, accessibles sans score ni classement. Aucun stockage de confidences sensibles par défaut ; si notes personnelles, stockage privé local explicite avec suppression possible, jamais partagées automatiquement. Émotions difficiles acceptées sans positivité imposée. Pas de diagnostic ou promesse thérapeutique.

## Feu vert développement — ordre de livraison

L'utilisateur autorise le développement de tous les éléments validés sur Brainer TEST. Codex gère le code, les tests et la publication ; ChatGPT gère la conception. 1. Vérifier/publier le lot accueil existant : avatar +50 %, prénom une ligne, titres agrandis cible +30 % avec adaptation mobile, pictos sans cercle, couleurs scolaires, retour tactile. 2. Planning pair/impair, cartable, données privées par profil ; rituel contextuel discret, facultatif (proposition entre révisions et cartable). 3. Cartes mentales et fiches détaillées, QCM à trois choix, rattrapage adapté, résultats compacts et encouragements FLOW ; conserver le barème historique tant que les nouveaux montants ne sont pas explicitement validés, prévoir l'attribution d'effort sans perte de points et isoler la modification de l'économie pour validation. 4. Mission Décodage A et premiers exercices méthodologiques. 5. Huit jeux, vérifier les prototypes, illustrations et humour, maximum trois parties/jour ; ne pas effacer les anciens soldes ni changer l'économie non validée. 6. Mon Glow et rituels courts (première version locale, facultative). Tester chaque lot mobile, desktop, accessibilité, sauvegarde, hors connexion, navigation et non-régression ; publier chaque lot stable sur TEST uniquement, renseigner BRAINER-SUIVI.md avec commits, tests et état réel de publication. Les choix plus anciens incompatibles sont supplantés par les validations récentes. Import intelligent de cours reporté à la demande utilisateur ; emplacement appareil photo non validé, ne pas activer de faux bouton ni de service IA. Espaces adultes, Ma classe et lancement national hors périmètre. Aucun frais, aucun changement site officiel, aucune donnée scolaire personnelle dans le dépôt public.

## Récompenses — barème validé par l'utilisateur

Étoiles : +10 bonne réponse initiale, +2 tentative incorrecte réelle, +8 rattrapage réussi, +2 rattrapage incorrect réel. Maximum 10 étoiles par question hors bonus et multiplicateur flash historique. Une attribution par étape, aucun cumul artificiel par répétition de clics ou rechargement. Conserver bonus historiques et règles flash ×2, y compris réduction historique lors des répétitions. Aucune perte d'étoiles. Bien distinguer maîtrise et récompense de l'effort. Flammes : +1 par jour de connexion, cumul sans remise à zéro après absence. Pièces : +1 pour QCM sans faute ou correction complète réussie, une seule pièce par session éligible, 1 pièce par partie de 30 secondes, maximum 3 parties par jour tous jeux confondus ; solde inutilisé conservé. Ne pas introduire de plafond journalier de gains non validé. Préserver tous les anciens scores, badges, rangs et soldes. Nouveaux badges complémentaires validés dans leur principe : Cœur de tigre (persévérance), Fusée (progression), Œil de lynx (observation), Explorateur (curiosité), Ninja du sac (autonomie), Force intérieure (courage). Critères précis à définir avant attribution automatique ; ne pas inférer les qualités personnelles à partir d'émotions ou confidences, aucun badge lié à la divulgation de données personnelles. Tester économie, plafonds, répétitions, interruption, sauvegarde et migration sans perte. Ce barème validé remplace les mentions antérieures de barème en attente. TEST uniquement, aucun frais, aucun changement de production.

## Badges complémentaires et écran de résultats — validation utilisateur

Les six critères proposés sont validés : Cœur de tigre = réussir 5 rattrapages ; Fusée = améliorer 3 résultats ; Œil de lynx = réussir 5 exercices Mission Décodage ; Explorateur = réviser 5 matières différentes ; Ninja du sac = préparer 5 fois son cartable ; Force intérieure = revenir sur 5 notions difficiles. Badges acquis définitivement, aucun délai ni perte, conserver les badges historiques. Dédupliquer les événements et les préparations du cartable par date, ne pas compter les rechargements, ne pas inférer les qualités à partir de confidences ou émotions. Définir les événements de progression à partir des activités réelles et des acquis pédagogiques, non de la valeur personnelle.

Écran de résultats A explicitement choisi (pas B ni C) : célébration épurée STARDUST, grandes étoiles dorées, gain réel de la session, une seule courte phrase d'encouragement adaptée au FLOW et bouton Continuer. Pas de statistiques détaillées imposées sur cet écran ; les conserver dans le suivi personnel et maintenir l'accès aux corrections nécessaires. Afficher les récompenses réellement obtenues sans chiffres fictifs ni ajout de flamme non justifié. Les nouveaux badges peuvent être annoncés brièvement lorsqu'ils sont obtenus. Aucun message négatif, même en cas d'erreur. Respecter le barème validé, le mouvement réduit, la sauvegarde et l'accessibilité. Tester sur Brainer TEST uniquement, préserver les données, aucun frais, aucune modification du site officiel.

## Mon Glow — journal quotidien de gratitude

Demande utilisateur : ajouter un petit journal quotidien dans Mes pépites. Format proposé : une question courte, choix de pictogrammes, quelques mots libres facultatifs, dictée native si disponible sans service payant ni transmission non consentie. Calendrier personnel de souvenirs, ajout/modification/suppression par date, possibilité de passer un jour sans conséquence. Aucun score, classement, bonus, flamme ou pression de régularité. Aucune fenêtre émotionnelle à l'accueil : Mon mood et Mes pépites accessibles volontairement dans Mon Glow. Stockage local par profil avec confidentialité adaptée aux appareils partagés ; expliquer les limites de confidentialité locale, ne pas présenter le stockage local comme un coffre sécurisé. Aucune synchronisation, publication, transmission automatique aux parents ou enseignants. Prévoir effacement des entrées. Design lumineux or/nacré, très peu de texte, encouragements brefs, ne pas imposer la positivité. Développement TEST uniquement, aucun frais, préserver les données existantes.

## Dictée vocale — accessibilité

Demande utilisateur : gros bouton micro pour dicter ses mots dans le journal de gratitude plutôt que devoir écrire. Proposer le même repère pour les réponses libres, Mission Décodage et Mon Glow lorsque la compétence évaluée n'est pas l'écriture ou l'orthographe. Texte transcrit modifiable avant validation, aucune conservation d'enregistrement audio. Privilégier la dictée native du clavier et une reconnaissance locale si réellement disponible ; ne pas promettre un fonctionnement universel ni hors ligne. Vérifier la compatibilité Safari iOS et PWA, autorisations, traitement éventuel distant et confidentialité des mineurs avant activation d'un micro intégré. Aucun service externe payant ni transmission de confidences sans consentement approprié. En cas d'indisponibilité, conserver saisie clavier, dictée native et pictogrammes ; aucun faux bouton. TEST uniquement, aucun frais.

## Mon Glow — Ma bulle validée

Quatre activités facultatives : Je respire (1 min, respiration douce sans apnée imposée), Je relâche la pression (2 min, détente musculaire douce), Mon voyage intérieur (3 min, visualisation facultative d'un endroit agréable), Mon instant calme (2 min, écoute des sons environnants). Orbe lumineux nacré et doré, animations lentes, voix douce facultative, peu de texte, arrêt immédiat possible, alternative statique en mouvement réduit. Proposer selon le contexte des révisions sans interrompre ni imposer de pause. Aucune récompense, aucun diagnostic, aucune promesse thérapeutique. Transférer les techniques simples en classe. Audio local ou synthèse native si disponible, sans service payant. TEST uniquement, préserver données et site officiel.

## Benchmark méthodologie et développement personnel — recherche initiale, non validée pour développement

Demande utilisateur : approfondir la méthodologie et le développement personnel adolescent à partir des ressources pédagogiques et applications existantes. Revoir la qualité visuelle de Mission Décodage : pictogramme dominant, intitulés orientés action, plusieurs blocs, niveau Premium comparable à Mon Glow. Ne pas considérer les maquettes existantes comme une recette graphique suffisante.

Références consultées : Réseau Canopé Cap école inclusive https://www.reseau-canope.fr/cap-ecole-inclusive/ ; HyperSupers https://www.tdah-france.fr/Conseils-pedagogiques-Outils.html ; EEF https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/metacognition ; Tiimo https://www.tiimoapp.com/product/focus ; Goblin Tools https://goblin.tools/?l=fr ; Smiling Mind https://www.smilingmind.com.au/ ; OMS/UNICEF https://www.who.int/publications/i/item/9789240025554 ; revue psychologie positive numérique https://mental.jmir.org/2024/1/e56045/ ; étude descriptive des applications bien-être enfants dont Finch https://journals.sagepub.com/doi/10.1177/1329878X261496602. Les fonctionnalités commerciales observées ne constituent pas une preuve d'efficacité.

Pistes à concevoir et valider : Je décortique, Je construis, Je décompose, Je mémorise, Je gère mon temps, Je me lance, Je calcule, Je me relis. Aides intégrées au contexte scolaire, exemple résolu, pratique guidée, retrait progressif des aides. Bouton Je bloque, minuteur visuel facultatif sans pénalité. Mon Glow : compréhension du cerveau sans neuromythes, dialogue intérieur bienveillant, limites personnelles, demande d'aide auprès d'adultes de confiance, petits pas, qualités au-delà des notes. Activités courtes, pas de diagnostic, de promesse thérapeutique ni d'obligation de confidences ; validation professionnelle avant diffusion élargie. Préférer des méthodes et illustrations originales, ne pas copier les interfaces concurrentes. Recherche initiale documentaire, applications non testées en conditions réelles ; ces nouvelles pistes restent à valider avant développement. TEST uniquement, aucun frais, aucun changement de production.

## Audio — décision définitive pour la phase actuelle

Utilisateur valide uniquement les solutions natives, aucun abonnement ni API audio payante, aucun service externe ajouté. Utiliser les voix de synthèse disponibles sur l'appareil, choix de voix française et débit réglable, écoute de test avant validation, pauses naturelles et segmentation des phrases. Vérifier Safari iOS et PWA ; qualité et disponibilité variables selon appareil. Ne pas garantir une voix naturelle identique partout ni un traitement hors ligne. Respecter les contraintes de confidentialité du journal et de la dictée déjà définies. Pas de génération MP3 payante. TEST uniquement.

## Mon énergie — proposition à valider

Six pauses actives courtes : Dance break, Mode Rocky (nom provisoire, préférer une appellation originale pour la commercialisation), Réveil du tigre, Chat élastique, Freeze dance, Recharge express. Démonstrations visuelles originales, minuteur facultatif, instructions audio natives, alternatives assises et mouvements doux, arrêt libre, aucun score ni exigence physique. Ne pas imposer de pause. Graphisme lumineux Mon Glow. En attente de validation du contenu détaillé.

## Mon Glow — validation finale de conception

Accord utilisateur sur les dernières propositions. Mon mood : choix volontaire d'émotions, accueil sans jugement, suggestion facultative adaptée, possibilité de parler à un adulte de confiance, aucune popup d'accueil. Mes victoires : reconnaître les efforts scolaires et extrascolaires (recommencer, participer, demander de l'aide, aider, poser ses limites, essayer, autonomie). Constellation personnelle personnalisable librement, indépendante des scores, sans obligation ni mécanisme de collection lié aux confidences. Mes super-pouvoirs : choix libre de qualités, sans évaluation de personnalité. Mon cerveau et moi : mini-découvertes illustrées et audio sur attention, mémoire, apprentissage, sommeil, stratégies et dialogue intérieur, sans neuromythes. Petits défis de gentillesse facultatifs dans la vraie vie. Mon énergie : six pauses actives déjà proposées, alternatives adaptées, illustrations et minuteur facultatif. Mes pépites et Ma bulle selon validations antérieures. Audio natif uniquement. Intégrer dans les six univers sans multiplier les menus. Confidentialité locale par profil, effacement des entrées, aucune transmission automatique ni score. Développer et tester progressivement, publier uniquement les lots stables sur Brainer TEST. Prochain chantier de conception : refonte approfondie de Mes méthodes/Mission Décodage, qualité visuelle Premium ; ne pas anticiper les nouvelles maquettes. Aucun frais, aucun changement de production.

## Navigation intérieure des matières — refonte validée

Suite à la capture mobile de la liste des cinq chapitres d'anglais, encore en ancien design clair avec numéros ronds violets et sous-titres volumineux, l'utilisateur valide la proposition de refonte pour toutes les matières. Appliquer un composant commun de liste des chapitres à toutes les matières présentes et futures : fond STARDUST Premium, en-tête aux couleurs scolaires de référence, gros pictogramme matière sans cercle, nombre réel de chapitres, accès Dico et Défi lorsqu'ils existent. Cartes compactes sombres avec accent de la couleur matière, pictogramme représentatif du chapitre plutôt que gros numéro rond, titre lisible, coche explicite et actions propres au chapitre « Je révise » et « Je me teste » lorsque disponibles (conserver les fallbacks existants). Supprimer uniquement les sous-titres visuellement redondants, préserver le contenu pédagogique, les informations utiles, dates, scores, acquis et navigation. Conserver A−/A+, retour, accessibilité clavier/lecteur d'écran, préférences et mouvement réduit. Utiliser des illustrations locales cohérentes et originales, ne pas inventer de contenus ni de fonctionnalités. Ne pas ajouter de bouton photo tant que son emplacement et le parcours d'import ne sont pas validés. Ce lot concerne les listes intérieures de toutes les matières ; l'intérieur des fiches et les cartes mentales feront l'objet d'une revue graphique distincte. Tester toutes les routes matières, chapitres, dictionnaires/défis existants, sauvegardes, mobile 390×844 et desktop, hors ligne ; aucune régression. Livrer sur Brainer TEST uniquement après recette, consigner dans BRAINER-SUIVI.md. Aucun frais, aucun changement du site officiel.

## Fiche modèle — grammaire de 5e, proposition en revue

Source réelle : data/ang-c4.json (26 chapitres au catalogue au moment de la revue, 20 questions pour ce chapitre). La capture iPhone montre une succession de blocs de texte clairs, et non une véritable carte mentale. Proposition : en-tête STARDUST, bandeau anglais #E9C4B7, audio natif, A−/A+, carte mentale rayonnante avec quatre branches BE, HAVE, THERE IS/ARE, présent simple ; couleurs secondaires stables lavande #D9C6F2, pêche #F4D6AC, menthe #B7DCD9, jaune #F5D986. Une phrase exemple et un gros picto par branche. Sur une même page logique verticale, blocs détaillés lisibles : usages illustrés, groupes de pronoms, tableaux de conjugaison, affirmative/négative/interrogative, réponses courtes, mots réellement surlignés, pièges corrigés, mots de liaison, mini-entraînement facultatif, aide Je bloque et encouragement FLOW court. Préserver l'intégralité des exemples, vocabulaire, contractions, règles et 20 questions sources, sans les confondre avec la synthèse visuelle. Vérifier la précision grammaticale (notamment base verbale après do/does, am not, physique avec HAVE pour traits possédés et BE pour adjectifs, there is avec singulier ou indénombrable). Ne pas réécrire les autres 25 fiches automatiquement ; audit éditorial et schémas spécifiques par chapitre, validation du modèle avant généralisation. Les couleurs de lecture et la taille réglable restent accessibles. Aucun changement de code dans ce commit, aucun frais, TEST uniquement.
