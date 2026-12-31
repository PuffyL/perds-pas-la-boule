import React from "react";
import { Frappe, Karaoke, melange, prog, useTemps } from "../../../../src/commun";
import { AUTRES, Alma, AlmaB, AlmaN, AlmaQ, Aura, Boussole, Bulle, Casiers, Elimine, Epreuve, Fiche, Fracas, Frere, Gros, Juge, N, Perso, ROLES, Rebours, Rempart, Souverain, Suite, Vue, casque, coiffe, eteint } from "../../kit/epreuves";

const BB = coiffe(Boussole, "blanc"), FN = coiffe(Fracas, "noir"), FQ = coiffe(Fracas, "?"), FB = coiffe(Fracas, "blanc"), BQ = coiffe(Boussole, "?"), BoE = eteint(Boussole);
/** La file sur ses marches : Boussole derrière voit tout, Fracas ne voit qu'Alma, Alma ne voit personne. */
const File: React.FC<{ s: number; al: Perso; fr: Perso; bo: Perso; vueB?: number; vueF?: number; parleB?: number; parleF?: number; moueB?: "neutre" | "peur" | "choc"; moueF?: "neutre" | "peur" | "choc" }> = ({ s, al: A1, fr: F1, bo: B1, vueB = 0, vueF = 0, parleB = 0, parleF = 0, moueB = "neutre", moueF = "neutre" }) => <g>
  {[[-900, 1130, 1240], [360, 1300, 360], [720, 1470, 360]].map(([x, y, w], i) => <g key={i}><rect x={x} y={y} width={w + (i === 2 ? 1200 : 0)} height={1900} fill={["#2F3768", "#283058", "#212849"][i]} /><rect x={x} y={y} width={w + (i === 2 ? 1200 : 0)} height={14} fill={N.or} opacity={0.7} /></g>)}
  <Aura x={180} y={800} r={300} c={AUTRES[7].c} o={0.5} s={s} /><Aura x={540} y={960} r={300} c="#FF7A3D" o={0.5} s={s} />
  <B1 s={s} x={180} y={1135} z={0.66} moue={moueB} parle={parleB} regard={{ x: 0.95, y: 0.2 }} /><F1 s={s + 1} x={540} y={1305} z={0.66} moue={moueF} parle={parleF} regard={{ x: 0.95, y: 0.2 }} /><A1 s={s + 2} x={900} y={1475} z={0.66} moue="neutre" regard={{ x: 0.95, y: 0 }} />
  {([[vueB, 235, 590, 500, 700], [vueB, 235, 570, 860, 850], [vueF, 600, 760, 860, 890]] as const).map(([k, a, b, c, e], i) => k > 0 && <path key={i} d={`M${a} ${b} Q${(a + c) / 2} ${Math.min(b, e) - 90} ${a + (c - a) * k} ${b + (e - b) * k}`} fill="none" stroke={i < 2 ? "#FFC98C" : "#FF9E73"} strokeWidth={13} strokeDasharray="26 18" strokeLinecap="round" />)}</g>;
const Casque: React.FC<{ x: number; y: number; z: number; c: "blanc" | "noir" }> = ({ x, y, z, c }) => <g transform={`translate(${x} ${y}) scale(${z})`}>{casque(c)}</g>;

export default () => {
  const { s, d, f, mot, parle, duree } = useTemps(), u = (i: string) => d(i) - 0.06, m = (i: string, x: string, r = 1) => mot(i, x, r) - 0.06, t0 = d("t"), t1 = f("t") - 0.06, ouvre = m("a9", "Sa"), fin = f("s1") + 0.05, BO = AUTRES[7].c;
  const cinq = (t: number) => (["blanc", "blanc", "blanc", "noir", "noir"] as const).map((c, i) => s > (i < 3 ? m("j1", "Cinq") + 0.15 + i * 0.15 : t + (i - 3) * 0.12) && <Casque key={i} x={i < 3 ? 210 + i * 330 : 375 + (i - 3) * 330} y={i < 3 ? 760 : 1120} z={0.9} c={c} />);
  return (
    <>
      <Gros a={0} b={m("a1", "Et")} F={AlmaQ} e="coupe" t="#2A2F66" k={1.45} dessus={<Frappe txt="QUELLE COULEUR ?" a={0} y={230} taille={170} c={N.encre} fond={N.or} />} />
      <Vue a={m("a1", "Et")} b={u("j1")} e="gauche" z={[1, 1.08]} chocs={[[mot("a1", "seule"), 20]]}><File s={s} al={AlmaQ} fr={FN} bo={BB} /></Vue>
      <Epreuve a={u("j1")} b={m("j1", "Cinq")} n={3} />
      <Vue a={m("j1", "Cinq")} b={m("j1", "pose") - 0.1} e="bas" z={[1, 1.06]} dessus={<Frappe txt="3 BLANCS, 2 NOIRS" a={m("j1", "blancs")} y={330} taille={150} c={N.encre} fond="#fff" />}>{cinq(m("j1", "deux"))}</Vue>
      <Vue a={m("j1", "pose") - 0.1} b={u("j2")} e="frappe" z={[1.02, 1.08]} chocs={[[m("j1", "pose") + 0.1, 24]]}><File s={s} al={AlmaQ} fr={FQ} bo={BQ} /></Vue>
      <Vue a={u("j2")} b={m("j2", "Trouvez")} e="gauche" z={[1.04, 1.12]}><File s={s} al={AlmaQ} fr={FQ} bo={BQ} vueB={prog(s, u("j2") + 0.3, u("j2") + 0.9)} vueF={prog(s, u("j2") + 0.8, u("j2") + 1.4)} /></Vue>
      <Juge a={m("j2", "Trouvez")} b={m("j2", "Une")} doigt k={1.4} />
      <Juge a={m("j2", "Une")} b={u("a2")} e="droite" k={1.9} dessus={<Frappe txt="1 ERREUR = ÉLIMINÉ" a={m("j2", "erreur")} y={260} taille={150} c="#fff" fond={N.rouge} />} />
      <Gros a={u("a2")} b={u("a3")} F={AlmaQ} e="droite" t="#2A2F66" k={1.45} pose={{ regard: { x: Math.sin(s * 4), y: 0 } }} />
      <Vue a={u("a3")} b={m("a3", "Boussole")} e="gauche" z={[1.25, 1.3]} x={[640, 660]} y={[1000, 1000]}><File s={s} al={AlmaQ} fr={FN} bo={BB} vueF={prog(s, m("a3", "voit"), m("a3", "voit") + 0.5)} /></Vue>
      <Vue a={m("a3", "Boussole")} b={u("j3")} e="droite" z={[1.1, 1.16]} x={[480, 480]}><File s={s} al={AlmaQ} fr={FN} bo={BB} vueB={prog(s, m("a3", "voit", 2), m("a3", "voit", 2) + 0.5)} /></Vue>
      <Juge a={u("j3")} b={u("b1")} doigt k={1.4} />
      <Gros a={u("b1")} b={m("b1", "Et")} F={BB} qui="boussole" e="gauche" t="#7A4A1E" c={BO} k={1.4} pose={{ regard: { x: 0.9, y: 0.2 } }} />
      <Gros a={m("b1", "Et")} b={u("j4")} F={BB} qui="boussole" e="droite" t="#7A4A1E" c={BO} k={1.6} pose={{ moue: "peur" }} dessus={<Frappe txt="JE NE SAIS PAS" a={m("b1", "sais")} y={230} taille={170} c={N.encre} fond="#FFC98C" />} />
      <Juge a={u("j4")} b={u("f1")} e="frappe" k={1.9} />
      <Gros a={u("f1")} b={u("a4")} F={FN} qui="fracas" e="gauche" t="#7A2E1E" c="#FF7A3D" k={1.45} pose={{ moue: "colere" }} dessus={<Frappe txt="JE NE SAIS PAS" a={m("f1", "je")} y={230} taille={170} c={N.encre} fond="#FF9E73" />} />
      <Vue a={u("a4")} b={m("a4", "Et")} e="frappe" z={[1.04, 1.12]}><File s={s} al={AlmaQ} fr={FN} bo={BB} /></Vue>
      <Gros a={m("a4", "Et")} b={t0} F={AlmaQ} e="droite" k={1.45} pose={{ moue: "malin", md: [80, -470], gd: "index", rd: -85 }} />
      <Vue a={t0} b={t0 + 2} e="gauche" z={[1.02, 1.05]} y={[870, 870]}><File s={s} al={AlmaQ} fr={FN} bo={BB} vueB={1} vueF={1} /><Bulle x={350} y={395} txt="JE NE SAIS PAS" a={0} c="#FFC98C" /></Vue>
      <Gros a={t0 + 2} b={t0 + 3.5} F={AlmaQ} t="#2A2F66" k={1.45} pose={{ moue: "soupcon", regard: { x: Math.sin(s * 5), y: -0.6 } }} />
      <Vue a={t0 + 3.5} b={t1} e="gauche" t="#7A1E2E" z={[1.08, 1.14]}><File s={s} al={AlmaQ} fr={FN} bo={BB} vueB={1} vueF={1} /></Vue>
      <Vue a={t1} b={m("a5", "Donc")} e="frappe" eclair z={[1.02, 1.05]} y={[870, 870]}><File s={s} al={AlmaN} fr={FN} bo={BQ} vueB={prog(s, t1 + 0.1, m("a5", "noirs"))} /><Bulle x={250} y={395} txt="BLANC !" a={m("a5", "saurait")} barre={m("a5", "blanc") + 0.35} /></Vue>
      <Vue a={m("a5", "Donc")} b={u("a6")} e="droite" z={[1.02, 1.05]} y={[870, 870]}><File s={s} al={AlmaQ} fr={FQ} bo={BB} vueB={1} /><Bulle x={420} y={395} txt="AU MOINS 1 BLANC" a={m("a5", "voit")} c="#FFC98C" /></Vue>
      <Vue a={u("a6")} b={m("a6", "le")} e="gauche" z={[1.14, 1.2]} x={[600, 620]} y={[980, 980]}><File s={s} al={AlmaN} fr={FQ} bo={BB} vueF={prog(s, m("a6", "Si"), m("a6", "noir"))} /></Vue>
      <Vue a={m("a6", "le")} b={u("a7")} e="droite" z={[1.14, 1.2]} x={[600, 620]} y={[980, 980]}><File s={s} al={AlmaN} fr={FB} bo={BB} vueF={1} /><Bulle x={620} y={560} txt="BLANC !" a={m("a6", "blanc")} barre={m("a6", "aurait")} /></Vue>
      <Gros a={u("a7")} b={f("a7") + 0.05} F={AlmaQ} qui="alma" e="frappe" k={1.45} t="#2A2F66" pose={{ moue: "malin" }} />
      <Gros a={f("a7") + 0.05} b={u("j5")} F={AlmaB} e="coupe" eclair k={1.5} t="#1F5E4A" c="#FFF2CF" pose={{ moue: "sourire" }} />
      <Juge a={u("j5")} b={m("j5", "Choisis")} e="droite" k={1.4} />
      <Vue a={m("j5", "Choisis")} b={u("a8")} e="gauche" z={[1.04, 1.12]} dessus={<Frappe txt="QUI PART ?" a={m("j5", "celui")} y={330} taille={220} c="#fff" fond={N.rouge} />}>{([[Fracas, "#FF7A3D"], [Boussole, BO]] as const).map(([F, c], i) => <g key={i}><Aura x={290 + i * 500} y={900} r={430} c={c} s={s} /><F s={s + i} x={290 + i * 500} y={1720} z={1.05} moue="peur" /></g>)}</Vue>
      <Gros a={u("a8")} b={m("a8", "Avec")} F={Boussole} e="droite" t="#7A4A1E" c={BO} k={1.4} />
      <Vue a={m("a8", "Avec")} b={u("a9")} e="gauche" t="#20505E" z={[1, 1.1]}><Aura x={540} y={900} r={620} c={N.turquoise} o={0.6} s={s} /><Frere s={s} x={540} y={1760} z={1.15} moue="sourire" md={[200, -860]} gd="paume" /></Vue>
      <Gros a={u("a9")} b={ouvre} F={Alma} qui="alma" e="frappe" k={1.6} t="#2A2F66" pose={{ moue: "triste", md: [140, -620], gd: "index", rd: -40 }} />
      <Vue a={ouvre} b={u("a10")} e="droite" z={[1, 1.08]}><BoE s={s} x={230} y={1700} z={0.95} moue="triste" regard={{ x: 0.8, y: 0.2 }} /><Alma s={s} x={840} y={1700} z={0.95} moue="peur" regard={{ x: -0.9, y: 0 }} mg={[-240, -560]} gg="paume" /><Aura x={melange(260, 640, prog(s, ouvre, u("a10") - 0.1))} y={1160} r={260} c={BO} o={1} s={s} /><circle cx={melange(260, 640, prog(s, ouvre, u("a10") - 0.1))} cy={1160} r={46} fill="#fff" /></Vue>
      <Gros a={u("a10")} b={u("a10b")} F={Alma} e="frappe" k={1.5} t="#1B2550" pose={{ moue: "triste", regard: { x: 0, y: 1 }, mg: [-150, -520], md: [150, -520], gg: "paume", gd: "paume", rg: -110, rd: -70 }} fond={<Aura x={540} y={1300} r={420} c={BO} o={0.9 * (1 - prog(s, u("a10"), f("a10") + 0.1))} s={s} />} dessus={<Frappe txt="ENCORE RIEN." a={f("a10")} y={300} taille={200} c={N.encre} fond="#fff" />} />
      <Vue a={u("a10b")} b={m("a10b", "Je")} e="gauche" t="#7A2E1E" z={[1, 1.08]}><g style={{ filter: "grayscale(0.85)" }}><Rempart s={s} x={300} y={1760} z={1.05} moue="triste" /></g><g style={{ filter: "grayscale(0.85)" }}><Boussole s={s} x={780} y={1760} z={1.05} moue="triste" /></g></Vue>
      <Gros a={m("a10b", "Je")} b={u("a11")} F={Alma} e="droite" k={1.7} t="#1B2550" pose={{ moue: "peur" }} />
      <Vue a={u("a11")} b={m("a11", "encore")} nu e="gauche" z={[1.25, 1.12]} x={[300, 700]} y={[900, 900]}><Casiers s={s} /></Vue>
      <Vue a={m("a11", "encore")} b={u("a12")} nu e="frappe" z={[1.1, 1.3]} x={[540, 530]} y={[920, 940]} chocs={[[mot("a11", "fermé"), 16]]}><Casiers s={s} lueur={1} /></Vue>
      <Vue a={u("a12")} b={u("a12b")} nu e="coupe" z={[1.9, 2.4]} x={[530, 530]} y={[900, 860]}><Casiers s={s} lueur={1} nom={prog(s, m("a12", "nom"), m("a12", "nom") + 0.3)} /></Vue>
      <Vue a={u("a12b")} b={u("s1") - 0.2} nu e="gauche" z={[1.15, 1.25]} x={[500, 500]} y={[960, 960]}><Casiers s={s} lueur={1} nom={1} /><Alma s={s} x={190} y={1900} z={1.15} moue="peur" regard={{ x: 0.9, y: -0.2 }} md={[melange(180, 330, prog(s, u("a12b"), f("a12b"))), -700]} gd="paume" rd={-10} /></Vue>
      <Vue a={u("s1") - 0.2} b={fin} e="droite" t="#3A2470" z={[1.02, 1.14]}><Aura x={760} y={820} r={620} c={N.mauve} o={0.6} s={s} /><Alma s={s} x={270} y={1880} z={1.2} moue="choc" regard={{ x: 0.9, y: 0 }} /><Souverain s={s} x={760} y={1960} z={1.4} moue="soupcon" parle={parle("souverain")} regard={{ x: -0.8, y: 0 }} /></Vue>
      <Suite a={fin} b={duree + 1} F={Souverain} txt="TU OUVRIRAIS ?" aura={N.mauve} pose={{ moue: "soupcon" }} />

      <Fiche a={u("a2")} b={u("j3")} titre="3 blancs, 2 noirs" lignes={[]} />
      <Fiche a={m("a4", "Et")} b={t1} titre="3 blancs, 2 noirs" lignes={[]} />
      <Fiche a={t1} b={m("a5", "Donc")} titre="Si Boussole voyait 2 noirs…" lignes={[]} tf="#FFC98C" />
      <Fiche a={m("a5", "Donc")} b={u("a6")} titre="Mais il ne savait pas." lignes={[]} tf="#FFC98C" />
      <Fiche a={u("a6")} b={m("a6", "aurait")} titre="Si Alma avait un noir…" lignes={[]} tf="#FF9E73" />
      <Fiche a={m("a6", "aurait")} b={u("a7")} titre="Mais il ne savait pas." lignes={[]} tf="#FF9E73" />
      <Rebours />
      <Karaoke roles={ROLES} y={1300} taille={112} yParLigne={{ a3: 1560, a5: 1560, a6: 1560, a4: 1500, j2: 1500 }} tais={[[t0, t1], [m("b1", "sais") - 0.3, u("j4")]]} />
    </>
  );
};
