// À quelle chaîne appartient un épisode ? Le préfixe de son identifiant le dit (jumeau de chaines.py, voir docs/chaines.md).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
export const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export const chaineDe = (id) => {
  const base = path.join(racine, "chaines");
  for (const nom of fs.existsSync(base) ? fs.readdirSync(base).sort() : []) {
    const f = path.join(base, nom, "chaine.json");
    if (!fs.existsSync(f)) continue;
    const c = JSON.parse(fs.readFileSync(f, "utf8"));
    if (id.startsWith(`${c.prefixe}-`)) return { ...c, nom, episodes: path.join(base, nom, "episodes"), entree: path.join(base, nom, "entree.ts"), projet: path.join("chaines", nom), paquet: `chaine-${nom}-bundle` };
  }
  return { nom: "perds-pas-la-boule", episodes: path.join(racine, "episodes"), entree: path.join(racine, "src/index.ts"), projet: ".", paquet: "perds-pas-la-boule-bundle" };
};
