import { creerRacine } from "./Cadre";

/* « Perds pas la boule ». Chaque dossier episodes/<id>/ contenant scene.tsx et episode.json devient une vidéo. Les autres chaînes ont leur propre entrée : chaines/<nom>/entree.ts. */
export const Racine = creerRacine(require.context("../episodes", true, /scene\.tsx$/), require.context("../episodes", true, /episode\.json$/));
