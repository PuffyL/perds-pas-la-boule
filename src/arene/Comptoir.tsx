import React from "react";
import { alea } from "../kit";
import { A } from "./base";

/* Les objets du comptoir : la bouteille, sa pièce et son bouchon, le tire-bouchon, l'aimant, les aiguilles à tricoter, et les mains qui les tiennent. */
const T = 12;

/** Une étoile à cinq branches, centrée en (0, 0). */
export const etoile = (r: number, k = 0.45) => Array.from({ length: 10 }).map((_, i) => { const a = (i / 10) * 2 * Math.PI - Math.PI / 2, q = i % 2 ? r * k : r; return `${i ? "L" : "M"}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join(" ") + " Z";

/** Une pièce d'or. (x, y) : son centre. `brille` : de 0 à 1. */
export const Piece: React.FC<{ x: number; y: number; r?: number; rot?: number; s?: number; brille?: number }> = ({ x, y, r = 52, rot = 0, s = 0, brille = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    {brille > 0 && <><circle r={r * 2.3} fill="#FFE27A" opacity={0.16 * brille} /><circle r={r * 1.65} fill="#FFE27A" opacity={0.28 * brille} /></>}
    <g transform={`rotate(${rot})`}><circle r={r} fill="#E39A14" stroke={A.encre} strokeWidth={r * 0.2} /><circle r={r * 0.74} fill="#FFD04A" stroke="#B9720C" strokeWidth={r * 0.09} /><path d={etoile(r * 0.52)} fill="#E39A14" stroke="#B9720C" strokeWidth={r * 0.06} strokeLinejoin="round" /></g>
    <path d={`M${-r * 0.58} ${-r * 0.28} A${r * 0.64} ${r * 0.64} 0 0 1 ${-r * 0.1} ${-r * 0.63}`} stroke="#fff" strokeWidth={r * 0.13} fill="none" strokeLinecap="round" />
    {brille > 0 && [[0.72, -0.78, 0], [-0.9, 0.5, 1.7], [0.95, 0.55, 3.3]].map(([a, b, p], i) => { const k = Math.max(0, Math.sin(s * 5 + p)) * brille; return k <= 0.05 ? null : <path key={i} d="M0 -26 L6 -6 L26 0 L6 6 L0 26 L-6 6 L-26 0 L-6 -6 Z" fill="#fff" transform={`translate(${a * r * 1.25} ${b * r * 1.25}) scale(${(k * r) / 40})`} />; })}
  </g>
);

/** Un bouchon de liège. (x, y) : son centre ; il fait 128 de large et 144 de haut. */
export const Bouchon: React.FC<{ x: number; y: number; z?: number; rot?: number }> = ({ x, y, z = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`} strokeLinejoin="round"><path d="M-64 -66 Q-64 -72 -58 -72 H58 Q64 -72 64 -66 L59 66 Q58 72 52 72 H-52 Q-58 72 -59 66 Z" fill="#DDA86C" stroke={A.encre} strokeWidth={T} /><path d="M-52 -58 H46" stroke="#F6D3A0" strokeWidth={10} strokeLinecap="round" />
    {Array.from({ length: 11 }).map((_, i) => <ellipse key={i} cx={(alea(41, i) - 0.5) * 92} cy={-34 + alea(42, i) * 92} rx={5 + 5 * alea(43, i)} ry={3 + 3 * alea(44, i)} fill="#A8713A" />)}</g>
);

const VERRE = "M-170 -30 Q-170 0 -140 0 H140 Q170 0 170 -30 V-340 C170 -450 76 -450 76 -540 V-700 H-76 V-540 C-76 -450 -170 -450 -170 -340 Z";
/** Place de repos de la pièce et du bouchon, dans le repère de la bouteille : [x, y, angle]. */
export const PIECE0: [number, number, number] = [-78, -66, -12], BOUCHON0: [number, number, number] = [0, -712, 0], BOUCHON1: [number, number, number] = [64, -72, 90];
/**
 * La bouteille, debout sur (x, y). `piece` et `bouchon` : [x, y, angle] dans son repère (0, 0 : le milieu du fond ; le bord du goulot est à -724).
 * `rot` : penchée, autour de son milieu (0, -365). `eclat` : le verre s'éclaire, de 0 à 1.
 */
export const Bouteille: React.FC<{ x: number; y: number; z?: number; rot?: number; s?: number; piece?: [number, number, number] | null; bouchon?: [number, number, number] | null; brille?: number; eclat?: number; children?: React.ReactNode }> = ({ x, y, z = 1, rot = 0, s = 0, piece = PIECE0, bouchon = BOUCHON0, brille = 0.6, eclat = 0, children }) => (
  <g transform={`translate(${x} ${y}) scale(${z})`} strokeLinejoin="round" strokeLinecap="round">
    {Math.abs(rot) < 4 && <ellipse cy={6} rx={210} ry={24} fill={A.encre} opacity={0.4} />}
    <g transform={`rotate(${rot} 0 -365)`}>
      <path d={VERRE} fill="#0B0920" opacity={0.1} /><path d={VERRE} fill="#7CF0D0" opacity={0.27 + 0.4 * eclat} /><path d="M-162 -44 H162 V-28 Q162 -8 140 -8 H-140 Q-162 -8 -162 -28 Z" fill="#6FE8C6" opacity={0.3} />
      {bouchon && <Bouchon x={bouchon[0]} y={bouchon[1]} rot={bouchon[2]} />}{piece && <Piece x={piece[0]} y={piece[1]} rot={piece[2]} s={s} brille={brille} />}{children}
      <path d={VERRE} fill="none" stroke={A.encre} strokeWidth={24} /><path d={VERRE} fill="none" stroke="#A8F5DC" strokeWidth={7} opacity={0.95} />
      <path d="M-128 -80 V-330 C-126 -392 -92 -408 -66 -446" stroke="#fff" strokeWidth={16} fill="none" opacity={0.8} /><path d="M-48 -560 V-650" stroke="#fff" strokeWidth={12} opacity={0.8} /><path d="M132 -90 V-200" stroke="#fff" strokeWidth={9} opacity={0.45} />
      <rect x={-94} y={-726} width={188} height={48} rx={16} fill="#8FEBD0" stroke={A.encre} strokeWidth={T} /><path d="M-74 -710 H20" stroke="#fff" strokeWidth={8} opacity={0.85} />
    </g>
  </g>
);
/** Où se trouve, à l'écran, un point du repère d'une bouteille penchée. */
export const horsBouteille = (x: number, y: number, z: number, rot: number, px: number, py: number): [number, number] => { const a = (rot * Math.PI) / 180, dx = px, dy = py + 365; return [x + z * (dx * Math.cos(a) - dy * Math.sin(a)), y + z * (-365 + dx * Math.sin(a) + dy * Math.cos(a))]; };

/** Un tire-bouchon. (x, y) : sa pointe, en bas. */
export const TireBouchon: React.FC<{ x: number; y: number; z?: number; rot?: number }> = ({ x, y, z = 1, rot = 0 }) => {
  const vis = "M0 0 C-46 -14 -46 -40 0 -46 C46 -52 46 -78 0 -86 C-46 -94 -46 -118 0 -126 C46 -134 46 -158 0 -166 C-30 -174 -24 -200 0 -206 V-270";
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`} strokeLinejoin="round" strokeLinecap="round"><path d={vis} stroke={A.encre} strokeWidth={36} fill="none" /><path d={vis} stroke="#D5DDF0" strokeWidth={15} fill="none" /><rect x={-150} y={-338} width={300} height={78} rx={39} fill="#C4603A" stroke={A.encre} strokeWidth={T + 1} /><path d="M-112 -314 H60" stroke="#F09A72" strokeWidth={12} /><rect x={-26} y={-284} width={52} height={44} rx={8} fill="#8E97B8" stroke={A.encre} strokeWidth={9} /></g>;
};

/** Un marteau, le manche vers le bas à droite. (x, y) : la tête. */
export const Marteau: React.FC<{ x: number; y: number; z?: number; rot?: number }> = ({ x, y, z = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`} strokeLinejoin="round" strokeLinecap="round"><path d="M0 20 V420" stroke={A.encre} strokeWidth={74} /><path d="M0 20 V420" stroke="#C98A4B" strokeWidth={48} /><path d="M-10 90 V380" stroke="#EDB97E" strokeWidth={10} /><path d="M-150 -62 H96 Q150 -62 156 0 Q150 62 96 62 H-150 Z" fill="#8E97B8" stroke={A.encre} strokeWidth={T + 2} /><path d="M-150 -78 H-196 V78 H-150 Z" fill="#C9D1EA" stroke={A.encre} strokeWidth={T + 2} /><path d="M-120 -36 H80" stroke="#fff" strokeWidth={11} opacity={0.7} /></g>
);

/** Le rond rouge barré : c'est interdit. `p` : son apparition, de 0 à 1. */
export const Interdit: React.FC<{ x: number; y: number; r?: number; p?: number }> = ({ x, y, r = 190, p = 1 }) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${p})`} fill="none" strokeLinecap="round"><circle r={r} stroke={A.encre} strokeWidth={r * 0.3} /><path d={`M${-r * 0.68} ${-r * 0.68} L${r * 0.68} ${r * 0.68}`} stroke={A.encre} strokeWidth={r * 0.3} /><circle r={r} stroke={A.rouge} strokeWidth={r * 0.17} /><path d={`M${-r * 0.68} ${-r * 0.68} L${r * 0.68} ${r * 0.68}`} stroke={A.rouge} strokeWidth={r * 0.17} /></g>
);

/** Un gros aimant en fer à cheval, ouvert vers la droite. (x, y) : le milieu de ses deux pointes. `force` : ses ondes, de 0 à 1. */
export const Aimant: React.FC<{ x: number; y: number; z?: number; rot?: number; s?: number; force?: number }> = ({ x, y, z = 1, rot = 0, s = 0, force = 0 }) => {
  const fer = "M-60 -118 H-190 A118 118 0 0 0 -190 118 H-60";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`} fill="none"><path d="M-70 -118 H12 M-70 118 H12" stroke={A.encre} strokeWidth={116} /><path d={fer} stroke={A.encre} strokeWidth={116} /><path d={fer} stroke={A.rouge} strokeWidth={90} /><path d="M-60 -118 H0 M-60 118 H0" stroke="#E8EEFA" strokeWidth={90} /><path d="M-72 -166 V-70 M-72 70 V166" stroke={A.encre} strokeWidth={9} /><path d="M-84 -146 H-190 A146 146 0 0 0 -318 -64" stroke="#FF9AA5" strokeWidth={13} strokeLinecap="round" />
      {force > 0 && [0, 1, 2].map((i) => { const u = (s * 1.6 + i / 3) % 1; return <path key={i} d={`M${40 + u * 150} ${-60 - u * 90} Q${92 + u * 190} 0 ${40 + u * 150} ${60 + u * 90}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={force * (1 - u) * 0.95} />; })}
    </g>
  );
};

/** Les lunettes d'Hadrien, toutes seules. */
export const Lunettes: React.FC<{ x: number; y: number; z?: number; rot?: number }> = ({ x, y, z = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`} strokeLinecap="round">{[-1, 1].map((k) => <g key={k}><path d={`M${k * 92} -8 L${k * 128} -20`} stroke={A.encre} strokeWidth={17} /><circle cx={k * 47} r={42} fill="#BFF3FF" opacity={0.75} /><circle cx={k * 47} r={45} fill="none" stroke={A.encre} strokeWidth={18} /><circle cx={k * 47} r={46} fill="none" stroke={A.or} strokeWidth={8} /><path d={`M${k * 47 - 22} 12 L${k * 47 + 6} -24`} stroke="#fff" strokeWidth={10} /></g>)}<path d="M-6 -6 H6" stroke={A.encre} strokeWidth={13} /></g>
);

/** Une aiguille à tricoter, couchée, la pointe à droite. (x, y) : son milieu. `etiquette` : ce qui est écrit sur l'étiquette qui pend (une chaîne vide : illisible) ; `bal` : son balancement. */
export const Aiguille: React.FC<{ x: number; y: number; z?: number; rot?: number; etiquette?: string; bal?: number }> = ({ x, y, z = 1, rot = 0, etiquette, bal = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`} strokeLinecap="round" strokeLinejoin="round">
    <path d="M-170 0 H120" stroke={A.encre} strokeWidth={28} strokeLinecap="butt" /><path d="M118 -14 L204 0 L118 14 Z" fill={A.encre} stroke={A.encre} strokeWidth={4} /><path d="M-170 0 H122" stroke="#E2BC74" strokeWidth={14} strokeLinecap="butt" /><path d="M121 -7 L178 0 L121 7 Z" fill="#E2BC74" /><path d="M-150 -3 H112" stroke="#FFF3D0" strokeWidth={4} /><circle cx={-182} r={25} fill="#FF6FA5" stroke={A.encre} strokeWidth={10} /><circle cx={-190} cy={-8} r={6} fill="#fff" opacity={0.8} />
    {etiquette !== undefined && <g transform={`translate(-138 0) rotate(${-rot + bal})`}><path d="M0 0 V34" stroke={A.encre} strokeWidth={6} /><path d="M0 26 L34 52 V146 H-34 V52 Z" transform="scale(1.5 1)" fill="#FFFDF4" stroke={A.encre} strokeWidth={8} /><circle cy={50} r={7} fill={A.encre} />{etiquette ? <><text textAnchor="middle" y={98} fontFamily="Anton" fontSize={33} fill={A.rouge}>{etiquette.split("\n")[0]}</text><text textAnchor="middle" y={130} fontFamily="Anton" fontSize={25} fill={A.encre}>{etiquette.split("\n")[1] ?? ""}</text></> : <path d="M-32 84 H32 M-32 106 H20" stroke="#9AA0B8" strokeWidth={8} />}</g>}
  </g>
);

/** Un poing fermé sur quelque chose de vertical, le bras vers le bas. (x, y) : le creux de la main. Par défaut, celui de Norbert. */
export const Poing: React.FC<{ x: number; y: number; z?: number; rot?: number; peau?: string; manche?: string; manchette?: string; bande?: string }> = ({ x, y, z = 1, rot = 0, peau = "#EBA878", manche = "#D9342B", manchette = "#A81F1B", bande = "#FFE27A" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M12 120 L70 760" stroke={A.encre} strokeWidth={196} /><path d="M12 120 L70 760" stroke={manche} strokeWidth={170} />{bande && <path d="M30 316 L37 392" stroke={bande} strokeWidth={170} strokeLinecap="butt" />}<path d="M14 134 L17 172" stroke={A.encre} strokeWidth={204} strokeLinecap="butt" /><path d="M14 140 L16 166" stroke={manchette} strokeWidth={180} strokeLinecap="butt" />
    <path d="M-100 -44 C-108 -100 -44 -122 0 -118 C62 -122 108 -88 104 -20 C108 66 62 110 0 110 C-66 110 -106 62 -100 -44 Z" fill={peau} stroke={A.encre} strokeWidth={13} />
    <path d="M-96 -40 Q-20 -62 40 -44 M-98 6 Q-20 -14 42 2 M-88 52 Q-20 34 38 48" stroke={A.encre} strokeWidth={9} fill="none" /><path d="M92 -34 C70 -92 10 -104 -26 -84 C-46 -72 -34 -44 -10 -50 C22 -58 44 -40 58 -12" fill={peau} stroke={A.encre} strokeWidth={11} />
  </g>
);

/** La main de Norbert à plat, vue de côté, qui appuie vers le bas : le bras monte à droite, les doigts vont à gauche. (x, y) : le dessous de la paume. */
export const PaumeQuiAppuie: React.FC<{ x: number; y: number; z?: number; rot?: number }> = ({ x, y, z = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M96 -120 L380 -720" stroke={A.encre} strokeWidth={172} /><path d="M96 -120 L380 -720" stroke="#D9342B" strokeWidth={146} /><path d="M196 -332 L230 -402" stroke="#FFE27A" strokeWidth={146} strokeLinecap="butt" /><path d="M116 -162 L131 -194" stroke="#A81F1B" strokeWidth={152} strokeLinecap="butt" />
    <path d="M124 -92 C140 -34 104 0 52 0 H-44 C-110 0 -186 -10 -246 -34 C-272 -46 -262 -82 -232 -82 L-96 -82 C-60 -118 6 -140 62 -134 C96 -130 116 -118 124 -92 Z" fill="#EBA878" stroke={A.encre} strokeWidth={13} />
    <path d="M-240 -58 C-190 -44 -140 -40 -88 -42" stroke={A.encre} strokeWidth={8} fill="none" /><path d="M46 -84 C2 -98 -50 -84 -84 -52 C-98 -38 -84 -18 -64 -26 C-36 -44 -8 -50 22 -44" fill="#EBA878" stroke={A.encre} strokeWidth={11} />
  </g>
);
