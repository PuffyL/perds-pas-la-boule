import React from "react";
import { E, Frappe, Karaoke, melange, prog, useTemps } from "../../../../src/commun";
import { AUTRES, Alma, Arbitre, Aura, Bulle, Chute, Elimine, Epreuve, Fiche, Foule, Garde, Gros, Juge, Miroir, N, ROLES, Rebours, Rumeur, Souverain, Suite, Vue } from "../../kit/epreuves";
import { Porte } from "../../kit/tournoi";

/** Deux portes, un garde devant chacune. */
const Deux: React.FC<{ s: number; g?: number; dr?: number; y?: number; ouvre?: number; parle?: number; gardes?: boolean; doigt?: boolean; noms?: boolean; bas?: boolean }> = ({ s, g = 1, dr = 1, y = 1400, ouvre = 0, parle = 0, gardes = true, doigt, noms = true, bas }) => <g><Porte x={270} y={y} z={0.86} c="bleue" s={s} allume={g} /><Porte x={810} y={y} z={0.86} c="doree" s={s} allume={dr} ouverte={ouvre} dedans="jour" />
  {gardes && <><Garde s={s} x={110} y={y + 90} z={0.72} parle={parle} md={doigt ? [230, -560] : undefined} gd={doigt ? "index" : undefined} /><Garde s={s + 1} x={970} y={y + 90} z={0.72} mg={doigt ? [-560, -560] : undefined} gg={doigt ? "index" : undefined} /></>}
  {noms && [["GAUCHE", 270], ["DROITE", 810]].map(([n, x]) => <g key={n}><rect x={+x - 150} y={y - (bas ? 130 : 960)} width={300} height={104} rx={14} fill={N.encre} /><text x={+x} y={y - (bas ? 48 : 878)} textAnchor="middle" fontFamily="Anton" fontSize={84} fill={n === "GAUCHE" ? "#8FC1FF" : N.or}>{n}</text></g>)}</g>;

export default () => {
  const { s, d, f, mot, parle, duree } = useTemps(), u = (i: string) => d(i) - 0.06, m = (i: string, x: string, r = 1) => mot(i, x, r) - 0.06, t0 = d("t"), t1 = f("t") - 0.06, RU = AUTRES[5].c, vide = f("a4") + 0.05, fin = f("j4") + 0.05, MI = "#E9EEFF", dr = m("a9", "Je");
  return (
    <>
      <Vue a={0} b={m("a1", "L'un")} z={[1, 1.06]} chocs={[[0.06, 18]]} dessus={<Frappe txt="QUI MENT ?" a={0} y={330} taille={250} c="#fff" fond={N.rouge} />}><Aura x={300} y={900} r={400} c="#8FB6FF" s={s} o={0.4} /><Garde s={s} x={290} y={1720} z={1.12} /><Garde s={s + 1} x={790} y={1720} z={1.12} /></Vue>
      <Gros a={m("a1", "L'un")} b={m("a1", "L'autre")} F={Garde} e="gauche" t="#1F5E4A" c="#5BE3A0" k={1.4} dessus={<Frappe txt="TOUJOURS VRAI" a={m("a1", "toujours")} y={260} taille={190} c={N.encre} fond="#5BE3A0" />} />
      <Gros a={m("a1", "L'autre")} b={u("j1")} F={Garde} e="droite" t="#7A1E2E" c={N.rouge} k={1.4} dessus={<Frappe txt="TOUJOURS FAUX" a={m("a1", "ment")} y={260} taille={190} c="#fff" fond={N.rouge} />} />
      <Epreuve a={u("j1")} b={m("j1", "Deux")} n={5} />
      <Vue a={m("j1", "Deux")} b={u("j2")} e="bas" z={[0.84, 0.88]}><Deux s={s} /></Vue>
      <Juge a={u("j2")} b={m("j2", "Pour")} e="droite" k={1.5} dessus={<Frappe txt="1 QUESTION" a={m("j2", "seule")} y={260} taille={230} c={N.encre} fond={N.or} />} />
      <Vue a={m("j2", "Pour")} b={u("a2")} e="gauche" z={[1.3, 1.4]} x={[400, 380]} y={[1000, 1000]}><Deux s={s} g={0.3} dr={0.3} /></Vue>
      <Gros a={u("a2")} b={m("a2", "Rumeur")} F={Alma} e="droite" t="#2A2F66" pose={{ moue: "soupcon", regard: { x: Math.sin(s * 5), y: 0 } }} />
      <Gros a={m("a2", "Rumeur")} b={u("r1")} F={Rumeur} e="frappe" c={RU} t="#6A2450" k={1.45} pose={{ moue: "malin" }} />
      <Vue a={u("r1")} b={u("g1")} e="gauche" z={[1.02, 1.1]} t="#6A2450"><Porte x={820} y={1500} z={1} c="bleue" s={s} allume={0.5} /><Aura x={300} y={900} r={400} c={RU} s={s} /><Rumeur s={s} x={290} y={1700} z={1.05} moue="malin" parle={parle("rumeur")} regard={{ x: 0.9, y: 0 }} md={[210, -560]} gd="index" /><Garde s={s} x={800} y={1720} z={1.12} /></Vue>
      <Gros a={u("g1")} b={u("a3")} F={Garde} e="frappe" k={1.8} t="#2A2F66" dessus={<Frappe txt="« NON. »" a={d("g1")} y={260} taille={240} c={N.encre} fond="#fff" />} />
      <Vue a={u("a3")} b={m("a3", "Elle")} e="droite" z={[1, 1.06]}><Garde s={s} x={290} y={1760} z={1.1} /><Garde s={s + 1} x={790} y={1760} z={1.1} /><Bulle x={290} y={520} txt="NON" a={u("a3") + 0.1} c="#5BE3A0" /><Bulle x={790} y={520} txt="NON" a={m("a3", "auraient")} c="#FF8A95" /></Vue>
      <Gros a={m("a3", "Elle")} b={u("a4")} F={Rumeur} e="gauche" c={RU} t="#6A2450" k={1.5} pose={{ moue: "peur" }} />
      <Vue a={u("a4")} b={vide} e="droite" z={[1, 1.1]}><Deux s={s} g={1} dr={0.2} gardes={false} /><Rumeur s={s} x={melange(620, 290, prog(s, u("a4"), vide))} y={1530} z={melange(0.8, 0.62, prog(s, u("a4"), vide))} moue="peur" regard={{ x: -0.6, y: 0 }} /></Vue>
      <Chute a={vide} b={u("j3")} gens={[Rumeur]} />
      <Elimine a={u("j3")} b={u("a5")} gens={[Rumeur]} elle quand={mot("j3", "éliminée") - 0.04} />
      <Gros a={u("a5")} b={t0} F={Alma} e="frappe" pose={{ md: [80, -470], gd: "index", rd: -85 }} />
      <Vue a={t0} b={t0 + 2} e="gauche" z={[0.84, 0.87]} y={[900, 900]}><Deux s={s} bas /></Vue>
      <Gros a={t0 + 2} b={t0 + 3.5} F={Alma} t="#2A2F66" k={1.4} pose={{ moue: "soupcon", regard: { x: Math.sin(s * 5), y: -0.6 } }} />
      <Vue a={t0 + 3.5} b={t1} e="gauche" t="#7A1E2E" z={[0.85, 0.89]} y={[900, 900]}><Deux s={s} bas /></Vue>
      <Gros a={t1} b={m("a6", "Je", 2)} F={Alma} e="frappe" eclair k={1.5} t="#2A2F66" pose={{ moue: "malin" }} />
      <Vue a={m("a6", "Je", 2)} b={u("a7")} e="droite" z={[1.02, 1.08]}><Garde s={s} x={290} y={1760} z={1.1} /><Garde s={s + 1} x={790} y={1760} z={1.1} /><path d={`M330 640 Q540 420 ${melange(340, 740, prog(s, m("a6", "ce"), m("a6", "autre")))} 640`} fill="none" stroke={N.or} strokeWidth={22} strokeDasharray="40 24" strokeLinecap="round" /></Vue>
      <Vue a={u("a7")} b={u("g2")} e="gauche" z={[1.02, 1.1]}><Porte x={840} y={1500} z={1} c="bleue" s={s} allume={0.5} /><Alma s={s} x={290} y={1700} z={1.05} moue="neutre" parle={parle("alma")} regard={{ x: 0.9, y: -0.2 }} /><Garde s={s} x={800} y={1720} z={1.12} /></Vue>
      <Gros a={u("g2")} b={u("a8")} F={Garde} e="frappe" k={1.7} t="#1E3F8A" dessus={<Frappe txt="« LA GAUCHE. »" a={d("g2")} y={260} taille={200} c={N.encre} fond="#8FC1FF" />} />
      <Gros a={u("a8")} b={m("a8", "S'il", 2)} F={Garde} e="gauche" t="#1F5E4A" c="#5BE3A0" k={1.35} />
      <Gros a={m("a8", "S'il", 2)} b={u("a9")} F={Garde} e="droite" t="#7A1E2E" c={N.rouge} k={1.35} />
      <Vue a={u("a9")} b={dr} e="bas" z={[1, 1.06]}><Deux s={s} g={1} dr={0.15} gardes={false} bas />{s > m("a9", "mauvaise") && <path d="M90 700 L450 1300 M450 700 L90 1300" stroke={N.rouge} strokeWidth={50} strokeLinecap="round" />}</Vue>
      <Vue a={dr} b={u("a10")} e="frappe" t="#6A4A1E" z={[1, 1.14]}><Porte x={540} y={1560} z={1.3} c="doree" s={s} ouverte={E.sortie(prog(s, dr + 0.3, dr + 0.8))} dedans="jour" /><Alma s={s} x={540} y={1690} z={0.86} moue="sourire" /></Vue>
      <Vue a={u("a10")} b={u("a10b")} e="gauche" t="#3C4678" z={[1, 1.14]}><Aura x={540} y={860} r={600} c={MI} o={0.7} s={s} /><g opacity={0.25 + 0.75 * prog(s, u("a10"), f("a10"))}><Miroir s={s} x={540} y={1760} z={1.15} moue="soupcon" /></g></Vue>
      <Gros a={u("a10b")} b={u("m1")} F={Miroir} e="frappe" c={MI} t="#3C4678" k={1.9} pose={{ moue: "soupcon" }} />
      <Gros a={u("m1")} b={m("m1", "Devant")} F={Miroir} qui="miroir" e="droite" c={MI} t="#3C4678" k={1.45} fond={<>{[0, 1, 3, 4].map((k, i) => <Aura key={k} x={150 + i * 260} y={420 + (i % 2) * 160} r={190} c={AUTRES[k].c} o={0.8} s={s + i} />)}</>} />
      <Vue a={m("m1", "Devant")} b={u("m1b")} e="gauche" t="#1B2550" z={[1.02, 1.1]} dessus={<Frappe txt="RIEN." a={m("m1", "rien")} y={330} taille={240} c={N.encre} fond="#fff" />}><Miroir s={s} x={280} y={1720} z={1.1} moue="colere" parle={parle("miroir")} regard={{ x: 0.9, y: 0 }} md={[230, -600]} gd="index" /><Alma s={s} x={820} y={1720} z={1.05} moue="peur" regard={{ x: -0.9, y: 0 }} /></Vue>
      <Gros a={u("m1b")} b={u("a11")} F={Miroir} qui="miroir" e="frappe" c={MI} t="#3C4678" k={1.7} pose={{ moue: "malin" }} />
      <Gros a={u("a11")} b={u("m2")} F={Alma} qui="alma" e="droite" k={1.7} t="#3A1E3E" pose={{ moue: "peur", regard: { x: -0.7, y: 0 } }} />
      <Gros a={u("m2")} b={u("m3")} F={Miroir} qui="miroir" e="frappe" k={2} c={MI} t="#3C4678" pose={{ moue: "malin" }} />
      <Vue a={u("m3")} b={m("m3", "Alma")} e="gauche" t="#3C4678" z={[1, 1.1]}><Aura x={540} y={800} r={700} c={MI} o={0.6} s={s} /><Miroir s={s} x={540} y={1900} z={1.35} moue="colere" parle={parle("miroir")} mg={[-320, -760]} md={[320, -760]} gg="paume" gd="paume" /></Vue>
      <Gros a={m("m3", "Alma")} b={u("a12")} F={Alma} e="frappe" k={1.8} t="#7A1E2E" pose={{ moue: "peur" }} dessus={<Frappe txt="AUCUN POUVOIR" a={m("m3", "aucun")} y={260} taille={200} c="#fff" fond={N.rouge} />} />
      <Foule a={u("a12")} b={u("a12b")} e="droite" moue="peur" regard={{ x: 0, y: 0.6 }} />
      <Gros a={u("a12b")} b={u("j4")} F={Souverain} e="gauche" c={N.mauve} t="#3A2470" k={1.5} pose={{ moue: "triste", regard: { x: 0, y: 1 } }} />
      <Vue a={u("j4")} b={m("j4", "Est")} e="frappe" t="#6A4A1E" z={[1, 1.06]}><Arbitre s={s} x={740} y={1980} z={1.45} parle={parle("arbitre")} /><Alma s={s} x={210} y={1740} z={0.9} moue="peur" regard={{ x: 0.9, y: -0.6 }} /></Vue>
      <Juge a={m("j4", "Est")} b={fin} e="droite" k={2} />
      <Suite a={fin} b={duree + 1} F={Alma} txt="TU DIRAIS QUOI ?" fond={N.rouge} t="#7A1E2E" pose={{ moue: "peur" }} />

      <Fiche a={u("a5")} b={t1} titre="1 question, 1 seul garde" tf={N.or} lignes={[{ txt: "Un dit toujours vrai", c: "#8FF0C0" }, { txt: "L'autre ment toujours", c: "#FF9AA5" }]} />
      <Fiche a={u("a7")} b={u("g2")} titre="Ton voisin dirait quoi ?" tf={N.or} lignes={[]} />
      <Fiche a={u("a8")} b={dr} titre="Ils répondent : la gauche" tf="#8FC1FF" lignes={[{ txt: "Il dit vrai : l'autre ment", c: "#8FF0C0", a: u("a8") + 0.2, v: s > m("a9", "cas") ? false : undefined }, { txt: "Il ment sur l'autre", c: "#FF9AA5", a: m("a8", "S'il", 2), v: s > m("a9", "cas") ? false : undefined }]} />
      <Rebours />
      <Karaoke roles={ROLES} y={1300} taille={112} yParLigne={{ a4: 1560, a9: 1560 }} tais={[[t0, t1], [u("g1"), u("a3")], [u("g2"), u("a8")]]} />
    </>
  );
};
