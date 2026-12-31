import React from "react";
import { Frappe, Karaoke, melange, prog, useTemps } from "../../../../src/commun";
import { Alma, Aura, Balance, Elimine, Epreuve, Fiche, Foule, Fracas, Gros, Juge, Miroir, N, ROLES, Rebours, Souverain, Sphere, Suite, Vue, doux } from "../../kit/epreuves";

/** Les neuf sphères, en trois rangées de trois. */
const Neuf: React.FC<{ s: number; y?: number; r?: number; brise?: number; o?: [number, number, number]; or?: number }> = ({ s, y = 660, r = 104, brise = 0, o = [1, 1, 1], or = 0 }) => <g>{Array.from({ length: 9 }).map((_, i) => <Sphere key={i} s={s} x={270 + (i % 3) * 270} y={y + Math.floor(i / 3) * 260} r={r} o={o[Math.floor(i / 3)]} brise={brise} or={i === 4 ? or : 0} />)}</g>;
const Socle: React.FC = () => <g><rect x={90} y={1390} width={900} height={90} rx={16} fill="#2F3768" /><rect x={90} y={1390} width={900} height={14} fill={N.or} opacity={0.7} /></g>;
const Reste: React.FC<{ s: number; n: number; y?: number; or?: number; x?: number }> = ({ s, n, y = 1620, or = 0, x = 540 }) => <g>{Array.from({ length: n }).map((_, i) => <Sphere key={i} s={s} x={x + (i - (n - 1) / 2) * Math.min(130, 900 / n)} y={y} r={n > 7 ? 44 : 56} or={or} />)}</g>;

export default () => {
  const { s, d, f, mot, duree } = useTemps(), u = (i: string) => d(i) - 0.06, m = (i: string, x: string, r = 1) => mot(i, x, r) - 0.06, t0 = d("t"), t1 = f("t") - 0.06, FR = "#FF7A3D", boum = f("a3") + 0.05, fin = f("m1") + 0.05;
  const onde = (a: number) => [0, 1, 2].map((i) => { const t = (s - a) * 1.6 - i * 0.25; return t > 0 && t < 1 ? <circle key={i} cx={540} cy={900} r={120 + 700 * t} fill="none" stroke={FR} strokeWidth={26 * (1 - t)} /> : null; });
  return (
    <>
      <Vue a={0} b={m("a1", "Une")} z={[1, 1.07]} chocs={[[0.06, 18]]} dessus={<Frappe txt="9 SPHÈRES" a={0} y={300} taille={230} c={N.encre} fond={N.or} />}><Neuf s={s} /><Socle /></Vue>
      <Vue a={m("a1", "Une")} b={u("j1")} e="frappe" t="#7A1E2E" z={[1.05, 1.16]} dessus={<Frappe txt="1 PIÉGÉE" a={m("a1", "piégée")} y={300} taille={230} c="#fff" fond={N.rouge} />}><Neuf s={s} /><Aura x={540} y={920} r={560} c={N.rouge} o={0.3 + 0.3 * Math.sin(s * 12)} s={s} /><Socle /></Vue>
      <Epreuve a={u("j1")} b={m("j1", "La")} n={4} />
      <Vue a={m("j1", "La")} b={m("j1", "Trouvez")} e="droite" z={[1, 1.08]} dessus={<Frappe txt="PLUS LOURDE" a={m("j1", "plus")} y={300} taille={200} c={N.encre} fond={N.or} />}><Balance s={s} g={1} d={1} orD={1} pente={doux(s, m("j1", "plus"), m("j1", "lourde") + 0.2)} /></Vue>
      <Juge a={m("j1", "Trouvez")} b={u("j2")} doigt k={1.4} />
      <Vue a={u("j2")} b={m("j2", "Pas")} e="bas" z={[1, 1.06]} dessus={<Frappe txt="2 PESÉES" a={m("j2", "Deux")} y={300} taille={230} c={N.encre} fond={N.or} />}><Balance s={s} /></Vue>
      <Juge a={m("j2", "Pas")} b={u("f1")} e="droite" k={1.9} />
      <Gros a={u("f1")} b={m("f1", "Je")} F={Fracas} qui="fracas" e="gauche" c={FR} t="#7A2E1E" k={1.4} pose={{ moue: "malin", mg: [-150, -480], md: [150, -480] }} />
      <Gros a={m("f1", "Je")} b={u("a2")} F={Fracas} qui="fracas" e="frappe" c={FR} t="#7A2E1E" k={1.7} pose={{ moue: "colere", md: [220, -560], gd: "index" }} />
      <Gros a={u("a2")} b={m("a2", "Il")} F={Fracas} e="droite" c={FR} t="#7A2E1E" k={1.5} pose={{ parle: 1, moue: "colere", mg: [-120, -760], md: [120, -760], gg: "paume", gd: "paume" }} fond={onde(m("a2", "casse"))} chocs={[[mot("a2", "voix"), 26]]} />
      <Vue a={m("a2", "Il")} b={u("a3")} e="frappe" t="#7A2E1E" z={[1, 1.1]} chocs={[[mot("a2", "neuf"), 36]]}>{onde(m("a2", "Il"))}<Neuf s={s} brise={0.75 * prog(s, m("a2", "neuf"), m("a2", "neuf") + 1.1)} /><Socle /></Vue>
      <Vue a={u("a3")} b={boum} e="coupe" t="#7A1E2E" z={[1.2, 1.4]}><Aura x={540} y={920} r={300 + 500 * prog(s, u("a3"), boum)} c={N.rouge} o={1} s={s} /><Sphere s={s} x={540} y={920} r={150} or={1} /><Socle /></Vue>
      <Vue a={boum} b={u("j3")} e="coupe" eclair t="#FF7A3D" z={[1.1, 1]} chocs={[[boum + 0.03, 60]]}><Aura x={540} y={900} r={1100} c="#FFF2CF" o={1 - 0.6 * prog(s, boum, u("j3"))} s={s} /><Fracas s={s} x={540} y={melange(1300, 700, prog(s, boum, u("j3")))} z={melange(0.9, 0.5, prog(s, boum, u("j3")))} penche={(s - boum) * 420} moue="choc" mg={[-300, -760]} md={[300, -760]} /></Vue>
      <Elimine a={u("j3")} b={m("j3", "Alma")} gens={[Fracas]} quand={mot("j3", "éliminé") - 0.04} />
      <Gros a={m("j3", "Alma")} b={u("a4")} F={Alma} e="droite" k={1.5} t="#2A2F66" pose={{ moue: "peur" }} />
      <Vue a={u("a4")} b={m("a4", "J'en")} e="gauche" z={[1, 1.06]} dessus={<Frappe txt="1 CONTRE 1 : 4 PESÉES" a={m("a4", "quatre")} y={300} taille={140} c="#fff" fond={N.rouge} />}><Balance s={s} g={1} d={1} /><Reste s={s} n={7} /></Vue>
      <Gros a={m("a4", "J'en")} b={u("a4b")} F={Alma} e="droite" k={1.6} t="#3A1E3E" pose={{ moue: "soupcon" }} dessus={<Frappe txt="J'EN AI 2" a={m("a4", "deux")} y={300} taille={230} c={N.encre} fond={N.or} />} />
      <Vue a={u("a4b")} b={u("a5")} e="gauche" t="#7A1E2E" z={[1.05, 1.18]}><Aura x={540} y={920} r={560} c={N.rouge} o={0.4 + 0.3 * Math.sin(s * 14)} s={s} /><Neuf s={s} /><Socle /></Vue>
      <Gros a={u("a5")} b={t0} F={Alma} e="frappe" pose={{ md: [80, -470], gd: "index", rd: -85 }} />
      <Vue a={t0} b={t0 + 2} e="gauche" z={[1, 1.06]}><Balance s={s} /><Reste s={s} n={9} y={1660} /></Vue>
      <Gros a={t0 + 2} b={t0 + 3.5} F={Alma} t="#2A2F66" k={1.4} pose={{ moue: "soupcon", regard: { x: Math.sin(s * 5), y: -0.6 } }} />
      <Vue a={t0 + 3.5} b={t1} e="gauche" t="#7A1E2E" z={[1.04, 1.1]}><Balance s={s} /><Reste s={s} n={9} y={1660} /></Vue>
      <Vue a={t1} b={m("a6", "Et")} e="frappe" eclair z={[1, 1.05]}><Balance s={s} g={s > d("a6") + 0.2 ? 3 : 0} d={s > m("a6", "droite") - 0.4 ? 3 : 0} /></Vue>
      <Vue a={m("a6", "Et")} b={u("a7")} e="bas" z={[1.05, 1.05]} y={[1000, 1000]}><Balance s={s} g={3} d={3} /><Reste s={s} n={3} or={0.5} /></Vue>
      <Vue a={u("a7")} b={m("a7", "Équilibre")} e="gauche" z={[1.02, 1.07]}><Balance s={s} g={3} d={3} pente={-doux(s, u("a7") + 0.1, m("a7", "Elle"))} orG={prog(s, m("a7", "Elle"), m("a7", "Elle") + 0.2)} /><Reste s={s} n={3} /></Vue>
      <Vue a={m("a7", "Équilibre")} b={u("a8")} e="droite" z={[1.02, 1.07]}><Balance s={s} g={3} d={3} /><Reste s={s} n={3} or={prog(s, m("a7", "Elle", 2), m("a7", "Elle", 2) + 0.2)} /></Vue>
      <Vue a={u("a8")} b={m("a8", "Et")} e="frappe" z={[1, 1.12]} dessus={<Frappe txt="9 → 3" a={u("a8") + 0.1} y={300} taille={260} c={N.encre} fond={N.or} />}>{[0, 1, 2].map((i) => <Sphere key={i} s={s} x={230 + i * 310} y={960} r={135} or={0.7} />)}<Socle /></Vue>
      <Vue a={m("a8", "Et")} b={u("a9")} e="gauche" z={[1, 1.06]} dessus={<Frappe txt="1 PESÉE" a={m("a8", "seule")} y={300} taille={230} c={N.encre} fond={N.or} />}><Balance s={s} /><Reste s={s} n={3} or={0.6} /></Vue>
      <Vue a={u("a9")} b={m("a9", "Si")} e="droite" z={[1, 1.05]}><Balance s={s} g={s > d("a9") + 0.1 ? 1 : 0} d={s > m("a9", "contre") ? 1 : 0} /><Reste s={s} n={1} /></Vue>
      <Vue a={m("a9", "Si")} b={u("a10")} e="coupe" z={[1.08, 1.14]} y={[980, 1000]}><Balance s={s} g={1} d={1} pente={Math.sin(s * 5) * 0.25 * (1 - prog(s, m("a9", "Si"), f("a9")))} /><Reste s={s} n={1} or={0.6 * prog(s, m("a9", "celle"), m("a9", "celle") + 0.2)} /></Vue>
      <Vue a={u("a10")} b={m("a10", "C'est")} e="gauche" z={[1.12, 1.2]} y={[900, 900]}><Balance s={s} g={1} d={1} /></Vue>
      <Vue a={m("a10", "C'est")} b={u("j4")} e="frappe" t="#1F5E4A" z={[1, 1.12]} dessus={<Frappe txt="TROUVÉE" a={m("a10", "elle")} y={300} taille={230} c={N.encre} fond="#5BE3A0" />}><Alma s={s} x={540} y={1960} z={1.4} moue="sourire" regard={{ x: 0, y: 0.6 }} mg={[-90, -560]} md={[90, -560]} gg="paume" gd="paume" /><Sphere s={s} x={540} y={1160} r={110} or={1} /></Vue>
      <Juge a={u("j4")} b={m("j4", "Montre")} e="droite" k={1.5} dessus={<Frappe txt="3 POUVOIRS GAGNÉS" a={u("j4") + 0.2} y={260} taille={150} c={N.encre} fond={N.or} />} />
      <Juge a={m("j4", "Montre")} b={u("a11")} e="coupe" k={1.9} doigt />
      <Gros a={u("a11")} b={u("a11b")} F={Alma} qui="alma" e="gauche" k={1.6} t="#2A2F66" pose={{ moue: "malin" }} />
      <Gros a={u("a11b")} b={u("a12")} F={Alma} e="droite" k={1.8} t="#3A1E3E" pose={{ moue: "peur" }} />
      <Foule a={u("a12")} b={m("a12", "Sauf")} e="droite" moue="neutre" />
      <Gros a={m("a12", "Sauf")} b={u("a13")} F={Miroir} e="frappe" c="#E9EEFF" t="#3C4678" k={1.5} pose={{ moue: "soupcon" }} />
      <Vue a={u("a13")} b={m("a13", "Et")} e="gauche" t="#3C4678" z={[1.02, 1.1]}><Aura x={800} y={900} r={430} c={N.mauve} s={s} /><Aura x={280} y={900} r={430} c={s > m("a13", "pouvoirs") ? N.mauve : "#E9EEFF"} s={s} /><Miroir s={s} x={280} y={1700} z={1.08} moue="malin" regard={{ x: 0.9, y: 0 }} md={[230, -560]} gd="paume" /><Souverain s={s} x={810} y={1700} z={1} moue="neutre" regard={{ x: -0.5, y: 0 }} /></Vue>
      <Gros a={m("a13", "Et")} b={u("a14")} F={Miroir} e="frappe" c="#E9EEFF" t="#3C4678" k={2} pose={{ moue: "soupcon" }} />
      <Vue a={u("a14")} b={u("m1")} e="droite" t="#1B2550" z={[1, 1.1]}><Aura x={270} y={900} r={430 * (1 - prog(s, u("a14"), f("a14")))} c="#E9EEFF" s={s} /><Miroir s={s} x={270} y={1720} z={1.1} moue="choc" regard={{ x: 0.9, y: 0 }} md={[230, -560]} gd="paume" /><Alma s={s} x={820} y={1720} z={1.05} moue="peur" regard={{ x: -0.9, y: 0 }} /></Vue>
      <Gros a={u("m1")} b={fin} F={Miroir} qui="miroir" e="frappe" c="#E9EEFF" t="#3C4678" k={1.9} ombre={0.3} pose={{ moue: "soupcon" }} />
      <Suite a={fin} b={duree + 1} F={Miroir} txt="ELLE VA PARLER ?" fond="#E9EEFF" c={N.encre} t="#3C4678" aura="#E9EEFF" pose={{ moue: "malin" }} />

      <Fiche a={u("a5")} b={t1} titre="9 sphères, 1 plus lourde" lignes={[{ txt: "2 pesées, pas plus", c: N.or }]} />
      <Fiche a={t1} b={u("a8")} titre="Pesée 1 : 3 contre 3" tf={N.or} lignes={[{ txt: "Ça descend : elle est dedans", a: m("a7", "Elle") }, { txt: "Équilibre : dans les 3 autres", a: m("a7", "Elle", 2) }]} />
      <Fiche a={u("a9")} b={m("a10", "C'est")} titre="Pesée 2 : 1 contre 1" tf={N.or} lignes={[{ txt: "Équilibre : c'est l'autre", a: m("a9", "celle") }]} />
      <Rebours />
      <Karaoke roles={ROLES} y={1300} taille={112} yParLigne={{ a4: 1430, a6: 1480, a7: 1480, a8: 1480, a9: 1480 }} tais={[[t0, t1]]} />
    </>
  );
};
