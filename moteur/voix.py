"""Voix off : lit episode.json, fabrique voix.wav et timing.json (calage au mot près).

Dans episode.json, une ligne s'écrit :
  {"id": "accroche", "dit": "Une minute a duré [61|soixante et une] secondes.", "pause": 0.25}
  [affiché|prononcé] : le sous-titre montre « 61 », la voix dit « soixante et une ».
  {"id": "rebours", "silence": 6.0} : un silence de 6 s (compte à rebours, plan muet).
  {"id": "h1", "qui": "hugo", "dit": "Tout est normal."} : une autre voix, prise dans moteur/roles.json
  (sid, vitesse ou « debit » en syllabes par seconde, hauteur en demi-tons, effet « radio » ou « salle »). Sans « qui », c'est la boule.
Un rôle avec « voix » parle avec Qwen3-TTS (voix/<nom>.wav, moteur/dire.py) ; un rôle avec « sid », avec Supertonic. « debit » : syllabes par seconde.
timing.json contient aussi « niveau » : le volume de la voix image par image, pour faire bouger les bouches.
"""
import hashlib, json, os, re, subprocess, sys, unicodedata
from pathlib import Path
import numpy as np
import sherpa_onnx as so
import soundfile as sf
from scipy.signal import butter, fftconvolve, resample_poly, sosfilt

sys.path.insert(0, str(Path(__file__).resolve().parent))
from chaines import chaine_de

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


def rose(n, graine=4):
    """Bruit rose, puissance 1 : sert à vérifier qu'une prise reste compréhensible dans le bruit."""
    X = np.fft.rfft(np.random.default_rng(graine).normal(size=n)); f = np.arange(len(X)); f[0] = 1
    y = np.fft.irfft(X / np.sqrt(f), n); return y / np.sqrt((y ** 2).mean())


def syllabes(texte):
    """Compte approximatif des syllabes prononcées (les « e » muets de fin de mot ne comptent pas)."""
    n = 0
    for mot in re.findall(r"[a-zàâäéèêëîïôöùûüÿçœæ']+", texte.lower()):
        for m in mot.split("'"):
            m = "".join(c for c in unicodedata.normalize("NFD", m.replace("œ", "e").replace("qu", "k").replace("gu", "g")) if c.isalpha())
            k = len(re.findall(r"[aeiouy]+", m))
            if k > 1 and re.search(r"[^aeiouy](e|es|ent)$", m) and not re.search(r"(é|è|ée|és)$", mot): k -= 1
            n += max(k, 1 if re.search(r"[aeiouy]", m) else 0)
    return max(1, n)


def debit(x, sr, texte):
    """Syllabes par seconde, sans compter les silences. Au-dessus de 6, on perd des mots sur un téléphone."""
    env = enveloppe(x, sr); parle = env > max(0.012, 0.05 * float(np.percentile(env, 95)))
    trous, i, n = 0, 0, len(x)
    while i < n:
        if parle[i]: i += 1; continue
        j = i
        while j < n and not parle[j]: j += 1
        if (j - i) / sr > 0.10: trous += j - i
        i = j
    return syllabes(texte) / max(0.2, (n - trous) / sr)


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


def transposer(x, demitons):
    """Change la hauteur en ralentissant ou en accélérant (la vitesse de lecture compense)."""
    if not demitons: return x
    k = 2 ** (demitons / 12)
    return np.interp(np.arange(0, len(x) - 1, k), np.arange(len(x)), x).astype(np.float32)


def habiller(x, sr, effet):
    """Couleur de la voix : au bout du fil, ou dans une grande salle."""
    if effet == "radio":
        y = sosfilt(butter(3, [420, 3300], "bandpass", fs=sr, output="sos"), x)
        y = np.tanh(3.2 * y / (np.abs(y).max() + 1e-6)) + 0.006 * np.random.default_rng(1).normal(size=len(y))
        return (y / np.abs(y).max() * 0.74).astype(np.float32)
    if effet == "salle":
        t = np.arange(int(1.1 * sr)) / sr
        ir = np.random.default_rng(3).normal(size=len(t)) * np.exp(-t * 5.2)
        ir = sosfilt(butter(2, [160, 3800], "bandpass", fs=sr, output="sos"), ir); ir /= np.sqrt((ir ** 2).sum())
        y = np.concatenate([x, np.zeros(int(0.7 * sr), np.float32)])
        y = y + 0.30 * fftconvolve(y, ir)[: len(y)]
        return (y / np.abs(y).max() * 0.82).astype(np.float32)
    return x


def resserrer(x, sr, trou_max=0.30):
    """Raccourcit les silences à l'intérieur d'une phrase : le rythme reste vif sans accélérer les mots."""
    env = enveloppe(x, sr); parle = env > max(0.010, 0.045 * float(np.percentile(env, 95))); out, i, n = [], 0, len(x)
    while i < n:
        j = i
        while j < n and parle[j] == parle[i]: j += 1
        if not parle[i] and (j - i) / sr > trou_max and i > 0 and j < n:
            g = int(trou_max * sr / 2); out += [x[i:i + g], x[j - g:j]]
        else: out.append(x[i:j])
        i = j
    return np.concatenate(out)


def etirer(x, sr, k):
    """Change le tempo sans changer la hauteur (k > 1 : plus vite)."""
    if abs(k - 1) < 0.03: return x
    r = subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-", "-af", f"atempo={k:.3f}", "-f", "f32le", "-"], input=x.astype(np.float32).tobytes(), capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).copy()


def noter(oreille, mots, x, sr):
    """Renvoie (note, début des mots, texte entendu, accord net, accord dans le bruit)."""
    texte, jetons = ecouter(oreille, x, sr); debuts, net = aligner(mots, jetons, len(x) / sr); fort = np.sqrt((x[np.abs(x) > 0.01] ** 2).mean())
    bruit = aligner(mots, ecouter(oreille, x + (rose(len(x)) * fort * 0.7).astype(np.float32), sr)[1], len(x) / sr)[1]
    return net + bruit, debuts, texte, net, bruit


def supertonic(L, r, ton, phrase, mots, tts, oreille, sr):
    """L'ancien moteur, plus léger : sert de secours et aux épisodes d'avant la série."""
    meilleur, allure, voulu = None, L.get("vitesse", r.get("vitesse", 1.08)), L.get("debit", r.get("debit"))
    def dire(v):
        g = so.GenerationConfig()
        g.sid, g.speed, g.num_steps, g.extra = r.get("sid", 3), v * 2 ** (-ton / 12), r.get("etapes", 16), {"lang": "fr"}
        y = transposer(np.array(tts.generate(phrase, g).samples, dtype=np.float32), ton)
        on = np.where(enveloppe(y, sr) > 0.015)[0]
        return y[max(0, on[0] - int(0.02 * sr)): min(len(y), on[-1] + int(0.05 * sr))]
    if voulu:  # la voix de synthèse accélère sur les phrases courtes : on règle l'allure sur un débit constant
        for _ in range(2):
            allure = float(np.clip(allure * voulu / debit(dire(allure), sr, phrase), 0.62, 1.25))
    for essai in range(5):  # on garde la prise qui se comprend le mieux, même brouillée par du bruit (un téléphone dans le métro)
        x = dire(allure * (1 - 0.02 * essai))
        texte, jetons = ecouter(oreille, x, sr)
        debuts, score = aligner(mots, jetons, len(x) / sr)
        fort = np.sqrt((x[np.abs(x) > 0.01] ** 2).mean())
        brouille = aligner(mots, ecouter(oreille, x + (rose(len(x)) * fort * 0.7).astype(np.float32), sr)[1], len(x) / sr)[1]
        if meilleur is None or score + brouille > meilleur[4]:
            meilleur = (score, x, texte, debuts, score + brouille)
        if score >= 0.98 and brouille >= 0.95:
            break
    return meilleur


def prises(ep, roles, oreille, sr, dossier, voix=RACINE / "voix"):
    """Fait dire à Qwen3-TTS (moteur/dire.py) les phrases des rôles qui ont une « voix », et garde la meilleure prise de chacune."""
    L = [l for l in ep["lignes"] if "dit" in l and "voix" in roles[l.get("qui", "boule")]]
    if not L: return {}
    cache = dossier / "prises"; cache.mkdir(exist_ok=True); retenues, reste = {}, L
    python = RACINE / ".venv-voix" / "bin" / "python"
    for graine in (1, 2, 3):
        demandes = []
        for l in reste:
            r = roles[l.get("qui", "boule")]; texte = " ".join(p for _, p in decouper(l["dit"])).replace("\u00a0", " ")
            cle = hashlib.sha1((voix / f"{r['voix']}.wav").read_bytes() + texte.encode()).hexdigest()[:12]; l["_cle"], g = cle, l.get("graine", 0) + graine
            l["_f"] = cache / f"{cle}-{g}.wav"
            if not l["_f"].exists(): demandes.append({"cle": cle, "voix": r["voix"], "texte": texte, "graine": g})
        if demandes:
            (cache / "demandes.json").write_text(json.dumps(demandes, ensure_ascii=False), "utf-8")
            subprocess.run([str(python), str(RACINE / "moteur" / "dire.py"), str(cache / "demandes.json"), str(cache), str(voix)], check=True, stderr=subprocess.DEVNULL,
                           env={**os.environ, **({} if voix == RACINE / "voix" else {"HF_HUB_DISABLE_XET": "1"})})  # sans quoi le modèle se télécharge depuis une adresse fermée ici
        encore = []
        for l in reste:
            r = roles[l.get("qui", "boule")]; y, s0 = sf.read(l["_f"], dtype="float32"); mots = decouper(l["dit"]); phrase = " ".join(p for _, p in mots)
            y = resample_poly(y, sr // 100, s0 // 100).astype(np.float32); y = y / (np.abs(y).max() + 1e-6) * 0.82; on = np.where(enveloppe(y, sr) > 0.012)[0]
            y = resserrer(y[max(0, on[0] - int(0.02 * sr)): min(len(y), on[-1] + int(0.06 * sr))], sr, l.get("trou", r.get("trou", 0.26)))
            d, (bas, haut) = debit(y, sr, phrase), r.get("debits", [4.4, 5.8]); k = np.clip((l["debit"] / d) if "debit" in l else (bas / d if d < bas else haut / d if d > haut else 1), 0.84, 1.22)
            y = etirer(y, sr, float(k)); n = noter(oreille, mots, y, sr)
            if l["id"] not in retenues or n[0] > retenues[l["id"]][0]: retenues[l["id"]] = (n[0], y, n[1], n[2], n[3], n[4])
            if retenues[l["id"]][3 + 1] < 0.95 or retenues[l["id"]][5] < 0.88: encore.append(l)
        reste = encore
        if not reste: break
    return retenues


def roles_de(ch, ep, brouillon):
    """Les rôles de la chaîne. Ailleurs que sur la première, chaque ligne nomme son personnage, et il parle avec sa voix dessinée ou pas du tout."""
    roles = ch["roles"]
    if ch["premiere"]: return roles
    qui = {L.get("qui") for L in ep["lignes"] if "dit" in L}
    if qui - set(roles): raise SystemExit(f"Personnage absent de chaines/{ch['nom']}/chaine.json : {qui - set(roles)}")
    for q in roles: roles[q].setdefault("voix", q)
    if brouillon:
        for q in roles: del roles[q]["voix"]
    manque = [q for q in sorted(qui) if "voix" in roles[q] and not (ch["voix"] / f"{roles[q]['voix']}.wav").exists()]
    if manque: raise SystemExit(f"Voix pas encore dessinées : {', '.join(manque)}. Lancer moteur/dessiner.py {ch['nom']}, ou --brouillon pour une voix provisoire.")
    return roles


def main(dossier, brouillon=False):
    dossier = Path(dossier)
    ep = json.loads((dossier / "episode.json").read_text("utf-8"))
    sortie = RACINE / "public" / "episodes" / ep["id"]
    sortie.mkdir(parents=True, exist_ok=True)
    v = ep.get("voix", {})
    ch = chaine_de(ep["id"]); roles = roles_de(ch, ep, brouillon)
    oreille, sr = charger_oreille(), 44100
    for q in roles: roles[q].update(v.get("roles", {}).get(q, {}))
    faites = prises(ep, roles, oreille, sr, sortie, ch["voix"])
    tts = charger_voix() if any("dit" in L and L["id"] not in faites for L in ep["lignes"]) else None
    piste, t = [np.zeros(int(ep.get("debut", 0.10) * sr), np.float32)], ep.get("debut", 0.10)
    lignes, mots_out, alertes, queues = {}, [], [], []
    for L in ep["lignes"]:
        if "silence" in L:
            lignes[L["id"]] = {"d": round(t, 3), "f": round(t + L["silence"], 3)}
            piste.append(np.zeros(int(L["silence"] * sr), np.float32))
            t += L["silence"]
            continue
        mots = decouper(L["dit"])
        phrase = " ".join(p for _, p in mots)
        r = {**roles["boule"], **v} if "qui" not in L else {**roles[L["qui"]], **v.get("roles", {}).get(L["qui"], {})}
        ton = L.get("hauteur", r.get("hauteur", 0))
        if L["id"] in faites:
            _, x, debuts, texte, score, brouille = faites[L["id"]]; net = score + brouille
        else:
            score, x, texte, debuts, net = supertonic(L, r, ton, phrase, mots, tts, oreille, sr)
        x = x / (np.abs(x).max() + 1e-6) * 0.82
        k = int(0.006 * sr)
        x[:k] *= np.linspace(0, 1, k)
        x[-k:] *= np.linspace(1, 0, k)
        debuts = caler(debuts, x, sr)
        duree = len(x) / sr
        if score < 0.70:
            alertes.append({"ligne": L["id"], "attendu": phrase, "entendu": texte, "score": round(score, 2)})
        lignes[L["id"]] = {"d": round(t, 3), "f": round(t + duree, 3), "qui": L.get("qui", "boule")}
        for i, (aff, _) in enumerate(mots):
            fin = debuts[i + 1] if i + 1 < len(mots) else duree
            mots_out.append({"l": L["id"], "txt": aff, "d": round(t + debuts[i], 3), "f": round(t + fin, 3)})
        print(f"{L['id']:<14}{duree:5.2f} s  accord {score:.2f}, dans le bruit {net - score:.2f}  débit {debit(x, sr, phrase):.1f}  {texte}")
        pause = L.get("pause", 0.22)
        y = habiller(x * L.get("vol", 1.0), sr, L.get("effet", r.get("effet")))
        depart = sum(len(q) for q in piste)
        if len(y) > len(x): queues.append((depart + len(x), y[len(x):]))  # la résonance déborde sur la suite sans la décaler
        piste += [y[: len(x)], np.zeros(int(pause * sr), np.float32)]
        t += duree + pause
    fin = ep.get("fin", 0.6)
    piste.append(np.zeros(int(fin * sr), np.float32))
    audio = np.concatenate(piste)
    duree = int(np.ceil(len(audio) / sr * FPS)) / FPS
    im = int(sr / FPS); n = int(duree * FPS)
    rms = np.array([np.sqrt((audio[i * im:(i + 1) * im] ** 2).mean()) if i * im < len(audio) else 0 for i in range(n)])
    niveau = [round(float(v), 2) for v in np.clip(rms / (np.percentile(rms[rms > 0.01], 92) + 1e-6), 0, 1)]
    for i, q in queues:
        q = q[: max(0, len(audio) - i)]; audio[i:i + len(q)] += q
    sf.write(sortie / "voix.wav", audio, sr)
    timing = {"id": ep["id"], "duree": round(duree, 4), "lignes": lignes, "mots": mots_out, "alertes": alertes, "niveau": niveau, **({"brouillon": True} if brouillon and not ch["premiere"] else {})}
    (sortie / "timing.json").write_text(json.dumps(timing, ensure_ascii=False, indent=1), "utf-8")
    print(f"Durée totale : {duree:.2f} s, {len(mots_out)} mots, {len(alertes)} alerte(s)")
    for a in alertes:
        print("ALERTE prononciation :", a)


if __name__ == "__main__":
    main(sys.argv[1], "--brouillon" in sys.argv)
