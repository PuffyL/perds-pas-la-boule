"""Dessine les voix d'une chaîne à partir de leur description, une fois pour toutes.

  .venv/bin/python moteur/dessiner.py <chaine> [role ...] [--essais 3]
Pour chaque rôle de chaines/<chaine>/chaine.json sans fichier voix/<role>.wav : quelques essais, on garde celui qui se comprend le mieux.
Une voix qui existe déjà n'est jamais refaite : pour en changer, il faut d'abord supprimer son fichier. sortie/voix-<chaine>/ garde tous les essais.
"""
import json, os, subprocess, sys
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy.signal import resample_poly

sys.path.insert(0, str(Path(__file__).resolve().parent))
from chaines import RACINE, lire
from voix import charger_oreille, decouper, noter


def hauteur(x, sr):
    """La hauteur médiane de la voix, en hertz."""
    n, P = int(0.04 * sr), []
    for i in range(0, len(x) - 2 * n, n):
        y = x[i:i + 2 * n] - x[i:i + 2 * n].mean()
        if np.sqrt((y ** 2).mean()) < 0.03: continue
        a = np.correlate(y, y, "full")[2 * n - 1:]; bas = sr // 450; k = bas + int(a[bas:sr // 65].argmax())
        if a[k] > 0.5 * a[0]: P.append(sr / k)
    return float(np.median(P)) if P else 0.0


def ecart(description, hz):
    """De combien la voix sort de ce qu'on attend de la personne décrite : 0 si elle convient, un malus de 1 par 100 Hz sinon."""
    bas, haut = (75, 230 if "aiguë" in description else 180) if "homme" in description.lower() else (155, 270) if "Femme" in description else (75, 300)
    return 0.01 * max(0, bas - hz, hz - haut)


def main(nom, voulus, essais):
    ch = lire(nom); ch["voix"].mkdir(exist_ok=True); sortie = RACINE / "sortie" / f"voix-{nom}"; sortie.mkdir(parents=True, exist_ok=True)
    inconnus = set(voulus) - set(ch["roles"])
    if inconnus: raise SystemExit(f"Rôles inconnus : {inconnus}")
    a_faire = [q for q in (voulus or ch["roles"]) if not (ch["voix"] / f"{q}.wav").exists()]
    if not a_faire: print("Toutes les voix demandées existent déjà."); return
    demandes = [{"cle": q, "graine": g, "texte": ch["roles"][q]["modele"], "description": ch["roles"][q]["description"]} for q in a_faire for g in range(1, essais + 1)]
    demandes = [d for d in demandes if not (sortie / f"{d['cle']}-{d['graine']}.wav").exists()]
    if demandes:
        (sortie / "demandes.json").write_text(json.dumps(demandes, ensure_ascii=False), "utf-8")
        subprocess.run([str(RACINE / ".venv-voix" / "bin" / "python"), str(RACINE / "moteur" / "dire.py"), str(sortie / "demandes.json"), str(sortie)], check=True, env={**os.environ, "HF_HUB_DISABLE_XET": "1"})
    oreille = charger_oreille()
    for q in a_faire:
        r, notes = ch["roles"][q], []
        for g in range(1, essais + 1):
            x, sr = sf.read(sortie / f"{q}-{g}.wav", dtype="float32"); y = resample_poly(x, 441, sr // 100).astype(np.float32); y = y / (np.abs(y).max() + 1e-6) * 0.82
            n = noter(oreille, decouper(r["modele"]), y, 44100); hz = hauteur(x, sr); notes.append((n[0] - ecart(r["description"], hz), g, n[3], x, sr, hz))
        _, g, net, x, sr, hz = max(notes, key=lambda n: n[0])
        sf.write(ch["voix"] / f"{q}.wav", x, sr)
        (ch["voix"] / f"{q}.json").write_text(json.dumps({"texte": r["modele"], "description": r["description"]}, ensure_ascii=False, indent=1) + "\n", "utf-8")
        print(f"{q:<14} essai {g} gardé, {len(x) / sr:.1f} s, accord {net:.2f}, {hz:.0f} Hz" + ("  À RÉÉCOUTER" if net < 0.9 or ecart(r["description"], hz) else ""))


if __name__ == "__main__":
    a = sys.argv[1:]; n = 3
    if "--essais" in a: k = a.index("--essais"); n = int(a[k + 1]); del a[k:k + 2]
    main(a[0], a[1:], n)
