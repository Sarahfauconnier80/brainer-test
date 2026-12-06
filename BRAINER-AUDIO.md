# Brainer — architecture audio préenregistrée

Décisions validées le 6 décembre 2026. Ce document décrit l’architecture cible. Le lecteur, les enregistrements et le catalogue V1 restent à réaliser et à tester sur Brainer TEST.

## Contenus et voix

- **Ma bulle** — Les méditations et les exercices de lâcher-prise sont enregistrés avec la voix naturelle de Sarah. L’écoute est facultative, sans score, classement ni récompense. Les scripts et titres définitifs sont à valider.
- **Learning** — Une fiche peut proposer un MP3 pédagogique et sa transcription. Une voix synthétique dérivée de la voix de Sarah pourra être utilisée ultérieurement, avec son autorisation préalable et un périmètre d’usage documenté. La mention « Voix synthétique » figurera près du lecteur et dans les métadonnées. Une écoute utilise exclusivement un fichier préenregistré.
- Aucun abonnement ni intégration ElevenLabs pour la V1. La lecture audio native déjà disponible pour le texte reste un mécanisme distinct.

## Catalogue et ajout de contenu

Un manifeste versionné et des fichiers MP3 statiques suffisent. Le composant résout les entrées publiées par identifiant de rituel ou de chapitre. Le catalogue ne stocke aucune donnée de profil.

| Champ | Rôle |
| --- | --- |
| `id`, `revision` | Identifiant stable et version de l’édition audio |
| `usage`, `cible`, `ordre` | `rituel` ou `fiche`, identifiant existant si applicable, ordre d’affichage |
| `titre`, `langue`, `dureeSecondes` | Informations lisibles et contrôlées avant publication |
| `audioUrl`, `transcriptionUrl` | Fichiers statiques versionnés ; transcription accessible sans écouter |
| `voix` | `naturelle` ou `synthetique` ; crédit public et étiquette visible si synthétique |
| `statut` | `brouillon` ou `publie` ; seules les entrées publiées sont diffusées |

Le manifeste livré au navigateur contient exclusivement les entrées publiées. Préparer et relire le transcript, exporter le MP3, vérifier durée et volume, puis ajouter l’entrée au catalogue et publier les fichiers. Une nouvelle piste ou révision n’exige aucune modification du code applicatif. Une entrée invalide ou un fichier indisponible ne doit pas bloquer l’écran ni masquer une transcription disponible.

## Lecteur partagé

Utiliser un élément audio natif et des commandes accessibles au clavier, tactiles et lisibles par lecteur d’écran. Le lecteur expose lecture, pause, position, durée et déplacement dans la piste. L’écoute commence sur action explicite. Une seule piste joue à la fois ; le changement d’écran arrête la piste. La transcription est en HTML ou en texte accessible et recherchable. La progression du lecteur concerne uniquement le temps d’écoute et ne produit aucun score ni classement. Le lecteur s’insère dans les thèmes Ma bulle et Learning existants.

## Diffusion, cache et protection

- Exporter uniquement les MP3 finalisés, compressés selon les besoins de l’écoute vocale. Précharger les métadonnées au plus, puis télécharger le média à la demande. Prévoir des URL révisées à chaque modification pour éviter de servir un ancien enregistrement.
- Avec le service worker, mettre en cache le manifeste et les transcriptions, puis les MP3 complets à la demande dans un cache audio borné. Distinguer une réponse HTTP partielle (206) d’une copie complète. Servir les plages à partir d’un MP3 complet en cache lorsque possible. Vérifier la navigation dans la piste et annoncer quand un audio n’est pas disponible hors connexion. Prévoir un mécanisme de mise à jour et de retrait par révision.
- Conserver les masters, prises, autorisations, éventuel modèle vocal et éventuels identifiants de service dans un espace privé à accès restreint, hors du dépôt public et de son historique. Le navigateur ne reçoit que les fichiers finalisés approuvés pour diffusion, les transcriptions et les métadonnées publiables.
- Aucun point d’accès public ou embarqué ne permet de générer un audio avec la voix de Sarah. Prévoir une procédure de retrait du catalogue, de purge des caches maîtrisés et de désactivation du modèle privé le cas échéant. Les copies déjà téléchargées peuvent subsister chez leurs destinataires.

## Cinq NeuroRituels V1

Réserver `neurorituel-01` à `neurorituel-05`. Chaque entrée attend son titre, son script validé, son MP3 final enregistré avec la voix naturelle de Sarah et sa transcription. Le catalogue public reste vide jusqu’à la validation des contenus. La recette V1 couvre lecteur et clavier, écrans mobiles, cache et lecture hors connexion d’une piste disponible, retrait d’une version et absence de score.
