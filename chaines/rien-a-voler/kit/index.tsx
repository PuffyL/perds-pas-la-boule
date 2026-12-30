import React from "react";
import { AbsoluteFill } from "remotion";
import { Allure, L, Pose, alea, borne, perso, pop, prog, ton } from "../../../src/commun";

/* Rien à voler : bleu pétrole, carton, orange du ruban adhésif. On voit tout par les deux trous d'un carton. */
export const R9 = { petrole: "#0E3A47", nuit: "#072028", combi: "#1C5F70", carton: "#E4B577", cartonO: "#C98F52", cartonS: "#8D5B29", ruban: "#FF6A2B", or: "#FFD93B", creme: "#FFF3DF", encre: "#1C140C", rouge: "#F0412E" };
export const ROLES = { maud: R9.ruban, firmin: "#F2C14E", berenice: "#FFD93B", sacha: "#7FD6C2", octave: "#C9B8FF", nadege: "#8ECBFF", basile: "#FF9FAE", victor: "#D7DDE0", solange: "#B7E07A", kerbrat: "#9DB4FF", montel: "#E9C46A" };

/* ---------- les cartons ---------- */
export type Qui = "maud" | "firmin" | "berenice" | "sacha" | "octave" | "nadege" | "basile" | "victor" | "toi";
const f = { stroke: R9.encre, strokeWidth: 13, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
/** Le dessin au feutre de chacun, sous les deux trous. */
const DESSINS: Record<Qui, React.ReactNode> = {
  maud: <g {...f}><path d="M-50 62 Q-6 86 50 58" /><g fill="#EDB996" strokeWidth={8}><path d="M-14 150 V46 Q-14 31 1 31 Q16 31 16 46 V96 H66 Q84 96 84 114 V150" /><path d="M16 96 V122 M39 98 V122 M62 98 V122" strokeWidth={7} /></g></g>,
  firmin: <path d="M0 50 C-34 30 -84 42 -104 86 C-66 92 -28 90 0 70 C28 90 66 92 104 86 C84 42 34 30 0 50 Z" fill={R9.encre} />,
  berenice: <g {...f}><circle cy={76} r={26} />{Array.from({ length: 8 }).map((_, i) => <path key={i} d="M0 -40 V-54" transform={`translate(0 76) rotate(${i * 45})`} />)}</g>,
  sacha: <g><ellipse cy={78} rx={44} ry={40} fill={R9.encre} /><path d="M-26 56 H26" stroke="#fff" strokeWidth={13} strokeLinecap="round" /></g>,
  octave: <g {...f}><circle cy={74} r={46} /><path d="M0 74 V44 M0 74 L22 84" /></g>,
  nadege: <g {...f}><path d="M-62 48 V104 M-38 48 V104 M-14 48 V104 M10 48 V104 M-76 100 L26 52 M54 48 V104 M78 48 V104" /></g>,
  basile: <g><path d="M-44 66 Q0 112 44 66" {...f} /><path d="M-60 -118 C-100 -118 -96 -166 -56 -160 C-46 -192 46 -192 56 -160 C96 -166 100 -118 60 -118 Z" fill="#fff" stroke={R9.encre} strokeWidth={11} /></g>,
  victor: <path d="M-52 74 H52" {...f} />,
  toi: null,
};
/** Un carton sur une tête. `qui` choisit le dessin ; les yeux se voient par les trous. */
export const Carton: React.FC<{ qui: Qui; regard?: { x: number; y: number }; s?: number; parle?: number; yeux?: boolean; ouvre?: number }> = ({ qui, regard = { x: 0, y: 0 }, s = 0, parle = 0, yeux = true, ouvre = 0 }) => (
  <g transform={`translate(0 ${-8 - 5 * parle}) rotate(${Math.sin(s * 14) * 1.6 * parle})`}>
    <path d="M150 -150 L186 -192 V104 L150 150 Z" fill={R9.cartonS} /><path d="M-150 -150 L-112 -192 H186 L150 -150 Z" fill="#F0C791" /><rect x={-150} y={-150} width={300} height={300} fill={R9.carton} /><path d="M106 -150 H150 V150 H70 Z" fill={R9.cartonO} opacity={0.6} />
    <path d="M-26 -150 L-6 -192 H40 L22 -150 V-112 H-26 Z" fill={R9.ruban} />{ouvre > 0 && <path d={`M-150 -150 L${-200 - 40 * ouvre} ${-190 - 60 * ouvre} H${-60 - 40 * ouvre} L-20 -150 Z`} fill="#F0C791" />}
    {[-1, 1].map((k) => { const cl = (s + qui.length * 0.7) % 3.6 > 3.48; return <g key={k} transform={`translate(${k * 62 - 6} -26)`}><circle r={41} fill={R9.encre} />{yeux && !cl && <g transform={`translate(${borne(regard.x, -1, 1) * 15} ${borne(regard.y, -1, 1) * 15})`}><circle r={21} fill={R9.creme} /><circle cx={borne(regard.x, -1, 1) * 5} cy={borne(regard.y, -1, 1) * 5} r={10} fill={R9.encre} /></g>}</g>; })}
    {DESSINS[qui]}
  </g>
);

/* ---------- les visages sous les cartons ---------- */
const base = { habit: R9.combi, tenue: "combi" as const, bas: ton(R9.combi, 0.82), chaussures: "#1A1A22" };
export const VISAGES: Record<Exclude<Qui, "toi">, Allure> = {
  maud: { ...base, peau: "#EDB996", habit: R9.combi, cheveux: "carre", chev: "#B8432A", iris: "#3E8E7E", carrure: 0.84, taille: 0.96 },
  firmin: { ...base, peau: "#D89A73", cheveux: "chauve", moustache: "#8E8A88", sourcils: "#8E8A88", rides: true, carrure: 1.34, taille: 1.05 },
  berenice: { ...base, peau: "#F2C6A6", cheveux: "long", chev: "#E0B24A", joues: true, carrure: 0.86 },
  sacha: { ...base, peau: "#8E5A3C", cheveux: "boucles", chev: "#1C1416", carrure: 0.84 },
  octave: { ...base, peau: "#F0BFA0", cheveux: "couronne", chev: "#EDEAF0", lunettes: "#6B4A1E", rides: true, carrure: 0.82, taille: 0.93 },
  nadege: { ...base, peau: "#6F452F", cheveux: "chignon", chev: "#17110F", carrure: 0.84, taille: 0.98 },
  basile: { ...base, peau: "#E8AA84", cheveux: "ras", chev: "#4A2E1E", barbe: "#4A2E1E", joues: true, carrure: 1.22, taille: 0.97 },
  victor: { ...base, peau: "#DDB08E", cheveux: "plaque", chev: "#7C6A58", carrure: 0.98 },
};
/** Un des huit. Le carton est sur sa tête, ou à la main quand `visage` est vrai. */
export const Complice: React.FC<Pose & { qui: Exclude<Qui, "toi">; visage?: boolean }> = ({ qui, visage, ...p }) => { const Q = PERSOS[qui], sur = <Carton qui={qui} regard={p.regard} s={p.s} parle={p.parle} />; return <Q {...p} sur={visage ? undefined : { cache: true, surTete: sur }} objetG={visage && !p.objetG ? <g transform="translate(-20 60) scale(.8)"><Carton qui={qui} yeux={false} /></g> : p.objetG} />; };
const PERSOS = Object.fromEntries(Object.entries(VISAGES).map(([k, a]) => [k, perso(a)])) as Record<Exclude<Qui, "toi">, ReturnType<typeof perso>>;

export const Solange = perso({ peau: "#C98C66", habit: "#8FA86A", tenue: "blouse", dessous: "#EFEBDD", detail: "#5C7040", bas: "#4A4F5E", cheveux: "chignon", chev: "#D5D1D6", rides: true, carrure: 0.88, taille: 0.9 });
export const Kerbrat = perso({ peau: "#E6B492", habit: "#33415F", tenue: "manteau", dessous: "#E4E8F2", detail: "#8C98B8", bas: "#222A3E", cheveux: "queue", chev: "#8B8691", rides: true, carrure: 0.92 });
export const Montel = perso({ peau: "#F1C4A6", habit: "#23202E", tenue: "costume", detail: "#B98A2E", bas: "#1B1924", cheveux: "plaque", chev: "#D9D4DC", rides: true, surCorps: <g transform="translate(-86 -548)"><Comete z={0.34} /></g> });
export const Megaphone = <g transform="rotate(-8)"><path d="M-10 -26 L120 -86 V66 L-10 14 Z" fill={R9.creme} /><rect x={-46} y={-30} width={44} height={48} rx={8} fill={R9.rouge} /></g>;

/* ---------- la Loterie Comète (inventée) ---------- */
export function Comete({ z = 1 }: { z?: number }) { return <g transform={`scale(${z})`}><path d="M-6 -20 L-150 44 L-40 26 L-120 96 L8 30 Z" fill={R9.or} opacity={0.75} /><circle cx={20} cy={-6} r={42} fill={R9.or} /><circle cx={8} cy={-18} r={11} fill="#fff" opacity={0.8} /></g>; }
/** Le hall : marbre sombre, comptoir, comète dorée. Le chariot de ménage passe au fond si `chariot` donne son x. */
export const Hall: React.FC<{ s: number; sol?: number; chariot?: number; alarme?: number; enseigne?: boolean; children?: React.ReactNode }> = ({ s, sol = 1400, chariot, alarme = 0, enseigne = true, children }) => (
  <g><rect x={-900} y={-900} width={2900} height={3800} fill={R9.petrole} />{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-760 + i * 300} y={-900} width={56} height={sol + 900} fill={ton(R9.petrole, 0.8)} />)}<rect x={-900} y={-900} width={2900} height={1080} fill="#000" opacity={0.14} />
    {enseigne && <g transform="translate(540 330)"><rect x={-330} y={-92} width={660} height={184} rx={20} fill={R9.nuit} /><g transform="translate(-216 -6)"><Comete z={0.72} /></g><text x={60} y={2} textAnchor="middle" fontFamily="Rubik" fontWeight={600} fontSize={40} fill={R9.creme}>LOTERIE</text><text x={60} y={64} textAnchor="middle" fontFamily="Bowlby" fontSize={62} fill={R9.or}>COMÈTE</text></g>}
    <rect x={-900} y={sol} width={2900} height={1600} fill="#123E49" />{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${540 + (i - 3) * 190} ${sol} L${540 + (i - 3) * 900} 2900`} stroke="#fff" strokeWidth={4} opacity={0.08} />)}<path d={`M-900 ${sol} H2000`} stroke={R9.creme} strokeWidth={6} opacity={0.25} />
    {chariot !== undefined && <Chariot x={chariot} y={sol + 8} s={s} />}{children}
    {alarme > 0 && <rect x={-900} y={-900} width={2900} height={3800} fill={R9.rouge} opacity={alarme * (0.2 + 0.18 * Math.sin(s * 12))} />}</g>
);
export const Chariot: React.FC<{ x: number; y: number; z?: number; s: number }> = ({ x, y, z = 0.62, s }) => <g transform={`translate(${x} ${y}) scale(${z})`}><path d="M-130 -30 H130 M-130 -200 H130 M-130 -20 V-300 M130 -20 V-250" stroke="#8FA3A8" strokeWidth={14} strokeLinecap="round" /><rect x={-110} y={-150} width={100} height={114} rx={10} fill="#4F87A0" /><path d="M20 -200 L30 -40 H112 L122 -200 Z" fill="#B7C94A" /><path d="M-70 -200 L-92 -420" stroke="#C9A05A" strokeWidth={12} strokeLinecap="round" />{[-6, 0, 6].map((k) => <path key={k} d={`M-92 -420 q${k * 4} 30 ${k * 7} 70`} stroke="#EDEBE2" strokeWidth={14} strokeLinecap="round" fill="none" />)}{[-100, 100].map((k) => <circle key={k} cx={k} cy={-6} r={18} fill="#1A1A22" transform={`rotate(${s * 90} ${k} -6)`} />)}</g>;
/** La photo encadrée du hall. Ce qu'on y lit vient de la scène : rien n'est écrit ici. */
export const PhotoHall: React.FC<{ x: number; y: number; z?: number; boules: number[]; badge?: string }> = ({ x, y, z = 1, boules, badge }) => <g transform={`translate(${x} ${y}) scale(${z})`}><rect x={-250} y={-170} width={500} height={340} fill={R9.or} /><rect x={-226} y={-146} width={452} height={292} fill="#DDE7E6" /><rect x={-226} y={40} width={452} height={106} fill="#7FA0A6" />{boules.map((b, i) => <g key={i} transform={`translate(${(i - (boules.length - 1) / 2) * 70} -20)`}><circle r={32} fill={i % 2 ? "#fff" : "#FFE07A"} /><text y={13} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={36} fill={R9.encre}>{b}</text></g>)}{badge && <g transform="translate(168 92)"><circle cy={-54} r={26} fill="#8E5A3C" /><path d="M-48 54 Q-48 -20 0 -20 Q48 -20 48 54 Z" fill="#3C6F7E" /><rect x={-46} y={2} width={92} height={34} rx={4} fill="#fff" /><text y={26} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={17} fill={R9.encre}>{badge}</text></g>}</g>;
/** Le coffre : `trappe` ouverte de 0 à 1, `ecran` : ce qu'il affiche. */
export const Coffre: React.FC<{ x?: number; y?: number; z?: number; trappe?: number; ecran?: string; alerte?: boolean; s: number }> = ({ x = 540, y = 1000, z = 1, trappe = 0, ecran = "0", alerte, s }) => <g transform={`translate(${x} ${y}) scale(${z})`}><rect x={-380} y={-460} width={760} height={920} rx={34} fill="#6F8790" /><path d="M20 -460 H346 Q380 -460 380 -426 V426 Q380 460 346 460 H20 Z" fill="#000" opacity={0.13} /><rect x={-330} y={-410} width={660} height={820} rx={22} fill="none" stroke="#4E646C" strokeWidth={14} />
  <rect x={-280} y={-360} width={560} height={150} rx={16} fill={R9.nuit} /><text y={-262} textAnchor="middle" fontFamily="Anton" fontSize={Math.min(92, 510 / (ecran.length * 0.47))} fill={alerte ? (Math.floor(s * 6) % 2 ? R9.rouge : "#fff") : "#7FE0A8"}>{ecran}</text>
  <rect x={-250} y={-140} width={500} height={250} rx={14} fill={R9.encre} /><rect x={-250} y={-140} width={500} height={Math.max(8, 250 * (1 - trappe))} rx={14} fill="#93A9B0" /><g transform={`translate(0 270) rotate(${s * (alerte ? 200 : 0)})`}><circle r={92} fill="#4E646C" /><circle r={62} fill="#93A9B0" />{[0, 60, 120].map((a) => <path key={a} d="M-112 0 H112" stroke="#C4D3D8" strokeWidth={20} strokeLinecap="round" transform={`rotate(${a})`} />)}<circle r={26} fill={R9.or} /></g></g>;
/** Un carton de billets, posé en (0, 0) ; `plein` montre les billets. */
export const Caisse: React.FC<{ x: number; y: number; z?: number; rot?: number; txt?: string; plein?: boolean }> = ({ x, y, z = 1, rot = 0, txt = "", plein }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`}>{plein && [0, 1, 2, 3].map((i) => <rect key={i} x={-118 + i * 60} y={-250 + (i % 2) * 14} width={54} height={90} fill={i % 2 ? "#8CC49A" : "#A9D8B4"} />)}<path d="M150 -200 L190 -236 V-34 L150 0 Z" fill={R9.cartonS} />{!plein && <path d="M-150 -200 L-110 -236 H190 L150 -200 Z" fill="#F0C791" />}<rect x={-150} y={-200} width={300} height={200} fill={R9.carton} /><rect x={-24} y={-200} width={48} height={54} fill={R9.ruban} /><text y={-52} textAnchor="middle" fontFamily="Bowlby" fontSize={52} fill={R9.encre}>{txt}</text></g>;
/** Le rideau de fer qui tombe devant la sortie. `ferme` de 0 à 1. */
export const RideauFer: React.FC<{ ferme: number; sol?: number }> = ({ ferme, sol = 1400 }) => <g transform={`translate(0 ${-(1 - ferme) * (sol + 300)})`}><rect x={-200} y={-200} width={1480} height={sol + 200} fill="#5E747C" />{Array.from({ length: 24 }).map((_, i) => <rect key={i} x={-200} y={-200 + i * 70} width={1480} height={16} fill="#000" opacity={0.2} />)}<rect x={-200} y={sol - 40} width={1480} height={44} fill={R9.or} /></g>;

/* ---------- toi ---------- */
/** Ce que tu vois : l'intérieur du carton, deux trous. À poser par-dessus le plan. `large` de 0 (dans le carton) à 1 (le carton s'efface), `point` : la petite lumière au bord. */
export const VueCarton: React.FC<{ s: number; large?: number; point?: boolean; cligne?: number }> = ({ s, large = 0, point = false, cligne = 0 }) => {
  const r = 400 + large * 1500, dy = Math.sin(s * 1.9) * 9, dx = Math.sin(s * 1.1) * 7;
  if (large >= 1) return null;
  return <AbsoluteFill><svg viewBox="0 0 1080 1920" width={L} height={1920}><defs><mask id="trous9"><rect width={1080} height={1920} fill="#fff" />{[-1, 1].map((k) => <ellipse key={k} cx={540 + k * 175 + dx} cy={880 + dy} rx={r} ry={(r * 1.62) * (1 - cligne)} fill="#000" />)}</mask></defs>
    <g mask="url(#trous9)"><rect width={1080} height={1920} fill="#5A3817" />{Array.from({ length: 28 }).map((_, i) => <rect key={i} x={i * 40} width={14} height={1920} fill="#000" opacity={0.1} />)}</g>{[-1, 1].map((k) => <ellipse key={k} cx={540 + k * 175 + dx} cy={880 + dy} rx={r} ry={r * 1.62 * (1 - cligne)} fill="none" stroke="#C98F52" strokeWidth={0} />)}{point && <circle cx={1040} cy={1560} r={9} fill={R9.rouge} opacity={0.6 + 0.4 * Math.sin(s * 5)} />}</svg></AbsoluteFill>;
};
/** Le plan en trois gestes, au feutre sur un carton. `faits` : combien sont cochés, `rate` : celui qui déraille. */
export const PlanFeutre: React.FC<{ s: number; t: [number, number, number]; gestes: [string, string, string]; faits?: number; rate?: number; b?: number; y?: number }> = ({ s, t, gestes, faits = 0, rate, b = 1e9, y = 250 }) => {
  if (s < t[0] - 0.2 || s > b) return null;
  const p = pop(s, t[0] - 0.2, 0.36);
  return <div style={{ position: "absolute", left: 80, top: y, width: 920, transform: `rotate(-1.5deg) scale(${p})`, background: R9.carton, borderTop: `26px solid ${R9.ruban}`, padding: "26px 40px 34px", boxShadow: "0 16px 0 rgba(0,0,0,.3)", fontFamily: "Rubik", fontWeight: 800, color: R9.encre }}>{gestes.map((g, i) => s < t[i] ? null : <div key={i} style={{ fontSize: Math.min(76, 760 / (g.length * 0.56)), lineHeight: 1.3, display: "flex", gap: 24, transform: `translateX(${(1 - pop(s, t[i], 0.3)) * -80}px)`, color: rate === i ? R9.rouge : R9.encre, textDecoration: rate === i ? "line-through" : "none" }}><span style={{ fontFamily: "Bowlby", color: rate === i ? R9.rouge : i < faits ? "#2F7D4A" : "#7A4A1E" }}>{i < faits ? "✓" : i + 1}</span><span>{g}</span></div>)}</div>;
};
/** Le choix du neuvième : deux grands mots, cinq secondes. `t` de 0 à 5. */
export const Choix: React.FC<{ t: number; a: string; b: string; y?: number }> = ({ t, a, b, y = 1260 }) => {
  if (t < 0 || t >= 5.02) return null;
  return <div style={{ position: "absolute", left: 60, right: 60, top: y, fontFamily: "Bowlby", textAlign: "center" }}><div style={{ display: "flex", gap: 24 }}>{[a, b].map((x, i) => <div key={i} style={{ flex: 1, background: i ? R9.creme : R9.ruban, color: R9.encre, borderRadius: 18, padding: "26px 10px", fontSize: Math.min(64, 400 / (x.length * 0.74)), transform: `scale(${1 + 0.04 * Math.sin(t * 7 + i * Math.PI)})` }}>{x}</div>)}</div><div style={{ height: 26, marginTop: 26, background: R9.nuit, borderRadius: 13, overflow: "hidden" }}><div style={{ width: `${100 * (1 - t / 5)}%`, height: 26, background: t > 3 ? R9.rouge : R9.or }} /></div></div>;
};
/** Des billets qui tombent. */
export const Billets: React.FC<{ s: number; n?: number }> = ({ s, n = 26 }) => <g>{Array.from({ length: n }).map((_, i) => { const t = (s * (0.24 + 0.16 * alea(3, i)) + alea(4, i)) % 1; return <rect key={i} x={-52} y={-28} width={104} height={56} rx={5} fill={i % 2 ? "#8CC49A" : "#A9D8B4"} transform={`translate(${alea(5, i) * 1080 + Math.sin(s * 2 + i) * 40} ${-80 + t * 2100}) rotate(${Math.sin(s * 3 + i) * 50}) scale(1 ${Math.cos(s * 4 + i)})`} />; })}</g>;
export { prog };
