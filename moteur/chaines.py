"""À quelle chaîne appartient un épisode ? Le préfixe de son identifiant le dit : « cq-h1e01 » est à la chaîne dont le préfixe est « cq ».

Sans préfixe connu, c'est « Perds pas la boule », rangée à la racine (episodes/, voix/, moteur/roles.json).
Les autres vivent chacune dans chaines/<nom>/ : chaine.json, voix/, kit/, episodes/. Voir docs/chaines.md. Le jumeau de ce fichier pour Node : chaines.mjs.
"""
import json
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent


def premiere():
    return {"nom": "perds-pas-la-boule", "episodes": RACINE / "episodes", "voix": RACINE / "voix", "premiere": True,
            "roles": json.loads((RACINE / "moteur" / "roles.json").read_text("utf-8"))}


def lire(nom):
    d = RACINE / "chaines" / nom; c = json.loads((d / "chaine.json").read_text("utf-8"))
    return {**c, "nom": nom, "dossier": d, "episodes": d / "episodes", "voix": d / "voix", "premiere": False}


def chaine_de(id_):
    for f in sorted((RACINE / "chaines").glob("*/chaine.json")):
        c = lire(f.parent.name)
        if id_.startswith(c["prefixe"] + "-"): return c
    return premiere()
