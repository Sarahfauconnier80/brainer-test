#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Controle de completude des fiches de Brainer.

A lancer avant chaque mise en ligne :  python3 tools/verifier-fiches.py

Une fiche sans lecon ne doit plus jamais partir en ligne. Ce script verifie
le minimum que chaque fiche doit porter, puis la coherence du QCM.
"""
import json, os, re, sys, unicodedata

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(RACINE, 'data')

MIN_QCM = 10          # une interro qui vaut le coup
MAX_MOTS_DEF = 15     # regle de l'application : jamais plus de quinze mots
CONSIGNE = re.compile(
    r"^\s*(pour\s+(le\s+)?(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|demain)"
    r"|devoir|travail\s+a\s+faire|a\s+faire\s+pour)\b", re.I)
EXERCICE = re.compile(r"(exercice|ex\.)\s*\d|p\.\s*\d|page\s*\d|manuel|workbook|cahier", re.I)


def sansaccent(t):
    return ''.join(c for c in unicodedata.normalize('NFD', t)
                   if unicodedata.category(c) != 'Mn')


def consigne(t):
    t = sansaccent(t or '')
    return bool(CONSIGNE.match(t) or EXERCICE.search(t))


def texte(v):
    return re.sub(r'<[^>]+>', '', str(v))


def mots(v):
    # deux phrases courtes valent mieux qu'une longue : on mesure la ligne
    # la plus longue, pas le bloc entier.
    lignes = re.split(r'<br\s*/?>', str(v))
    return max(len(texte(l).split()) for l in lignes) if lignes else 0


def parties_lecon(d):
    return [p for p in d.get('cours', []) if not consigne(p.get('titre', ''))]


def controler(id_, d):
    erreurs, alertes = [], []

    # 1. de quoi reviser
    reperes = d.get('reperes', [])
    lexique = d.get('lexique', [])
    vocab = d.get('vocab', [])
    lecon = parties_lecon(d)
    # certaines fiches portent leur lecon dans un bloc « learning » (vue guidee)
    notions = (d.get('learning') or {}).get('notions', [])
    if not (reperes or lexique or vocab or lecon or notions):
        erreurs.append("aucune lecon : ni reperes, ni lexique, ni vocabulaire, ni cours")
    elif not lecon and not reperes and not notions:
        alertes.append("pas de partie de cours ni de repere, seulement du vocabulaire")

    # 2. l'essentiel n'est pas une consigne de devoirs
    ess = texte(d.get('essentiel', '')).strip()
    if not ess:
        (alertes if d.get('vocabBox') else erreurs).append("pas de phrase « l'essentiel »")
    elif consigne(ess):
        erreurs.append("« l'essentiel » est une consigne de devoirs : %r" % ess[:60])

    # 3. un QCM qui tient la route
    qcm = d.get('qcm', [])
    # une fiche sans QCM est normale : l'application fabrique elle-meme des
    # questions a partir du cours. En revanche un QCM commence et laisse a
    # trois questions, c'est une fiche oubliee en route.
    if qcm and len(qcm) < MIN_QCM:
        erreurs.append("QCM commence mais laisse a %d questions (minimum %d, ou aucune)" % (len(qcm), MIN_QCM))
    for n, q in enumerate(qcm, 1):
        t = q.get('t', 'qcm')
        if not q.get('e'):
            alertes.append("question %d : pas d'explication" % n)
        if t in ('qcm', 'vf'):
            o = q.get('o', ['Vrai', 'Faux'] if t == 'vf' else [])
            r = q.get('r')
            if not isinstance(r, int) or r < 0 or r >= len(o):
                erreurs.append("question %d : bonne reponse hors des choix" % n)
            if len(set(map(str, o))) != len(o):
                erreurs.append("question %d : deux choix identiques" % n)
        if t == 'trou':
            # parts melange des morceaux de phrase et des numeros de trou,
            # chaque numero renvoie a une entree de sel.
            sel = q.get('sel', [])
            trous = sorted(x for x in q.get('parts', []) if isinstance(x, int))
            if trous != list(range(len(sel))):
                erreurs.append("question %d : trous et listes de choix desynchronises" % n)
            for k, sl in enumerate(sel):
                o = sl.get('o', [])
                if not isinstance(sl.get('r'), int) or not (0 <= sl['r'] < len(o)):
                    erreurs.append("question %d, trou %d : bonne reponse hors des choix" % (n, k + 1))
                if len(set(map(str, o))) != len(o):
                    erreurs.append("question %d, trou %d : deux choix identiques" % (n, k + 1))

    # 4. la regle des phrases courtes
    for cle in ('lexique',):
        for e in d.get(cle, []):
            if len(e) > 1 and mots(e[1]) > MAX_MOTS_DEF:
                alertes.append("definition trop longue (%d mots) : %s" % (mots(e[1]), texte(e[0])[:30]))
    for m in d.get('memos', []):
        if isinstance(m, list) and len(m) > 1 and mots(m[1]) > MAX_MOTS_DEF:
            alertes.append("memo trop long (%d mots) : %s" % (mots(m[1]), texte(m[0])[:30]))

    # 5. le tiret cadratin est interdit
    if u'\u2014' in json.dumps(d, ensure_ascii=False):   # tiret cadratin
        erreurs.append("tiret cadratin dans la fiche")

    return erreurs, alertes


def controler_service_worker():
    """Le service worker garde une copie de l'application sur le telephone.

    Si on oublie de monter le numero de cache, les enfants continuent d'ouvrir
    l'ancienne version et la mise en ligne ne sert a rien. On verifie donc que
    chaque script de index.html figure dans sw.js avec le meme numero ?v=.
    """
    idx = open(os.path.join(RACINE, 'index.html'), encoding='utf-8').read()
    sw = open(os.path.join(RACINE, 'sw.js'), encoding='utf-8').read()
    manquants = [src for src in re.findall(r'<script src="(assets/[^"]+)"', idx)
                 if './' + src not in sw]
    for src in manquants:
        print("ERREUR  %-28s %s" % ('sw.js', "version perimee ou absente : " + src))
    return len(manquants)


def main():
    manifest = json.load(open(os.path.join(DATA, 'manifest.json'), encoding='utf-8'))
    fiches = manifest if isinstance(manifest, list) else manifest.get('fiches', manifest.get('chapitres', []))
    total_e = total_a = 0
    for meta in fiches:
        id_ = meta.get('id') if isinstance(meta, dict) else meta
        chemin = os.path.join(DATA, id_ + '.json')
        if not os.path.exists(chemin):
            print("MANQUE  %-28s fichier absent" % id_)
            total_e += 1
            continue
        d = json.load(open(chemin, encoding='utf-8'))
        e, a = controler(id_, d)
        total_e += len(e)
        total_a += len(a)
        for x in e:
            print("ERREUR  %-28s %s" % (id_, x))
        for x in a:
            print("a voir  %-28s %s" % (id_, x))
    total_e += controler_service_worker()
    print("\n%d fiches controlees, %d erreurs, %d points a voir" % (len(fiches), total_e, total_a))
    return 1 if total_e else 0


if __name__ == '__main__':
    sys.exit(main())
