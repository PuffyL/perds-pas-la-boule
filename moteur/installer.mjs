// Prépare la machine : bibliothèques, voix et oreille. Peut être relancé sans risque.
import { execFileSync, execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const win = process.platform === "win32";
const lancer = (c, a, o = {}) => execFileSync(c, a, { cwd: racine, stdio: "inherit", shell: win, ...o });
const t0 = Date.now();

if (!fs.existsSync(path.join(racine, "node_modules/@remotion/renderer"))) lancer("npm", ["ci", "--no-audit", "--no-fund"]);

export const python = path.join(racine, ".venv", win ? "Scripts/python.exe" : "bin/python");
if (!fs.existsSync(python)) lancer(win ? "python" : "python3", ["-m", "venv", ".venv"]);
try { execFileSync(python, ["-c", "import sherpa_onnx, soundfile, scipy, numpy"], { stdio: "ignore" }); }
catch { lancer(python, ["-m", "pip", "install", "-q", "--disable-pip-version-check", "-r", "moteur/requirements.txt"]); }

// Les voix de la série (Qwen3-TTS) vivent à part : c'est lourd (6 Go de bibliothèques, 4,5 Go de modèle pris sur Hugging Face au premier usage).
const pythonVoix = path.join(racine, ".venv-voix", win ? "Scripts/python.exe" : "bin/python");
if (!fs.existsSync(pythonVoix)) lancer(win ? "python" : "python3", ["-m", "venv", ".venv-voix"]);
try { execFileSync(pythonVoix, ["-c", "import importlib.util as u; assert u.find_spec('qwen_tts') and u.find_spec('torch') and u.find_spec('soundfile')"], { stdio: "ignore" }); }
catch {
  // Sous Linux, les versions figées, sans résolution : pip met sinon un temps fou à choisir. Ailleurs, pip choisit.
  const quoi = process.platform === "linux" ? ["--no-deps", "-r", "moteur/requirements-voix.txt"] : ["torch==2.16.0", "torchaudio==2.11.1", "qwen-tts==0.1.1", "transformers==4.57.3", "soundfile"];
  lancer(pythonVoix, ["-m", "pip", "install", "-q", "--disable-pip-version-check", ...quoi]);
}

const modeles = path.join(racine, "modeles");
fs.mkdirSync(modeles, { recursive: true });
const base = "https://github.com/k2-fsa/sherpa-onnx/releases/download";
for (const [etiquette, nom] of [["tts-models", "sherpa-onnx-supertonic-3-tts-int8-2026-05-11"], ["asr-models", "sherpa-onnx-streaming-zipformer-fr-kroko-2025-08-06"]]) {
  if (fs.existsSync(path.join(modeles, nom, "ok"))) continue;
  const archive = path.join(modeles, `${nom}.tar.bz2`);
  console.log(`Téléchargement de ${nom}…`);
  lancer("curl", ["-sSL", "--retry", "3", "--fail", "-o", archive, `${base}/${etiquette}/${nom}.tar.bz2`]);
  lancer("tar", ["-xjf", archive, "-C", modeles]);
  fs.rmSync(archive);
  fs.writeFileSync(path.join(modeles, nom, "ok"), "");
}
try { execSync("ffmpeg -version", { stdio: "ignore" }); } catch { console.error("ffmpeg est introuvable. Windows : winget install Gyan.FFmpeg"); process.exit(1); }
console.log(`Prêt en ${Math.round((Date.now() - t0) / 1000)} s.`);
