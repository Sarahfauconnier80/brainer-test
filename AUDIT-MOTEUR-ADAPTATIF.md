# AUDIT — Moteur pédagogique adaptatif

Audit demandé par BRAINER-MOTEUR-ADAPTATIF.md, premier livrable. Destiné à ChatGPT et à Codex.
Réalisé le 14 décembre 2026 par Claude Code, sur `brainer-test`, branche `stardust`.

**Aucun code applicatif n'est modifié par ce lot**, à une exception documentée au point 0.
Aucun déploiement sur `main`. Aucune dépense. Aucune donnée supprimée.

## 0. Un incident à connaître avant de lire la suite

Le 14 décembre vers 21 h, j'ai remplacé `index.html` sur **les deux branches** de `brainer-test`
par une page de redirection vers le site de production, sans savoir que `stardust` était
l'environnement de travail de l'équipe. L'application de test n'a plus démarré sur cette branche
pendant environ une heure.

Rétabli sur autorisation explicite : `index.html` de `stardust` est de nouveau le fichier du
commit `48fc267`, 211 442 octets, empreinte de blob `3e56b764e193a4f5d3ae5f57a760a45b7b397b05`,
identique octet pour octet. La redirection reste sur `main` de `brainer-test` uniquement, pour que
les anciens raccourcis des enfants n'ouvrent pas une version périmée.

## 1. Périmètre et méthode

Lu et analysé : `index.html` (211 Ko), les 27 modules de `assets/*.js`, les 36 fiches de `data/`,
`sw.js`, et les cinq documents de référence. Comparé au dépôt `Sarahfauconnier80.github.io`,
branche `brainer-v2`, construite le même jour.

**Ce que cet audit ne contient pas**, et qu'il ne faut pas supposer acquis : aucune recette
navigateur n'a été exécutée sur `stardust` dans ce lot, aucun test sur appareil réel, aucune
mesure de performance, aucune vérification hors ligne. Les constats ci-dessous sont des lectures
de code et de données, avec chemins et numéros de ligne vérifiables. Les comportements observés en
exécution restent à confirmer par Codex.

## 2. Matrice existant / manquant

| Exigence BRAINER-MOTEUR-ADAPTATIF | État | Preuve |
|---|---|---|
| Répétition espacée | Existe, mais en quatre exemplaires incompatibles | voir §3 |
| Individualisée par enfant | Oui | profil par prénom, `CLE()` ligne 527 |
| Individualisée **par notion** | Non. L'espacement se calcule sur le chapitre entier | `delai(part)` ligne 830, `etat()` ligne 926 |
| Planning selon échéances | Oui | `urgenceDe()` ligne 1323, `quandInterro()` |
| Planning selon acquis | Partiel : l'acquis sert à trier, pas à programmer | `prioriteQ()` ligne 844 |
| Cumulatif vs ponctuel archivable | Non. Tout chapitre remonte indéfiniment | aucune notion de nature dans `MAN.fiches` |
| Maîtrise par notion | Données captées, jamais exploitées | `majQ()` ligne 836, `majV()` ligne 850 |
| Distinguer autonome / aidé | Calculé puis **perdu** | `stardust-parcours.js` 149-150, variable locale |
| Rappel différé distinct | Non | aucun champ distinct |
| Erreurs récurrentes détectées | Non. Le niveau retombe à 0 sans mémoire du motif | `f.q[qi]=bon?min(4,v+1):0` |
| Flashcards | Oui | `stardust-flash-langues.js` |
| Textes à trous | Oui, 90 questions | type `trou` |
| Associations | Oui, 59 questions | type `assoc` |
| Schémas à compléter | Oui, pilote respiration uniquement | `stardust-parcours.js` 196 |
| Questions ouvertes | Non évaluées, conformément aux directives | — |
| Examens blancs adaptés au niveau | Non | sélection non adaptative |
| Indices progressifs | Oui | `stardust-parcours.js` 169-174 |
| Lecture vocale | Oui | `stardust-audio.js` |
| Micro-sessions, pause, reprise | Oui | `learning-b.js`, brouillons de quiz |
| PAP individuels | Non. Taille de texte globale, pas de profil d'aménagement | `--ech`, `changerEch()` ligne 1112 |
| Aucune perte de points sur erreur | Respecté | aucun décrément dans `majQ`/`majV` |
| STARDUST, FLOW, Ma Bulle, jeux, 3 parties | Présents et à préserver | `stardust-games.js` 1-28 |

**Banque d'exercices réelle** : 36 fiches, **654 questions**, 730 entrées de vocabulaire et de
lexique. Répartition : 379 QCM, 124 vrai-faux, 90 textes à trous, 59 associations, 2 choix
multiples. C'est un actif important : il ne doit pas être reconstruit, seulement ré-identifié.

## 3. Quatre moteurs de répétition espacée, quatre mémoires

| Fichier | Échelle | Clé de stockage | Porte sur |
|---|---|---|---|
| `index.html` ligne 830 | 14 / 7 / 3 / 1 jours | `p.fiches[id].date` | le chapitre entier |
| `assets/stardust-flash-langues.js` ligne 39 | 1 / 3 / 7 / 15 jours | `p.sdFlashLangues` | une question flash |
| brainer-v2 `app/plan.js` | 1 / 3 / 7 / 16 / 35 jours | `p.fiches[id].palier` | le chapitre |
| brainer-v2 `composants/voca-box.js` | 0 / 1 / 3 / 7 / 16 / 35 jours | `p.voca` | un mot |

Le premier fonctionne à l'envers des trois autres : il **part** de 14 jours quand le score est bon
et descend à 1 jour quand il est mauvais, sans notion de palier qui monte. Un enfant qui réussit
trois fois de suite n'espace donc jamais au-delà de 14 jours, et un enfant qui échoue reste bloqué
à 1 jour sans progression possible.

Conséquence observée par l'utilisatrice le 14 décembre : la digestion et les mélanges, évalués
trois semaines plus tôt, remontaient dans le plan du jour à côté des devoirs du lendemain.
Cause racine : `etat()` ne connaît que la date du dernier passage et le score, jamais la nature du
chapitre ni la date d'évaluation passée.

## 4. La maîtrise : captée, puis jetée

Trois informations de valeur sont produites et perdues.

1. **Le niveau par question**, 0 à 4, remis à zéro à chaque erreur (`majQ`). Il ne sert qu'à
   ordonner les questions dans un tirage, jamais à décider quand revoir.
2. **Le niveau par mot de vocabulaire**, même mécanique (`majV`).
3. **Réussi en autonomie / réussi avec aide**, calculé à chaque exercice guidé et affiché à
   l'enfant (`stardust-parcours.js` ligne 149), puis **perdu** : `etat.aide` est une variable
   locale de la boucle de rendu, jamais écrite dans le profil.

La seule maîtrise persistée est un pourcentage par chapitre, et le seuil d'« acquis » est codé en
dur à 80 % sur le dernier test (`statsDe()`, ligne 667).

## 5. Le point bloquant : il n'existe pas d'identifiant de notion

Une question est repérée par l'identifiant de la fiche plus **son index dans le tableau** :
`f.q[qi]`. Un mot de vocabulaire est repéré par sa chaîne de caractères.

Conséquences, à traiter avant toute migration :

- Insérer une question au milieu d'un QCM décale tous les index et **efface silencieusement** la
  maîtrise acquise sur les suivantes.
- Corriger une faute de frappe dans un mot de vocabulaire crée un mot neuf et perd son historique.
- Deux dépôts, deux préfixes de stockage : `classeur5e:` en production, `brainertest:` sur TEST
  (`statsDe()` ligne 657). Un enfant a donc deux profils disjoints selon l'adresse ouverte.

C'est la cause racine de l'exigence « identifiants permanents par notion, question et mot ».

## 6. Architecture proposée

Six briques séparées, chacune remplaçable sans toucher aux autres.

1. **Référentiel de notions.** Un identifiant stable, écrit à la main dans la fiche, jamais
   dérivé d'un index : `esp.hay.affirmatif`, `geo.urbanisation.definition`. Une question et un mot
   déclarent la ou les notions qu'ils travaillent. C'est le seul changement de format de données
   demandé aux fiches existantes, et il peut se faire fiche par fiche.
2. **Historique par profil.** Un enregistrement par couple enfant/notion : date de la dernière
   rencontre, palier, nombre de réussites autonomes, nombre de réussites aidées, nombre d'échecs,
   dernier format rencontré. Stocké à côté de `p.fiches`, jamais à sa place.
3. **Moteur de maîtrise.** Une fonction pure : historique d'une notion en entrée, état en sortie
   (jamais vue, fragile, en cours, solide). Paramètres dans un seul fichier de configuration,
   pour que ChatGPT puisse les arbitrer sans relire du code.
4. **Planificateur.** Une fonction pure : l'ensemble des notions, les échéances, la date du jour
   en entrée, trois listes en sortie (à préparer, à entretenir, archivé). Il lit la maîtrise ; il
   n'écrit rien.
5. **Banque d'exercices.** Les 654 questions existantes, indexées par notion et par format, avec
   leurs identifiants historiques conservés. Le planificateur demande « trois questions sur
   `esp.hay.affirmatif`, formats variés », la banque répond.
6. **Adaptateur de stockage.** Une seule porte de lecture et d'écriture du profil, pour que la
   synchronisation distante soit un second adaptateur et non une réécriture.

L'interface ne touche à aucune de ces briques : elle appelle le planificateur et affiche.

## 7. Ce qui est récupérable de brainer-v2

Construit le 14 décembre sur `Sarahfauconnier80.github.io`, branche `brainer-v2`. L'arbitrage du
14 décembre fait de `brainer-test/stardust` l'environnement unique : ces modules sont donc à
**déplacer** ici, pas à maintenir en parallèle.

| Module v2 | Intérêt | Réserve |
|---|---|---|
| 22 composants pédagogiques, un fichier chacun | Reprend la direction artistique mobile validée | À confronter à la charte STARDUST de `BRAINER-DESIGN.md` |
| `composants/registre.js` | Contrat de composant : `nom`, `rendre`, `brancher` | Aucune |
| Fiche = liste de blocs typés, pages écrites à la main | Supprime la pagination calculée et le contenu tronqué | Demande une réécriture du format des 36 fiches |
| `app/priorites.js` | Cumulatif / ponctuel, archivage, fonction d'audit d'incohérences | Les mots-clés de classement sont heuristiques, à remplacer par un champ explicite |
| `app/plan.js` | Trois listes : à préparer, à entretenir, archives | Son échelle est l'une des quatre à unifier |
| `app/profil.js` | Lit et écrit les clés historiques sans rien perdre | Préfixe à réconcilier entre les deux dépôts |
| `app/sync.js` | Adaptateur de stockage, export et import manuels | Aucun transport distant |
| `composants/audio.js` | N'affiche le bouton d'écoute en langue que si une vraie voix existe | Aucune |
| `composants/voca-box.js` | Boîtes de Leitner, traduction masquée | Son échelle est l'une des quatre à unifier |
| Surlignage `==Stabilo==` dans les données | Rend le surlignage éditable par un non-développeur | Aucune |

Point d'attention : en version 1, le rendu à deux colonnes met **la traduction française en gras**
et le mot étranger en gris. C'est l'inverse de ce qu'il faut. Corrigé par conception dans le
composant `vocabulaire` de v2.

## 8. Risques de migration

| Risque | Gravité | Parade proposée |
|---|---|---|
| Perte de maîtrise au ré-identifiage des questions | Élevée | Écrire les identifiants de notion **à côté** des index actuels, garder les deux six mois, ne jamais réécrire `p.fiches` |
| Deux préfixes de stockage, deux profils par enfant | Élevée | **Parade révisée le 14 décembre, voir §13** : la fusion automatique par maximum des compteurs est écartée par arbitrage |
| Réécriture du format des 36 fiches | Moyenne | Fiche par fiche, avec un lecteur qui accepte les deux formats pendant la transition |
| Écrasement d'un travail concurrent entre agents | Moyenne | Un seul dépôt, une seule branche, et ne pas modifier `index.html` et les modules du moteur dans le même lot |
| Régression sur les récompenses | Élevée | Ne toucher à aucun compteur dans les lots moteur ; tests de non-régression sur étoiles, flammes, jetons, 3 parties |

**Réversibilité.** Chaque lot doit être annulable par un seul `git revert`, ce qui interdit de
mélanger une migration de données et un changement d'interface dans un même commit.

## 9. Lots prioritaires proposés

1. **Référentiel de notions** sur les langues uniquement : écrire les identifiants dans les fiches
   d'anglais et d'espagnol, sans toucher au moteur. Aucun effet visible, aucun risque.
2. **Historique par notion** : écrire les nouveaux enregistrements en parallèle de l'existant.
   Toujours aucun effet visible.
3. **Moteur de maîtrise et planificateur unifiés**, qui remplacent les quatre échelles. Premier
   lot à effet visible, donc premier lot à recette complète.
4. **Plan du jour en trois listes**, avec archivage des chapitres ponctuels évalués.
5. **Banque d'exercices indexée par notion**, sélection variée par format.
6. Interface, seulement ensuite, et seulement sur maquettes validées.

Les langues d'abord, conformément à l'arbitrage, et parce qu'elles sont cumulatives : c'est là que
l'espacement a le plus de valeur et le moins de risque.

## 10. Critères de recette

Aucun lot n'est réputé fait sans ces vérifications, exécutées et documentées :

- Un profil fictif par cas : enfant neuf, enfant avec historique long, enfant avec échéance
  dépassée, enfant avec chapitre archivé.
- Étoiles, flammes, badges, rangs, jetons et solde de parties identiques avant et après migration.
- Une erreur ne retire jamais de points.
- Pause et reprise d'un test : la sélection en cours, le droit au jeton et les corrections
  survivent à une fermeture complète du navigateur.
- Hors ligne : ouverture, révision et test sans réseau, puis synchronisation au retour.
- Une question insérée au milieu d'un QCM ne modifie aucune maîtrise acquise.
- Un chapitre ponctuel dont l'évaluation est passée n'apparaît plus dans « à préparer », et reste
  consultable dans les archives.
- Un chapitre cumulatif reste proposé après son évaluation.
- Taille de texte, lecture vocale et contrastes vérifiés à 390 px et à 320 px.

## 11. Questions à arbitrer avant développement

> **Mise à jour du 14 décembre.** ChatGPT a tranché les questions 1, 2, 3, 5 et 7, et
> partiellement la 6. Le §13 porte les décisions. Les questions ci-dessous restent affichées
> telles qu'elles ont été posées, pour que la trace soit lisible.

1. **Paramètres de maîtrise.** Combien de réussites autonomes consécutives pour considérer une
   notion solide ? Proposition : trois, dont une après au moins sept jours. À valider.
2. **Échelle unique d'espacement.** Proposition : 1, 3, 7, 16, 35 jours, palier qui monte à chaque
   réussite autonome, qui redescend d'un seul cran à l'échec et non à zéro. À valider.
3. **Réussite aidée.** Proposition : elle maintient le palier sans le faire monter. À valider.
4. **Préfixe de stockage cible** entre `classeur5e:` et `brainertest:`, et règle de fusion.
5. **Format des fiches** : adopte-t-on la liste de blocs typés de v2 pour les 36 fiches, et selon
   quel calendrier ?
6. **PAP individuels** : quels aménagements sont paramétrables par enfant, et où sont-ils stockés
   sachant qu'aucune donnée de mineur ne doit se trouver dans le dépôt public ?
7. **Seuil d'acquis** actuellement codé en dur à 80 % : le conserve-t-on, et par notion ou par
   chapitre ?

## 12. Ce qui n'a pas été fait dans ce lot

Aucune recette navigateur, aucun test sur appareil, aucune modification du moteur, aucune
migration de données, aucun développement d'interface, aucun déploiement. Le rapport attend la
revue de ChatGPT et de Codex avant tout développement du moteur.

## 13. Arbitrages rendus le 14 décembre et ce qu'ils changent

Décisions transmises par ChatGPT. Elles prévalent sur les propositions des §6 à §11.

| Question du §11 | Décision |
|---|---|
| 1. Maîtrise | Trois réussites **autonomes sur des exercices variés**, dont une différée d'au moins sept jours. Le « sur des exercices variés » est un ajout : la banque devra garantir la variété de format, pas seulement la répétition. |
| 2. Échelle | 1, 3, 7, 16, 35 jours. Retenue. |
| 3. Réussite aidée | Valorisée, sans augmentation du palier. **Dépendance** : impossible tant que l'indicateur autonome/aidé n'est pas persisté (§4). |
| 5. Format des fiches | Adoption **progressive** des blocs pédagogiques de Brainer V2, pas de bascule en une fois. |
| 6. PAP | Paramétrage individuel confirmé. **Reste ouvert** : où sont stockés ces paramètres, sachant qu'aucune donnée de mineur ne doit figurer dans le dépôt public. |
| 7. Seuil de 80 % | Conservé comme indicateur de résultat, et non comme preuve de maîtrise durable. |
| Erreur | Une erreur ne remet pas systématiquement la maîtrise à zéro. Annule la remise à zéro actuelle de `majQ` et `majV`. |

### Ce que ces arbitrages changent dans l'audit

**La parade de migration du §8 est écartée.** « Aucune fusion automatique des profils par maximum
des compteurs. » La question n'est donc plus comment fusionner, mais **comment vérifier et traiter
l'isolation** entre les deux adresses. Trois options restent ouvertes et doivent être arbitrées
avant toute migration :

1. Déclarer une adresse autoritaire et conserver l'autre en archive consultable.
2. Présenter les deux profils à l'enfant et le laisser choisir, une fois, explicitement.
3. Ne rien fusionner et repartir du profil de production, en gardant l'autre en sauvegarde.

**Une exigence nouvelle, absente de l'audit initial** : « Sauvegarde et migration réversible des
données locales, indépendamment de Git. » Conséquence concrète à ne pas sous-estimer : les profils
vivent dans le `localStorage` des téléphones des enfants. Git ne les sauvegarde pas et ne peut pas
les restaurer. Une sauvegarde réelle suppose donc soit une action d'export sur **chaque appareil**,
soit un bouton d'export dans l'application, à construire **avant** la première migration. C'est la
seule tâche du chantier qui ne soit pas purement logicielle.

### Question ouverte que l'audit n'avait pas posée

Quelle branche GitHub Pages publie-t-elle pour `brainer-test` ? Une redirection a été déposée sur
`main` le 14 décembre. Si Pages publie `main`, l'application de test n'est pas accessible malgré la
restauration de `stardust`, qui ne porte que sur le contenu du dépôt. À vérifier en premier, avant
toute recette fonctionnelle. L'API Pages n'est pas accessible depuis l'environnement de Claude Code.
