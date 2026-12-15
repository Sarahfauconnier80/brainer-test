# Brainer · cahier des charges produit

Ce document rassemble les décisions et idées de la conversation de travail sur Brainer TEST pour synchroniser la conversation principale ChatGPT et le dépôt. Un chiffre proposé reste une proposition tant que l’utilisateur ne l’a pas confirmé. Le statut technique se trouve dans [BRAINER-SUIVI.md](BRAINER-SUIVI.md).

## Vision

Brainer est une application de révision pour les **10 à 15 ans**, adaptée aux **TDAH et DYS**, destinée à une **commercialisation nationale**. Elle doit être accueillante et motivante, avec des actions courtes et lisibles, des choix de révision simples et du temps de pause maîtrisé. Le produit doit sortir du modèle familial à trois prénoms prédéfinis.

Trois expériences sont prévues.

| Public | Besoin et périmètre |
| --- | --- |
| Enfant | Accéder rapidement à son espace, se repérer dans les matières, savoir quoi faire aujourd’hui, réviser ou se tester directement, comprendre ses progrès et prendre une courte pause s’il le souhaite. |
| Parent | Comprendre où en est l’enfant et suivre ses acquisitions. Un espace distinct est à développer ultérieurement, avec authentification sécurisée et accès adapté aux informations de l’enfant. |
| Professeur | Importer des cours, les valider pédagogiquement et suivre les acquisitions. Le détail des droits, du workflow d’import et du partage du suivi reste à définir avec l’espace authentifié. |

Le suivi local et les fonctions de partage déjà présents dans Brainer TEST ne constituent pas les futurs espaces adultes. Pour toute évolution, se demander ce qui est utile à chacun des trois publics et supprimer les étapes superflues.

## Parcours enfant

### Première ouverture

1. Bienvenue premium STARDUST avec grand logo cerveau et flamme dorée, nom **brainer.** et signature **« Apprends. Kiffe. Rayonne. »**. La base graphique de la bienvenue est approuvée avec un logo agrandi de **20 %**, quelques constellations discrètes et un formulaire sans grand encadrement sur mobile.
2. Un seul champ **« Ton prénom ou ton blaze »**, puis le bouton doré **« LET'S GOOOOO ! »**. Sous le bouton, **« Chaque cerveau est un univers. »**. Aucun prénom d’enfant ne doit figurer sur cet écran public.
3. Choix parmi les **neuf avatars validés**. Passer automatiquement à l’étape suivante après sélection.
4. Choix du style **GAMER**, **VIBE** ou **FIRE**. Valider automatiquement, sans deuxième bouton de confirmation. **GAMER** couvre les jeux vidéo, défis et missions. **VIBE** couvre musique, danse, K-pop, hip-hop et rythme. **FIRE** couvre sport, énergie, humour et dépassement de soi. Les trois univers sont mixtes et partagent la palette STARDUST, sans rose pour VIBE.
5. Célébration de bienvenue, puis entrée automatique dans l’accueil.

### Ouvertures suivantes et appareil partagé

- Ouvrir directement l’accueil du profil mémorisé. Ne pas redemander systématiquement l’identité.
- Conserver les profils historiques et leurs scores, acquis, sauvegardes et récompenses. Ils doivent pouvoir choisir ou changer leur avatar et leur style sans perdre leurs données.
- Mettre le changement de profil dans les paramètres pour les appareils partagés. La sélection d’un profil déjà présent sur l’appareil et l’ajout d’un profil se font dans les paramètres. Les nouveaux profils ont un identifiant local distinct de leur prénom ou blaze, ce qui évite d’écraser un profil homonyme. Le prénom, l’avatar et le FLOW sont conservés localement. Les identifiants historiques et leurs données restent en place.
- L’avatar est visible à gauche du prénom sur l’accueil. Le toucher ouvre le choix d’avatar. La demande d’agrandissement était de **30 %**.
- La phrase du jour s’affiche directement sous **« Bonjour, [prénom] »**. Elle ne demande plus d’être dévoilée. Cette décision remplace le placement intermédiaire sous la progression.

## Accueil et pédagogie

### Plan du jour

- Regrouper **tous** les chapitres à faire dans un seul bloc **« À faire aujourd’hui »**, avec un bandeau distinct et un nombre de chapitres. Garder les sections existantes pour le travail fait et les acquis.
- Sur chaque chapitre, proposer deux actions. **« Je révise d’abord »** ouvre la fiche. **« Je me teste direct »** ouvre le QCM ou le test de vocabulaire disponible. La formulation « je suis un dingue, je me teste direct » donnait l’intention d’un choix pour l’élève déjà prêt. La version courte appliquée respecte aussi la demande d’économie de mots.
- Afficher les indications en quelques mots, par exemple **« Éval. · 17 déc. »**, **« Devoir · 17 déc. »**, **« Révision · 5 min »** ou **« À revoir »**. Le **17 décembre** est l’exemple donné par l’utilisateur, pas une date à inscrire dans les cours. La fiche de symétrie axiale dans le manifeste vérifié indiquait le **7 décembre 2026**.
- Garder les rubriques pédagogiques, les cours, les fiches, les exercices, les quiz, les défis, le suivi des acquis et la correction. Préserver les drapeaux, couleurs des matières et préférences de couleurs pour fiches et exercices.

### Bilan après un devoir ou une évaluation

- Au retour sur l’accueil, proposer une petite fenêtre pour un travail **déjà passé**, par exemple **« Ton devoir d’anglais, ça s’est bien passé ? »**.
- Deux réponses courtes, **Oui** et **Non**. La croix ferme la question sans enregistrer une réponse. Une seule question est présentée par profil et chargement de page dans la version TEST vérifiée. Le fonctionnement actuel sélectionne un devoir passé depuis au plus trois jours ou le jour même après 17 h.
- Idée ultérieure de l’utilisateur. Relier éventuellement cette réponse à une brique **développement personnel**, sans transformer la fenêtre en questionnaire.

### Défi flash

- Conserver un lien rapide, avec un habillage compact plutôt qu’un gros bloc jaune.
- La version vérifiée contient **3 questions** en **anglais et espagnol**, avec le principe des **étoiles ×2**. L’utilisateur évoquait aussi « des mots ×2 ». Le contenu exact des dernières versions doit être rapproché de la conversation principale si un mode distinct y a été conçu.
- Le code inspecté applique une récompense réduite aux répétitions du flash dans la même journée. Conserver cette règle de score tant qu’une évolution n’a pas été validée séparément.

## Progression et récompenses pédagogiques

- Garder les **étoiles**, les **flammes**, les **badges** et les **rangs** existants. Aucun système XP supplémentaire. Garder les scores, les seuils et les données de l’enfant.
- La jauge initiale retombait à zéro à chaque palier. Le bloc retravaillé expose le rang, **4 marqueurs de palier**, un objectif chiffré et la distance restante. La jauge mesure le chemin jusqu’au rang suivant, ou jusqu’au bonus dans le dernier rang.
- Exemple vérifié **600 étoiles**, **Étincelle 4 sur 4**, cap **Bronze à 1 000**, **400 restantes**. Pour le premier rang, les seuils existants sont **0, 150, 350 et 600**. Au dernier palier, les bonus existants avancent par **5 000 étoiles**.
- Les règles de gain déjà affichées dans Brainer TEST incluent **10 étoiles par bonne réponse**, les bonus **+30** à partir de **14/20**, **+60** à partir de **17/20**, **+100** au sans-faute, et **+10** par erreur corrigée jusqu’à **50**. L’ouverture du classeur ajoute **1 flamme** par jour selon la logique existante. Les modes et bonus de série gardent leurs propres règles.
- L’utilisateur veut une récompense qui donne envie de continuer et une initiative d’amélioration à chaque itération. Piste à discuter et à valider. Sur le résultat d’un exercice, rendre visibles le gain d’étoiles et l’avancée concrète vers le prochain objectif, sans ajouter de monnaie pédagogique ni de validation intermédiaire.

## Pièces, salle de jeux et pauses

### Règles et intention

- Les **pièces** permettent d’ouvrir les jeux. Les étoiles continuent à servir à la progression. Préserver le solde de jetons historique lors d’une évolution du nom ou des règles.
- L’utilisateur veut récompenser le **sans-faute** et permettre de gagner également une pièce en **corrigeant ses erreurs** après un test imparfait. L’erreur devient une occasion de reprendre et de réussir.
- Proposition formulée lors de la discussion. **1 pièce** pour un sans-faute ou **1 pièce** après correction complète, **une seule pièce par session éligible**, avec une première hypothèse de **2 pièces gagnées par jour** à tester. L’utilisateur a explicitement fixé **3 parties par jour maximum**, tous jeux confondus. Cette limite de parties est distincte du plafond éventuel de gains, qui reste à confirmer.
- **1 pièce par partie de 30 secondes** est le modèle proposé et repris dans les échanges. Débiter au lancement. Les pièces non utilisées restent disponibles les jours suivants. Une partie ne rapporte aucune pièce et n’ouvre pas une boucle de gains de pièces.
- La pause doit offrir une décompression entre deux révisions. Proposition d’afficher **« Pause 30 s »** au résultat ou après correction, et de permettre de continuer sa révision. À la fin du jeu, **« Reprendre »** revient à l’endroit utile.
- La salle est visible même avec un solde nul. Afficher la **grosse pièce d’or avec le chiffre au centre**, et à côté ou en dessous le **nombre de parties restantes aujourd’hui**. Exemple **« 2 parties restantes aujourd’hui »**. Une quatrième partie est bloquée, même avec des pièces en réserve.
- Écart à traiter. Les jetons historiques sont gagnés après **deux tests dans la journée** ou après une **manche d’approfondissement terminée**. Le remplacement de ces règles par la récompense du sans-faute et des corrections est différé avec le chantier jeux. Les mini-jeux historiques comportent aussi leurs propres gains d’étoiles, distincts des pièces.

### Catalogue de jeux et mécaniques

| Jeu | Geste et retour souhaités |
| --- | --- |
| **Ballons** | Toucher des ballons pour les éclater, avec un petit « pop » optionnel. Le jeu historique de Brainer TEST contient aussi des bombes qui enlèvent deux secondes. L’idée de pause plus douce ouvre la possibilité d’une version sans pénalité. |
| **Mot éclair** | Retrouver la traduction d’un mot de vocabulaire dans un temps court. Distinguer ce jeu de la salle du défi flash ×2 accessible depuis l’accueil. |
| **Découpe fruitée** | Glisser sur les fruits ou les toucher. Fraise, kiwi, orange ou pastèque s’ouvrent avec une courte animation. Petit son de cuisine optionnel envisagé. Aucun obstacle ou malus dans la proposition. |
| **Fléchettes** | Viser une cible et lancer au bon moment. Le repère traverse une zone, et le retour indique si la cible a été touchée. |
| **Constellation / Dessin d’étoiles** | Relier des points lumineux dans l’ordre afin de révéler un dessin. Le trait s’allume et le dessin reste visible à la fin, même inachevé. Cette idée couvre la piste « dessin ». |
| **Atelier glaçage** | Décorer un cupcake en **trois gestes**, en choisissant les éléments de décoration. Idée de jeu cuisine apaisant. |
| **Galets** | Déposer des pierres dans l’eau et créer des ondulations. Sons doux facultatifs, piste ASMR, silencieuse par défaut dans le prototype. |
| **Miroir express** | Symétrie axiale. Une petite figure apparaît d’un côté d’une grille, par exemple une fusée. Toucher les cases du reflet. Une case juste s’allume, un trait vers sa jumelle et une courte célébration au dessin complet sont envisagés. Permettre de corriger un essai et dévoiler la solution à la fin. Exemple de résultat **« 2 dessins complétés »**, sans note. |
| **Demi-tour** | Symétrie centrale. Placer des éléments à l’opposé d’un point central. Une rotation de **180°** doit rendre la transformation visible. Utiliser une animation courte ou un retour statique si l’utilisateur préfère moins de mouvement. |

L’utilisateur a aimé toutes ces idées et demandé de toutes les intégrer si leur développement reste raisonnable. La priorité a ensuite été explicitement déplacée vers le parcours de bienvenue. Les prototypes de jeux attendent leur reprise et leur revue.

## Emploi du temps local

Le planning se règle en mode jour ou semaine. Les périodes sans cours et le groupe se configurent sur l’appareil. Un fichier **JSON** peut compléter la saisie manuelle. Le fichier est lu localement, les entrées identiques sont dédupliquées et le planning existant est conservé. Aucun PDF ni horaire personnel ne doit figurer dans le dépôt.

Exemple entièrement fictif d’import. Le jour est numéroté de lundi (**1**) à dimanche (**7**). Les parités acceptées sont `toutes`, `paire` et `impaire`, et les groupes `""`, `"1"` et `"2"`.

```json
{
  "cours": [
    {"jour": 1, "matiere": "MATH", "debut": "09:00", "fin": "10:00", "parite": "toutes", "groupe": ""}
  ],
  "vacances": []
}
```

## À développer ultérieurement

- Présenter les écrans avatar, FLOW et célébration pour revue graphique. Le parcours et la conservation des préférences sont intégrés dans Brainer TEST. La migration de données anciennes reste un chantier distinct.
- Définir les espaces parent et professeur, l’authentification sécurisée, l’import de cours, la validation pédagogique, les droits et le suivi des acquisitions.
- Reprendre le chantier des neuf jeux, vérifier chaque mécanique, la limite de **3 parties**, le stock historique et le retour vers la révision. Trancher l’éventuel plafond de pièces gagnées.
- Évaluer le bilan de devoir dans une future brique de développement personnel.
- Rendre la progression visible au moment du résultat d’un exercice et tester la lisibilité des récompenses auprès du public cible.
- Rapprocher ces documents des maquettes et décisions de la conversation principale ChatGPT lorsqu’elles sont fournies. Aucune publication sur le site officiel sans accord explicite.

## Learning — entraînement et test autonome

Ouvrir chaque fiche sur l’essentiel et une question concrète liée au quotidien. Proposer des cartes de rappel sur place, des indices progressifs en entraînement et « Avec mes mots » à l’oral ou à l’écrit, sans notation ni conservation du texte. Distinguer une tentative autonome d’une réponse après aide. Pour un test autonome, réserver les corrections au bilan et conserver le barème historique. Aucun diagnostic à partir d’une erreur, aucune nouvelle collecte. L’évaluation IA et les nouveaux indicateurs de maîtrise exigent une validation pédagogique préalable.

## Ma bulle — NeuroRituels et écoute Learning

La V1 prévoit cinq NeuroRituels facultatifs, enregistrés avec la voix naturelle de Sarah, sans score ni classement. Les fiches Learning pourront proposer des MP3 et leurs transcriptions. Un éventuel usage futur de voix synthétique exige l’autorisation préalable de Sarah et une mention visible. [Architecture audio](BRAINER-AUDIO.md)

## Évolution adaptative — 14 décembre

Les exigences utilisateur du [moteur adaptatif](BRAINER-MOTEUR-ADAPTATIF.md) complètent la vision produit : maîtrise par notion et profil, répétition individualisée, planning, exercices diversifiés, PAP, autonomie et suivi parental sécurisé. Les paramètres et l'architecture détaillée restent à valider après audit.


## Qualité et continuité fonctionnelle — 15 décembre 2026
Le [protocole permanent de qualité et de livraison](BRAINER-QUALITE.md) est obligatoire avant chaque livraison. Inventaire de l'existant, matrice de traçabilité, recette exécutée, contrôle indépendant sur les points sensibles et validation produit. Une fiche isolée n'est pas un chapitre terminé. Aucune régression silencieuse ; tout contrôle non exécuté est déclaré. Priorité immédiate : pilote géographie complet avec tests existants et bilan, avant généralisation.
## Tableaux de mémorisation — règle validée le 15 décembre 2026

Dans tout tableau servant à mémoriser, la colonne de gauche porte ce qu'il faut retenir, en gras :
réponse, mot de vocabulaire, terme, formule. La colonne de droite porte ce qui explique, en
caractères normaux : définition, catégorie, traduction.

Couleur sobre. Le surlignage marque l'essentiel et rien d'autre.

Règle générale à toutes les matières, dès que le format pédagogique s'y prête. Elle ne s'applique
pas aux tableaux qui ne servent pas à mémoriser, comme un tableau de données à lire.

Détail de mise en forme dans [BRAINER-DESIGN.md](BRAINER-DESIGN.md), avec le défaut de la version 1
qui fait aujourd'hui l'inverse sur les fiches de langue.