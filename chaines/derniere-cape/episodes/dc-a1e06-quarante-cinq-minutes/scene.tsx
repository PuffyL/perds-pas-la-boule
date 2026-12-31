import React from "react";
import { Frappe, Karaoke, melange, prog, useTemps } from "../../../../src/commun";
import { Alma, Arbitre, Aura, Cloche, Compteur, Corde, Elimine, Epreuve, Fiche, Flamme, Foule, Gros, Juge, Miroir, N, ROLES, Racine, Rebours, Souverain, Suite, Vue, doux, etapes } from "../../kit/epreuves";
import { Bloc } from "../../kit/tournoi";

const Mur: React.FC = () => <rect x={40} y={560} width={1000} height={860} rx={34} fill="#12163A" stroke="#4A5590" strokeWidth={10} />;

export default () => {
  const { s, d, f, mot, parle, duree } = useTemps(), u = (i: string) => d(i) - 0.06, m = (i: string, x: string, r = 1) => mot(i, x, r) - 0.06, t0 = d("t"), t1 = f("t") - 0.06, MI = "#E9EEFF", RA = "#7CFF9B", fin = f("a14") + 0.05, sonne = m("a9", "Trente");
  // la solution : 30 minutes par les deux bouts, puis 15
  const allume1 = m("a6", "deux"), av30 = m("a8", "Trente") + 0.1, cligne = m("a8", "l'autre"), av45 = m("a9", "quinze") + 0.1;
  const min = etapes(s, 0, [[m("a7", "seul"), av30 + 0.3, 30], [u("a9"), av45, 45]]), g1 = min >= 30 ? 0.36 : (min / 30) * 0.36, d1 = min >= 30 ? 0.64 : (min / 30) * 0.64, g2 = min <= 30 ? (min / 30) * 0.42 : 0.42 + ((min - 30) / 15) * 0.2, d2 = min <= 30 ? 0 : ((min - 30) / 15) * 0.38;
  const cordes = <><Mur /><Corde s={s} y={840} g={g1} d={d1} feuG={s > allume1} feuD={s > allume1 + 0.25} nom="CORDE 1" /><Corde s={s} y={1230} g={g2} d={d2} feuG={s > m("a7", "deuxième")} feuD={s > cligne + 0.2} nom="CORDE 2" /></>;
  const simples = <><Mur /><Corde s={s} y={840} nom="CORDE 1" /><Corde s={s} y={1230} nom="CORDE 2" /></>;
  const tient = prog(s, u("a13"), u("a13") + 0.4);
  return (
    <>
      <Vue a={0} b={m("a1", "Devant")} z={[1, 1.1]} t="#7A1E2E" chocs={[[0.06, 22]]} dessus={<Frappe txt="DÉMASQUÉE" a={0} y={300} taille={230} c="#fff" fond={N.rouge} />}><Aura x={280} y={900} r={430} c={MI} s={s} /><Miroir s={s} x={280} y={1740} z={1.1} moue="malin" regard={{ x: 0.8, y: 0 }} md={[230, -600]} gd="index" /><Alma s={s} x={810} y={1740} z={1.1} moue="choc" regard={{ x: 0, y: 0 }} /></Vue>
      <Foule a={m("a1", "Devant")} b={u("j1")} e="gauche" moue="choc" regard={{ x: 0, y: 0.6 }} />
      <Juge a={u("j1")} b={u("a2")} e="frappe" k={1.7} />
      <Gros a={u("a2")} b={m("a2", "Je")} F={Alma} qui="alma" e="gauche" k={1.6} t="#3A1E3E" pose={{ moue: "peur" }} />
      <Gros a={m("a2", "Je")} b={u("j2")} F={Alma} qui="alma" e="droite" k={1.85} t="#2A2F66" pose={{ moue: "soupcon" }} />
      <Epreuve a={u("j2")} b={m("j2", "Deux")} n={6} />
      <Vue a={m("j2", "Deux")} b={m("j2", "Chacune")} e="bas" z={[1, 1.06]}>{simples}</Vue>
      <Vue a={m("j2", "Chacune")} b={u("j3")} e="coupe" z={[1.04, 1.1]} dessus={<Frappe txt="1 CORDE = 1 HEURE" a={m("j2", "heure") - 0.2} y={330} taille={170} c={N.encre} fond={N.or} />}><Mur /><Corde s={s} y={990} g={etapes(s, 0, [[m("j2", "brûle"), m("j2", "heure"), 0.2], [m("j2", "heure"), m("j2", "jamais"), 0.26], [m("j2", "jamais"), f("j2"), 0.8]])} feuG /></Vue>
      <Vue a={u("j3")} b={m("j3", "quarante")} e="droite" t="#6A4A1E" z={[1, 1.08]}><Cloche x={540} y={620} z={1.7} s={s} sonne={1 - prog(s, d("j3") + 0.3, m("j3", "quarante"))} /></Vue>
      <Juge a={m("j3", "quarante")} b={u("a3")} e="gauche" k={1.5} dessus={<Frappe txt="45 MINUTES" a={m("j3", "quarante")} y={260} taille={230} c={N.encre} fond={N.or} />} />
      <Vue a={u("a3")} b={m("a3", "Racine")} e="frappe" z={[1, 1.08]} t="#2A2F66"><Alma s={s} x={540} y={2000} z={1.45} moue="soupcon" regard={{ x: 0.4, y: 0.8 }} md={[170, -620]} gd="poing" objetD={<g><rect x={-20} y={-96} width={40} height={80} rx={8} fill={N.or} /><g transform="translate(0 -110) scale(0.6)"><Flamme x={0} y={0} s={s} /></g></g>} /></Vue>
      <Gros a={m("a3", "Racine")} b={m("a3", "coupe")} F={Racine} e="droite" c={RA} t="#1F5E3A" k={1.4} pose={{ moue: "malin" }} />
      <Vue a={m("a3", "coupe")} b={u("a4")} e="frappe" t="#1F5E3A" z={[1, 1.08]} dessus={<Frappe txt="3/4" a={m("a3", "trois")} y={340} taille={260} c={N.encre} fond={RA} />}><Mur /><Corde s={s} y={990} d={0.25} /><path d="M755 860 V1120" stroke={N.rouge} strokeWidth={14} strokeDasharray="30 18" /></Vue>
      <Vue a={u("a4")} b={u("j4")} e="gauche" t="#7A1E2E" z={[1.02, 1.1]} dessus={<Frappe txt="PAS RÉGULIER !" a={m("a4", "pas")} y={340} taille={190} c="#fff" fond={N.rouge} />}><Mur /><Corde s={s} y={990} d={0.25} g={etapes(s, 0, [[u("a4"), m("a4", "pas"), 0.15], [m("a4", "pas"), f("a4"), 0.745]])} feuG /></Vue>
      <Elimine a={u("j4")} b={u("a5")} gens={[Racine]} quand={mot("j4", "éliminé") - 0.04} />
      <Gros a={u("a5")} b={t0} F={Alma} e="frappe" pose={{ md: [80, -470], gd: "index", rd: -85 }} />
      <Vue a={t0} b={t0 + 2} e="gauche" z={[1, 1.05]}>{simples}</Vue>
      <Gros a={t0 + 2} b={t0 + 3.5} F={Alma} t="#2A2F66" k={1.4} pose={{ moue: "soupcon", regard: { x: Math.sin(s * 5), y: -0.6 } }} />
      <Vue a={t0 + 3.5} b={t1} e="gauche" t="#7A1E2E" z={[1.02, 1.07]}>{simples}</Vue>
      <Vue a={t1} b={m("a6", "Elle")} e="frappe" eclair z={[1, 1.03]}>{cordes}</Vue>
      <Vue a={m("a6", "Elle")} b={u("a7")} e="coupe" z={[1.1, 1.16]} y={[860, 860]} dessus={<Frappe txt="2 BOUTS = 30 MIN" a={m("a6", "trente")} y={1180} taille={170} c={N.encre} fond={N.or} />}>{cordes}</Vue>
      <Vue a={u("a7")} b={u("a8")} e="droite" z={[1.0, 1.05]}>{cordes}</Vue>
      <Vue a={u("a8")} b={m("a8", "Il")} e="coupe" z={[1.04, 1.08]}>{cordes}</Vue>
      <Vue a={m("a8", "Il")} b={u("a9")} e="gauche" z={[1.1, 1.14]} y={[1060, 1060]}>{cordes}</Vue>
      <Vue a={u("a9")} b={sonne} e="coupe" z={[1.06, 1.1]}>{cordes}</Vue>
      <Vue a={sonne} b={u("j5")} e="frappe" eclair t="#1F5E4A" z={[1, 1.1]} dessus={<Frappe txt="30 + 15 = 45" a={sonne + 0.05} y={300} taille={220} c={N.encre} fond="#5BE3A0" />}><Cloche x={620} y={600} z={1.5} s={s} sonne={prog(s, m("a9", "quinze", 2), m("a9", "quinze", 2) + 0.2)} /><Alma s={s} x={220} y={1760} z={1} moue="sourire" regard={{ x: 0.8, y: -0.8 }} md={[250, -760]} /></Vue>
      <Juge a={u("j5")} b={u("a10")} doigt e="droite" k={1.7} />
      <Gros a={u("a10")} b={m("a10", "Et")} F={Alma} qui="alma" e="gauche" k={1.5} t="#2A2F66" pose={{ moue: "soupcon", md: [200, -560], gd: "paume" }} />
      <Gros a={m("a10", "Et")} b={m("a10", "qui")} F={Miroir} e="droite" c={MI} t="#3C4678" k={1.6} pose={{ moue: "choc" }} />
      <Foule a={m("a10", "qui")} b={u("m1")} e="gauche" moue="soupcon" regard={{ x: -0.6, y: 0.4 }} />
      <Gros a={u("m1")} b={u("a11")} F={Miroir} qui="miroir" e="frappe" c={MI} t="#3C4678" k={1.7} pose={{ moue: "colere" }} />
      <Vue a={u("a11")} b={m("a11", "Elle", 2)} e="gauche" t="#3A2470" z={[1.02, 1.1]}><Aura x={270} y={900} r={430} c={N.mauve} o={prog(s, m("a11", "copie"), m("a11", "Souverain"))} s={s} /><Aura x={810} y={900} r={430} c={N.mauve} s={s} /><Miroir s={s} x={270} y={1720} z={1.08} moue="soupcon" regard={{ x: 0.9, y: 0 }} /><Souverain s={s} x={810} y={1720} z={1.05} moue="neutre" regard={{ x: -0.3, y: 0 }} /></Vue>
      <Vue a={m("a11", "Elle", 2)} b={u("a11b")} e="droite" t="#3C4678" z={[1, 1.08]}><Bloc x={760} y={1520} z={0.95} s={s} /><Aura x={210} y={960} r={380} c={N.mauve} s={s} /><Miroir s={s} x={210} y={1740} z={1.05} moue="colere" regard={{ x: 0.9, y: 0 }} md={[270 + Math.sin(s * 45) * 4, -600]} gd="paume" rd={0} /></Vue>
      <Foule a={u("a11b")} b={u("a12")} e="gauche" moue="neutre" regard={{ x: 0.9, y: 0.5 }} />
      <Vue a={u("a12")} b={u("a13")} e="frappe" t="#1B2550" z={[1.05, 1.16]} dessus={<Frappe txt="RIEN." a={m("a12", "pas")} y={330} taille={250} c={N.encre} fond="#fff" />}><Bloc x={600} y={1500} z={1.2} s={s} /><Miroir s={s} x={110} y={1760} z={0.9} moue="choc" regard={{ x: 0.9, y: 0.2 }} md={[270, -600]} gd="paume" rd={0} /></Vue>
      <Vue a={u("a13")} b={m("a13", "la")} e="bas" t="#3A2470" z={[1.2, 1.3]} y={[1100, 1120]}><Aura x={540} y={1500} r={620 * tient} c={N.mauve} o={0.95} s={s} /><Bloc x={540} y={1470} z={1.3} s={s} /><path d="M130 1480 Q540 1560 950 1480" stroke={N.mauve} strokeWidth={26 + 8 * Math.sin(s * 9)} strokeLinecap="round" fill="none" opacity={tient} /></Vue>
      <Gros a={m("a13", "la")} b={u("a13b")} F={Souverain} e="droite" c={N.mauve} t="#3A2470" k={1.6} pose={{ moue: "malin", clin: s > f("a13") - 0.4, md: [170, -430], gd: "paume", rd: 60 }} />
      <Gros a={u("a13b")} b={u("j6")} F={Alma} e="gauche" k={1.6} t="#3A2470" pose={{ moue: "soupcon", regard: { x: 0.9, y: 0 } }} />
      <Juge a={u("j6")} b={u("a14")} k={1.6} dessus={<Frappe txt="ALMA RESTE" a={d("j6")} y={260} taille={230} c={N.encre} fond="#5BE3A0" />} />
      <Gros a={u("a14")} b={m("a14", "Ou")} F={Alma} e="gauche" k={1.6} t="#2A2F66" pose={{ moue: "neutre", regard: { x: 0.8, y: -0.2 } }} />
      <Vue a={m("a14", "Ou")} b={fin} e="frappe" t="#6A4A1E" z={[1.05, 1.2]}><Arbitre s={s} x={540} y={melange(2500, 2460, doux(s, m("a14", "Ou"), fin))} z={2} tete={-6 * prog(s, m("a14", "Ou"), fin)} /></Vue>
      <Suite a={fin} b={duree + 1} F={Arbitre} txt="IL SAIT ?" fond={N.or} c={N.encre} t="#6A4A1E" pose={{ parle: 0 }} />

      <Fiche a={u("a5")} b={t1} titre="Mesurer 45 minutes" tf={N.or} lignes={[{ txt: "1 corde = 1 heure, irrégulière" }]} />
      <Compteur a={t1} b={sonne} v={min} max={45} vert={min >= 44.9} />
      <Rebours />
      <Karaoke roles={ROLES} y={1300} taille={112} yParLigne={{ j2: 1480, a3: 1480, a4: 1480, a6: 1480, a7: 1480, a8: 1480, a9: 1480, a12: 1560, a13: 1560 }} tais={[[t0, t1], [u("j6"), u("a14")]]} />
    </>
  );
};
