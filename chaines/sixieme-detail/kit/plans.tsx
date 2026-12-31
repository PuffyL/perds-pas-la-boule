import React from "react";
import { E, Frappe, Plan2, alea, borne, pop, prog, ton } from "../../../src/commun";
import type { Cam } from "../../../src/commun";
import { Basile, Canne, Delmas, Empreinte, Facade, Fenetre, Gabriel, Hector, Ines, Irene, Loup, Mathilde, Metronome, S6, Salon, Vitrine } from ".";

/* Les plans qui reviennent d'un épisode à l'autre : montage, gros plan qui parle, les six, la fin. */

type Opts = { de?: Cam; vers?: Cam; entree?: "coupe" | "frappe" | "gauche" | "droite" | "haut" | "bas"; chocs?: (number | [number, number])[]; dessus?: React.ReactNode; courbe?: (x: number) => number; eclair?: boolean };
export type Plan = [number, React.ReactNode, Opts?];
const TOUR = ["gauche", "frappe", "droite"] as const;
/** Une suite de plans : chacun commence à sa seconde et finit quand le suivant commence. */
export const Montage: React.FC<{ plans: Plan[]; fin: number }> = ({ plans, fin }) => <>{plans.map(([a, n, o = {}], i) => <Plan2 key={i} a={a} b={plans[i + 1]?.[0] ?? fin} entree={i ? TOUR[i % 3] : "coupe"} de={{ z: 1 }} vers={{ z: 1.07 }} {...o}>{n}</Plan2>)}</>;

const QUI = { gabriel: Gabriel, ines: Ines, hector: Hector, mathilde: Mathilde, basile: Basile, irene: Irene, loup: Loup, delmas: Delmas };
type Moue = "neutre" | "sourire" | "rire" | "malin" | "peur" | "choc" | "soupcon" | "blase" | "colere" | "triste";
const GESTES = { index: { md: [230, -640], gd: "index", rd: -80 }, paume: { md: [225, -600], gd: "paume", rd: -50 }, deux: { mg: [-240, -640], md: [240, -640], gg: "paume", gd: "paume" }, montre: { mg: [-280, -560], gg: "index", rg: 184 } } as const;
/** Celui qui parle, en gros plan. */
export const Gros: React.FC<{ s: number; qui: keyof typeof QUI; parle: (q: string) => number; moue?: Moue; mur?: string; geste?: keyof typeof GESTES; z?: number; clin?: boolean; regard?: { x: number; y: number }; sur?: object; fond?: React.ReactNode; x?: number }> = ({ s, qui, parle, moue = "neutre", mur = S6.violet, geste, z = 1.9, clin, regard, sur, fond, x = 540 }) => {
  const C = QUI[qui] as typeof Gabriel, g = geste ? GESTES[geste] : {};
  return <g>{fond ?? <Salon s={s} mur={mur} />}<C s={s} x={x} y={1100 + 545 * z} z={z} moue={moue} parle={parle(qui)} clin={clin} regard={regard} sur={sur} {...(g as object)} /></g>;
};
/** Les cinq détails sont donnés : cinq pastilles au-dessus de Gabriel. */
export const CinqDonnes: React.FC<{ s: number; a: number; parle: (q: string) => number }> = ({ s, a, parle }) => <g><Salon s={s} /><Gabriel s={s} x={540} y={2200} z={1.85} moue="sourire" parle={parle("gabriel")} md={[250, -640]} gd="paume" rd={-80} />{[1, 2, 3, 4, 5].map((n) => <g key={n} transform={`translate(${n * 150 + 90} 270) scale(${pop(s, a + 0.1 + n * 0.1, 0.3)})`}><circle r={58} fill={S6.laiton} stroke={S6.encre} strokeWidth={12} /><text y={28} textAnchor="middle" fontFamily="Anton" fontSize={76} fill={S6.encre}>{n}</text></g>)}</g>;
/** Le carton de fin. */
export const Fin: React.FC<{ s: number; a: number; b: number; l1: string; l2: string }> = ({ s, a, b, l1, l2 }) => <Plan2 a={a} b={b} entree="frappe" chocs={[[a + 0.08, 24]]} de={{ z: 0.95 }} vers={{ z: 1.03 }} dessus={<><Frappe txt="À SUIVRE" a={a + 0.05} y={430} taille={230} c={S6.encre} fond={S6.laiton} /><Frappe txt={l1} a={a + 0.35} y={1300} taille={130} rot={-2} c={S6.encre} fond={S6.creme} /><Frappe txt={l2} a={a + 0.7} y={1470} taille={150} rot={2} c="#fff" fond={S6.bordeaux} /></>}><Facade s={s} /></Plan2>;

/* ---------- les suspects de l'affaire 1, avec leurs détails ---------- */
export const Buee: React.FC<{ o?: number }> = ({ o = 1 }) => <g opacity={o}>{[-52, 52].map((x) => <g key={x}><circle cx={x} cy={-18} r={43} fill="#E9F1FA" opacity={0.95} /><path d={`M${x - 24} -34 q14 -12 26 -6 M${x - 20} 2 q20 10 36 -2`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}<circle cx={-52} cy={-18} r={44} fill="none" stroke="#1A2438" strokeWidth={10} /><circle cx={52} cy={-18} r={44} fill="none" stroke="#1A2438" strokeWidth={10} /></g>;
export const CHALE = { surCorps: <g><path d="M-136 -560 Q-60 -660 0 -640 Q60 -660 136 -560 L150 -430 Q70 -470 26 -300 L0 -420 L-26 -300 Q-70 -470 -150 -430 Z" fill="#E8C9A0" /><path d="M0 -640 Q60 -660 136 -560 L150 -430 Q70 -470 26 -300 L0 -420 Z" fill="#000" opacity={0.13} /><path d="M-120 -520 Q-60 -590 0 -560 Q60 -590 120 -520" stroke="#C7995F" strokeWidth={10} fill="none" /></g> };
export const CHEMISE = { surCorps: <g><path d="M-60 -650 L0 -560 L-76 -540 Z M60 -650 L0 -560 L76 -540 Z" fill="#7FB05A" /><path d="M0 -560 V-300" stroke="#3E6428" strokeWidth={7} />{[-510, -440, -370].map((y) => <circle key={y} cx={14} cy={y} r={8} fill={S6.creme} />)}</g> };
/** Les gants blancs de Basile, posés sur ses mains quand il a les bras le long du corps. */
const Gants: React.FC<{ x: number; y: number; z: number }> = ({ x, y, z }) => <g transform={`translate(${x} ${y}) scale(${z * 0.95})`}>{[-1, 1].map((k) => <g key={k}><circle cx={k * 146} cy={-294} r={38} fill="#fff" /><path d={`M${k * 130} -330 h${k * 34}`} stroke="#fff" strokeWidth={24} strokeLinecap="round" /></g>)}</g>;
export const LesSix: React.FC<{ s: number; vers?: number; buee?: boolean; parle?: (q: string) => number }> = ({ s, vers = 0, buee = false, parle = () => 0 }) => {
  const r = { x: vers, y: 0 };
  return <g><Mathilde s={s} x={140} y={1330} z={0.86} moue="soupcon" regard={r} sur={CHALE} mg={[-30, -430]} md={[34, -420]} /><Loup s={s} x={540 + Math.sin(s * 40) * 4} y={1310} z={0.86} moue="peur" regard={r} sur={CHEMISE} /><Basile s={s} x={920} y={1330} z={0.9} moue="triste" regard={r} /><Gants x={920} y={1330} z={0.9} /><Hector s={s} x={250} y={1530} z={0.98} moue="colere" regard={r} /><Irene s={s} x={545} y={1560} z={1} moue="blase" regard={r} parle={parle("irene")} sur={buee ? { surTete: <Buee /> } : undefined} /><Delmas s={s} x={840} y={1530} z={0.96} moue="sourire" regard={r} mg={[-200, -320]} rg={90} objetG={<Canne />} /></g>;
};
/** Un seul des six, en pied, avec son détail. */
export const Suspect: React.FC<{ s: number; qui: "hector" | "mathilde" | "basile" | "loup" | "irene" | "delmas"; buee?: boolean; z?: number; x?: number }> = ({ s, qui, buee, z = 1.35, x = 540 }) => {
  const p = { s, x, y: 400 + 960 * z, z };
  return qui === "hector" ? <Hector {...p} moue="blase" mg={[-200, -420]} md={[200, -420]} gg="paume" gd="paume" rg={-150} rd={-30} /> : qui === "mathilde" ? <Mathilde {...p} moue="soupcon" sur={CHALE} mg={[-30, -430]} md={[34, -420]} /> : qui === "basile" ? <g><Basile {...p} moue="triste" /><Gants x={p.x} y={p.y} z={z} /></g>
    : qui === "loup" ? <Loup {...p} x={x + Math.sin(s * 42) * 6} moue="peur" sur={CHEMISE} mg={[-90, -420]} md={[90, -400]} /> : qui === "irene" ? <Irene {...p} moue="blase" sur={buee ? { surTete: <Buee /> } : undefined} /> : <Delmas {...p} moue="sourire" mg={[-200, -320]} rg={90} objetG={<Canne />} />;
};

/* ---------- les lieux du manoir ---------- */
/** La pièce du vol, fenêtre et vitrine. */
export const Piece: React.FC<{ s: number; lampe?: number; vol?: boolean; children?: React.ReactNode }> = ({ s, lampe = 1, vol = true, children }) => <g><Salon s={s} mur="#4A2F6B" /><Fenetre x={350} y={1150} z={1.12} s={s} ouverte={vol ? 0.9 : 0} neige={46} rideau={vol ? "arrache" : "droit"} pas={vol} /><Vitrine x={850} y={1450} z={0.98} brisee={vol}>{!vol && <Metronome s={s} z={0.95} />}</Vitrine>{children}{lampe < 1 && <rect x={-900} y={-900} width={2900} height={3800} fill="#0D0720" opacity={(1 - lampe) * 0.72} />}</g>;
/** La cheminée allumée : ici, il fait chaud. */
export const Cheminee: React.FC<{ s: number; x: number; y: number; z?: number }> = ({ s, x, y, z = 1 }) => <g transform={`translate(${x} ${y}) scale(${z})`}><circle cy={-190} r={430} fill="#FF9A3C" opacity={0.13 + 0.03 * Math.sin(s * 7)} /><path d="M-290 0 V-430 H290 V0 H180 V-300 H-180 V0 Z" fill="#CFC3DA" /><path d="M10 -430 H290 V0 H180 V-300 H10 Z" fill="#000" opacity={0.12} /><rect x={-330} y={-476} width={660} height={56} rx={8} fill="#E6DCEF" /><rect x={-180} y={-300} width={360} height={300} fill="#1A1016" />{[[-60, 1, 0], [50, 1.15, 1], [0, 1.4, 2]].map(([v, k, i]) => <path key={i} d={`M${v - 56} -30 Q${v - 74} -110 ${v + Math.sin(s * 8 + i) * 14} ${-150 * k} Q${v + 74} -100 ${v + 56} -30 Z`} fill={["#FF6A2C", "#FF8B2E", "#FFC55A"][i]} />)}<path d="M-130 -20 H130 M-104 -44 H110" stroke="#5B3524" strokeWidth={26} strokeLinecap="round" /></g>;
/** Une porte ouverte sur la nuit et la neige. */
export const PorteNuit: React.FC<{ s: number; x: number; y: number; z?: number }> = ({ s, x, y, z = 1 }) => <g transform={`translate(${x} ${y}) scale(${z})`}><rect x={-270} y={-900} width={540} height={900} fill="#D9CFE6" /><rect x={-234} y={-864} width={468} height={864} fill="#16224E" /><path d="M-234 -250 Q-20 -300 234 -240 V0 H-234 Z" fill="#8FA5DC" />{Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={-210 + alea(31, i) * 420} cy={-840 + alea(32, i) * 420} r={3 + 2 * Math.sin(s + i)} fill="#fff" />)}<path d="M-234 -864 L-170 -910 V60 L-234 0 Z" fill={S6.bois} stroke={S6.encre} strokeWidth={8} /></g>;
/** Le tableau des clés de Basile : six crochets, cinq clés. */
export const Cles: React.FC<{ s: number; toile?: number }> = ({ s, toile = 0.35 }) => <g><Salon s={s} mur="#3F3560" /><rect x={130} y={420} width={820} height={760} rx={24} fill={S6.bois} /><rect x={160} y={450} width={760} height={700} rx={14} fill={ton(S6.bois, 1.2)} />{["CAVE", "SERRE", "BUREAU", "GRENIER", "GARAGE", "VITRINE"].map((t, i) => { const x = 290 + (i % 3) * 250, y = 540 + Math.floor(i / 3) * 340, v = i === 5; return <g key={t} transform={`translate(${x} ${y})`}><rect x={-92} y={-58} width={184} height={54} rx={8} fill={S6.creme} /><text y={-18} textAnchor="middle" fontFamily="Anton" fontSize={36} fill={S6.encre}>{t}</text><path d="M0 10 V36 Q0 56 20 50" stroke="#2B1A14" strokeWidth={12} fill="none" strokeLinecap="round" />{v ? <g stroke="#D8D4E4" strokeWidth={3} fill="none" opacity={toile}><path d="M0 30 L-70 -4 M0 30 L74 0 M0 30 L-60 110 M0 30 L66 116 M0 30 V136" /><path d="M-36 14 Q-6 0 38 16 Q46 54 34 76 Q0 96 -32 74 Q-46 44 -36 14 M-60 0 Q0 -26 64 4 Q78 66 56 102 Q0 134 -52 98 Q-78 50 -60 0" /></g> : <g transform={`rotate(${Math.sin(s * 1.5 + i) * 3})`} stroke={S6.laiton} strokeWidth={18} fill="none" strokeLinecap="round"><circle cx={6} cy={82} r={30} /><path d="M6 112 V214 M6 180 H36 M6 208 H36" /></g>}</g>; })}</g>;
export const fondu = (s: number, a: number, d = 0.4) => E.douce(prog(s, a, a + d));
export { Empreinte, borne };
/** La vitrine en gros plan, brisée, avec la place vide du métronome. */
export const VideVitrine: React.FC<{ s: number; plein?: boolean }> = ({ s, plein }) => <g><Salon s={s} mur="#4A2F6B" /><Vitrine x={540} y={1330} z={1.7} brisee={!plein}>{plein && <Metronome s={s} z={0.95} />}</Vitrine></g>;
