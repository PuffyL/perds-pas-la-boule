"""Voix off : lit episode.json, fabrique voix.wav et timing.json (calage au mot près).

Dans episode.json, une ligne s'écrit :
  {"id": "accroche", "dit": "Une minute a duré [61|soixante et une] secondes.", "pause": 0.25}
  [affiché|prononcé] : le sous-titre montre « 61 », la voix dit « soixante et une ».
  {"id": "rebours", "silence": 6.0} : un silence de 6 s (compte à rebours, plan muet).
"""
import json, re, sys, unicodedata
from pathlib import Path
import numpy as np
import sherpa_onnx as so
import soundfile as sf
from scipy.signal import resample_poly

RACINE = Path(__file__).resolve().parent.parent
MODELES = RACINE / "modeles"
VOIX = MODELES / "sherpa-onnx-supertonic-3-tts-int8-2026-05-11"
OREILLE = MODELES / "sherpa-onnx-streaming-zipformer-fr-kroko-2025-08-06"
FPS = 30


def charger_voix():
    m = so.OfflineTtsSupertonicModelConfig(
        duration_predictor=str(VOIX / "duration_predictor.int8.onnx"),
        text_encoder=str(VOIX / "text_encoder.int8.onnx"),
        vector_estimator=str(VOIX / "vector_estimator.int8.onnx"),
        vocoder=str(VOIX / "vocoder.int8.onnx"),
        tts_json=str(VOIX / "tts.json"),
        unicode_indexer=str(VOIX / "unicode_indexer.bin"),
        voice_style=str(VOIX / "voice.bin"),
    )
    return so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=m, num_threads=2)))


def charger_oreille():
    return so.OnlineRecognizer.from_transducer(
        tokens=str(OREILLE / "tokens.txt"), encoder=str(OREILLE / "encoder.onnx"),
        decoder=str(OREILLE / "decoder.onnx"), joiner=str(OREILLE / "joiner.onnx"),
        num_threads=2, sample_rate=16000, feature_dim=80,
        decoding_method="modified_beam_search", max_active_paths=8,
    )


def simplifier(t):
    t = unicodedata.normalize("NFD", t.lower().replace("œ", "oe").replace("’", "'"))
    return "".join(c for c in t if c.isalnum())


def decouper(dit):
    """Renvoie [(texte affiché, texte prononcé)], un élément par mot affiché."""
    morceaux = []
    for bloc in re.findall(r"\[[^\]]+\][^\s\[]*|[^\s\[]+", dit):
        m = re.match(r"\[([^|\]]+)\|([^\]]+)\](.*)", bloc)
        if m:
            morceaux.append((m.group(1) + m.group(3), m.group(2) + m.group(3)))
        elif re.fullmatch(r"[!?:;»«…,.]+", bloc) and morceaux:
            a, p = morceaux[-1]
            morceaux[-1] = (a + "\u00a0" + bloc, p + " " + bloc)
        else:
            morceaux.append((bloc, bloc))
    return morceaux


def enveloppe(x, sr):
    n = int(0.010 * sr)
    return np.sqrt(np.convolve(x ** 2, np.ones(n) / n, "same"))


def ecouter(oreille, x, sr):
    avant = 0.3
    y = np.concatenate([np.zeros(int(avant * sr)), x, np.zeros(int(2.0 * sr))])
    y = resample_poly(y, 16000, sr).astype(np.float32)
    st = oreille.create_stream()
    st.accept_waveform(16000, y)
    st.input_finished()
    while oreille.is_ready(st):
        oreille.decode_stream(st)
    r = oreille.get_result_all(st)
    return r.text, [(t, h - avant) for t, h in zip(r.tokens, r.timestamps)]


def aligner(mots, jetons, duree):
    """Aligne les lettres du script sur les lettres entendues, renvoie le début de chaque mot."""
    script, debut_mot = "", []
    for _, p in mots:
        debut_mot.append(len(script))
        script += simplifier(p)
    entendu, heures = "", []
    for k, (t, h) in enumerate(jetons):
        s = simplifier(t)
        suiv = jetons[k + 1][1] if k + 1 < len(jetons) else h + 0.12
        for i, c in enumerate(s):
            entendu += c
            heures.append(h + (min(suiv, h + 0.25) - h) * i / max(1, len(s)))
    n, m = len(script), len(entendu)
    if m == 0:
        return [duree * d / max(1, n) for d in debut_mot], 0.0
    D = np.zeros((n + 1, m + 1), dtype=np.int32)
    D[:, 0], D[0, :] = np.arange(n + 1), np.arange(m + 1)
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            D[i, j] = min(D[i - 1, j] + 1, D[i, j - 1] + 1, D[i - 1, j - 1] + (script[i - 1] != entendu[j - 1]))
    paires, i, j = {}, n, m
    while i > 0 and j > 0:
        if D[i, j] == D[i - 1, j - 1] + (script[i - 1] != entendu[j - 1]):
            paires[i - 1] = heures[j - 1]
            i, j = i - 1, j - 1
        elif D[i, j] == D[i - 1, j] + 1:
            i -= 1
        else:
            j -= 1
    connus = sorted(paires)
    pos = np.interp(np.arange(n), connus, [paires[k] for k in connus])
    ressemblance = 1 - D[n, m] / max(n, m)
    return [float(pos[min(d, n - 1)]) for d in debut_mot], float(ressemblance)


def caler(debuts, x, sr):
    """Corrige le retard de la reconnaissance : recale les mots qui suivent un silence sur l'attaque réelle."""
    env = enveloppe(x, sr)
    seuil = max(0.012, 0.06 * float(np.percentile(env, 95)))
    parle = env > seuil
    attaques = [0.0]
    i, n = 0, len(x)
    while i < n:
        if not parle[i]:
            j = i
            while j < n and not parle[j]:
                j += 1
            if (j - i) / sr > 0.09 and j < n and i > 0:
                attaques.append(j / sr)
            i = j
        else:
            i += 1
    retard = 0.14
    out = [max(0.0, d - retard) for d in debuts]
    out[0] = 0.0
    for a in attaques[1:]:
        k = int(np.argmin([abs(o + 0.02 - a) for o in out]))
        if k > 0 and abs(out[k] - a) < 0.28:
            out[k] = a
    for k in range(1, len(out)):
        out[k] = max(out[k], out[k - 1] + 0.05)
    return out


def main(dossier):
    dossier = Path(dossier)
    ep = json.loads((dossier / "episode.json").read_text("utf-8"))
    sortie = RACINE / "public" / "episodes" / ep["id"]
    sortie.mkdir(parents=True, exist_ok=True)
    v = ep.get("voix", {})
    tts, oreille = charger_voix(), charger_oreille()
    sr = tts.sample_rate
    piste, t = [np.zeros(int(ep.get("debut", 0.10) * sr), np.float32)], ep.get("debut", 0.10)
    lignes, mots_out, alertes = {}, [], []
    for L in ep["lignes"]:
        if "silence" in L:
            lignes[L["id"]] = {"d": round(t, 3), "f": round(t + L["silence"], 3)}
            piste.append(np.zeros(int(L["silence"] * sr), np.float32))
            t += L["silence"]
            continue
        mots = decouper(L["dit"])
        phrase = " ".join(p for _, p in mots)
        meilleur = None
        for essai in range(3):
            g = so.GenerationConfig()
            g.sid = v.get("sid", 3)
            g.speed = L.get("vitesse", v.get("vitesse", 1.08)) * (1 - 0.02 * essai)
            g.num_steps = v.get("etapes", 16)
            g.extra = {"lang": "fr"}
            x = np.array(tts.generate(phrase, g).samples, dtype=np.float32)
            env = enveloppe(x, sr)
            on = np.where(env > 0.015)[0]
            x = x[max(0, on[0] - int(0.02 * sr)): min(len(x), on[-1] + int(0.05 * sr))]
            texte, jetons = ecouter(oreille, x, sr)
            debuts, score = aligner(mots, jetons, len(x) / sr)
            if meilleur is None or score > meilleur[0]:
                meilleur = (score, x, texte, debuts)
            if score >= 0.82:
                break
        score, x, texte, debuts = meilleur
        x = x / (np.abs(x).max() + 1e-6) * 0.82
        k = int(0.006 * sr)
        x[:k] *= np.linspace(0, 1, k)
        x[-k:] *= np.linspace(1, 0, k)
        debuts = caler(debuts, x, sr)
        duree = len(x) / sr
        if score < 0.70:
            alertes.append({"ligne": L["id"], "attendu": phrase, "entendu": texte, "score": round(score, 2)})
        lignes[L["id"]] = {"d": round(t, 3), "f": round(t + duree, 3)}
        for i, (aff, _) in enumerate(mots):
            fin = debuts[i + 1] if i + 1 < len(mots) else duree
            mots_out.append({"l": L["id"], "txt": aff, "d": round(t + debuts[i], 3), "f": round(t + fin, 3)})
        print(f"{L['id']:<14}{duree:5.2f} s  accord {score:.2f}  {texte}")
        pause = L.get("pause", 0.22)
        piste += [x, np.zeros(int(pause * sr), np.float32)]
        t += duree + pause
    fin = ep.get("fin", 0.6)
    piste.append(np.zeros(int(fin * sr), np.float32))
    audio = np.concatenate(piste)
    duree = int(np.ceil(len(audio) / sr * FPS)) / FPS
    sf.write(sortie / "voix.wav", audio, sr)
    timing = {"id": ep["id"], "duree": round(duree, 4), "lignes": lignes, "mots": mots_out, "alertes": alertes}
    (sortie / "timing.json").write_text(json.dumps(timing, ensure_ascii=False, indent=1), "utf-8")
    print(f"Durée totale : {duree:.2f} s, {len(mots_out)} mots, {len(alertes)} alerte(s)")
    for a in alertes:
        print("ALERTE prononciation :", a)


if __name__ == "__main__":
    main(sys.argv[1])
