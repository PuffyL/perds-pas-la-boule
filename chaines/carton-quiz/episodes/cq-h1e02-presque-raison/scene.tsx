import React from "react";
import { E, Frappe, Karaoke } from "../../../../src/commun";
import { Bureau, Escalier, Plateau, Q, Question, ROLES, Regie, Silhouette } from "../../kit";
import { Balle, Cadre, Confettis, Plans, T, Tableau, Telephone, Tennis, borne, melange, pop, prog, useJeu } from "../../kit/scenes";

const Raquette: React.FC<{ x: number; y: number; rot: number; z?: number }> = ({ x, y, rot, z = 1 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`}><path d="M0 0 V-150" stroke={Q.jaune} strokeWidth={24} strokeLinecap="round" /><ellipse cy={-240} rx={78} ry={100} fill="#ffffff44" stroke={Q.jaune} strokeWidth={18} /></g>;
const Piece: React.FC<{ s: number; y: number }> = ({ s, y }) => <g transform={`translate(540 ${y}) scale(${Math.max(0.08, Math.abs(Math.cos(s * 9)))} 1)`}><circle r={170} fill="#D99A1C" /><circle r={142} fill={Q.jaune} /><text y={70} textAnchor="middle" fontFamily="Anton" fontSize={190} fill="#9A6A0E">{Math.cos(s * 9) > 0 ? "½" : "?"}</text></g>;

export default () => {
  const J = useJeu(2), { s, d, f, mot, u, m, gros, pied, sous } = J, r1 = f("l1") - 1.1;
  const zero = mot("m0", "zéro"), fr = u("l1") + 0.25, tir = mot("l2", "Mats");
  const echange = (a: number, t: number) => { const p = Math.abs(((s - a) / t) % 2 - 1); return { x: melange(250, 830, p), y: 900 - Math.sin(p * Math.PI) * 260 }; };
  return (
    <>
      <Plans plans={[
        { a: 0, e: <><Tableau x={800} y={700} titre="MATCHS" txt={String(Math.round(1000 * E.sortie(prog(s, 0.1, 0.9))))} taille={190} />{pied("marco", 290, "sourire", { regard: { x: 0.7, y: -0.2 }, md: [230, -520], gd: "pouce", rd: 0 })}</>, chocs: [[0.05, 20]] },
        { a: m("m0", "Je"), entree: "frappe", e: <><Tableau x={800} y={700} titre="ERREURS" txt="0" c={Q.vert} k={pop(s, zero - 0.3, 0.3)} />{pied("marco", 290, "malin", { md: [230, -640], gd: "index", rd: -60 })}</>, chocs: [[zero, 24]] },
        { a: u("r0"), entree: "droite", f: <Regie s={s} />, z: [1, 1.1], y: [960, 1040] },
        { a: m("r0", "Garros"), f: <Tennis />, e: <><Silhouette x={250} y={1660} z={1.2} s={s} /><Silhouette x={850} y={1560} z={1.0} s={s + 0.4} c="#0F2468" /><Balle {...echange(m("r0", "Garros"), 0.6)} /></> },
        { a: u("m1"), entree: "frappe", e: gros("marco", "peur", { regard: { x: Math.sin(s * 6) * 0.7, y: 0 } }), chocs: [[d("m1"), 16]] },
        { a: m("m1", "Ce"), e: <><Bureau x={770} y={1800} z={1.1} /><Cadre x={800} y={1370} z={0.42} face={false} />{gros("marco", "blase", { x: 340, y: 1980, z: 1.55 })}</> },
        { a: u("m2"), e: <>{pied("marco", 270, "malin", { md: [220, -500], gd: "paume" })}{pied("lison", 800, "blase", { regard: { x: -0.7, y: 0 } })}</> },
        { a: m("m2", "Étage"), entree: "bas", f: <Plateau s={s} sol={1500} />, e: <Escalier s={s} marche={s > mot("m2", "deux") ? 2 : 1} y={1600} z={1.04} />, z: [1.2, 1.4], y: [1300, 1350] },
        { a: u("q1"), entree: "frappe", f: <Tennis y={1230} />, e: <><Silhouette x={melange(120, 330, prog(s, u("q1"), u("l1")))} y={1740} z={1.25} s={s} /><Raquette x={melange(200, 410, prog(s, u("q1"), u("l1")))} y={1420} rot={30 + Math.sin(s * 6) * 25} /><Balle x={melange(1000, 620, prog(s, u("q1"), u("l1")))} y={1200 - Math.sin(s * 4) * 80} /></> },
        { a: u("l1"), entree: "gauche", e: <>{sous("lison", s > m("l1", "Et") ? "blase" : "sourire")}<Confettis s={s} a={r1} /></>, chocs: [[r1, 14]] },
        { a: u("m3"), e: gros("marco", "blase", { regard: { x: 0.6, y: 0 } }) },
        { a: m("m3", "La"), entree: "frappe", e: <>{pied("marco", 540, "malin", { z: 1.35, y: 1760, md: [170, -560], gd: "index", rd: -80 })}{[0, 1, 2, 3, 4].map((i) => <path key={i} d="M0 -44 L18 0 L0 10 L-18 0 Z" fill={Q.jaune} transform={`translate(${760 + Math.cos(i * 1.25 + s * 3) * 130} ${840 + Math.sin(i * 1.25 + s * 3) * 130}) rotate(${i * 72 + s * 170})`} />)}</> },
        { a: u("q2"), f: <Tennis />, e: <><Silhouette x={300} y={1720} z={1.45} s={s} pose="saute" /><Silhouette x={850} y={1560} z={1.0} s={0.2} c="#0F2468" /><path d="M800 1010 L820 940 L850 985 L880 940 L905 1010 Z" fill={Q.jaune} transform={`translate(0 ${Math.sin(s * 5) * 8 + 60})`} /></> },
        { a: m("q2", "Lequel"), entree: "frappe", f: <Plateau s={s} teinte={T.nuit} />, e: <><Silhouette x={540} y={1760} z={1.6} s={s} c="#0F2468" pose="leve" /><text x={550} y={1120} textAnchor="middle" fontFamily="Anton" fontSize={210} fill={Q.jaune}>?</text></> },
        { a: u("q3"), f: <Plateau s={s} teinte={T.nuit} />, e: <>{["Wilander", "Lendl", "Vilas"].map((n, i) => <Silhouette key={n} x={230 + i * 310} y={1740} z={1.05 + 0.14 * pop(s, mot("q3", n), 0.3)} s={s} pose="leve" c={s > mot("q3", n) - 0.05 ? Q.noir : "#142B80"} />)}</> },
        { a: u("t2"), entree: "frappe", f: <Plateau s={s} teinte={T.nuit} />, e: sous("marco", "malin", { y: 2180, z: 1.35, md: [70, -480], gd: "paume", rd: -80 }), chocs: [[mot("t2", "toi"), 16]] },
        ...J.chrono("lison", "marco"),
        { a: u("l2"), entree: "droite", e: sous("lison", "soupcon", { regard: { x: 0.5, y: -0.7 }, md: [120, -600], gd: "index", rd: -90 }) },
        { a: m("l2", "Donc"), entree: "frappe", eclair: true, e: <>{sous("lison", "sourire")}<Confettis s={s} a={tir} /></>, chocs: [[tir, 18]] },
        { a: u("m4"), entree: "gauche", e: gros("marco", "sourire") },
        { a: m("m4", "Moi"), entree: "droite", e: <><Tableau x={790} y={690} titre="ANNONCÉ" txt="WILANDER" taille={118} />{pied("marco", 300, "malin", { md: [230, -600], gd: "index", rd: -30 })}</> },
        { a: u("l3"), e: gros("lison", "blase") },
        { a: u("m5"), entree: "frappe", e: gros("marco", "colere"), chocs: [[d("m5") + 0.05, 18]] },
        { a: m("m5", "J'avais"), entree: "gauche", e: <>{["LE MATCH", "LA FINALE", "LE JOUEUR"].map((n, i) => { const a = mot("m5", ["match", "finale", "joueurs"][i]), k = pop(s, a - 0.15, 0.3); return <g key={n} transform={`translate(700 ${520 + i * 190}) scale(${k})`}><rect x={-300} y={-76} width={600} height={152} rx={28} fill={Q.noir} /><text x={-60} y={34} textAnchor="middle" fontFamily="Anton" fontSize={90} fill="#fff">{n}</text><text x={228} y={42} textAnchor="middle" fontFamily="Anton" fontSize={110} fill={i < 2 ? Q.vert : Q.jaune}>{i < 2 ? "✓" : "½"}</text></g>; })}{pied("marco", 250, "sourire", { y: 1760 })}</> },
        { a: u("l4"), e: gros("lison", "blase", { regard: { x: 0, y: -0.8 } }) },
        { a: m("l4", "Comme"), entree: "bas", f: <Plateau s={s} teinte={T.violet} />, e: <Piece s={s} y={800 - Math.abs(Math.sin((s - m("l4", "Comme")) * 3)) * 300} /> },
        { a: u("m9"), entree: "frappe", e: gros("marco", "sourire", { md: [200, -420], gd: "pouce", rd: 0, x: 480 }) },
        { a: u("l5"), e: <><Tableau x={790} y={690} titre="PRESQUE" txt="1" k={pop(s, u("l5"), 0.3)} />{pied("lison", 300, "malin", { md: [230, -600], gd: "index", rd: -30 })}</> },
        { a: u("m6"), entree: "frappe", e: gros("marco", "soupcon") },
        { a: u("l6"), entree: "droite", e: gros("lison", "neutre", { z: 2.1, y: 2240 }) },
        { a: m("l6", "Sur"), e: <>{gros("lison", "sourire", { x: 300, y: 1980, z: 1.5 })}<g transform="translate(790 800)">{Array.from({ length: 4 }).map((_, i) => <path key={i} d={`M${-110 + i * 60} -110 V110`} stroke="#fff" strokeWidth={22} strokeLinecap="round" opacity={borne((s - m("l6", "Sur") - i * 0.18) * 8)} />)}<path d="M-150 70 L110 -70" stroke={Q.jaune} strokeWidth={22} strokeLinecap="round" opacity={borne((s - m("l6", "Sur") - 0.75) * 8)} /></g></> },
        { a: u("r1") - 0.12, entree: "frappe", f: <Plateau s={s} teinte={T.rouge} />, e: <><Bureau x={540} y={1760} z={1.5} /><Telephone x={540} y={1130} z={1.4} s={s} /></>, chocs: [[u("r1"), 20]] },
        { a: m("r1", "ton"), entree: "droite", f: <Regie s={s} cassette={false} />, z: [1, 1.1] },
        { a: u("m7"), e: gros("marco", "choc") },
        { a: u("r2"), f: <Regie s={s} />, z: [1.05, 1.2], y: [1000, 1180] },
        { a: m("r2", "mauvais"), entree: "bas", f: <Plateau s={s} teinte={T.vert} tour={0.2} />, e: <><rect x={250} y={420} width={580} height={1100} rx={20} fill="#33405F" /><rect x={280} y={450} width={520} height={1070} fill="#47577E" /><rect x={340} y={560} width={400} height={170} rx={20} fill={Q.rouge} /><text x={540} y={682} textAnchor="middle" fontFamily="Anton" fontSize={104} fill="#fff">STUDIO ?</text>{pied("come", 540, "colere", { y: 1640, z: 0.92 })}</> },
        { a: u("m8"), entree: "frappe", e: gros("marco", "soupcon", { regard: { x: -0.7, y: -0.5 } }) },
        { a: u("r3"), f: <Regie s={s} />, z: [1.3, 1.5], y: [1300, 1380], entree: "droite" },
        { a: m("r3", "Mais"), entree: "gauche", f: <Plateau s={s} teinte={T.violet} />, e: <>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${(s * 2400 + i * 330) % 1500 - 1500 + 1080} ${900 + i * 150} h-260`} stroke="#fff" strokeWidth={12} opacity={0.35} />)}{pied("come", melange(-60, 700, prog(s, m("r3", "Mais"), f("r3"))), "colere", { y: 1680 - Math.abs(Math.sin(s * 12)) * 60, z: 1.2, penche: 12, mg: [-200, -520 + Math.sin(s * 12) * 90], md: [200, -520 - Math.sin(s * 12) * 90] })}</> },
        J.fin(f("r3") + 0.02, 3, "JUDO, 2024.", "QUI CHOISIT ?"),
      ]} />
      <Question s={s} etage={2} q="Quel Français gagne Roland-Garros en 1983 ?" choix={["Henri Leconte", "Guy Forget", "Yannick Noah"]} bonne={2} t={[u("q1"), mot("q1", "quel"), mot("q1", "quel") + 0.22, mot("q1", "quel") + 0.44]} choisie={[2, fr]} revele={r1} fin={u("m3") - 0.12} />
      <Question s={s} etage={2} q="Qui Noah bat-il en finale ?" choix={["Mats Wilander", "Ivan Lendl", "Guillermo Vilas"]} bonne={0} t={[m("q2", "Lequel"), mot("q3", "Wilander"), mot("q3", "Lendl"), mot("q3", "Vilas")]} choisie={[0, tir - 0.35]} revele={tir} fin={u("m4") - 0.1} />
      {s >= zero && s < u("r0") && <Frappe txt="ZÉRO ERREUR" a={zero - 0.04} y={330} taille={190} c={Q.noir} fond={Q.jaune} />}
      <Karaoke roles={ROLES} y={1300} taille={112} yParLigne={{ l1: 1410, q3: 1400, t2: 1420, l2: 1410 }} tais={[[zero - 0.1, u("r0")], [d("t"), f("t")]]} />
    </>
  );
};
