# Référentiel Brainer — 5e, année scolaire 2026–2027

`5e-2026-2027.json` est une bibliothèque d’identifiants et une première cartographie. Les liens institutionnels viennent de la directive du dépôt. Le proxy Cloud a refusé la consultation de leurs domaines le 6 décembre 2026. La liste de travail reste **provisoire** et ne vaut pas relevé exhaustif du programme officiel. Le BO français et mathématiques du 5 mars 2026, cité dans la directive pour une entrée en vigueur en 5e à la rentrée 2026, doit être lu avec ses annexes avant de qualifier les notions ligne par ligne. La version applicable, le niveau prescrit et le repère exact restent à renseigner là où ils n’ont pas été vérifiés.

La 5e est le **niveau cible** de cet inventaire. Lors du rapprochement avec les textes, renseigner séparément la portée : prescription annuelle, attendu de cycle, repère annuel, choix de progression ou corpus de classe, transversal, facultatif. Un attendu de fin de cycle doit garder son niveau prescrit vide sauf mention officielle. Anglais et espagnol détaillent les contenus présents dans Brainer. Le socle « Langues vivantes » sert de point d’entrée pour les autres langues ; chaque langue nécessite ensuite sa propre annexe et le calendrier correspondant. Histoire des arts, EMI et EVARS sont à traiter comme des périmètres transversaux. Les options sont à ventiler par programme et selon l’offre des établissements.

## Lire les correspondances

- **Directe** — Un chapitre existant enseigne la notion au sens de son libellé de travail.
- **Partielle** — Le chapitre illustre une partie de la notion ou sert de support à la compétence.
- **Sans lien** — Aucun lien direct ou partiel identifié avec les 29 chapitres. L’étiquette reste soumise à la vérification du périmètre réglementaire.
- Un chapitre peut couvrir plusieurs notions ; une notion peut utiliser plusieurs chapitres. Les sections et champs indiqués sont des repères locaux pour la relecture. Le rapprochement ne valide ni le contenu factuel ni tous les exercices d’un chapitre.

[Inventaire par matière et par chapitre](COUVERTURE-5E.md)

## Contrat de données pour les futurs imports

Les identifiants de notion sont indépendants du libellé, de l’année et des profils. Une modification éditoriale conserve l’identifiant. Un changement de sens exige une nouvelle notion et une relation de succession. Les identifiants du manifeste restent inchangés. Un futur registre de productions pourra relier une notion et une version de contenu aux ressources Learning B : fiche, schéma, exercices, indices, corrections, rappel actif et consolidation. Chaque ressource indiquera son origine, sa licence, son versionnage et son statut de relecture, ainsi que le rôle du relecteur humain et la date réelle après validation.

L’import futur pourra proposer des correspondances à partir d’un extrait local du cours, de la matière, du niveau et de l’année. Une proposition référencera un ou plusieurs identifiants, avec les passages du cours qui les justifient et l’état **à confirmer** en cas d’ambiguïté. Exemples, vocabulaire, consignes et périmètre de l’enseignant constituent un complément distinct qui ne modifie ni le référentiel commun ni les acquis. Un sujet sans correspondance reste signalé. Aucune photo ni donnée personnelle n’entre dans cette bibliothèque partagée.

Avant validation : consigner URL exacte, version réglementaire et date d’effet, annexe et page ou section, date de consultation, puis distinguer publication de programme et mise à jour éditoriale. En cas de transition, établir l’application niveau par niveau. Un texte en projet alimente la veille. La contre-expertise technique et la relecture par un enseignant restent distinctes. Les activités Learning B et les profils ne lisent pas encore ces fichiers.

## Contrôle local

Exécuter `python3 referentiel/verifier.py` depuis la racine du dépôt. Sans dépendance ni service externe.

[Documents et annexes à vérifier par matière](SOURCES-A-VERIFIER.md). Le nouveau contrôle réseau a confirmé que les cinq URL officielles du registre ne sont pas consultables depuis l’environnement actuel. Les identifiants de notions et les 29 correspondances locales restent utilisables.
