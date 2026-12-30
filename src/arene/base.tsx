import React from "react";
import { alea, borne, melange } from "../kit";

/* « Erreur de livraison » : une arène, cent trappes, des lumières. Encre épaisse, contre-jours froid et rose, une seule tache chaude : Norbert. */
export const A = {
  encre: "#0A0914", nuit: "#0B0920", nuit2: "#1B1746", violet: "#4632A6", froid: "#59D8FF", rose: "#FF4FC8", vert: "#3DF5A2", rouge: "#FF3B4E", or: "#FFC93C", blanc: "#F6F4FF", chaud: "#FF7A3C",
};

/** Lumière de bord à gauche (`lum`) et à droite (`lum2`), ombre douce : donne du volume à un personnage dessiné à plat. */
export const Relief: React.FC<{ children: React.ReactNode; lum?: string; lum2?: string; force?: number; bord?: number; ombre?: number }> = ({ children, lum = A.froid, lum2 = A.rose, force = 0.8, bord = 9, ombre = 0.4 }) => {
  const id = `rl${lum.slice(1)}${lum2.slice(1)}${Math.round(force * 10)}${bord}${Math.round(ombre * 10)}`;
  return (
    <g>
      <defs><filter id={id} x="-12%" y="-12%" width="124%" height="124%" colorInterpolationFilters="sRGB">
        <feMorphology in="SourceAlpha" operator="dilate" radius={4} result="gros" /><feFlood floodColor={A.encre} /><feComposite in2="gros" operator="in" result="trait" />
        <feOffset in="SourceAlpha" dx={-bord * 2.4} dy={-bord} result="o2" /><feComposite in="SourceAlpha" in2="o2" operator="out" /><feGaussianBlur stdDeviation={bord} /><feComposite in2="SourceAlpha" operator="in" result="b2" />
        <feFlood floodColor={A.encre} floodOpacity={ombre} /><feComposite in2="b2" operator="in" result="sombre" />
        <feOffset in="SourceAlpha" dx={bord} dy={bord * 0.5} result="o1" /><feComposite in="SourceAlpha" in2="o1" operator="out" /><feGaussianBlur stdDeviation={bord * 0.28} /><feComposite in2="SourceAlpha" operator="in" result="b1" />
        <feFlood floodColor={lum} floodOpacity={force} /><feComposite in2="b1" operator="in" result="clair" />
        <feOffset in="SourceAlpha" dx={-bord * 0.8} dy={bord * 0.4} result="o3" /><feComposite in="SourceAlpha" in2="o3" operator="out" /><feGaussianBlur stdDeviation={bord * 0.26} /><feComposite in2="SourceAlpha" operator="in" result="b3" />
        <feFlood floodColor={lum2} floodOpacity={force * 0.8} /><feComposite in2="b3" operator="in" result="clair2" />
        <feMerge><feMergeNode in="trait" /><feMergeNode in="SourceGraphic" /><feMergeNode in="sombre" /><feMergeNode in="clair2" /><feMergeNode in="clair" /></feMerge>
      </filter></defs>
      <g filter={`url(#${id})`}>{children}</g>
    </g>
  );
};

/** Un élément du décor, au fond de l'arène. Il reste tel quel dans tous les épisodes (voir la bible, dans le tableau de bord). */
export const PorteLivraisons: React.FC<{ x: number; y: number; s?: number; z?: number }> = ({ x, y, s = 0, z = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${z})`}><path d="M-34 0 L-74 46 H64 L34 0 Z" fill="#FFB84A" opacity={0.16 + 0.03 * Math.sin(s * 2)} /><rect x={-43} y={-130} width={86} height={130} fill="#0C0A1E" stroke={A.encre} strokeWidth={7} /><rect x={-34} y={-121} width={68} height={121} fill="#FFC469" />
    <path d="M-34 -121 L16 -110 V-4 L-34 0 Z" fill="#4A3F8A" stroke={A.encre} strokeWidth={5} strokeLinejoin="round" /><circle cx={6} cy={-56} r={4} fill={A.or} /><rect x={-56} y={-166} width={112} height={27} rx={5} fill="#FF8A1F" stroke={A.encre} strokeWidth={5} /><text textAnchor="middle" y={-145} fontFamily="Anton" fontSize={21} fill={A.encre}>LIVRAISONS</text></g>
);

/** Le fond de l'arène : gradins, faisceaux, brume. `teinte` change l'ambiance (violet, rouge, or). */
export const FondArene: React.FC<{ s: number; teinte?: string; sol?: number; gradins?: boolean; cy?: number; porte?: boolean }> = ({ s, teinte = A.violet, sol = 1180, gradins = true, cy = 40, porte = true }) => {
  const id = teinte.slice(1) + sol + cy;
  return (
    <g>
      <defs>
        <radialGradient id={`ar1${id}`} cx="50%" cy={`${cy}%`} r="62%"><stop offset="0" stopColor={teinte} /><stop offset="0.45" stopColor={A.nuit2} /><stop offset="1" stopColor={A.nuit} /></radialGradient>
        <linearGradient id={`ar2${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#241D5C" /><stop offset="0.35" stopColor="#15113A" /><stop offset="1" stopColor={A.nuit} /></linearGradient>
        <linearGradient id="faisceau" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CFE9FF" stopOpacity="0.55" /><stop offset="1" stopColor="#CFE9FF" stopOpacity="0" /></linearGradient>
        <linearGradient id="faisceau2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={A.rose} stopOpacity="0.55" /><stop offset="1" stopColor={A.rose} stopOpacity="0" /></linearGradient>
      </defs>
      <rect x={-900} y={-900} width={2900} height={3800} fill={`url(#ar1${id})`} />
      {gradins && [0, 1, 2, 3].map((k) => <path key={k} d={`M-900 ${sol - 380 + k * 92} Q540 ${sol - 560 + k * 112} 1980 ${sol - 380 + k * 92} V${sol + 40} H-900 Z`} fill={["#211B55", "#1A1546", "#141037", "#0F0C2A"][k]} stroke={A.encre} strokeWidth={5} />)}
      {gradins && Array.from({ length: 70 }).map((_, i) => { const k = i % 4, x = alea(5, i) * 1700 - 310, y = sol - 456 + k * 98 + 150 * Math.pow((x - 540) / 1200, 2) + 20 * alea(4, i); return <circle key={i} cx={x} cy={y} r={3.5 + 3.5 * alea(6, i)} fill={i % 7 === 0 ? A.rose : i % 5 ? A.froid : A.or} opacity={0.2 + 0.5 * Math.abs(Math.sin(s * 1.9 + i))} />; })}
      {gradins && porte && <PorteLivraisons x={948} y={sol} s={s} />}
      {/* rampe de projecteurs */}
      <path d="M-900 -10 H2000 M-900 62 H2000" stroke={A.encre} strokeWidth={13} />{Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M${-500 + i * 104} -10 l52 72 l52 -72`} stroke={A.encre} strokeWidth={8} fill="none" />)}
      {[70, 300, 780, 1010].map((x, i) => { const a = Math.sin(s * 0.9 + i * 1.7) * 12 + (x - 540) * -0.024; return <g key={i} transform={`translate(${x} 84) rotate(${a})`}><path d="M-30 30 H30 L240 1560 H-240 Z" fill={`url(#faisceau${i % 3 === 1 ? 2 : ""})`} opacity={0.2} /><rect x={-34} y={-26} width={68} height={56} rx={10} fill="#14122B" stroke={A.encre} strokeWidth={7} /><ellipse cy={31} rx={30} ry={9} fill="#EAF8FF" /></g>; })}
      <rect x={-900} y={sol} width={2900} height={1700} fill={`url(#ar2${id})`} /><rect x={-900} y={sol - 5} width={2900} height={8} fill={A.froid} opacity={0.35} />
      {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${540 + (i - 3) * 150} ${sol} L${540 + (i - 3) * 900} 2300`} stroke={A.froid} strokeWidth={3} opacity={0.1} />)}{[0.06, 0.16, 0.32, 0.56, 0.9].map((k, i) => <path key={i} d={`M-900 ${sol + k * 900} H2000`} stroke={A.froid} strokeWidth={3} opacity={0.1} />)}
    </g>
  );
};
/** Fondu vers le sol : cache le bas des silhouettes du fond. */
export const Brume: React.FC<{ y: number; h?: number; c?: string; o?: number }> = ({ y, h = 260, c = "#1D1850", o = 1 }) => (
  <g opacity={o}><defs><linearGradient id={`br${c.slice(1)}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} stopOpacity="0" /><stop offset="0.75" stopColor={c} stopOpacity="0.95" /><stop offset="1" stopColor={c} stopOpacity="0" /></linearGradient></defs><rect x={-900} y={y - h} width={2900} height={h * 1.35} fill={`url(#br${c.slice(1)})`} /></g>
);

/** Une trappe ronde vue en biais. `ouverte` de 0 à 1. */
export const Trappe: React.FC<{ x: number; y: number; r: number; ouverte?: number; couleur?: string; s?: number; e?: number }> = ({ x, y, r, ouverte = 0, couleur = A.vert, s = 0, e = 0.3 }) => {
  const c = ouverte > 0.02 ? A.rouge : couleur;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse rx={r * 1.36} ry={r * 1.36 * e} fill={c} opacity={0.2 + 0.06 * Math.sin(s * 5)} /><ellipse rx={r * 1.13} ry={r * 1.13 * e} cy={r * 0.05} fill={A.encre} /><ellipse rx={r * 1.03} ry={r * 1.03 * e} fill="none" stroke={c} strokeWidth={r * 0.075} /><ellipse rx={r * 1.03} ry={r * 1.03 * e} fill="none" stroke="#fff" strokeWidth={r * 0.02} opacity={0.7} />
      {ouverte > 0 ? (<g><ellipse rx={r * 0.95} ry={r * 0.95 * e} fill="#000" /><ellipse rx={r * 0.95} ry={r * 0.95 * e} fill={A.rouge} opacity={0.28} />
        {[-1, 1].map((k) => <path key={k} d={`M0 ${-r * 0.95 * e} A${r * 0.95} ${r * 0.95 * e} 0 0 ${k > 0 ? 1 : 0} 0 ${r * 0.95 * e} Z`} fill="#2B2566" stroke={A.encre} strokeWidth={r * 0.04} transform={`translate(${k * r * 0.95 * ouverte} 0) scale(${Math.max(0.03, 1 - ouverte)} 1)`} />)}</g>)
        : <g><ellipse rx={r * 0.95} ry={r * 0.95 * e} fill="#2B2566" /><path d={`M${-r * 0.7} ${-r * 0.1} Q0 ${-r * 0.24} ${r * 0.7} ${-r * 0.1}`} stroke="#4A41A0" strokeWidth={r * 0.05} fill="none" /><path d={`M0 ${-r * 0.95 * e} V${r * 0.95 * e}`} stroke={A.encre} strokeWidth={r * 0.05} /></g>}
    </g>
  );
};

/** Assombrit une couleur : k = 1 inchangée, 0 noire, en tirant vers la nuit. */
const nuit = (c: string, k: number) => { const n = parseInt(c.slice(1), 16), f = (x: number, y: number) => Math.round(x * k + y * (1 - k)); return `rgb(${f(n >> 16, 14)},${f((n >> 8) & 255, 11)},${f(n & 255, 40)})`; };

/** Les cent candidats, chacun sur sa trappe. `tombe(i)` : de 0 (debout) à 1 (disparu). `vise` : le candidat éclairé (99 = Norbert). `regarde` : ils se tournent vers x. */
export const Cent: React.FC<{ s: number; y0?: number; y1?: number; z0?: number; z1?: number; l0?: number; l1?: number; tombe?: (i: number) => number; vise?: number; regarde?: number; place?: number }> = ({ s, y0 = 1040, y1 = 1800, z0 = 0.52, z1 = 1.85, l0 = 760, l1 = 2150, tombe = () => 0, vise = -1, regarde, place = 74 }) => {
  const N = 10, T: React.ReactNode[] = [];
  for (let r = 0; r < N; r++) {
    const p = r / (N - 1), k = Math.pow(p, 1.55), y = melange(y0, y1, k), z = melange(z0, z1, k), larg = melange(l0, l1, k);
    for (let c = 0; c < N; c++) {
      const j = r * N + c, i = j === place ? 99 : j === 99 ? place : j, x = 540 + ((c + 0.5) / N - 0.5) * larg + (alea(3, j) - 0.5) * 14 * z, t = borne(tombe(i)), nor = i === 99, phare = i === vise;
      const q0 = vise < 0 || phare ? 1 : 0.42, sk = nuit(["#F0B58A", "#C98C62", "#8A5A3C", "#F6CDA8", "#E2A47C"][Math.floor(alea(7, i) * 5)], q0), col = nuit(["#4467C4", "#7A54C7", "#2E8C86", "#A34A78", "#5B6478", "#3E58A8", "#3F7D6E"][Math.floor(alea(8, i) * 7)], q0), ch = nuit(["#22150E", "#5A3A1E", "#C9A253", "#B9B9C8", "#101018", "#8A3A2A"][Math.floor(alea(9, i) * 6)], q0), cf = Math.floor(alea(11, i) * 5);
      const h = 132 * (0.88 + 0.24 * alea(10, i)), re = regarde === undefined ? 0 : borne((regarde - x) / 260, -1, 1);
      T.push(
        <g key={i} transform={`translate(${x} ${y}) scale(${z})`}>
          {phare && <path d="M-26 -900 H26 L74 0 A74 20 0 0 1 -74 0 Z" fill="#FFF6D8" opacity={0.2} />}
          <Trappe x={0} y={0} r={44} ouverte={borne(t * 6)} couleur={phare ? A.or : A.vert} s={s + i} />
          <clipPath id={`tr${i}`}><path d="M-110 -320 H110 V0 A46 14 0 0 1 -110 0 Z" /></clipPath>
          {t < 1 && <g clipPath={t > 0 ? `url(#tr${i})` : undefined}><g transform={`translate(${t > 0 ? Math.sin(t * 50) * 4 : 0} ${t > 0.08 ? Math.pow((t - 0.08) / 0.92, 2) * 330 : 0}) rotate(${t > 0 ? Math.sin(i) * 12 * t : Math.sin(s * 1.5 + i) * 1.4})`} strokeLinejoin="round">
            <path d={`M-25 -4 Q-36 ${-h * 0.62} -20 ${-h * 0.7} H20 Q36 ${-h * 0.62} 25 -4 Z`} fill={nor ? "#D9342B" : col} stroke={A.encre} strokeWidth={5} />{nor && <path d="M-12 -4 V-86 H12 V-4 Z" fill="#FFF6E6" stroke={A.encre} strokeWidth={3} />}
            <path d={`M-24 -8 Q-34 ${-h * 0.58} -21 ${-h * 0.68}`} stroke={A.froid} strokeWidth={4} fill="none" opacity={0.8} />
            {t > 0 ? <path d={`M-22 ${-h * 0.6} L-50 ${-h * 1.02} M22 ${-h * 0.6} L50 ${-h * 1.02}`} stroke={A.encre} strokeWidth={19} strokeLinecap="round" /> : null}{t > 0 ? <path d={`M-22 ${-h * 0.6} L-50 ${-h * 1.02} M22 ${-h * 0.6} L50 ${-h * 1.02}`} stroke={nor ? "#D9342B" : col} strokeWidth={10} strokeLinecap="round" /> : null}
            <circle cy={-h * 0.88} r={24} fill={sk} stroke={A.encre} strokeWidth={5} />
            {nor ? <path d={`M-27 ${-h * 0.84} Q-30 ${-h * 0.88 - 34} 0 ${-h * 0.88 - 34} Q30 ${-h * 0.88 - 34} 27 ${-h * 0.84} L17 ${-h * 0.98} H-17 Z`} fill="#FF8A1F" stroke={A.encre} strokeWidth={5} />
              : cf === 0 ? <path d={`M-25 ${-h * 0.9} Q-24 ${-h * 0.88 - 32} 0 ${-h * 0.88 - 32} Q24 ${-h * 0.88 - 32} 25 ${-h * 0.9} Q0 ${-h * 1.02} -25 ${-h * 0.9} Z`} fill={ch} stroke={A.encre} strokeWidth={4} />
                : cf === 1 ? <><circle cy={-h * 0.88 - 31} r={12} fill={ch} stroke={A.encre} strokeWidth={4} /><path d={`M-25 ${-h * 0.88} Q-26 ${-h * 0.88 - 30} 0 ${-h * 0.88 - 29} Q26 ${-h * 0.88 - 30} 25 ${-h * 0.88} Q0 ${-h * 1.03} -25 ${-h * 0.88} Z`} fill={ch} stroke={A.encre} strokeWidth={4} /></>
                  : cf === 2 ? <path d={`M-40 ${-h * 0.88 - 25} L0 ${-h * 0.88 - 40} L40 ${-h * 0.88 - 25} L0 ${-h * 0.88 - 10} Z`} fill="#1B1F38" stroke={A.encre} strokeWidth={4} />
                    : cf === 3 ? <path d={`M-28 ${-h * 0.72} Q-36 ${-h * 0.88 - 36} 0 ${-h * 0.88 - 33} Q36 ${-h * 0.88 - 36} 28 ${-h * 0.72} L20 ${-h * 0.96} H-20 Z`} fill={ch} stroke={A.encre} strokeWidth={4} />
                      : <path d={`M-26 ${-h * 0.88} L-30 ${-h * 0.88 - 22} L-14 ${-h * 0.88 - 22} L-8 ${-h * 0.88 - 38} L4 ${-h * 0.88 - 24} L18 ${-h * 0.88 - 36} L22 ${-h * 0.88 - 18} L30 ${-h * 0.88 - 14} L25 ${-h * 0.88} Q0 ${-h * 1.02} -26 ${-h * 0.88} Z`} fill={ch} stroke={A.encre} strokeWidth={4} />}
            {[-1, 1].map((q) => <g key={q}><circle cx={q * 8.5 + re * 6} cy={-h * 0.87} r={t > 0 ? 7 : 5.6} fill="#fff" stroke={A.encre} strokeWidth={2} /><circle cx={q * 8.5 + re * 8} cy={-h * 0.87} r={2.6} fill={A.encre} /></g>)}
            {nor && <path d={`M-17 ${-h * 0.78} Q0 ${-h * 0.86} 17 ${-h * 0.78} Q0 ${-h * 0.74} -17 ${-h * 0.78} Z`} fill="#3A2015" stroke={A.encre} strokeWidth={3} />}
            {nor && <g transform={`translate(34 ${-h * 0.52})`}><path d="M-26 0 L26 0 L20 -11 L-20 -11 Z" fill="#FFF3DC" stroke={A.encre} strokeWidth={4} /><rect x={-26} y={0} width={52} height={10} fill="#EBD6B0" stroke={A.encre} strokeWidth={4} /></g>}
          </g></g>}
        </g>);
    }
  }
  return <g>{T}</g>;
};
