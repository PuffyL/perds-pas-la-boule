"""Les voix de la série (Qwen3-TTS, licence Apache 2.0). Chaque voix a été dessinée une fois à partir d'une description,
puis elle est reprise à l'identique : voix/<nom>.wav est son modèle, voix/<nom>.json le texte qu'elle y dit.

  python moteur/dire.py demandes.json dossier
demandes.json : [{"cle": "accroche", "voix": "boule", "texte": "...", "graine": 1}, ...]  ->  dossier/<cle>-<graine>.wav (24 kHz)
Se lance avec .venv-voix (voir installer.mjs). Compter 3 à 5 s de calcul par seconde de voix sur deux processeurs.
"""
import json, os, sys, time, warnings
from pathlib import Path
warnings.filterwarnings("ignore"); os.environ.setdefault("TRANSFORMERS_VERBOSITY", "error")
import soundfile as sf
import torch
from qwen_tts import Qwen3TTSModel

RACINE = Path(__file__).resolve().parent.parent
MODELE = os.environ.get("MODELE_VOIX", "Qwen/Qwen3-TTS-12Hz-1.7B-Base")
PAR_LOT = 6


def main(demandes, dossier):
    demandes = json.loads(Path(demandes).read_text("utf-8")); dossier = Path(dossier); dossier.mkdir(parents=True, exist_ok=True)
    torch.set_num_threads(os.cpu_count() or 2)
    t0 = time.time(); m = Qwen3TTSModel.from_pretrained(MODELE, device_map="cpu", dtype=torch.bfloat16); empreintes = {}
    print(f"Voix chargées en {time.time() - t0:.0f} s", flush=True)
    for v in sorted({d["voix"] for d in demandes}):
        ref = json.loads((RACINE / "voix" / f"{v}.json").read_text("utf-8"))
        empreintes[v] = m.create_voice_clone_prompt(ref_audio=str(RACINE / "voix" / f"{v}.wav"), ref_text=ref["texte"])
    demandes.sort(key=lambda d: (d["graine"], len(d["texte"])))
    for i in range(0, len(demandes), PAR_LOT):
        lot = demandes[i:i + PAR_LOT]; t = time.time(); torch.manual_seed(lot[0]["graine"] * 100 + i)
        w, sr = m.generate_voice_clone(text=[d["texte"] for d in lot], language=["French"] * len(lot), voice_clone_prompt=[e for d in lot for e in empreintes[d["voix"]]])
        for d, x in zip(lot, w): sf.write(dossier / f"{d['cle']}-{d['graine']}.wav", x, sr)
        s = sum(len(x) for x in w) / sr; print(f"{len(lot)} phrases, {s:.1f} s de voix en {time.time() - t:.0f} s", flush=True)


if __name__ == "__main__":
    main(*sys.argv[1:3])
