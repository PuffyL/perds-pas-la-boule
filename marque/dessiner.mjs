// Photo de profil (1080 x 1080) et bannière YouTube (2560 x 1440) : node marque/dessiner.mjs
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
const ici = path.dirname(fileURLToPath(import.meta.url)), racine = path.resolve(ici, "..");
const base = "/opt/pw-browsers";
const local = fs.existsSync(base) ? fs.readdirSync(base).filter((n) => /^chromium_headless_shell-\d+$/.test(n)).sort().reverse().map((d) => path.join(base, d, "chrome-headless-shell-linux64", "chrome-headless-shell")).find((p) => fs.existsSync(p)) : null;
const browserExecutable = process.env.CHROME_PATH ?? local ?? null, chromiumOptions = { gl: "swiftshader" };
const serveUrl = await bundle({ entryPoint: path.join(ici, "index.tsx"), publicDir: path.join(racine, "public"), outDir: path.join(os.tmpdir(), "perds-pas-la-boule-marque"), onProgress: () => {} });
const puppeteerInstance = await openBrowser("chrome", { browserExecutable, chromiumOptions });
for (const [id, fichier] of [["profil", "photo-de-profil.png"], ["banniere", "banniere-youtube.png"]]) {
  const composition = await selectComposition({ serveUrl, id, puppeteerInstance, browserExecutable });
  await renderStill({ composition, serveUrl, output: path.join(ici, fichier), imageFormat: "png", puppeteerInstance, browserExecutable, chromiumOptions });
  console.log(fichier);
}
await puppeteerInstance.close({ silent: true });
