#!/usr/bin/env python3
"""Publie une vidéo acceptée : TikTok par Zernio, Instagram par l'API de Meta.

Lancé par .github/workflows/publier.yml, qui passe tout par l'environnement.
Un réseau en échec n'arrête pas l'autre. Rien n'est renvoyé deux fois : avant
chaque envoi, on regarde si la légende est déjà sur le compte.
Si une image de story est donnée, elle part sur Instagram une fois la vidéo en
ligne. Une story en échec est signalée, sans faire échouer la publication.
Le résultat sort en JSON, dans une annotation du lancement (titre « resultat »).
"""
import datetime as dt, hashlib, json, os, re, sys, time
import urllib.error, urllib.parse, urllib.request

ZERNIO = "https://api.zernio.com/v2"
META = "https://graph.facebook.com/v27.0"
VIDEOS = "https://puffyl.github.io/perds-pas-la-boule/"
PAUSE = 15          # secondes entre deux contrôles
ESSAIS = 48         # douze minutes au plus


class Refus(Exception):
    pass


def appel(methode, url, jeton, corps=None, entetes=None):
    """Un GET se retente ; un envoi, jamais : il a pu passer malgré l'erreur."""
    h = {"Authorization": f"Bearer {jeton}", "Accept": "application/json", "User-Agent": "publication-video/1", **(entetes or {})}
    donnees = None
    if corps is not None:
        donnees = json.dumps(corps).encode(); h["Content-Type"] = "application/json"
    for essai in range(3 if methode == "GET" else 1):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, donnees, h, method=methode), timeout=90) as r:
                return json.loads(r.read() or b"{}")
        except urllib.error.HTTPError as e:
            texte = e.read().decode("utf-8", "replace")
            try:
                err = json.loads(texte)["error"]; texte = f"{err.get('code')} : {err.get('error_user_msg') or err.get('message')}"
            except (ValueError, KeyError, TypeError, AttributeError):
                texte = texte[:300]
            if methode != "GET" or (e.code < 500 and e.code != 429) or essai == 2:
                raise Refus(f"HTTP {e.code}, {texte}") from None
        except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
            if methode != "GET" or essai == 2:
                raise Refus(f"réseau : {e}") from None
        time.sleep(PAUSE)


def premiere_ligne(t):
    return " ".join(((t or "").strip().splitlines() or [""])[0].split()).casefold()


def recent(date, delai=dt.timedelta(days=7)):
    if not date:
        return True
    d = dt.datetime.fromisoformat(re.sub(r"([+-]\d\d)(\d\d)$", r"\1:\2", date.replace("Z", "+00:00")))
    if d.tzinfo is None:
        d = d.replace(tzinfo=dt.timezone.utc)
    return dt.datetime.now(dt.timezone.utc) - d < delai


def attendre_fichier(url, sha):
    """GitHub Pages met une à trois minutes : on attend exactement le fichier accepté."""
    vu = "rien"
    for _ in range(ESSAIS):
        try:
            with urllib.request.urlopen(f"{url}?v={sha[:12]}", timeout=120) as r:
                vu = hashlib.sha256(r.read()).hexdigest()
            if vu == sha:
                return
        except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
            vu = str(e)
        time.sleep(PAUSE)
    raise Refus(f"le fichier en ligne n'est pas celui qui a été accepté ({vu[:80]})")


# --- TikTok, par Zernio ---------------------------------------------------

def zernio_compte(nom, cle):
    q = urllib.parse.urlencode({"platform": "tiktok", "limit": 100})
    comptes = appel("GET", f"{ZERNIO}/accounts?{q}", cle)["data"]
    c = next((c for c in comptes if (c.get("username") or "").lstrip("@").casefold() == nom.casefold()), None)
    if not c:
        raise Refus(f"compte TikTok {nom} absent de Zernio (reliés : {', '.join(str(c.get('username')) for c in comptes) or 'aucun'})")
    if c.get("status") == "disconnected" or c.get("needsReconnection"):
        raise Refus(f"compte TikTok {nom} à reconnecter dans Zernio")
    return c["id"]


def zernio_patte(post, compte):
    return next((p for p in post.get("platforms", []) if p.get("accountId") == compte), None)


def zernio_suivre(post, compte, cle):
    for _ in range(ESSAIS):
        p = zernio_patte(appel("GET", f"{ZERNIO}/posts/{post}", cle), compte) or {}
        if p.get("status") == "published":
            r = {"statut": "en-ligne", "lien": p.get("platformPostUrl"), "id": post}
            if p.get("publicPostUnconfirmed"):
                r["attention"] = "TikTok a accepté la vidéo sans confirmer qu'elle est publique : à regarder dans l'application"
            return r
        if p.get("status") in ("failed", "cancelled"):
            e = p.get("error")
            raise Refus(f"TikTok : {e.get('message') if isinstance(e, dict) else e}")
        time.sleep(PAUSE)
    return {"statut": "en-cours", "lien": None, "id": post}


def tiktok(v, cle):
    compte = zernio_compte(v["tiktok"], cle)
    if not v["id"]:
        return {"statut": "acces-ok", "compte": compte}
    q = urllib.parse.urlencode({"accountId": compte, "limit": 50})
    for post in appel("GET", f"{ZERNIO}/posts?{q}", cle)["data"]:
        p = zernio_patte(post, compte)
        if p and premiere_ligne(post.get("content")) == premiere_ligne(v["legende"]) and post.get("status") != "draft" \
                and p.get("status") not in ("failed", "cancelled") and recent(p.get("publishedAt") or p.get("scheduledFor")):
            return {**zernio_suivre(post["id"], compte, cle), "deja": True}
    accord = v["accord"] == "oui"
    corps = {
        "content": v["legende"],
        "mediaItems": [{"type": "video", "url": v["video"]}],
        "platforms": [{"platform": "tiktok", "accountId": compte, "platformOptions": {
            "privacyLevel": "PUBLIC_TO_EVERYONE", "allowComment": True, "allowDuet": True, "allowStitch": True,
            "videoMadeWithAi": True, "videoCoverTimestampMs": v["couverture"],
            "contentPreviewConfirmed": accord, "expressConsentGiven": accord}}],
    }
    avis = appel("POST", f"{ZERNIO}/posts/validations", cle, corps)
    if not avis.get("valid"):
        raise Refus("Zernio refuse : " + " ; ".join(i["message"] for i in avis.get("issues", []) if i.get("severity") == "error"))
    if v["mode"] != "publier":
        return {"statut": "verifie", "avis": [i["message"] for i in avis.get("issues", [])]}
    post = appel("POST", f"{ZERNIO}/posts", cle, {**corps, "publishNow": True},
                 {"Idempotency-Key": f"{v['id']}-tiktok-{os.environ.get('GITHUB_RUN_ID', 'local')}"})
    return zernio_suivre(post["id"], compte, cle)


# --- Instagram, par Meta --------------------------------------------------

def meta_compte(nom, jeton):
    vus = []
    try:
        vus += appel("GET", f"{META}/me/assigned_instagram_accounts?fields=id,username&limit=100", jeton)["data"]
    except Refus as e:
        erreur = e
    else:
        erreur = None
    c = next((c for c in vus if (c.get("username") or "").casefold() == nom.casefold()), None)
    if not c:
        raise Refus(str(erreur) if erreur else f"compte Instagram {nom} absent (partagés : {', '.join(str(c.get('username')) for c in vus) or 'aucun'})")
    return c["id"]


def meta_deja(ig, legende, jeton):
    for m in appel("GET", f"{META}/{ig}/media?fields=id,caption,permalink,timestamp&limit=25", jeton)["data"]:
        if premiere_ligne(m.get("caption")) == premiere_ligne(legende) and recent(m.get("timestamp")):
            return {"statut": "en-ligne", "lien": m.get("permalink"), "id": m["id"]}


def meta_preparer(boite, jeton, quoi):
    for _ in range(ESSAIS):
        s = appel("GET", f"{META}/{boite}?fields=status_code,status", jeton)
        if s.get("status_code") == "FINISHED":
            return
        if s.get("status_code") in ("ERROR", "EXPIRED"):
            raise Refus(f"Instagram refuse {quoi} : {s.get('status')}")
        time.sleep(PAUSE)
    raise Refus(f"Instagram n'a pas fini de préparer {quoi} : rien n'est publié")


def instagram(v, jeton):
    ig = meta_compte(v["instagram"], jeton)
    if not v["id"]:
        return {"statut": "acces-ok", "compte": ig}
    deja = meta_deja(ig, v["legende"], jeton)
    if deja:
        return {**deja, "deja": True}
    if v["mode"] != "publier":
        return {"statut": "verifie"}
    boite = appel("POST", f"{META}/{ig}/media", jeton, {
        "media_type": "REELS", "video_url": v["video"], "caption": v["legende"], "share_to_feed": True,
        "thumb_offset": v["couverture"], "is_ai_generated": True})["id"]
    meta_preparer(boite, jeton, "la vidéo")
    try:
        media = appel("POST", f"{META}/{ig}/media_publish", jeton, {"creation_id": boite})["id"]
    except Refus:
        # la réponse a pu se perdre alors que la vidéo est partie : on regarde avant de conclure
        time.sleep(PAUSE)
        deja = meta_deja(ig, v["legende"], jeton)
        if deja:
            return deja
        raise
    try:
        lien = appel("GET", f"{META}/{media}?fields=permalink", jeton).get("permalink")
    except Refus:
        lien = None
    return {"statut": "en-ligne", "lien": lien, "id": media}


def meta_story_deja(ig, jeton):
    """Une story n'a pas de légende : celle de moins d'une heure est celle de cette vidéo (deux heures entre deux vidéos)."""
    for m in appel("GET", f"{META}/{ig}/stories?fields=id,permalink,timestamp", jeton)["data"]:
        if recent(m.get("timestamp"), dt.timedelta(hours=1)):
            return {"statut": "en-ligne", "lien": m.get("permalink"), "id": m["id"]}


def story(v, jeton):
    ig = meta_compte(v["instagram"], jeton)
    deja = meta_story_deja(ig, jeton)
    if deja:
        return {**deja, "deja": True}
    attendre_fichier(v["story"], v["story_sha256"])
    if v["mode"] != "publier":
        return {"statut": "verifie"}
    boite = appel("POST", f"{META}/{ig}/media", jeton, {"media_type": "STORIES", "image_url": v["story"], "is_ai_generated": True})["id"]
    meta_preparer(boite, jeton, "la story")
    try:
        media = appel("POST", f"{META}/{ig}/media_publish", jeton, {"creation_id": boite})["id"]
    except Refus:
        time.sleep(PAUSE)
        deja = meta_story_deja(ig, jeton)
        if deja:
            return deja
        raise
    return {"statut": "en-ligne", "id": media}


# --------------------------------------------------------------------------

def lire(env):
    v = {k: env.get(k.upper(), "").strip() for k in ("mode", "id", "accord", "tiktok", "instagram", "video", "sha256", "legende", "couverture", "story", "story_sha256")}
    v["mode"] = v["mode"] or "verifier"
    v["tiktok"], v["instagram"] = v["tiktok"].lstrip("@"), v["instagram"].lstrip("@")
    if v["mode"] not in ("verifier", "publier"):
        raise Refus("mode inconnu")
    if not (v["tiktok"] or v["instagram"]):
        raise Refus("aucun compte demandé")
    if v["mode"] == "publier" and not v["id"]:
        raise Refus("identifiant de la vidéo manquant")
    if v["id"]:
        if not re.fullmatch(r"[a-z0-9-]+", v["id"]):
            raise Refus("identifiant de vidéo invalide")
        if v["accord"] != "oui":
            raise Refus("Léo n'a pas accepté cette vidéo")
        if not v["legende"]:
            raise Refus("légende vide")
        if not re.fullmatch(re.escape(VIDEOS) + r"[A-Za-z0-9/_.-]+\.mp4", v["video"]):
            raise Refus("adresse de vidéo refusée")
        if not re.fullmatch(r"[0-9a-f]{64}", v["sha256"]):
            raise Refus("empreinte de la vidéo manquante")
        if v["story"]:
            if not v["instagram"]:
                raise Refus("une story demande un compte Instagram")
            if not re.fullmatch(re.escape(VIDEOS) + r"[A-Za-z0-9/_.-]+\.jpg", v["story"]):
                raise Refus("adresse de story refusée")
            if not re.fullmatch(r"[0-9a-f]{64}", v["story_sha256"]):
                raise Refus("empreinte de la story manquante")
    v["couverture"] = int(v["couverture"] or 1000)
    return v


def principal(env):
    resultat = {}
    try:
        v = lire(env)
        if v["id"]:
            attendre_fichier(v["video"], v["sha256"])
    except (Refus, ValueError) as e:
        return {"erreur": str(e)}, False
    for reseau, envoi, secret in (("tiktok", tiktok, "ZERNIO_API_KEY"), ("instagram", instagram, "META_IG_TOKEN")):
        if not v[reseau]:
            continue
        cle = env.get(secret, "").strip()
        try:
            if not cle:
                raise Refus(f"le secret {secret} n'est pas rangé dans GitHub")
            resultat[reseau] = envoi(v, cle)
        except Refus as e:
            resultat[reseau] = {"statut": "echec", "raison": str(e)}
        except Exception as e:  # réponse inattendue : l'autre réseau doit quand même passer
            resultat[reseau] = {"statut": "echec", "raison": f"réponse inattendue ({type(e).__name__} : {e})"}
    bon = all(r["statut"] != "echec" for r in resultat.values())
    if v["id"] and v["story"] and resultat["instagram"]["statut"] != "echec":
        try:
            resultat["story"] = story(v, env.get("META_IG_TOKEN", "").strip())
        except Refus as e:
            resultat["story"] = {"statut": "echec", "raison": str(e)}
        except Exception as e:
            resultat["story"] = {"statut": "echec", "raison": f"réponse inattendue ({type(e).__name__} : {e})"}
    return resultat, bon


if __name__ == "__main__":
    resultat, bon = principal(os.environ)
    texte = json.dumps(resultat, ensure_ascii=False)
    print(json.dumps(resultat, ensure_ascii=False, indent=2))
    print(f"::{'notice' if bon else 'error'} title=resultat::" + texte.replace("%", "%25").replace("\r", "%0D").replace("\n", "%0A"))
    sys.exit(0 if bon else 1)
