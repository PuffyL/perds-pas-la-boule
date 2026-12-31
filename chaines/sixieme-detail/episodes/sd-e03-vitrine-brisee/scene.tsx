import React from "react";
import { E, Frappe, Karaoke, alea, borne, prog, ton, useTemps } from "../../../../src/commun";
import { CinqSecondes, Detail, Gabriel, Hector, Metronome, ROLES, S6, Salon, Suspects } from "../../kit";
import { CinqDonnes, Cles, Fin, Gros, LesSix, Montage, Plan } from "../../kit/plans";

const Eclat: React.FC<{ x: number; y: number; z?: number; rot?: number }> = ({ x, y, z = 1, rot = 0 }) => <path d="M0 -26 L20 12 L-18 18 Z" transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`} fill="#DDEBFF" stroke="#8FB0E8" strokeWidth={4} strokeLinejoin="round" />;
/** La grande vitrine, de face. Le fond est de velours, la porte est en verre. */
const Coffre: React.FC<{ s: number; casse?: number; plein?: boolean; lumiere?: number; ouvert?: boolean }> = ({ s, casse = 1, plein = false, lumiere = 1, ouvert = false }) => (
  <g><Salon s={s} mur="#4A2F6B" sol={1180} lampe={lumiere} />
    <g fill="none" stroke="#24120F" strokeWidth={9} opacity={0.85}><ellipse cx={890} cy={1206} rx={20} ry={10} /><ellipse cx={1022} cy={1206} rx={20} ry={10} /><path d="M942 1244 h36 l5 24 h-46 Z" /></g>
    <path d="M-60 1420 Q-40 1236 200 1226 H740 Q890 1236 910 1420 Z" fill="#7A2236" /><path d="M-10 1410 Q20 1262 210 1250 H730 Q850 1262 866 1410" fill="none" stroke={S6.laiton} strokeWidth={10} opacity={0.7} />
    <path d="M320 1240 V900 H760 V1240 Z" fill={S6.bois} /><path d="M560 900 H760 V1240 H560 Z" fill="#000" opacity={0.15} /><rect x={296} y={880} width={488} height={42} rx={8} fill={ton(S6.bois, 1.3)} />
    <rect x={310} y={330} width={460} height={552} fill="#371627" /><path d="M540 330 H770 V882 H540 Z" fill="#000" opacity={0.12} />
    <path d="M330 882 Q330 800 400 796 H680 Q750 800 750 882 Z" fill="#B23350" /><path d="M350 846 Q540 806 730 846" stroke="#D65A74" strokeWidth={8} fill="none" opacity={0.7} /><rect x={466} y={808} width={148} height={16} rx={8} fill="#8E2039" />
    {plein && <g transform="translate(540 822)"><Metronome s={s} z={1.55} /></g>}
    {ouvert ? <g><path d="M306 326 L70 268 V958 L306 886 Z" fill="#CFE2FF" fillOpacity={0.28} stroke={S6.laiton} strokeWidth={26} strokeLinejoin="round" /><path d="M120 820 L210 420" stroke="#fff" strokeWidth={12} opacity={0.4} strokeLinecap="round" /></g> : casse < 1 ? <g><rect x={316} y={336} width={448} height={540} fill="#CFE2FF" opacity={0.2} /><path d="M370 760 L480 390 M420 800 L520 480" stroke="#fff" strokeWidth={14} opacity={0.35} strokeLinecap="round" /></g>
      : <g fill="#CFE2FF" opacity={0.62} stroke="#fff" strokeWidth={4}><path d="M316 336 H520 L430 400 L460 470 L372 450 L390 560 L316 620 Z" /><path d="M764 336 H600 L670 420 L640 500 L712 540 L690 640 L764 700 Z" /><path d="M316 876 V760 L350 830 L372 876 Z M764 876 V800 L728 876 Z" /></g>}
    <rect x={306} y={326} width={468} height={560} rx={10} fill="none" stroke={S6.laiton} strokeWidth={26} />{!ouvert && <><rect x={742} y={600} width={62} height={96} rx={12} fill={ton(S6.laiton, 0.82)} /><circle cx={773} cy={634} r={13} fill={S6.encre} /><path d="M766 636 h14 l5 34 h-24 Z" fill={S6.encre} /></>}
    {casse >= 1 && <g>{Array.from({ length: 26 }).map((_, i) => <Eclat key={i} x={110 + alea(41, i) * 780} y={1262 + alea(42, i) * 130} z={0.7 + 0.8 * alea(43, i)} rot={alea(44, i) * 360} />)}</g>}
    {casse >= 1 && <g transform="translate(150 1190) rotate(12)"><path d="M-60 0 H250" stroke="#20202C" strokeWidth={22} strokeLinecap="round" /><path d="M214 0 q10 34 38 28" stroke="#20202C" strokeWidth={18} fill="none" strokeLinecap="round" /><circle cx={-70} r={24} fill={S6.laiton} /></g>}
  </g>
);
/** La vitre vue de profil : on frappe d'un côté, le verre part de l'autre. */
const Profil: React.FC<{ s: number; t: number; dedans?: boolean }> = ({ s, t, dedans }) => {
  const k = dedans ? -1 : 1, v = borne((s - t) / 0.7), av = E.vive(prog(s, t - 0.35, t));
  return <g><rect x={-300} y={-300} width={1700} height={2600} fill={S6.prune} /><rect x={540} y={300} width={860} height={760} fill="#371627" /><path d="M560 1060 Q560 980 640 980 H1400 V1060 Z" fill="#B23350" /><rect x={-300} y={1060} width={1700} height={1300} fill={S6.bois} /><path d="M-300 1060 H500 V1100 H-300 Z" fill="#7A2236" />
    {[["DEHORS", 250], ["DEDANS", 830]].map(([l, x]) => <text key={l} x={x} y={410} textAnchor="middle" fontFamily="Anton" fontSize={92} fill="#fff">{l}</text>)}
    {s < t ? <rect x={526} y={460} width={28} height={600} fill="#CFE2FF" opacity={0.8} /> : <path d="M526 460 h28 v110 l-14 34 l-14 -20 Z M526 1060 h28 v-70 l-16 -28 l-12 30 Z" fill="#CFE2FF" opacity={0.8} />}
    {s >= t && Array.from({ length: 18 }).map((_, i) => { const seul = i === 0 && !dedans, q = seul ? -k : k; return <Eclat key={i} x={540 + q * (30 + v * (60 + 360 * alea(51, i)))} y={Math.min(700 + alea(52, i) * 150 - v * 160 * alea(53, i) + v * v * 520, (q > 0 ? 975 : 1055) - 20 * alea(54, i))} z={0.9 + 0.6 * alea(55, i)} rot={v * 400 * alea(56, i) + i * 40} />; })}
    <g transform={`translate(${540 - k * (s < t ? 330 - 300 * av : 30 + 90 * v)} 760) scale(${k} 1)`}><path d="M-330 60 L0 0" stroke="#15151F" strokeWidth={26} strokeLinecap="round" /><circle cx={-340} cy={62} r={30} fill={S6.laiton} /></g></g>;
};
const Cle: React.FC<{ s: number }> = ({ s }) => <g transform={`translate(540 760) rotate(${Math.sin(s * 2) * 6 - 20}) scale(2.1)`} stroke={S6.laiton} strokeWidth={26} fill="none" strokeLinecap="round"><circle cy={-120} r={56} /><path d="M0 -64 V150 M0 90 H56 M0 142 H56" /></g>;
/** La montre d'Hector : au bout de la chaîne, plus rien. */
const Chaine: React.FC<{ s: number }> = ({ s }) => <g><rect x={-300} y={-300} width={1700} height={2600} fill="#4A3A6E" /><path d="M540 -300 V2300" stroke="#2F2350" strokeWidth={14} />{[260, 620, 980].map((y) => <circle key={y} cx={600} cy={y} r={26} fill={S6.laiton} />)}<path d="M600 620 Q300 800 330 560" fill="none" stroke={S6.laiton} strokeWidth={16} strokeDasharray="22 12" /><path d={`M600 620 Q${700 + Math.sin(s * 5) * 30} 800 ${720 + Math.sin(s * 5) * 60} 1010`} fill="none" stroke={S6.laiton} strokeWidth={16} strokeDasharray="22 12" /><path d={`M${720 + Math.sin(s * 5) * 60} 1010 q30 40 -4 66`} fill="none" stroke={S6.laiton} strokeWidth={16} strokeLinecap="round" /></g>;

export default () => {
  const { s, d, f, parle, mot, duree } = useTemps(), u = (l: string) => d(l) - 0.06, m = (l: string, x: string, n = 1) => mot(l, x, n) - 0.08;
  const t0 = d("rebours"), t1 = u("r1"), fin = f("r11") + 0.12, c = <Coffre s={s} />, G = { s, parle };
  const det = (n: number, txt: string, cx: number, cy: number, r: number, z: number, x = 150, y = 290): Plan => [n === 1 ? m("d1", "Un") : u(`d${n}`), <g>{c}<Detail s={s} a={d(`d${n}`) + (n === 1 ? 0.7 : 0.2)} n={n} txt={txt} x={x} y={y} cx={cx} cy={cy} r={r} /></g>, { de: { z: 1 }, vers: { z, x: 540 + (cx - 540) * 0.25, y: 960 + (cy - 960) * 0.18 } }];
  const plans: Plan[] = [
    [0, s < 0.55 ? <Coffre s={s} casse={0} plein lumiere={0.55} /> : <Coffre s={s} />, { de: { z: 1.12, y: 860 }, vers: { z: 1.2, y: 860 }, chocs: [[0.55, 40]] }],
    [m("accroche", "Mais"), <Gros {...G} qui="gabriel" moue="malin" geste="index" />, { entree: "frappe", dessus: <Frappe txt="PAS POUR L'OUVRIR" a={mot("accroche", "pas")} y={1300} taille={190} c={S6.laiton} /> }],
    [u("rappel"), <Coffre s={s} casse={0} plein lumiere={0.8} />, { de: { z: 1.2, y: 800 }, vers: { z: 1.4, y: 760 } }],
    [m("rappel", "six"), <g><Salon s={s} sol={1360} /><LesSix s={s} vers={0.3} /><Suspects s={s} a={m("rappel", "six") + 0.05} y={290} /></g>],
    [m("rappel", "une"), <Gros {...G} qui="gabriel" moue="soupcon" />],
    [u("a1"), <Gros {...G} qui="hector" moue="colere" geste="deux" mur="#7A2236" />],
    [m("a1", "il", 2), <g>{c}<Hector s={s} x={890} y={1660} z={1.05} moue="choc" parle={parle("hector")} mg={[-290, -560]} gg="index" rg={184} /></g>],
    [u("a2"), <Gros {...G} qui="ines" moue="blase" geste="paume" />],
    [m("a2", "Un"), <Profil s={s} t={m("a2", "coup") + 0.1} />, { chocs: [[m("a2", "coup") + 0.1, 26]] }],
    [u("d1"), <Gros {...G} qui="gabriel" moue="sourire" clin />],
    det(1, "vitre brisée", 540, 560, 270, 1.1), det(2, "un tisonnier", 250, 1210, 170, 1.12, 150, 300), det(3, "métronome disparu", 540, 700, 190, 1.12), det(4, "éclats sur le tapis", 500, 1310, 190, 1.2), det(5, "serrure intacte", 773, 648, 90, 1.3, 300, 420),
    [u("toi"), <CinqDonnes s={s} a={u("toi")} parle={parle} />],
    [m("toi", "Le"), c, { entree: "droite", de: { z: 1.04, y: 1080 }, vers: { z: 1, y: 1080 } }],
    [t0, c, { entree: "coupe", de: { z: 1, y: 1080 }, vers: { z: 1.04, y: 1066 }, dessus: <CinqSecondes t={s - t0} indice="où est tombé le verre ?" y={1400} /> }],
    [t1, <g>{c}<Detail s={s} a={d("r1") + 0.15} n={6} txt="velours propre" x={300} y={480} cx={540} cy={845} r={190} /></g>, { entree: "frappe", eclair: true, chocs: [[t1 + 0.1, 26]], de: { z: 1.35, y: 780 }, vers: { z: 1.45, y: 790 } }],
    [m("r1", "Il"), c, { de: { z: 1.7, y: 860 }, vers: { z: 2.1, y: 850 } }],
    [u("r2"), <Profil s={s} t={m("r2", "frappes") + 0.15} />, { entree: "gauche", chocs: [[m("r2", "frappes") + 0.15, 28]] }],
    [m("r2", "le"), <Profil s={s} t={m("r2", "le") - 0.25} />, { entree: "coupe", de: { z: 1.2, x: 700 }, vers: { z: 1.35, x: 760 } }],
    [u("r3"), c, { de: { z: 1.4, y: 1180 }, vers: { z: 1.5, y: 1190, x: 600 } }],
    [m("r3", "Le"), <Profil s={s} t={m("r3", "coup") + 0.2} dedans />, { entree: "droite", chocs: [[m("r3", "coup") + 0.2, 28]] }],
    [u("r4"), <Gros {...G} qui="ines" moue="soupcon" />],
    [m("r4", "la"), <Coffre s={s} casse={0} ouvert />, { de: { z: 1.1, x: 460, y: 860 }, vers: { z: 1.2, x: 440, y: 840 } }],
    [u("r5"), <Gros {...G} qui="gabriel" moue="sourire" geste="index" />],
    [m("r5", "Avec"), <g><Salon s={s} mur="#3A2459" /><Cle s={s} /></g>, { entree: "frappe" }],
    [u("r6"), <Gros {...G} qui="gabriel" moue="blase" geste="deux" />],
    [m("r6", "Sauf"), <Gros {...G} qui="gabriel" moue="malin" z={2.2} />, { entree: "frappe", dessus: <Frappe txt="POUR MENTIR" a={mot("r6", "pour")} y={1300} taille={210} c={S6.laiton} /> }],
    [u("r7"), <Gros {...G} qui="ines" moue="soupcon" geste="paume" />],
    [u("r8"), <Gros {...G} qui="hector" moue="peur" mur="#7A2236" />],
    [m("r8", "On"), <Chaine s={s} />, { entree: "bas" }],
    [m("r8", "dans"), <g><Salon s={s} lampe={0.2} /><Hector s={s} x={540} y={1960} z={1.6} moue="choc" parle={parle("hector")} mg={[-240, -640]} md={[240, -640]} gg="paume" gd="paume" /></g>, { entree: "coupe" }],
    [u("r9"), <Gros {...G} qui="ines" moue="soupcon" />],
    [u("r10"), <Gros {...G} qui="hector" moue="triste" mur="#7A2236" geste="index" />],
    [m("r10", "Accroché"), <Cles s={s} toile={0} />, { entree: "droite", de: { z: 1 }, vers: { z: 1.12 } }],
    [u("r11"), <Gros {...G} qui="ines" moue="choc" />],
    [m("r11", "Le"), <Cles s={s} toile={0} />, { entree: "frappe", de: { z: 1.7, x: 760, y: 1000 }, vers: { z: 2.1, x: 785, y: 990 }, chocs: [[m("r11", "vide"), 24]] }],
  ];
  return <><Montage plans={plans} fin={fin} /><Fin s={s} a={fin} b={duree + 1} l1="UNE HEURE DANS LE NOIR." l2="SA BOUGIE DIT NON." /><Karaoke roles={ROLES} y={1420} taille={112} tais={[[mot("accroche", "pas") - 0.1, u("rappel")], [mot("r6", "pour") - 0.05, u("r7")], [fin, duree + 1]]} /></>;
};
