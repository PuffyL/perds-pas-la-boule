"""Tests de publier.py avec de faux Zernio, Meta et GitHub Pages : python3 moteur/test_publier.py"""
import hashlib, json, threading, unittest, datetime as dt
from http.server import BaseHTTPRequestHandler, HTTPServer
import publier

FILM = b"film accepte"
MAINTENANT = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S+0000")


class Faux(BaseHTTPRequestHandler):
    def log_message(self, *a): pass

    def rendre(self, code, corps):
        b = corps if isinstance(corps, bytes) else json.dumps(corps).encode()
        self.send_response(code); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b)

    def do_GET(self):
        e, p = self.server.etat, self.path.split("?")[0]
        if p.endswith(".mp4"): return self.rendre(200, e["film"])
        if self.headers["Authorization"] != "Bearer cle": return self.rendre(401, {"error": {"code": "invalid_credentials", "message": "clé refusée"}})
        if p == "/z/accounts": return self.rendre(200, {"data": [{"id": "T1", "username": "lesixiemedetail", "status": "connected"}]})
        if p == "/z/posts": return self.rendre(200, {"data": e["posts"]})
        if p == "/z/posts/P1":
            return self.rendre(200, {"id": "P1", "platforms": [{"accountId": "T1", "status": e["fin"], "platformPostUrl": "https://tiktok/1", "error": {"message": "refusé"}}]})
        if p == "/m/me/assigned_instagram_accounts": return self.rendre(200, {"data": [{"id": "I1", "username": "lesixiemedetail"}]})
        if p == "/m/I1/media": return self.rendre(200, {"data": e["medias"]})
        if p == "/m/B1": return self.rendre(200, {"status_code": e["boite"], "status": "détail"})
        if p == "/m/M1": return self.rendre(200, {"permalink": "https://instagram/1"})
        self.rendre(404, {})

    def do_POST(self):
        e, p = self.server.etat, self.path
        corps = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        e["envois"].append((p, corps))
        if p == "/z/posts/validations": return self.rendre(200, {"valid": True, "issues": []})
        if p == "/z/posts": return self.rendre(202, {"id": "P1"})
        if p == "/m/I1/media": return self.rendre(200, {"id": "B1"})
        if p == "/m/I1/media_publish":
            if e["perdu"]:
                e["medias"].append({"id": "M1", "caption": corps_legende(e), "permalink": "https://instagram/1", "timestamp": MAINTENANT})
                return self.rendre(500, {"error": {"code": 2, "message": "panne"}})
            return self.rendre(200, {"id": "M1"})
        self.rendre(404, {})


def corps_legende(e):
    return next(c["caption"] for p, c in e["envois"] if p == "/m/I1/media")


class Essais(unittest.TestCase):
    def setUp(self):
        self.s = HTTPServer(("127.0.0.1", 0), Faux)
        self.e = self.s.etat = {"film": FILM, "posts": [], "medias": [], "fin": "published", "boite": "FINISHED", "perdu": False, "envois": []}
        threading.Thread(target=self.s.serve_forever, daemon=True).start()
        base = f"http://127.0.0.1:{self.s.server_port}"
        publier.ZERNIO, publier.META, publier.VIDEOS, publier.PAUSE, publier.ESSAIS = base + "/z", base + "/m", base + "/", 0, 3
        self.env = dict(MODE="publier", ID="sd-h1e01", ACCORD="oui", TIKTOK="lesixiemedetail", INSTAGRAM="lesixiemedetail",
                        VIDEO=base + "/a-publier/sd-h1e01.mp4", SHA256=hashlib.sha256(FILM).hexdigest(),
                        LEGENDE="Qui ment ?\n\n#enquete", COUVERTURE="1900", ZERNIO_API_KEY="cle", META_IG_TOKEN="cle")

    def tearDown(self): self.s.shutdown(); self.s.server_close()

    def aller(self, **k): return publier.principal({**self.env, **k})
    def partis(self): return [p for p, _ in self.e["envois"] if p in ("/z/posts", "/m/I1/media_publish")]

    def test_publie_les_deux_avec_etiquette_ia(self):
        r, bon = self.aller()
        self.assertTrue(bon, r); self.assertEqual(r["tiktok"]["lien"], "https://tiktok/1"); self.assertEqual(r["instagram"]["lien"], "https://instagram/1")
        d = dict(self.e["envois"])
        self.assertTrue(d["/z/posts"]["platforms"][0]["platformOptions"]["videoMadeWithAi"]); self.assertTrue(d["/m/I1/media"]["is_ai_generated"])
        self.assertTrue(d["/z/posts"]["publishNow"])

    def test_verifier_ne_publie_rien(self):
        r, bon = self.aller(MODE="verifier")
        self.assertTrue(bon, r); self.assertEqual(self.partis(), []); self.assertNotIn("/m/I1/media", dict(self.e["envois"]))

    def test_acces_seulement(self):
        r, bon = self.aller(MODE="verifier", ID="")
        self.assertTrue(bon, r); self.assertEqual(self.e["envois"], [])

    def test_sans_accord_rien_ne_part(self):
        for a in ("", "non"):
            self.assertFalse(self.aller(ACCORD=a)[1])
        self.assertEqual(self.e["envois"], [])

    def test_autre_fichier_rien_ne_part(self):
        self.e["film"] = b"ancienne version"
        self.assertFalse(self.aller()[1]); self.assertEqual(self.e["envois"], [])

    def test_pas_de_doublon(self):
        self.e["posts"] = [{"id": "P1", "status": "published", "content": "Qui ment ?\n#x", "platforms": [{"accountId": "T1", "status": "published", "publishedAt": MAINTENANT}]}]
        self.e["medias"] = [{"id": "M1", "caption": "Qui ment ? \n#x", "permalink": "https://instagram/1", "timestamp": MAINTENANT}]
        r, bon = self.aller()
        self.assertTrue(bon and r["tiktok"]["deja"] and r["instagram"]["deja"]); self.assertEqual(self.partis(), [])

    def test_un_echec_n_arrete_pas_l_autre(self):
        self.e["fin"] = "failed"
        r, bon = self.aller()
        self.assertFalse(bon); self.assertEqual((r["tiktok"]["statut"], r["instagram"]["statut"]), ("echec", "en-ligne"))
        r, bon = self.aller(META_IG_TOKEN="")
        self.assertIn("META_IG_TOKEN", r["instagram"]["raison"])

    def test_reponse_perdue_mais_video_partie(self):
        self.e["perdu"] = True
        r, bon = self.aller(TIKTOK="")
        self.assertTrue(bon, r); self.assertEqual(self.partis(), ["/m/I1/media_publish"])

    def test_boite_refusee(self):
        self.e["boite"] = "ERROR"
        r, bon = self.aller(TIKTOK="")
        self.assertFalse(bon); self.assertEqual(self.partis(), [])

    def test_mauvais_compte_et_mauvaise_cle(self):
        self.assertIn("absent", self.aller(TIKTOK="autre")[0]["tiktok"]["raison"])
        r = self.aller(ZERNIO_API_KEY="faux")[0]
        self.assertIn("401", r["tiktok"]["raison"]); self.assertNotIn("faux", json.dumps(r))

    def test_adresse_etrangere(self):
        self.assertFalse(self.aller(VIDEO="https://ailleurs.example/a.mp4")[1])


if __name__ == "__main__":
    unittest.main()
