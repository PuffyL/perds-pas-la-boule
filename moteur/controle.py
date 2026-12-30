"""Contrôle qualité avant publication. Sort en erreur (code 1) si un point bloque.

  python moteur/controle.py <id>           contrôle sortie/<id>/<id>.mp4
"""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np
import soundfile as sf

sys.path.insert(0, str(Path(__file__).parent))
from chaines import chaine_de
from voix import RACINE, aligner, charger_oreille, decouper, ecouter


def lancer(*a):
    return subprocess.run(a, capture_output=True, text=True)


def main(id_):
    mp4 = RACINE / "sortie" / id_ / f"{id_}.mp4"
    ch = chaine_de(id_); ep = json.loads((ch["episodes"] / id_ / "episode.json").read_text("utf-8"))
    T = json.loads((RACINE / "public" / "episodes" / id_ / "timing.json").read_text("utf-8"))
    bloque, note = [], []

    p = json.loads(lancer("ffprobe", "-v", "error", "-print_format", "json", "-show_streams", "-show_format", str(mp4)).stdout)
    v = next(s for s in p["streams"] if s["codec_type"] == "video")
    a = next((s for s in p["streams"] if s["codec_type"] == "audio"), None)
    duree, poids = float(p["format"]["duration"]), int(p["format"]["size"]) / 1e6
    if (v["width"], v["height"]) != (1080, 1920): bloque.append(f"format {v['width']}x{v['height']} au lieu de 1080x1920")
    if v["codec_name"] != "h264" or v["pix_fmt"] not in ("yuv420p", "yuvj420p"): bloque.append(f"codec {v['codec_name']} {v['pix_fmt']}")
    if v["r_frame_rate"] != "30/1": bloque.append(f"cadence {v['r_frame_rate']}")
    if not a: bloque.append("pas de son")
    court, long = (61, 100) if ep.get("serie") else (20, 45)  # la série : une minute au moins, c'est la règle de Léo
    if not ch["premiere"]: court, long = (3, 100) if ep.get("essai") else ch.get("duree", (61, 100))
    if T.get("brouillon"): (note if ep.get("essai") else bloque).append("voix provisoires : à refaire avant de publier")
    if not court <= duree <= long: bloque.append(f"durée {duree:.1f} s hors de {court} à {long} s")
    if poids > 95: bloque.append(f"poids {poids:.0f} Mo (GitHub refuse au-delà de 100 Mo)")

    e = lancer("ffmpeg", "-hide_banner", "-i", str(mp4), "-vf", "blackdetect=d=0.4:pix_th=0.05,freezedetect=n=0.0006:d=1.6", "-af", "ebur128=peak=true", "-f", "null", "-").stderr
    if "black_start" in e: bloque.append("écran noir détecté : " + re.search(r"black_start:\S+ black_end:\S+", e).group(0))
    for m in re.finditer(r"freeze_start: ([\d.]+)[\s\S]*?freeze_duration: ([\d.]+)", e): note.append(f"image figée {float(m.group(2)):.1f} s à partir de {float(m.group(1)):.1f} s")
    lufs = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", e)[-1]); pic = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", e)[-1])
    if not -17 <= lufs <= -11: bloque.append(f"volume {lufs} LUFS (attendu autour de -14)")
    if pic > -0.3: bloque.append(f"son saturé ({pic} dB)")

    # la voix reste-t-elle compréhensible par-dessus la musique ?
    wav = RACINE / "sortie" / id_ / "controle.wav"
    lancer("ffmpeg", "-y", "-loglevel", "error", "-i", str(mp4), "-ac", "1", "-ar", "44100", str(wav))
    x, sr = sf.read(wav, dtype="float32"); wav.unlink(); oreille = charger_oreille(); scores = []
    for L in ep["lignes"]:
        if "silence" in L: continue
        l = T["lignes"][L["id"]]; y = x[int(max(0, l["d"] - .02) * sr):int((l["f"] + .05) * sr)]
        texte, jetons = ecouter(oreille, y, sr); _, s = aligner(decouper(L["dit"]), jetons, len(y) / sr); scores.append(s)
        if s < 0.6: note.append(f"ligne « {L['id']} » mal comprise dans le mix ({s:.2f}) : {texte}")
    moy = float(np.mean(scores))
    if moy < 0.72: bloque.append(f"voix peu compréhensible dans le mix (accord moyen {moy:.2f})")

    print(json.dumps({"id": id_, "ok": not bloque, "duree": round(duree, 1), "poids_mo": round(poids, 1), "lufs": lufs, "pic_db": pic, "voix_comprise": round(moy, 2), "bloquant": bloque, "a_verifier": note}, ensure_ascii=False, indent=1))
    return 1 if bloque else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1]))
