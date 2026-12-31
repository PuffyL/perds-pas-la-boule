import React from "react";
import { borne, melange } from "../kit";
import { A } from "./base";

/* Les objets de la maison : boutons, ampoule, porte, four, dé, pendule. */
const T = 12;

/** Un interrupteur mural. `on` : de 0 à 1. (x, y) : son centre. */
export const Interrupteur: React.FC<{ x: number; y: number; z?: number; n: number | string; on?: number; vif?: boolean; s?: number }> = ({ x, y, z = 1, n, on = 0, vif = false, s = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${z})`} strokeLinejoin="round">
    {vif && <rect x={-104} y={-154} width={208} height={308} rx={40} fill={A.or} opacity={0.3 + 0.2 * Math.sin(s * 9)} />}
    <rect x={-84} y={-134} width={168} height={268} rx={26} fill="#E9EDF8" stroke={A.encre} strokeWidth={T} /><rect x={-50} y={-78} width={100} height={156} rx={16} fill="#1B1F38" stroke={A.encre} strokeWidth={9} />
    <rect x={-40} y={melange(4, -68, on)} width={80} height={64} rx={12} fill={on > 0.5 ? A.vert : "#8A93B8"} stroke={A.encre} strokeWidth={8} /><path d={`M-24 ${melange(4, -68, on) + 20} H24`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.7} />
    <circle cy={-104} r={13} fill={on > 0.5 ? A.vert : "#5B6478"} stroke={A.encre} strokeWidth={6} />{on > 0.5 && <circle cy={-104} r={28} fill={A.vert} opacity={0.35} />}
    <g transform="translate(0 176)"><circle r={42} fill={A.encre} /><circle r={34} fill={vif ? A.or : "#fff"} /><text textAnchor="middle" y={19} fontFamily="Anton" fontSize={52} fill={A.encre}>{n}</text></g>
  </g>
);

/** Une vieille ampoule au bout de son fil. (x, y) : le centre du verre. `allumee`, `chaude`, `froide` : de 0 à 1. */
export const Ampoule: React.FC<{ x: number; y: number; z?: number; s?: number; allumee?: number; chaude?: number; froide?: number; fil?: number }> = ({ x, y, z = 1, s = 0, allumee = 0, chaude = 0, froide = 0, fil = 600 }) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(s * 1.7) * 2.4} 0 ${-fil}) scale(${z})`} strokeLinejoin="round" strokeLinecap="round">
    {allumee > 0 && <g opacity={allumee}><circle r={330} fill="#FFD55A" opacity={0.16} /><circle r={230} fill="#FFE27A" opacity={0.22} /><circle r={160} fill="#FFF3C0" opacity={0.4} /></g>}
    <path d={`M0 -196 V${-fil / z}`} stroke={A.encre} strokeWidth={16} /><path d="M-46 -196 H46 V-118 H-46 Z" fill="#8E9AB6" stroke={A.encre} strokeWidth={T} /><path d="M-46 -170 L46 -158 M-46 -146 L46 -134" stroke={A.encre} strokeWidth={8} />
    <path d="M-44 -118 C-44 -80 -112 -62 -112 14 C-112 76 -62 118 0 118 C62 118 112 76 112 14 C112 -62 44 -80 44 -118 Z" fill={allumee > 0.5 ? "#FFE98A" : chaude > 0.5 ? "#F3C6A0" : froide > 0.5 ? "#C9ECFF" : "#D6DEF2"} fillOpacity={allumee > 0.5 ? 1 : 0.72} stroke={A.encre} strokeWidth={T} />
    <path d="M-26 -112 V-26 L-40 14 M26 -112 V-26 L40 14" stroke={A.encre} strokeWidth={7} fill="none" /><path d="M-40 14 q10 -30 20 0 q10 30 20 0 q10 -30 20 0 q10 30 20 0" stroke={allumee > 0.5 ? "#FF8A1F" : chaude > 0.5 ? "#F0502E" : A.encre} strokeWidth={9} fill="none" /><path d="M-76 -14 C-72 -40 -52 -52 -38 -60" stroke="#fff" strokeWidth={13} fill="none" opacity={0.85} />
    {chaude > 0 && [-74, 0, 74].map((k, i) => <path key={k} d={`M${k} -150 q26 -30 0 -60 q-26 -30 0 -60`} transform={`translate(${k > 0 ? 60 : k < 0 ? -60 : 130} ${-((s * 60 + i * 40) % 60)})`} stroke="#FF6A3A" strokeWidth={16} fill="none" opacity={chaude * (0.5 + 0.4 * Math.sin(s * 5 + i * 2))} />)}
    {froide > 0 && [[-176, -80], [178, -40], [-160, 90], [166, 110]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b}) rotate(${s * 30 + i * 40}) scale(${0.8 + 0.15 * Math.sin(s * 3 + i)})`} opacity={froide}>{[0, 60, 120].map((r) => <path key={r} d="M0 -34 V34 M-11 -26 L0 -16 L11 -26 M-11 26 L0 16 L11 26" transform={`rotate(${r})`} stroke="#8FE3FF" strokeWidth={8} fill="none" />)}</g>)}
  </g>
);

/** Une porte pleine. (x, y) : le bas, au milieu. `ouverte` : de 0 à 1. `pousse` : elle s'ouvre vers le fond, quand on la pousse. */
export const Porte: React.FC<{ x: number; y: number; z?: number; ouverte?: number; c?: string; lumiere?: number; pousse?: boolean }> = ({ x, y, z = 1, ouverte = 0, c = "#8A5A34", lumiere = 0, pousse = false }) => {
  const l = melange(300, 70, ouverte);
  return (
    <g transform={`translate(${x} ${y}) scale(${z})`} strokeLinejoin="round"><rect x={-176} y={-640} width={352} height={644} fill="#D8B98A" stroke={A.encre} strokeWidth={T} /><rect x={-150} y={-614} width={300} height={614} fill={lumiere > 0 ? "#FFE98A" : "#0A0818"} stroke={A.encre} strokeWidth={9} />
      <path d={`M-150 -614 L${-150 + l} ${-614 + 40 * ouverte} V${(pousse ? -40 : 40) * ouverte} L-150 0 Z`} fill={c} stroke={A.encre} strokeWidth={T} />{ouverte < 0.5 && <><rect x={-114} y={-570} width={l - 72} height={216} rx={8} fill="none" stroke="#5E3B1F" strokeWidth={10} /><rect x={-114} y={-300} width={l - 72} height={240} rx={8} fill="none" stroke="#5E3B1F" strokeWidth={10} /></>}<circle cx={-150 + l - 34} cy={-300 + 20 * ouverte} r={17} fill={A.or} stroke={A.encre} strokeWidth={8} /></g>);
};

/** Les deux pièces, coupées en deux : les boutons à gauche, l'ampoule à droite. */
export const DeuxPieces: React.FC<{ s: number; on?: [number, number, number]; allumee?: number; chaude?: number; froide?: number; porte?: number; y?: number }> = ({ s, on = [0, 0, 0], allumee = 0, chaude = 0, froide = 0, porte = 0, y = 1380 }) => (
  <g strokeLinejoin="round">
    <rect x={24} y={y - 740} width={520} height={740} fill="#3F3592" stroke={A.encre} strokeWidth={T} /><rect x={536} y={y - 740} width={520} height={740} fill={allumee > 0.5 ? "#8A6A2A" : "#120E33"} stroke={A.encre} strokeWidth={T} />{allumee > 0 && <circle cx={810} cy={y - 420} r={250} fill="#FFE27A" opacity={0.4 * allumee} />}
    {[0, 1, 2].map((i) => <Interrupteur key={i} x={122 + i * 160} y={y - 420} z={0.86} n={i + 1} on={on[i]} s={s} />)}
    <Ampoule x={800} y={y - 400} z={0.92} s={s} allumee={allumee} chaude={chaude} froide={froide} fil={300} />
    <rect x={506} y={y - 740} width={60} height={740} fill="#6A5FD0" stroke={A.encre} strokeWidth={T} /><rect x={506} y={y - 330} width={60} height={330} fill={porte > 0.5 ? "#0A0818" : "#8A5A34"} stroke={A.encre} strokeWidth={T} />{porte < 0.5 && <circle cx={550} cy={y - 160} r={9} fill={A.or} stroke={A.encre} strokeWidth={5} />}
    <rect x={0} y={y - 14} width={1080} height={54} fill="#2B2566" stroke={A.encre} strokeWidth={T} /><rect x={0} y={y - 772} width={1080} height={44} fill="#2B2566" stroke={A.encre} strokeWidth={T} />
  </g>
);

/** Le four à pizza, en briques. (x, y) : le bas, au milieu. */
export const Four: React.FC<{ x: number; y: number; z?: number; s: number }> = ({ x, y, z = 1, s }) => (
  <g transform={`translate(${x} ${y}) scale(${z})`} strokeLinejoin="round" strokeLinecap="round"><path d="M-300 0 V-300 C-300 -560 300 -560 300 -300 V0 Z" fill="#C4603A" stroke={A.encre} strokeWidth={14} />{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-280 + (i % 2) * 8} ${-60 - i * 70} H${280 - (i % 2) * 8}`} stroke="#8E3F24" strokeWidth={8} />)}<rect x={-64} y={-640} width={128} height={150} fill="#A84E2E" stroke={A.encre} strokeWidth={12} />
    <path d="M-196 -40 V-230 C-196 -370 196 -370 196 -230 V-40 Z" fill="#2A0D0A" stroke={A.encre} strokeWidth={14} />{[-110, -40, 34, 106].map((k, i) => { const h = 90 + 34 * Math.sin(s * 11 + i * 2); return <path key={k} d={`M${k - 44} -52 C${k - 50} ${-52 - h * 0.6} ${k - 8} ${-52 - h * 0.7} ${k} ${-52 - h * 1.5} C${k + 8} ${-52 - h * 0.7} ${k + 50} ${-52 - h * 0.6} ${k + 44} -52 Z`} fill={i % 2 ? "#FFB23A" : "#FF6A2A"} stroke={A.encre} strokeWidth={7} />; })}
    <ellipse cy={-62} rx={132} ry={26} fill="#E9A84A" stroke={A.encre} strokeWidth={10} /><ellipse cy={-68} rx={108} ry={17} fill="#FFD66B" />{[-60, 0, 58].map((k) => <circle key={k} cx={k} cy={-68} r={9} fill={A.rouge} />)}</g>
);

/** Un dé. */
export const De: React.FC<{ x: number; y: number; z?: number; rot?: number; n: number }> = ({ x, y, z = 1, rot = 0, n }) => {
  const p: Record<number, [number, number][]> = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`}><rect x={-100} y={-100} width={200} height={200} rx={38} fill="#fff" stroke={A.encre} strokeWidth={15} />{p[n].map(([a, b], i) => <circle key={i} cx={a * 50} cy={b * 50} r={19} fill={A.encre} />)}</g>;
};

/** Une pendule. `min` : la grande aiguille, en minutes. */
export const Pendule: React.FC<{ x: number; y: number; r?: number; min: number; part?: number }> = ({ x, y, r = 200, min, part = 0 }) => {
  const a = (m: number) => (m / 60) * 2 * Math.PI - Math.PI / 2, f = borne(part, 0, 60), q = a(f);
  return <g transform={`translate(${x} ${y})`} strokeLinecap="round"><circle r={r + 14} fill={A.encre} /><circle r={r} fill="#fff" />{f > 0 && <path d={`M0 0 L0 ${-r + 14} A${r - 14} ${r - 14} 0 ${f > 30 ? 1 : 0} 1 ${Math.cos(q) * (r - 14)} ${Math.sin(q) * (r - 14)} Z`} fill="#FF8A1F" opacity={0.75} />}{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M0 ${-r + 16} V${-r + (i % 3 ? 34 : 50)}`} transform={`rotate(${i * 30})`} stroke={A.encre} strokeWidth={i % 3 ? 8 : 13} />)}<path d={`M0 0 L${Math.cos(a(50)) * r * 0.45} ${Math.sin(a(50)) * r * 0.45}`} stroke={A.encre} strokeWidth={20} /><path d={`M0 0 L${Math.cos(a(min)) * r * 0.74} ${Math.sin(a(min)) * r * 0.74}`} stroke={A.rouge} strokeWidth={16} /><circle r={17} fill={A.encre} /></g>;
};
