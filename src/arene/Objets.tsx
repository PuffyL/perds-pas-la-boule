import React from "react";
import { E, alea, borne, melange, prog } from "../kit";
import { A } from "./base";

/* La quatre fromages, ses parts, et ce qu'on lui fait. Vue de dessus. */

const uid = () => "o" + React.useId().replace(/[^a-zA-Z0-9]/g, "");

/** La pizza entière, rayon `r`, centrée en (0,0). */
const Fromages: React.FC<{ r: number }> = ({ r }) => (
  <g>
    <circle r={r} fill="#C9772B" /><circle r={r * 0.985} fill="none" stroke="#8E4B18" strokeWidth={r * 0.02} />
    {Array.from({ length: 26 }).map((_, i) => { const a = (i / 26) * Math.PI * 2 + alea(2, i), q = r * 0.93; return <ellipse key={i} cx={Math.cos(a) * q} cy={Math.sin(a) * q} rx={r * (0.03 + 0.05 * alea(3, i))} ry={r * 0.028} transform={`rotate(${(a * 180) / Math.PI + 90} ${Math.cos(a) * q} ${Math.sin(a) * q})`} fill={i % 3 ? "#E8A04A" : "#7A3D12"} opacity={0.8} />; })}
    <circle r={r * 0.86} fill="#FFC64A" stroke="#E08A1E" strokeWidth={r * 0.03} />
    {Array.from({ length: 34 }).map((_, i) => { const a = alea(5, i) * 6.283, q = Math.sqrt(alea(6, i)) * r * 0.74, k = i % 4; return <ellipse key={i} cx={Math.cos(a) * q} cy={Math.sin(a) * q} rx={r * (0.06 + 0.07 * alea(7, i))} ry={r * (0.045 + 0.05 * alea(8, i))} transform={`rotate(${alea(9, i) * 180} ${Math.cos(a) * q} ${Math.sin(a) * q})`} fill={["#FFF4D2", "#FFE08A", "#F29B2E", "#FFF9E8"][k]} />; })}
    {Array.from({ length: 26 }).map((_, i) => { const a = alea(12, i) * 6.283, q = Math.sqrt(alea(13, i)) * r * 0.76; return <circle key={i} cx={Math.cos(a) * q} cy={Math.sin(a) * q} r={r * (0.012 + 0.016 * alea(14, i))} fill={i % 3 ? "#5E8FB8" : "#8A4A1A"} />; })}
    {[[-0.32, -0.3, 20], [0.36, 0.12, -40], [-0.08, 0.46, 80]].map(([x, y, a], i) => <path key={i} d={`M${-r * 0.1} 0 Q0 ${-r * 0.085} ${r * 0.12} 0 Q0 ${r * 0.085} ${-r * 0.1} 0 Z M${-r * 0.08} 0 H${r * 0.09}`} transform={`translate(${x * r} ${y * r}) rotate(${a})`} fill="#3FA85A" stroke="#1F6B35" strokeWidth={r * 0.012} />)}
    <path d={`M${-r * 0.7} ${-r * 0.38} A${r * 0.8} ${r * 0.8} 0 0 1 ${-r * 0.1} ${-r * 0.79}`} stroke="#fff" strokeWidth={r * 0.045} fill="none" strokeLinecap="round" opacity={0.45} />
  </g>
);

const secteur = (r: number, a0: number, a1: number) => {
  if (a1 - a0 >= 359.9) return `M${-r} 0 A${r} ${r} 0 1 1 ${r} 0 A${r} ${r} 0 1 1 ${-r} 0 Z`;
  const p = (a: number) => `${Math.cos((a * Math.PI) / 180) * r} ${Math.sin((a * Math.PI) / 180) * r}`;
  return `M0 0 L${p(a0)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p(a1)} Z`;
};
/** Une part, de l'angle a0 à a1 (degrés, 0 = à droite, sens horaire). `h` : épaisseur visible dessous. */
export const PartPizza: React.FC<{ r: number; a0?: number; a1?: number; x?: number; y?: number; rot?: number; z?: number; h?: number; ombre?: number }> = ({ r, a0 = 0, a1 = 360, x = 0, y = 0, rot = 0, z = 1, h = 14, ombre = 0.35 }) => {
  const id = uid(), d = secteur(r, a0, a1);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`}>
      {ombre > 0 && <g transform={`rotate(${-rot}) translate(0 ${h * 2.6}) rotate(${rot})`}><path d={d} fill={A.encre} opacity={ombre} /></g>}
      <g transform={`rotate(${-rot}) translate(0 ${h}) rotate(${rot})`}><path d={d} fill="#8E4B18" stroke={A.encre} strokeWidth={r * 0.045} strokeLinejoin="round" /></g>
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill="#C9772B" stroke={A.encre} strokeWidth={r * 0.045} strokeLinejoin="round" /><g clipPath={`url(#${id})`}><Fromages r={r} /></g><path d={d} fill="none" stroke={A.encre} strokeWidth={r * 0.028} strokeLinejoin="round" />
    </g>
  );
};

/** Le plateau rond, vu de dessus, avec ses lumières. */
export const Plateau: React.FC<{ r: number; s: number; c?: string }> = ({ r, s, c = A.or }) => (
  <g><circle r={r * 1.3} fill={c} opacity={0.12} /><circle r={r * 1.16} fill={A.encre} /><circle r={r * 1.12} fill="#2B2566" /><circle r={r * 1.12} fill="none" stroke={c} strokeWidth={r * 0.035} />
    {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={Math.cos((i / 24) * 6.283 + s * 0.5) * r * 1.065} cy={Math.sin((i / 24) * 6.283 + s * 0.5) * r * 1.065} r={r * 0.018} fill={(Math.floor(s * 7) + i) % 3 ? "#5B4FC0" : c} />)}</g>
);

/** Un trait de coupe qui avance de (x0,y0) à (x1,y1) pendant p = 0 à 1, avec la roulette au bout. */
export const Coupe: React.FC<{ x0: number; y0: number; x1: number; y1: number; p: number; s: number; r?: number; trait?: boolean }> = ({ x0, y0, x1, y1, p, s, r = 74, trait = true }) => {
  const x = melange(x0, x1, p), y = melange(y0, y1, p), a = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
  return (
    <g>
      {trait && p > 0 && <path d={`M${x0} ${y0} L${x} ${y}`} stroke={A.encre} strokeWidth={11} strokeLinecap="round" />}
      {p > 0 && p < 1 && <g transform={`translate(${x} ${y})`}>
        <path d={`M${-Math.cos((a * Math.PI) / 180) * 150} ${-Math.sin((a * Math.PI) / 180) * 150} L0 0`} stroke="#fff" strokeWidth={10} opacity={0.5} strokeLinecap="round" />
        <g transform={`rotate(${a})`}><path d={`M0 0 L${r * 1.4} ${-r * 1.6}`} stroke={A.encre} strokeWidth={r * 0.62} strokeLinecap="round" /><path d={`M0 0 L${r * 1.4} ${-r * 1.6}`} stroke="#D9342B" strokeWidth={r * 0.38} strokeLinecap="round" /><g transform={`rotate(${s * 700})`}><ellipse rx={r} ry={r} fill="#E8EEFA" stroke={A.encre} strokeWidth={10} /><circle r={r * 0.7} fill="none" stroke="#AEB9D6" strokeWidth={7} strokeDasharray="50 34" /></g><circle r={r * 0.2} fill={A.encre} /></g>
      </g>}
    </g>
  );
};

/** Un numéro dans une pastille. */
export const Pastille: React.FC<{ x: number; y: number; n: number | string; r?: number; a: number; s: number; c?: string }> = ({ x, y, n, r = 46, a, s, c = "#fff" }) => {
  if (s < a) return null;
  const z = 1 + 0.9 * Math.pow(1 - prog(s, a, a + 0.18), 3);
  return <g transform={`translate(${x} ${y}) scale(${z})`} opacity={borne((s - a) * 14)}><circle r={r} fill={A.encre} /><circle r={r * 0.84} fill={c} /><text textAnchor="middle" y={r * 0.42} fontFamily="Anton" fontSize={r * 1.15} fill={A.encre}>{n}</text></g>;
};

/** Le ticket de caisse, en très gros plan. `p` : la révélation du nom, de 0 à 1. */
export const Ticket: React.FC<{ x: number; y: number; z?: number; rot?: number; p?: number }> = ({ x, y, z = 1, rot = -4, p = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`}>
    <path d={`M-300 -330 H300 V300 ${Array.from({ length: 15 }).map((_, i) => `L${300 - (i + 0.5) * 40} ${i % 2 ? 300 : 330} `).join("")} L-300 300 Z`} fill="#FFFDF4" stroke={A.encre} strokeWidth={12} strokeLinejoin="round" />
    <text textAnchor="middle" y={-240} fontFamily="Anton" fontSize={70} fill={A.encre}>PIZZA DU COIN</text><path d="M-250 -205 H250" stroke={A.encre} strokeWidth={6} strokeDasharray="16 12" />
    <text x={-250} y={-140} fontFamily="Rubik" fontWeight={800} fontSize={42} fill={A.encre}>1 quatre fromages</text><text x={-250} y={-78} fontFamily="Rubik" fontWeight={600} fontSize={38} fill="#6B6880">Livrer : l'arène, porte 100</text><path d="M-250 -40 H250" stroke={A.encre} strokeWidth={6} strokeDasharray="16 12" />
    <text textAnchor="middle" y={8} fontFamily="Rubik" fontWeight={800} fontSize={42} fill="#6B6880">AU NOM DE</text>
    <g transform={`translate(0 160) scale(${1 + 0.5 * (1 - E.vive(borne(p)))})`} opacity={borne(p * 3)}><rect x={-236} y={-104} width={472} height={134} fill={A.or} transform="rotate(-1.5)" /><text textAnchor="middle" fontFamily="Anton" fontSize={132} fill={A.encre}>NORBERT</text></g>
    <path d="M-250 214 H250" stroke={A.encre} strokeWidth={6} strokeDasharray="16 12" />
    {Array.from({ length: 34 }).map((_, i) => <rect key={i} x={-230 + i * 13.7} y={232} width={alea(4, i) > 0.5 ? 9 : 4} height={46} fill={A.encre} />)}
  </g>
);

/** La seule sortie connue : une porte de coffre géante, fermée. */
export const PorteBlindee: React.FC<{ x: number; y: number; r: number; s: number }> = ({ x, y, r, s }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r * 1.42} fill={A.rouge} opacity={0.1 + 0.05 * Math.sin(s * 9)} />
    <path d={`M${-r * 1.34} ${r * 1.5} V${-r * 0.3} A${r * 1.34} ${r * 1.34} 0 0 1 ${r * 1.34} ${-r * 0.3} V${r * 1.5} Z`} fill="#1B1840" stroke={A.encre} strokeWidth={16} />
    <circle r={r * 1.1} fill="#3B3F63" stroke={A.encre} strokeWidth={16} /><circle r={r} fill="#8E97B8" stroke={A.encre} strokeWidth={12} /><circle r={r * 0.8} fill="#6B7497" stroke={A.encre} strokeWidth={9} />
    <path d={`M${-r * 0.72} ${-r * 0.5} A${r * 0.88} ${r * 0.88} 0 0 1 ${-r * 0.1} ${-r * 0.88}`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.6} />
    {Array.from({ length: 16 }).map((_, i) => { const a = (i / 16) * 6.283; return <circle key={i} cx={Math.cos(a) * r * 0.9} cy={Math.sin(a) * r * 0.9} r={r * 0.045} fill="#C9D1EA" stroke={A.encre} strokeWidth={5} />; })}
    <g transform={`rotate(${Math.sin(s * 5) * 7})`}>{[0, 60, 120].map((a) => <g key={a} transform={`rotate(${a})`}><rect x={-r * 0.6} y={-r * 0.055} width={r * 1.2} height={r * 0.11} rx={r * 0.05} fill={A.or} stroke={A.encre} strokeWidth={9} /></g>)}<circle r={r * 0.24} fill={A.or} stroke={A.encre} strokeWidth={10} /><circle r={r * 0.1} fill={A.encre} /></g>
    {[-1, 1].map((k) => <g key={k} transform={`rotate(${k * 34})`}>{Array.from({ length: 13 }).map((_, i) => <ellipse key={i} cx={(i - 6) * r * 0.21} cy={0} rx={r * 0.13} ry={r * (i % 2 ? 0.05 : 0.085)} fill="none" stroke={A.encre} strokeWidth={r * 0.09} />)}{Array.from({ length: 13 }).map((_, i) => <ellipse key={i} cx={(i - 6) * r * 0.21} cy={0} rx={r * 0.13} ry={r * (i % 2 ? 0.05 : 0.085)} fill="none" stroke="#B9C2DE" strokeWidth={r * 0.045} />)}</g>)}
    <g transform={`translate(0 ${r * 0.1})`}><path d={`M${-r * 0.15} ${-r * 0.05} V${-r * 0.2} A${r * 0.15} ${r * 0.15} 0 0 1 ${r * 0.15} ${-r * 0.2} V${-r * 0.05}`} stroke={A.encre} strokeWidth={r * 0.12} fill="none" /><path d={`M${-r * 0.15} ${-r * 0.05} V${-r * 0.2} A${r * 0.15} ${r * 0.15} 0 0 1 ${r * 0.15} ${-r * 0.2} V${-r * 0.05}`} stroke="#C9D1EA" strokeWidth={r * 0.06} fill="none" /><rect x={-r * 0.24} y={-r * 0.06} width={r * 0.48} height={r * 0.38} rx={r * 0.05} fill={A.rouge} stroke={A.encre} strokeWidth={11} /><circle cy={r * 0.1} r={r * 0.05} fill={A.encre} /><rect x={-r * 0.018} y={r * 0.1} width={r * 0.036} height={r * 0.12} fill={A.encre} /></g>
    <g transform={`translate(0 ${-r * 1.24})`}><rect x={-r * 0.62} y={-r * 0.17} width={r * 1.24} height={r * 0.32} rx={14} fill="#0F0C26" stroke={A.encre} strokeWidth={12} /><rect x={-r * 0.6} y={-r * 0.15} width={r * 1.2} height={r * 0.28} rx={10} fill="none" stroke={A.rouge} strokeWidth={6} /><text textAnchor="middle" y={r * 0.09} fontFamily="Anton" fontSize={r * 0.25} fill={A.rouge} letterSpacing="6" opacity={Math.floor(s * 7) % 6 ? 1 : 0.35}>SORTIE</text></g>
  </g>
);

export const Trophee: React.FC<{ x: number; y: number; z?: number; rot?: number; c?: string }> = ({ x, y, z = 1, rot = 0, c = A.or }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`} strokeLinejoin="round"><path d="M-52 -150 C-112 -150 -104 -74 -40 -70 M52 -150 C112 -150 104 -74 40 -70" stroke={A.encre} strokeWidth={32} fill="none" /><path d="M-52 -150 C-112 -150 -104 -74 -40 -70 M52 -150 C112 -150 104 -74 40 -70" stroke={c} strokeWidth={14} fill="none" />
    <path d="M-66 -176 H66 C66 -86 44 -56 14 -46 V-20 H44 V0 H-44 V-20 H-14 V-46 C-44 -56 -66 -86 -66 -176 Z" fill={c} stroke={A.encre} strokeWidth={11} /><path d="M-42 -158 C-42 -110 -34 -88 -22 -74" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.75} /><rect x={-58} y={0} width={116} height={30} rx={6} fill="#5B3A22" stroke={A.encre} strokeWidth={10} /></g>
);

/** Le scooter de Norbert, feux de détresse allumés. */
export const Scooter: React.FC<{ x: number; y: number; z?: number; s: number }> = ({ x, y, z = 1, s }) => {
  const on = Math.floor(s * 5) % 2 === 0, roue = (cx: number) => <g transform={`translate(${cx} -62)`}><circle r={66} fill="#1B1F38" stroke={A.encre} strokeWidth={12} /><circle r={34} fill="#C9D1EA" stroke={A.encre} strokeWidth={9} /><circle r={9} fill={A.encre} /></g>;
  return (
    <g transform={`translate(${x} ${y}) scale(${z})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={8} rx={330} ry={26} fill={A.encre} opacity={0.4} />{roue(-210)}{roue(214)}
      <path d="M232 -86 L176 -372 L112 -392" stroke={A.encre} strokeWidth={40} fill="none" /><path d="M232 -86 L176 -372 L112 -392" stroke="#C9D1EA" strokeWidth={18} fill="none" /><path d="M176 -372 L236 -406" stroke={A.encre} strokeWidth={26} /><circle cx={214} cy={-330} r={34} fill={on ? "#FFF6C8" : "#D9C27A"} stroke={A.encre} strokeWidth={11} />
      <path d="M192 -300 C196 -180 150 -112 60 -104 H-60 C-60 -190 -130 -232 -210 -210 C-300 -200 -310 -120 -296 -96 C-250 -150 -160 -140 -132 -74 H70 C186 -70 262 -170 232 -290 Z" fill="#D9342B" stroke={A.encre} strokeWidth={13} /><path d="M-280 -168 C-250 -206 -190 -210 -140 -182" stroke="#FF8A7A" strokeWidth={12} fill="none" />
      <path d="M-256 -222 C-250 -262 -200 -262 -90 -252 C-40 -248 -40 -214 -66 -206 C-130 -230 -200 -236 -256 -222 Z" fill="#2B2566" stroke={A.encre} strokeWidth={12} />
      <g transform="translate(-196 -266)"><rect x={-112} y={-176} width={224} height={172} rx={16} fill="#FFF3DC" stroke={A.encre} strokeWidth={13} /><rect x={-112} y={-122} width={224} height={64} fill="#D9342B" stroke={A.encre} strokeWidth={9} /><text textAnchor="middle" y={-72} fontFamily="Anton" fontSize={52} fill="#fff" letterSpacing="3">PIZZA</text></g>
      {[[-316, -176], [262, -262]].map(([a, b], i) => <g key={i}>{on && <circle cx={a} cy={b} r={64} fill="#FFB020" opacity={0.32} />}<circle cx={a} cy={b} r={20} fill={on ? "#FFB020" : "#7A5312"} stroke={A.encre} strokeWidth={8} /></g>)}
    </g>
  );
};

/** Ce qu'il reste d'une pizza passée au laser. */
export const Charbon: React.FC<{ r: number; s: number }> = ({ r, s }) => (
  <g><circle r={r} cy={12} fill="#05040C" /><path d={Array.from({ length: 40 }).map((_, i) => { const a = (i / 40) * 6.283, q = r * (0.88 + 0.12 * alea(6, i)); return `${i ? "L" : "M"}${Math.cos(a) * q} ${Math.sin(a) * q}`; }).join(" ") + " Z"} fill="#24202E" stroke={A.encre} strokeWidth={14} strokeLinejoin="round" />
    {Array.from({ length: 22 }).map((_, i) => { const a = alea(8, i) * 6.283, q = Math.sqrt(alea(9, i)) * r * 0.72; return <circle key={i} cx={Math.cos(a) * q} cy={Math.sin(a) * q} r={r * (0.02 + 0.05 * alea(10, i))} fill={i % 4 ? "#120F1C" : Math.sin(s * 9 + i) > 0 ? "#FF7A3C" : "#A83A1C"} />; })}
    {[-0.5, 0, 0.45].map((k, i) => { const t = (s * 0.7 + i * 0.33) % 1; return <circle key={i} cx={k * r + Math.sin(s * 2 + i) * 20} cy={-r * 0.3 - t * r * 1.7} r={r * (0.16 + 0.3 * t)} fill="#8B88A6" opacity={0.5 * (1 - t)} />; })}</g>
);

/** Un verre vu de face, le pied en (x, y). `plein` de 0 à 1 ; penché (`rot`), le liquide reste horizontal. `n` : son numéro. */
export const Verre: React.FC<{ x: number; y: number; z?: number; plein?: number; rot?: number; n?: number; c?: string; s?: number; vif?: boolean }> = ({ x, y, z = 1, plein = 1, rot = 0, n, c = "#FF9A2E", s = 0, vif = false }) => {
  const id = uid(), d = "M-68 -214 L-50 -6 Q-49 0 -42 0 H42 Q49 0 50 -6 L68 -214 Z", a = (rot * Math.PI) / 180, pen = Math.abs(Math.sin(a));
  // hauteur de la surface, mesurée depuis le centre du verre (qui sert d'axe)
  const haut = melange(104, -78, plein) + pen * melange(30, -10, plein);
  return (
    <g transform={`translate(${x} ${y}) scale(${z})`}>
      {vif && <ellipse cy={4} rx={96} ry={22} fill={A.or} opacity={0.35 + 0.2 * Math.sin(s * 9)} />}
      <g transform="translate(0 -107)">
        <clipPath id={id}><path d={d} transform={`rotate(${rot}) translate(0 107)`} /></clipPath>
        <path d={d} transform={`rotate(${rot}) translate(0 107)`} fill="#DFF3FF" opacity={0.2} />
        {plein > 0.01 && <g clipPath={`url(#${id})`}><rect x={-260} y={haut} width={520} height={420} fill={c} /><rect x={-260} y={haut} width={520} height={13} fill="#FFD9A0" />{[0, 1, 2, 3].map((i) => { const u = (s * 0.5 + i * 0.27) % 1; return <circle key={i} cx={-32 + i * 21} cy={104 - u * (104 - haut)} r={5 + (i % 2) * 3} fill="#fff" opacity={0.55} />; })}</g>}
        <g transform={`rotate(${rot}) translate(0 107)`}><path d={d} fill="none" stroke={A.encre} strokeWidth={13} strokeLinejoin="round" /><path d="M-44 -182 L-34 -44" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.8} /><path d="M-68 -214 H68" stroke="#EAF8FF" strokeWidth={5} opacity={0.8} /></g>
      </g>
      {n !== undefined && <g transform="translate(0 58)"><rect x={-34} y={-30} width={68} height={62} rx={12} fill={vif ? A.or : "#DDE6F5"} stroke={A.encre} strokeWidth={9} /><text textAnchor="middle" y={22} fontFamily="Anton" fontSize={52} fill={A.encre}>{n}</text></g>}
    </g>
  );
};
/** La table de l'arène, vue de face, sous les objets de l'énigme. */
export const Table: React.FC<{ y: number; c?: string }> = ({ y, c = A.or }) => (
  <g><rect x={-60} y={y - 14} width={1200} height={118} rx={16} fill="#2B2566" stroke={A.encre} strokeWidth={14} /><rect x={-60} y={y - 14} width={1200} height={24} fill="#4A41A0" /><rect x={-60} y={y + 88} width={1200} height={10} fill={c} opacity={0.8} />{[150, 930].map((x) => <path key={x} d={`M${x - 46} ${y + 108} L${x - 80} ${y + 700} H${x + 80} L${x + 46} ${y + 108} Z`} fill="#1F1A4E" stroke={A.encre} strokeWidth={14} />)}</g>
);

/** La main de Norbert qui entre par le haut, manche rouge et bande jaune. (x, y) : là où elle tient l'objet. */
export const MainNorbert: React.FC<{ x: number; y: number; z?: number; rot?: number; cote?: 1 | -1 }> = ({ x, y, z = 1, rot = 0, cote = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z * cote} ${z})`} strokeLinecap="round" strokeLinejoin="round">
    <path d="M96 -70 L520 -620" stroke={A.encre} strokeWidth={150} /><path d="M96 -70 L520 -620" stroke="#D9342B" strokeWidth={126} /><path d="M196 -200 L238 -254" stroke="#FFE27A" strokeWidth={126} strokeLinecap="butt" /><path d="M112 -92 L132 -117" stroke="#A81F1B" strokeWidth={130} strokeLinecap="butt" />
    <path d="M70 -30 C40 -84 -30 -92 -84 -66 C-108 -54 -104 -26 -80 -26 L-20 -32 C-60 -20 -104 -14 -110 6 C-112 26 -92 32 -70 28 L-10 14 C-46 28 -80 36 -82 54 C-82 70 -62 76 -44 70 L30 48 C76 34 96 10 70 -30 Z" fill="#EBA878" stroke={A.encre} strokeWidth={13} />
  </g>
);

/** Le carnet d'Hadrien : la liste, et un nom entouré. `p` : le trait rouge, de 0 à 1. */
export const Carnet: React.FC<{ x: number; y: number; z?: number; rot?: number; p?: number; titre?: string }> = ({ x, y, z = 1, rot = -5, p = 1, titre = "QUI ES-TU ?" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`} strokeLinejoin="round">
    <rect x={-330} y={-420} width={660} height={860} rx={26} fill="#1B1F38" stroke={A.encre} strokeWidth={16} /><rect x={-300} y={-392} width={612} height={806} rx={12} fill="#FFFDF4" stroke={A.encre} strokeWidth={8} />
    {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M-262 ${-250 + i * 66} H280`} stroke="#BFD0EA" strokeWidth={5} />)}<path d="M-210 -392 V414" stroke="#F2A0A8" strokeWidth={5} />{Array.from({ length: 9 }).map((_, i) => <g key={i}><circle cx={-314} cy={-340 + i * 86} r={15} fill={A.encre} /><path d={`M-352 ${-340 + i * 86} H-314`} stroke="#C9D1EA" strokeWidth={13} strokeLinecap="round" /></g>)}
    <text x={36} y={-296} textAnchor="middle" fontFamily="Anton" fontSize={86} fill={A.encre}>{titre}</text>
    {[["n° 2", 250], ["n° 7", 190], ["n° 19", 300], ["n° 37", 220]].map(([n, w], i) => <g key={i}><text x={-180} y={-190 + i * 66} fontFamily="Rubik" fontWeight={800} fontSize={50} fill="#6B6880">{n}</text><path d={`M-190 ${-206 + i * 66} l${w} ${i % 2 ? 8 : -8}`} stroke={A.encre} strokeWidth={9} strokeLinecap="round" /></g>)}
    <text x={40} y={196} textAnchor="middle" fontFamily="Anton" fontSize={132} fill={A.encre}>NORBERT</text>
    {p > 0 && <path d="M-232 150 C-260 30 -60 20 60 24 C240 30 320 90 296 160 C270 250 60 262 -60 254 C-200 246 -262 200 -220 116" stroke={A.rouge} strokeWidth={20} fill="none" strokeLinecap="round" strokeDasharray={`${1700 * p} 2000`} />}
  </g>
);

/** Le téléphone de Norbert, coque pizza. */
export const Telephone: React.FC<{ x: number; y: number; z?: number; rot?: number }> = ({ x, y, z = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`}><rect x={-46} y={-88} width={92} height={176} rx={18} fill="#FFC64A" stroke={A.encre} strokeWidth={11} />{[[-16, -44], [18, -10], [-14, 28], [16, 56]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={12} fill={A.rouge} stroke={A.encre} strokeWidth={4} />)}<circle cx={-20} cy={-66} r={8} fill={A.encre} /></g>
);

/** Une coche verte ou une croix rouge qui claque. */
export const Verdict: React.FC<{ x: number; y: number; bon: boolean; a: number; s: number; r?: number }> = ({ x, y, bon, a, s, r = 56 }) => {
  if (s < a) return null;
  const z = 1 + 1.1 * Math.pow(1 - prog(s, a, a + 0.18), 3);
  return <g transform={`translate(${x} ${y}) scale(${(z * r) / 56})`} opacity={borne((s - a) * 14)}><circle r={56} fill={A.encre} /><circle r={46} fill={bon ? A.vert : A.rouge} />{bon ? <path d="M-22 2 L-6 20 L24 -18" stroke={A.encre} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M-18 -18 L18 18 M18 -18 L-18 18" stroke="#fff" strokeWidth={14} strokeLinecap="round" />}</g>;
};
