import React from "react";
import { E, Frappe, Karaoke, pop, prog, useTemps } from "../../../../src/commun";
import { CinqSecondes, Detail, Gabriel, Ines, Irene, ROLES, S6, Salon, Suspects } from "../../kit";
import { Buee, Cheminee, CinqDonnes, Fin, Gros, LesSix, Montage, Piece, Plan, PorteNuit, Suspect } from "../../kit/plans";

/** Le nom d'un suspect, en bas de sa carte. */
const Nom: React.FC<{ s: number; a: number; nom: string; role: string }> = ({ s, a, nom, role }) => <g transform={`translate(540 290) scale(${pop(s, a, 0.3)})`}><rect x={-330} y={-84} width={660} height={168} rx={26} fill={S6.encre} /><text y={0} textAnchor="middle" fontFamily="Anton" fontSize={84} fill={S6.laiton}>{nom}</text><text y={56} textAnchor="middle" fontFamily="Rubik" fontWeight={700} fontSize={42} fill="#fff">{role}</text></g>;

export default () => {
  const { s, d, f, parle, mot, duree } = useTemps(), u = (l: string) => d(l) - 0.06, m = (l: string, x: string, n = 1) => mot(l, x, n) - 0.08;
  const t0 = d("rebours"), t1 = u("r1"), fin = f("r8") + 0.12;
  const carte = (t: number, qui: "hector" | "mathilde" | "basile" | "loup" | "irene" | "delmas", nom: string, role: string): Plan => [t, <g><Salon s={s} mur={{ hector: "#7A2236", mathilde: "#4A2F6B", basile: "#2F3B63", loup: "#3F5A3A", irene: "#2C4E7C", delmas: "#7A5230" }[qui]} />{qui === "irene" && <PorteNuit s={s} x={540} y={1450} z={1.05} />}<Suspect s={s} qui={qui} buee x={540} z={1.2} /><Nom s={s} a={t + 0.05} nom={nom} role={role} /></g>];
  const salon = <g><Salon s={s} /><Cheminee s={s} x={540} y={1330} z={1.25} /><LesSix s={s} buee /></g>;
  const det = (n: number, qui: "hector" | "mathilde" | "basile" | "loup" | "delmas", txt: string, cx: number, cy: number, r: number, x = 150, y = 250): Plan => [u(`d${n}`), <g><Salon s={s} /><Suspect s={s} qui={qui} z={1.3} /><Detail s={s} a={d(`d${n}`) + 0.2} n={n} txt={txt} x={x} y={y} cx={cx} cy={cy} r={r} /></g>];
  const plans: Plan[] = [
    [0, <g><Salon s={s} sol={1360} /><LesSix s={s} vers={Math.sin(s * 2)} /></g>, { de: { z: 1.25, x: 380 }, vers: { z: 1.25, x: 680 }, courbe: E.douce }],
    [m("accroche", "L'un"), <g><Salon s={s} sol={1360} mur="#7A2236" /><LesSix s={s} /></g>, { entree: "frappe", chocs: [[mot("accroche", "ment"), 28]], dessus: <Frappe txt="L'UN D'EUX MENT" a={mot("accroche", "eux")} y={380} taille={210} c={S6.laiton} /> }],
    [u("rappel"), <Piece s={s} />, { de: { z: 1, x: 560 }, vers: { z: 1.14, x: 620 } }],
    [m("rappel", "Le"), <Piece s={s} />, { de: { z: 1.3, x: 380, y: 880 }, vers: { z: 1.45, x: 360, y: 880 }, dessus: <Frappe txt="FAUSSE FUITE" a={mot("rappel", "inventé")} y={1130} taille={180} rot={-6} c="#fff" fond={S6.bordeaux} /> }],
    [m("rappel", "encore"), <Gros s={s} qui="gabriel" parle={parle} moue="malin" geste="index" />],
    [u("a1"), <g><Salon s={s} sol={1360} /><LesSix s={s} vers={0.3} /><Suspects s={s} a={u("a1") + 0.05} y={290} /></g>, { entree: "haut" }],
    carte(m("a1", "Hector"), "hector", "HECTOR", "le propriétaire"), carte(m("a1", "Mathilde"), "mathilde", "MATHILDE", "sa fille"), carte(m("a2", "Basile"), "basile", "BASILE", "le majordome"), carte(m("a2", "Loup"), "loup", "LOUP", "le pianiste"), carte(m("a3", "Le"), "irene", "IRÈNE FAUCON", "médecin"), carte(m("a3", "Et"), "delmas", "OCTAVE DELMAS", "directeur de l'auditorium"),
    [u("a4"), <g><Salon s={s} mur="#2C4E7C" /><Irene s={s} x={540} y={1960} z={1.65} moue="blase" parle={parle("irene")} sur={{ surTete: <Buee /> }} md={[200, -560]} gd="paume" rd={-50} /></g>],
    [u("a5"), <g><Salon s={s} /><Ines s={s} x={290} y={1720} z={1.3} moue="soupcon" parle={parle("ines")} regard={{ x: 0.9, y: 0 }} md={[260, -520]} gd="index" rd={0} /><Suspect s={s} qui="loup" x={820} z={1.1} /></g>],
    det(1, "hector", "mains sèches", 850, 1100, 120), det(2, "mathilde", "un châle", 540, 1000, 230), det(3, "basile", "gants propres", 700, 1280, 110), det(4, "loup", "en chemise", 540, 1030, 220), det(5, "delmas", "sa canne", 280, 1240, 170),
    [u("toi"), <CinqDonnes s={s} a={u("toi")} parle={parle} />],
    [m("toi", "Le"), salon, { entree: "droite", de: { z: 1.04 }, vers: { z: 1 } }],
    [t0, salon, { entree: "coupe", de: { z: 1 }, vers: { z: 1.03 }, dessus: <CinqSecondes t={s - t0} indice="qui n'y voit plus très clair ?" y={1390} /> }],
    [t1, <g><Salon s={s} mur="#2C4E7C" /><Irene s={s} x={540} y={2260} z={2.1} moue="peur" sur={{ surTete: <Buee /> }} /><Detail s={s} a={d("r1") + 0.15} n={6} txt="de la buée" x={300} y={225} cx={540} cy={510} r={230} /></g>, { entree: "frappe", eclair: true, chocs: [[t1 + 0.1, 26]] }],
    [u("r2"), <Verres s={s} b={0} x={m("r2", "une")} />, { entree: "gauche" }],
    [m("r2", "une"), <Verres s={s} b={prog(s, m("r2", "buée") - 0.2, m("r2", "arrive") + 0.5)} chaud />, { entree: "coupe" }],
    [u("r3"), <Gros s={s} qui="ines" parle={parle} moue="choc" />],
    [m("r3", "À"), <g><Salon s={s} /><PorteNuit s={s} x={540} y={1450} z={1.15} /><Irene s={s} x={540} y={1500} z={1.02} moue="peur" sur={{ surTete: <Buee /> }} /></g>, { entree: "bas" }],
    [u("r4"), <g><Salon s={s} /><Irene s={s} x={810} y={1640} z={1.2} moue="blase" regard={{ x: -0.9, y: 0 }} sur={{ surTete: <Buee o={0.8} /> }} /><Gabriel s={s} x={300} y={1700} z={1.3} moue="sourire" parle={parle("gabriel")} regard={{ x: 0.9, y: 0 }} md={[210, -520]} gd="paume" rd={-40} /></g>],
    [u("r5"), <Gros s={s} qui="irene" parle={parle} moue="triste" mur="#2C4E7C" sur={{ surTete: <Buee o={0.5} /> }} />],
    [u("r6"), <Gros s={s} qui="gabriel" parle={parle} moue="soupcon" />],
    [m("r6", "en"), <PorteSeule s={s} />, { entree: "bas" }],
    [u("r7"), <Gros s={s} qui="irene" parle={parle} moue="peur" mur="#2C4E7C" regard={{ x: s < m("r7", "Pas") ? 0 : 0.9, y: 0 }} />],
    [m("r7", "Pas"), <g><Salon s={s} sol={1360} mur="#3A2459" /><LesSix s={s} vers={0} /></g>, { de: { z: 1.35, x: 640, y: 860 }, vers: { z: 1.6, x: 660, y: 840 } }],
    [u("r8"), <Gros s={s} qui="gabriel" parle={parle} moue="soupcon" mur="#3A2459" />],
    [m("r8", "Elle", 2), <g><Salon s={s} sol={1360} mur="#3A2459" /><LesSix s={s} vers={Math.sin(s * 3)} /></g>, { entree: "gauche", de: { z: 1.02 }, vers: { z: 1.25, y: 880 }, courbe: E.douce }],
  ];
  return <><Montage plans={plans} fin={fin} /><Fin s={s} a={fin} b={duree + 1} l1="ON A CASSÉ LA VITRINE." l2="PAS POUR L'OUVRIR." /><Karaoke roles={ROLES} y={1420} taille={112} tais={[[mot("accroche", "eux") - 0.1, u("rappel")], [fin, duree + 1]]} /></>;
};
const PorteSeule: React.FC<{ s: number }> = ({ s }) => <g><Salon s={s} /><PorteNuit s={s} x={540} y={1500} z={1.4} /></g>;
/** La démonstration : des verres froids entrent dans une pièce chaude. */
const Verres: React.FC<{ s: number; b: number; chaud?: boolean; x?: number }> = ({ s, b, chaud }) => (
  <g>{chaud ? <><Salon s={s} mur="#8C3B2A" /><Cheminee s={s} x={540} y={1330} z={1.1} /></> : <><rect x={-300} y={-300} width={1700} height={2600} fill="#16224E" /><path d="M-300 1080 Q300 1020 700 1090 T1400 1060 V2300 H-300 Z" fill="#8FA5DC" /></>}
    <g transform="translate(540 700)">{[-190, 190].map((x) => <g key={x}><circle cx={x} r={160} fill={chaud ? "#FFE3B8" : "#BBD3FF"} opacity={0.35} /><circle cx={x} r={158} fill="#EEF4FB" opacity={0.96 * b} /><circle cx={x} r={160} fill="none" stroke={S6.encre} strokeWidth={34} />{!chaud && <path d={`M${x - 80} -60 L${x - 30} -100`} stroke="#fff" strokeWidth={18} strokeLinecap="round" />}</g>)}<path d="M-40 -10 Q0 -50 40 -10 M-350 -20 L-470 -60 M350 -20 L470 -60" stroke={S6.encre} strokeWidth={34} fill="none" strokeLinecap="round" /></g>
    <g transform="translate(540 330)"><rect x={-210} y={-76} width={420} height={140} rx={70} fill={S6.encre} /><text y={28} textAnchor="middle" fontFamily="Anton" fontSize={96} fill={chaud ? "#FF9A3C" : "#9CC4FF"}>{chaud ? "+ 22°" : "− 5°"}</text></g></g>
);
