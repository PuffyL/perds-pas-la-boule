import React from "react";
import { Frappe, Karaoke, melange, prog, useTemps } from "../../../../src/commun";
import { AUTRES, Alma, Aura, Boussole, Bracelet, Chute, Compteur, Elimine, Epreuve, Fiche, Fracas, Frere, Gros, Juge, Lampe, N, Passant, Plomb, Pont, ROLES, Racine, Rebours, Souverain, Suite, Vif, Vue, doux, etapes } from "../../kit/epreuves";

export default () => {
  const { s, d, f, mot, parle, duree } = useTemps(), u = (i: string) => d(i) - 0.06, m = (i: string, x: string, r = 1) => mot(i, x, r) - 0.06, t0 = d("t"), t1 = f("t") - 0.06;
  const B = AUTRES[7].c, FR = "#FF7A3D", nous = (p: number[]): Passant[] => [{ F: Souverain, n: 1, c: N.mauve, p: p[0], i: 0 }, { F: Alma, n: 2, c: N.turquoise, p: p[1], i: 1 }, { F: Boussole, n: 5, c: B, p: p[2], i: 2 }, { F: Fracas, n: 10, c: FR, p: p[3], i: 3 }];
  // l'autre équipe : la navette de Vif
  const v = [m("a5", "Deux"), m("a5", "un"), m("a5", "Cinq"), m("a5", "un", 2), m("a5", "Puis"), m("a5", "Ça")], tombe = f("a5") + 0.06;
  const vif = etapes(s, 0, [[v[0], v[1], 1], [v[1], v[2], 0], [v[2], v[3], 1], [v[3], v[4], 0], [v[4], tombe + 0.6, 0.62]]), eux: Passant[] = [{ F: Vif, n: 1, c: "#FFE066", p: vif, i: 0 }, { F: AUTRES[9].F, n: 2, c: AUTRES[9].c, p: etapes(s, 0, [[v[0], v[1], 1]]), i: 1 }, { F: Racine, n: 5, c: "#7CFF9B", p: etapes(s, 0, [[v[2], v[3], 1]]), i: 2 }, { F: Plomb, n: 10, c: "#8C93B5", p: etapes(s, 0, [[v[4], tombe + 0.6, 0.5]]), i: 3 }];
  const cv = s < v[1] ? 2 * prog(s, v[0], v[1]) : s < v[2] ? 3 : s < v[3] ? 3 + 5 * prog(s, v[2], v[3]) : s < v[4] ? 9 : 9 + 8 * prog(s, v[4], tombe);
  // la bonne solution
  const r = m("a7", "Il"), e0 = u("a8"), k = u("a9"), k2 = m("a9", "Et"), fin9 = f("a9") - 0.1;
  const pS = etapes(s, 0, [[u("a7"), r, 1], [r, e0 - 0.1, 0], [k2, fin9, 1]]), pA = etapes(s, 0, [[u("a7"), r, 1], [k, k2, 0], [k2, fin9, 1]]), pL = etapes(s, 0, [[e0, k - 0.15, 1]]), la = s < e0 ? pS : s < k ? pL : pA;
  const cn = etapes(s, 0, [[u("a7"), r, 2], [r, e0 - 0.1, 3], [e0, k - 0.15, 13], [k, k2, 15], [k2, fin9, 17]]);
  const noms = (a: number, b: number, F: typeof Alma, c: string, n: string, e: "gauche" | "droite") => <Gros a={a} b={b} F={F} c={c} e={e} k={1.4} dessus={<Frappe txt={n} a={a + 0.05} y={330} taille={230} c={N.encre} fond={c} />} />;
  const nuit = <><Aura x={540} y={500} r={700} c={N.mauve} o={0.35} s={s} /><path d="M-900 1360 H1980 V3000 H-900 Z" fill="#8A6030" />{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-300 + i * 130} 1360 L${-600 + i * 190} 2400`} stroke="#4A3216" strokeWidth={12} />)}</>;
  return (
    <>
      <Vue a={0} b={m("a1", "Une")} z={[1, 1.1]} chocs={[[0.06, 18]]} dessus={<Frappe txt="17 MINUTES" a={0} y={330} taille={230} c={N.encre} fond={N.or} />}><Pont s={s} gens={nous([0, 0, 0, 0])} /></Vue>
      <Vue a={m("a1", "Une")} b={m("a1", "Et")} e="frappe" t="#6A4A1E"><Lampe x={540} y={860} z={3.4} s={s} /></Vue>
      <Vue a={m("a1", "Et")} b={u("j1")} e="droite" z={[1.05, 1.15]} t="#7A1E2E" chocs={[[mot("a1", "tombe"), 34]]}><Pont s={s} gens={[]} chute={prog(s, mot("a1", "tombe"), mot("a1", "tombe") + 0.9)} /></Vue>
      <Epreuve a={u("j1")} b={m("j1", "Traversez")} n={2} />
      <Vue a={m("j1", "Traversez")} b={m("j1", "Deux", 2)} e="gauche"><Pont s={s} gens={nous([0, 0, 0, 0])} /></Vue>
      <Vue a={m("j1", "Deux", 2)} b={m("j1", "jamais")} e="droite" z={[1.15, 1.25]} y={[1000, 1000]}><Pont s={s} gens={nous([0.4, 0.55, 0, 0])} lampe={0.5} /></Vue>
      <Juge a={m("j1", "jamais")} b={u("a2")} e="frappe" doigt k={1.4} />
      {noms(u("a2"), m("a2", "Moi"), Souverain, N.mauve, "1 MINUTE", "gauche")}
      {noms(m("a2", "Moi"), m("a2", "Boussole"), Alma, N.turquoise, "2 MINUTES", "droite")}
      {noms(m("a2", "Boussole"), m("a2", "Fracas"), Boussole, B, "5 MINUTES", "gauche")}
      {noms(m("a2", "Fracas"), u("a3"), Fracas, FR, "10 MINUTES", "droite")}
      <Vue a={u("a3")} b={u("v1")} e="bas" z={[1.05, 1.15]} dessus={<Frappe txt="LE PLUS LENT DÉCIDE" a={m("a3", "plus")} y={330} taille={170} c={N.encre} fond={FR} />}><Pont s={s} gens={nous([melange(0.2, 0.55, prog(s, u("a3"), u("v1"))), 0, 0, melange(0.1, 0.42, prog(s, u("a3"), u("v1")))])} lampe={0.5} /></Vue>
      <Gros a={u("v1")} b={m("v1", "accompagne")} F={Vif} qui="vif" c="#FFE066" e="droite" pose={{ moue: "malin", md: [200, -520], gd: "pouce" }} />
      <Vue a={m("v1", "accompagne")} b={u("a4")} e="gauche" z={[1, 1.06]}>{[AUTRES[9].F, Racine, Plomb].map((F, i) => <F key={i} s={s + i} x={170 + i * 250} y={1560} z={0.85} moue="sourire" regard={{ x: 0.9, y: 0 }} />)}<Aura x={890} y={1000} r={400} c="#FFE066" s={s} /><Vif s={s} x={890} y={1640} z={1} moue="malin" parle={parle("vif")} mg={[-210, -560]} gg="paume" /></Vue>
      <Vue a={u("a4")} b={v[0]} e="droite" z={[1.02, 1.1]} dessus={<Frappe txt="ÉQUIPE DE VIF" a={u("a4") + 0.1} y={300} taille={150} c={N.encre} fond="#FFE066" />}><Pont s={s} gens={eux} lampe={vif} /></Vue>
      <Vue a={v[0]} b={v[2]} z={[1.02, 1.06]} y={[980, 980]}><Pont s={s} gens={eux} lampe={vif} /></Vue>
      <Vue a={v[2]} b={v[4]} e="droite" z={[1.04, 1.08]} y={[980, 980]}><Pont s={s} gens={eux} lampe={vif} /></Vue>
      <Vue a={v[4]} b={tombe + 0.55} e="gauche" t="#7A1E2E" z={[1.06, 1.14]} y={[1000, 1040]} chocs={[[tombe, 44]]}><Pont s={s} gens={eux} lampe={vif} chute={prog(s, tombe, tombe + 0.7)} /></Vue>
      <Chute a={tombe + 0.55} b={u("j2")} gens={[Vif, Plomb]} />
      <Elimine a={u("j2")} b={u("a6")} gens={[Vif, Plomb]} quand={mot("j2", "éliminés") - 0.04} />
      <Vue a={u("a6")} b={m("a6", "Tu")} e="frappe" z={[1, 1.06]}><Pont s={s} gens={nous([0, 0, 0, 0])} /></Vue>
      <Gros a={m("a6", "Tu")} b={t0} F={Alma} e="droite" pose={{ md: [80, -470], gd: "index", rd: -85 }} />
      <Vue a={t0} b={t0 + 2} e="gauche" z={[1.02, 1.07]}><Pont s={s} gens={nous([0, 0, 0, 0])} /></Vue>
      <Gros a={t0 + 2} b={t0 + 3.5} F={Alma} k={1.4} t="#2A2F66" pose={{ moue: "soupcon", regard: { x: Math.sin(s * 5), y: -0.6 } }} />
      <Vue a={t0 + 3.5} b={t1} e="gauche" t="#7A1E2E" z={[1.03, 1.08]}><Pont s={s} gens={nous([0, 0, 0, 0])} /></Vue>
      <Vue a={t1} b={r} e="frappe" eclair z={[1.04, 1.1]}><Pont s={s} gens={nous([pS, pA, pL, pL])} lampe={la} /></Vue>
      <Vue a={r} b={e0} e="coupe" z={[1.05, 1.08]}><Pont s={s} gens={nous([pS, pA, pL, pL])} lampe={la} /></Vue>
      <Vue a={e0} b={k} e="droite" z={[1.02, 1.08]}><Pont s={s} gens={nous([pS, pA, pL * 0.99, pL])} lampe={la} /></Vue>
      <Vue a={k} b={k2} e="gauche" z={[1.02, 1.06]}><Pont s={s} gens={nous([pS, pA, pL, pL])} lampe={la} /></Vue>
      <Vue a={k2} b={u("a10")} e="droite" z={[1.02, 1.09]} t="#1F5E4A"><Pont s={s} gens={nous([pS, pA, pL, pL])} lampe={la} chute={prog(s, f("a9") + 0.1, f("a9") + 0.9)} /></Vue>
      <Vue a={u("a10")} b={u("a11")} e="bas" t="#2A2F66" z={[1, 1.1]}>{nuit}<Alma s={s} x={300} y={1720} z={1.05} moue="soupcon" regard={{ x: 0.9, y: 0 }} /><Souverain s={s} x={800} y={1720} z={1.05} moue="neutre" regard={{ x: 0.3, y: -0.2 }} /><Lampe x={550} y={1180} s={s} /></Vue>
      <Gros a={u("a11")} b={u("s1")} F={Alma} qui="alma" e="gauche" t="#2A2F66" pose={{ moue: "soupcon", regard: { x: 0.8, y: 0 } }} />
      <Gros a={u("s1")} b={u("s2")} F={Souverain} qui="souverain" e="droite" t="#3A2470" c={N.mauve} pose={{ moue: "malin", regard: { x: -0.7, y: 0 } }} />
      <Vue a={u("s2")} b={m("s2", "Et")} e="gauche" t="#3A2470" z={[1.05, 1.12]}><Aura x={760} y={820} r={560} c={N.mauve} s={s} /><Alma s={s} x={230} y={1720} z={1} moue="peur" regard={{ x: 0.9, y: 0 }} /><Souverain s={s} x={740} y={2000} z={1.4} moue="neutre" parle={parle("souverain")} regard={{ x: -0.8, y: 0.2 }} mg={[-200, -600]} gg="index" /></Vue>
      <Gros a={m("s2", "Et")} b={u("a12")} F={Souverain} qui="souverain" e="frappe" k={1.9} t="#3A2470" c={N.mauve} ombre={0.35} pose={{ moue: "malin" }} dessus={<Frappe txt="TU PERDRAS" a={mot("s2", "perdras") - 0.04} y={330} taille={200} c="#fff" fond={N.rouge} />} />
      <Gros a={u("a12")} b={u("s3")} F={Alma} qui="alma" e="gauche" k={1.7} t="#3A1E3E" pose={{ moue: "colere", regard: { x: 0.7, y: 0 } }} />
      <Gros a={u("s3")} b={m("s3", "Et")} F={Souverain} qui="souverain" e="droite" t="#3A2470" c={N.mauve} pose={{ moue: "neutre", regard: { x: -0.6, y: 0 } }} />
      <Vue a={m("s3", "Et")} b={u("a13")} e="gauche" t="#20505E" z={[1.0, 1.12]}><Aura x={540} y={900} r={620} c={N.turquoise} o={0.6} s={s} /><g opacity={1 - 0.75 * prog(s, mot("s3", "retrouves"), f("s3"))}><Frere s={s} x={540} y={1760} z={1.15} moue="sourire" md={[200, -860]} gd="paume" /></g></Vue>
      <Vue a={u("a13")} b={m("a13", "Un")} e="droite" t="#3A2470" z={[1.05, 1.15]}><Souverain s={s} x={540} y={1980} z={1.45} moue="malin" regard={{ x: 0, y: 0.8 }} md={[130, -470]} gd={s > u("a13") + 0.4 ? "paume" : "poing"} rd={-90} /></Vue>
      <Vue a={m("a13", "Un")} b={u("a14")} e="frappe" t="#3A2470" z={[1, 1.15]}><Bracelet x={540} y={melange(980, 860, doux(s, m("a13", "Un"), m("a13", "Un") + 0.5))} z={2.3} s={s} /></Vue>
      <Gros a={u("a14")} b={f("a14") + 0.05} F={Alma} e="gauche" k={2} t="#20505E" pose={{ moue: "choc" }} />
      <Suite a={f("a14") + 0.05} b={duree + 1} F={Alma} txt="OÙ EST SON FRÈRE ?" fond={N.turquoise} c={N.encre} t="#20505E" pose={{ moue: "choc" }} />

      <Compteur a={v[0]} b={tombe + 0.55} v={cv} rouge={s > v[4]} />
      <Fiche a={u("a6")} b={t1} titre="17 minutes. 2 à la fois." lignes={[{ txt: "Souverain 1  ·  Alma 2", c: "#CFA8FF" }, { txt: "Boussole 5  ·  Fracas 10", c: "#FFC98C" }]} />
      <Compteur a={t1} b={u("a10")} v={cn} vert={s > k2 + 0.4} />
      <Rebours />
      <Karaoke roles={ROLES} y={1300} taille={112} yParLigne={{ a3: 1430, a4: 1430, a5: 1430, a6: 1430, a7: 1430, a8: 1430, a9: 1430 }} tais={[[0, m("a1", "Une")], [t0, t1]]} />
    </>
  );
};
