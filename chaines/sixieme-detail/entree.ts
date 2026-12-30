import { registerRoot } from "remotion";
import { creerRacine } from "../../src/Cadre";

/* Tout ce qui est dans episodes/ devient une vidéo de « Le Sixième Détail », et rien d'autre. */
registerRoot(creerRacine(require.context("./episodes", true, /scene\.tsx$/), require.context("./episodes", true, /episode\.json$/), "#241640"));
