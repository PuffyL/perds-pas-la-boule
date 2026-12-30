// Fabrique un épisode de bout en bout.
//   node moteur/fabriquer.mjs <id>                      voix, son, vidéo, contrôle, couverture
//   node moteur/fabriquer.mjs <id> --images 0,2,5.5     voix, son et planche de contrôle seulement
//   ajouter --sans-voix pour garder la voix déjà générée
//   ajouter --passages 0-3,41-47 pour ne redessiner que ces secondes (voix inchangée, donc avec --sans-voix)
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [id, ...opt] = process.argv.slice(2);
if (!id) { console.error("Usage : node moteur/fabriquer.mjs <id> [--images 0,2,5.5] [--sans-voix]"); process.exit(1); }
const python = path.join(racine, ".venv", process.platform === "win32" ? "Scripts/python.exe" : "bin/python");
const ep = JSON.parse(fs.readFileSync(path.join(racine, "episodes", id, "episode.json"), "utf8"));
if (ep.id !== id) { console.error(`episode.json dit « ${ep.id} », le dossier s'appelle « ${id} »`); process.exit(1); }
const lancer = (c, a) => { const r = spawnSync(c, a, { cwd: racine, stdio: "inherit" }); if (r.status !== 0) process.exit(r.status ?? 1); };

const tsc = spawnSync(process.execPath, ["node_modules/typescript/bin/tsc", "--noEmit", "-p", "."], { cwd: racine, encoding: "utf8" });
if (tsc.status !== 0) { console.error("Erreur dans la scène :\n" + tsc.stdout); process.exit(1); }
if (!opt.includes("--sans-voix")) lancer(python, ["moteur/voix.py", path.join("episodes", id)]);
lancer(python, ["moteur/son.py", path.join("episodes", id)]);
const k = opt.indexOf("--images");
if (k >= 0) { lancer(process.execPath, ["moteur/rendu.mjs", "images", id, ...(opt[k + 1] && !opt[k + 1].startsWith("--") ? [opt[k + 1]] : [])]); process.exit(0); }
const passage = opt.includes("--passages") ? ["--passages", opt[opt.indexOf("--passages") + 1]] : [];
lancer(process.execPath, ["moteur/rendu.mjs", "video", id, "-", ...passage]);
const mp4 = path.join(racine, "sortie", id, `${id}.mp4`);
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-ss", String(ep.couverture ?? 2), "-i", mp4, "-frames:v", "1", "-q:v", "2", path.join(racine, "sortie", id, "couverture.jpg")]);
lancer(python, ["moteur/controle.py", id]);
