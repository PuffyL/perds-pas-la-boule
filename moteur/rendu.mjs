// Rendu Remotion : images de contrôle ou vidéo complète.
//   node moteur/rendu.mjs images <id> 0.5,2,3.4   -> sortie/<id>/img-*.jpg + planche.jpg
//   node moteur/rendu.mjs video <id>              -> sortie/<id>/<id>.mp4, par morceaux de 10 s, un navigateur par processeur
//   node moteur/rendu.mjs video <id> --passages 0-3,41-47   ne redessine que les morceaux touchés (la durée ne doit pas avoir changé)
import { bundle } from "@remotion/bundler";
import { openBrowser, renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/** Chrome sans tête : celui de l'espace de travail Claude s'il existe, sinon Remotion télécharge le sien. */
const chrome = () => {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const base = "/opt/pw-browsers";
  if (!fs.existsSync(base)) return null;
  for (const d of fs.readdirSync(base).filter((n) => /^chromium_headless_shell-\d+$/.test(n)).sort().reverse()) {
    const p = path.join(base, d, "chrome-headless-shell-linux64", "chrome-headless-shell");
    if (fs.existsSync(p)) return p;
  }
  return null;
};

const [, , mode, id, arg, ...options] = process.argv;
if (!mode || !id) { console.error("Usage : node moteur/rendu.mjs images|video <id> [secondes] [--zones]"); process.exit(1); }
const sortie = path.join(racine, "sortie", id);
fs.mkdirSync(sortie, { recursive: true });

const t0 = Date.now();
const serveUrl = await bundle({ entryPoint: path.join(racine, "src/index.ts"), publicDir: path.join(racine, "public"), outDir: path.join(os.tmpdir(), "perds-pas-la-boule-bundle"), onProgress: () => {} });
const browserExecutable = chrome();
const chromiumOptions = { gl: "swiftshader" };
const navigateur = await openBrowser("chrome", { browserExecutable, chromiumOptions });
const inputProps = { id, timing: null, zones: options.includes("--zones") || arg === "--zones", son: mode === "video" };
const composition = await selectComposition({ serveUrl, id, inputProps, puppeteerInstance: navigateur, browserExecutable });
console.log(`Prêt en ${((Date.now() - t0) / 1000).toFixed(0)} s : ${(composition.durationInFrames / composition.fps).toFixed(1)} s, ${composition.durationInFrames} images`);

if (mode === "images") {
  const secondes = arg && arg !== "--zones" ? arg.split(",").map(Number) : Array.from({ length: 12 }, (_, i) => ((i + 0.5) / 12) * (composition.durationInFrames / composition.fps));
  const fichiers = [];
  for (const s of secondes) {
    const output = path.join(sortie, `img-${s.toFixed(2).padStart(5, "0")}.jpg`);
    await renderStill({ composition, serveUrl, output, inputProps, frame: Math.min(composition.durationInFrames - 1, Math.round(s * composition.fps)), imageFormat: "jpeg", jpegQuality: 88, puppeteerInstance: navigateur, browserExecutable, chromiumOptions });
    fichiers.push(output);
  }
  const col = Math.min(6, fichiers.length), lig = Math.ceil(fichiers.length / col);
  const args = ["-y", "-loglevel", "error"];
  fichiers.forEach((f) => args.push("-i", f));
  const ent = fichiers.map((_, i) => `[${i}:v]scale=360:640[v${i}]`).join(";");
  const pos = fichiers.map((_, i) => `${(i % col) * 366}_${Math.floor(i / col) * 646}`).join("|");
  args.push("-filter_complex", fichiers.length > 1 ? `${ent};${fichiers.map((_, i) => `[v${i}]`).join("")}xstack=inputs=${fichiers.length}:layout=${pos}:fill=white[o]` : `${ent};[v0]copy[o]`, "-map", "[o]", "-q:v", "3", "-frames:v", "1", path.join(sortie, "planche.jpg"));
  execFileSync("ffmpeg", args);
  console.log(`Planche : ${path.join(sortie, "planche.jpg")} (${col} x ${lig})`);
} else {
  const output = path.join(sortie, `${id}.mp4`), dossier = path.join(sortie, "morceaux"), fps = composition.fps, n = composition.durationInFrames;
  const ip = process.argv.indexOf("--passages"), passages = ip > 0 ? process.argv[ip + 1].split(",").map((x) => x.split("-").map(Number)) : null, pas = 10 * fps, plages = [];
  for (let k = 0; k < n; k += pas) plages.push([k, Math.min(n, k + pas) - 1]);
  if (plages.length > 1 && plages.at(-1)[1] - plages.at(-1)[0] < 2 * fps) { const der = plages.pop(); plages.at(-1)[1] = der[1]; }
  fs.mkdirSync(dossier, { recursive: true });
  const repere = path.join(dossier, "duree.txt"), memeDuree = fs.existsSync(repere) && fs.readFileSync(repere, "utf8") === String(n);
  const fichier = (i) => path.join(dossier, `m${String(i).padStart(2, "0")}.mp4`);
  const aFaire = plages.map((p, i) => ({ p, i })).filter(({ p, i }) => !passages || !memeDuree || !fs.existsSync(fichier(i)) || passages.some(([de, a]) => p[1] / fps >= de && p[0] / fps <= a));
  for (const { i } of aFaire) fs.rmSync(fichier(i), { force: true });
  fs.writeFileSync(repere, String(n));
  console.log(`${aFaire.length} morceau(x) sur ${plages.length} à dessiner`);
  const travailleur = async (nav) => {
    for (let m; (m = aFaire.shift()); ) {
      const tmp = fichier(m.i).replace(".mp4", ".tmp.mp4");
      await renderMedia({
        composition, serveUrl, codec: "h264", outputLocation: tmp, muted: true, inputProps, puppeteerInstance: nav, browserExecutable, chromiumOptions, frameRange: m.p,
        imageFormat: "jpeg", jpegQuality: 92, crf: 20, pixelFormat: "yuv420p", concurrency: 1,
      });
      fs.renameSync(tmp, fichier(m.i));
      console.log(`morceau ${m.i + 1}/${plages.length} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
    }
  };
  const autres = await Promise.all(Array.from({ length: Math.max(1, os.cpus().length) - 1 }, () => openBrowser("chrome", { browserExecutable, chromiumOptions })));
  await Promise.all([navigateur, ...autres].map(travailleur));
  await Promise.all(autres.map((nav) => nav.close({ silent: true })));
  const liste = path.join(dossier, "liste.txt");
  fs.writeFileSync(liste, plages.map((_, i) => `file '${fichier(i)}'`).join("\n"));
  // Le son est encodé par ffmpeg : l'encodeur AAC livré avec Remotion (libfdk, 48 kHz) ajoute parfois un claquement de 4 ms à +5 dB.
  const mix = path.join(racine, "public", "episodes", id, "mix.wav");
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", liste, "-i", mix, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", output]);
  console.log(`Vidéo : ${output} en ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
await navigateur.close({ silent: true });
