"""Contrôle des identifiants et de l'intégrité de la cartographie 5e."""
import json
import re
from collections import Counter
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent
REFERENCE = json.loads((ROOT / "5e-2026-2027.json").read_text())
MANIFESTE = json.loads((ROOT.parent / "data/manifest.json").read_text())
CHAPITRES = {fiche["id"]: fiche for fiche in MANIFESTE["fiches"]}


def exiger(condition, message):
    if not condition:
        raise ValueError(message)


def verifier():
    identifiants = set()
    chapitres_couverts = set()
    bilan = Counter()
    for source in REFERENCE["sources"].values():
        domaine = urlparse(source["url"])
        exiger(domaine.scheme == "https" and domaine.hostname in {
            "www.education.gouv.fr", "eduscol.education.gouv.fr"
        }, f"Source hors registre institutionnel : {source['url']}")

    for notion in REFERENCE["notions"]:
        identifiant = notion["id"]
        exiger(re.fullmatch(r"[a-z]+\.[a-z0-9-]+", identifiant), identifiant)
        exiger(identifiant not in identifiants, f"Identifiant dupliqué : {identifiant}")
        identifiants.add(identifiant)
        exiger(notion["matiere"] in REFERENCE["matieres"], identifiant)
        programme = notion["programme"]
        source = REFERENCE["sources"][programme["sourceCandidate"]]
        if source["consultation"] != "verifiee":
            exiger(notion["porteeReglementaire"] == "a_verifier", identifiant)
            exiger(notion["niveauPrescrit"] is None, identifiant)
            exiger(notion["validation"]["statut"] == "brouillon", identifiant)
        liens = notion["correspondances"]
        exiger(len({lien["chapitreId"] for lien in liens}) == len(liens), identifiant)
        for lien in liens:
            fid = lien["chapitreId"]
            exiger(fid in CHAPITRES, f"Chapitre introuvable : {fid}")
            preuve = lien["preuve"]
            exiger(preuve["fichier"] == f"data/{fid}.json", fid)
            exiger(preuve["titreChapitre"] == CHAPITRES[fid]["titre"], fid)
            chapitre = json.loads((ROOT.parent / preuve["fichier"]).read_text())
            sections = {section["titre"] for section in chapitre.get("cours", [])}
            exiger(set(preuve["sectionsCours"]) <= sections, fid)
            exiger(all(chapitre.get(cle) for cle in preuve["sectionsComplementaires"]), fid)
            exiger(lien["couvertureLocale"] in {"directe", "partielle"}, identifiant)
            chapitres_couverts.add(fid)
        qualite = "directe" if any(lien["couvertureLocale"] == "directe" for lien in liens) else (
            "partielle" if liens else "sans lien"
        )
        bilan[qualite] += 1
    exiger(chapitres_couverts == set(CHAPITRES), f"Chapitres sans correspondance : {set(CHAPITRES) - chapitres_couverts}")
    print(f"{len(identifiants)} entrées ; {len(chapitres_couverts)} chapitres correspondants ; {dict(bilan)}")


if __name__ == "__main__":
    verifier()
