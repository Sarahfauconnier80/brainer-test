# Recette automatisée (profils fictifs uniquement)

Lancer un serveur local à la racine qui contient `brainer-test/` :

    python3 -m http.server 8765 --bind 127.0.0.1

Puis, avec Playwright installé :

    node tools/recette/sauvegarde.js     # export, aperçu, choix de référence, annulation
    node tools/recette/recompenses.js    # étoiles, flammes, badges, jetons, limite de 3 parties

`BRAINER_URL` permet de viser une autre adresse. Les scripts vident le stockage
du navigateur de test : ne jamais les lancer sur un navigateur qui contient de vrais profils.

    node tools/recette/rentree.js       # échéances, fiches, tests, reprise, cache et ouvertures
    node tools/recette/geo-parcours.js   # parcours géographie et non-régression

BRAINER_SHOTS désigne un dossier existant pour les captures. Utiliser un contexte vierge avec service worker sur localhost.
