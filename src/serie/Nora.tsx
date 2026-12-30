import React from "react";
import { C, E, alea, borne, prog } from "../kit";
import { Etoile } from "./Ville";

/** Nora, au téléphone : grosse capuche bordée de fourrure, joues rouges, jumelles autour du cou. (x, y) = le bas de son buste. */
export const Nora: React.FC<{ x: number; y: number; z?: number; s?: number; parle?: number; regard?: number; surprise?: number }> = ({ x, y, z = 1, s = 0, parle = 0, regard = 0, surprise = 0 }) => {
  const cl = s % 3.3 > 3.2 ? 0.1 : 1, peau = "#C98C62", par = "#2F7FB8", fourrure = "#F4E4C6";
  return (
    <g transform={`translate(${x} ${y}) scale(${z}) rotate(${Math.sin(s * 1.6) * 1.2})`}>
      <path d="M-210 20 Q-214 -170 -96 -212 H96 Q214 -170 210 20 Z" fill={par} /><path d="M0 -204 V20" stroke={C.encre} strokeOpacity={0.3} strokeWidth={9} />
      {/* capuche */}
      <path d="M-150 -300 Q-164 -486 0 -494 Q164 -486 150 -300 Q138 -178 0 -168 Q-138 -178 -150 -300 Z" fill={par} />
      {Array.from({ length: 22 }).map((_, i) => { const a = (i / 22) * 6.28; return <circle key={i} cx={Math.cos(a) * 122} cy={-318 + Math.sin(a) * 136} r={30 + 9 * alea(4, i)} fill={i % 3 ? fourrure : "#E3CDA3"} />; })}
      <ellipse cy={-318} rx={104} ry={114} fill={peau} />
      <path d="M-100 -346 Q-96 -430 0 -432 Q96 -430 100 -346 Q60 -398 6 -392 Q-50 -398 -100 -346 Z" fill="#1E1512" />
      {[-1, 1].map((c) => (<g key={c} transform={`translate(${c * 38 + regard * 12} -322)`}><ellipse rx={15 + 5 * surprise} ry={(18 + 6 * surprise) * cl} fill="#fff" /><circle cx={regard * 5} r={9 * cl} fill={C.encre} /><path d={`M${c * -16} ${-30 - 8 * surprise} L${c * 14} ${-34 - 4 * surprise}`} stroke="#1E1512" strokeWidth={8} strokeLinecap="round" /></g>))}
      <circle cx={-62} cy={-288} r={17} fill={C.corail} opacity={0.5} /><circle cx={62} cy={-288} r={17} fill={C.corail} opacity={0.5} />
      <g transform={`translate(${regard * 10} -266)`}>{parle > 0.07 ? <><ellipse rx={20 + 4 * Math.sin(s * 21)} ry={5 + 19 * parle} fill={C.encre} />{parle > 0.35 && <ellipse cy={3 + 11 * parle} rx={12} ry={7 * parle} fill={C.corail} />}</> : <path d="M-20 -3 Q2 18 24 -6" fill="none" stroke={C.encre} strokeWidth={8} strokeLinecap="round" />}</g>
      {/* jumelles */}
      <path d="M-70 -186 Q-60 -110 -34 -96 M70 -186 Q60 -110 34 -96" fill="none" stroke={C.encre} strokeWidth={9} /><rect x={-60} y={-112} width={48} height={76} rx={14} fill="#26333A" /><rect x={12} y={-112} width={48} height={76} rx={14} fill="#26333A" /><rect x={-16} y={-98} width={32} height={26} rx={6} fill="#26333A" />
      {/* combiné */}
      <path d="M126 -120 Q214 -190 156 -300" fill="none" stroke={par} strokeWidth={58} strokeLinecap="round" /><g transform="translate(142 -300) rotate(8)"><rect x={-16} y={-66} width={32} height={132} rx={16} fill={C.corail} /><rect x={-34} y={-78} width={44} height={36} rx={14} fill={C.corail} /><rect x={-34} y={42} width={44} height={36} rx={14} fill={C.corail} /></g><circle cx={156} cy={-292} r={27} fill={peau} />
    </g>
  );
};

/** L'île d'en face, vue de la fenêtre de Nora : ici, c'est aujourd'hui ; là-bas, c'est déjà demain. Le jour s'y lève. */
export const DeuxIles: React.FC<{ s: number; ici: string; labas: string; homme?: number; a?: number }> = ({ s, ici, labas, homme = -1, a = 0 }) => (
  <g>
    <defs><linearGradient id="aube" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1D3B66" /><stop offset="0.45" stopColor="#6D5C9C" /><stop offset="0.72" stopColor="#F08A6B" /><stop offset="0.86" stopColor="#FFCF7D" /></linearGradient></defs>
    <rect x={-400} y={-400} width={1900} height={1420} fill="url(#aube)" />
    {[[180, 210, 9], [330, 130, 6], [870, 160, 8], [720, 90, 6], [540, 230, 5]].map(([x, y, r], i) => <Etoile key={i} x={x} y={y} r={r} o={0.5 + 0.4 * Math.abs(Math.sin(s * 1.3 + i))} />)}
    <circle cx={760} cy={960} r={190} fill="#FFE7AE" opacity={0.35} /><circle cx={760} cy={960} r={120} fill="#FFF0C4" />
    {/* là-bas */}
    <path d="M330 960 Q420 700 600 670 Q720 560 850 660 Q1010 690 1100 960 Z" fill="#3D3563" /><path d="M560 690 Q640 660 700 610 Q742 588 790 620 L740 668 L690 650 L640 700 Z" fill="#E8E3F2" opacity={0.85} />
    <rect x={-400} y={940} width={1900} height={900} fill="#27507A" />
    {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${alea(2, i) * 1240 - 80 + Math.sin(s * 0.8 + i) * 14} ${976 + i * 27} h${60 + 90 * alea(3, i)}`} stroke={i % 3 ? "#3E6E9C" : "#F6B98A"} strokeWidth={7} strokeLinecap="round" opacity={0.7} />)}
    {[[120, 1050, 150], [420, 1110, 190], [820, 1066, 130], [980, 1160, 170]].map(([x, y, w], i) => <path key={i} d={`M${x} ${y + Math.sin(s * 1.1 + i) * 5} l${w * 0.2} -22 h${w * 0.6} l${w * 0.2} 22 l-${w * 0.14} 20 h-${w * 0.7} Z`} fill="#EAF4FA" opacity={0.92} />)}
    {/* une grande silhouette traverse l'île d'en face */}
    {homme >= 0 && <g transform={`translate(${400 + homme * 560} ${842 - Math.sin(borne(homme) * 3.14) * 150}) scale(0.2)`} opacity={borne(homme * 8) * borne((1 - homme) * 8)}><path d="M-90 -600 Q-120 -360 -150 -112 L-60 0 H60 L150 -112 Q120 -360 90 -600 Z" fill="#150F28" /><circle cy={-760} r={120} fill="#150F28" /><path d="M0 -740 L-90 -800 M0 -740 L104 -806" stroke={C.jaune} strokeWidth={22} strokeLinecap="round" /></g>}
    {[[ici, 190, 1250, C.creme, -4], [labas, 730, 500, C.jaune, 3]].map(([t, x, y, c, r], i) => { const p = E.depasse(prog(s, a + 0.15 + i * 0.3, a + 0.5 + i * 0.3)); return p > 0 ? <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${p})`}><rect x={-168} y={-48} width={336} height={92} rx={24} fill={c as string} stroke={C.encre} strokeWidth={9} /><text textAnchor="middle" y={18} fontFamily="Bowlby" fontSize={48} fill={C.encre}>{t}</text></g> : null; })}
  </g>
);


