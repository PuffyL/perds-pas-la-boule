// Fabrique l'image de la story qui annonce une vidéo : node moteur/story.mjs <couverture> <sortie.jpg>
// JPEG 1080 x 1920. Rien d'important dans les bandes que l'application recouvre (haut 250, bas 340).
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";
const [couverture, sortie] = process.argv.slice(2);
if (!couverture || !sortie) { console.error("usage : node moteur/story.mjs <couverture> <sortie.jpg>"); process.exit(1); }
const require = createRequire(import.meta.url);
let playwright;
try { playwright = require("playwright"); } catch { playwright = require(execSync("npm root -g").toString().trim() + "/playwright"); }
const octets = readFileSync(couverture);
const type = octets[0] === 0x89 ? "png" : octets.subarray(8, 12).toString() === "WEBP" ? "webp" : "jpeg";
const image = `data:image/${type};base64,${octets.toString("base64")}`;
const page = `<!doctype html><meta charset="utf-8"><style>
*{margin:0;box-sizing:border-box}
body{width:1080px;height:1920px;overflow:hidden;position:relative;background:#111;color:#fff;text-align:center;font-family:"Arial Black","Liberation Sans","DejaVu Sans",Arial,sans-serif;font-weight:900}
.fond{position:absolute;inset:-80px;background:url(${image}) center/cover;filter:blur(38px) brightness(.45)}
.haut,.bas{position:absolute;left:60px;right:60px;line-height:1.05}
.haut{top:262px;font-size:92px}.bas{top:1488px;font-size:56px}
img{position:absolute;left:230px;top:376px;width:620px;height:1090px;object-fit:cover;border-radius:44px;border:10px solid #fff}
</style><div class="fond"></div><div class="haut">NOUVELLE VIDÉO</div><img src="${image}"><div class="bas">À voir sur le profil</div>`;
const nav = await playwright.chromium.launch();
try {
  const p = await nav.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(page, { waitUntil: "load" });
  if (!(await p.evaluate(() => document.querySelector("img").naturalWidth))) throw new Error("couverture illisible");
  await p.screenshot({ path: sortie, type: "jpeg", quality: 90 });
} finally { await nav.close(); }
