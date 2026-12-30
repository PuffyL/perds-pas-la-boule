import React from "react";
import { alea, borne } from "../kit";
import { A } from "./base";

/* La route de l'arène : le camion, le pont, la roue. (x, y) : le sol, sous le milieu de l'objet. */
const T = 13;

/** Une roue vue de côté. `plat` : de 0 (gonflée) à 1 (à moitié à plat). */
export const Roue: React.FC<{ x: number; y: number; r?: number; tour?: number; plat?: number; valve?: boolean }> = ({ x, y, r = 78, tour = 0, plat = 0, valve = false }) => {
  const h = r * 0.24 * plat, e = r * 0.16 * plat;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <path d={`M${-r - e} ${-r + h * 0.6} C${-r - e} ${-2 * r + h} ${r + e} ${-2 * r + h} ${r + e} ${-r + h * 0.6} C${r + e * 1.6} ${-r * 0.3} ${r * 0.72 + e} 0 ${r * 0.4 + e} 0 H${-r * 0.4 - e} C${-r * 0.72 - e} 0 ${-r - e * 1.6} ${-r * 0.3} ${-r - e} ${-r + h * 0.6} Z`} fill="#23232F" stroke={A.encre} strokeWidth={T} />
      <g transform={`translate(0 ${-r + h * 0.8}) rotate(${tour})`}><circle r={r * 0.62} fill="#C9D1EA" stroke={A.encre} strokeWidth={T * 0.8} /><circle r={r * 0.2} fill={A.or} stroke={A.encre} strokeWidth={T * 0.6} />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={Math.cos(i * 1.2566) * r * 0.4} cy={Math.sin(i * 1.2566) * r * 0.4} r={r * 0.075} fill={A.encre} />)}{valve && <path d={`M${r * 0.5} 0 H${r * 0.72}`} stroke={A.or} strokeWidth={r * 0.1} strokeLinecap="round" />}</g>
    </g>
  );
};

/** Le camion, tourné vers la droite. Sa caisse s'arrête à 596 au-dessus du sol. `bas` : les pneus se dégonflent et tout descend. `haut` : la caisse vide remonte. */
export const Camion: React.FC<{ x: number; y: number; z?: number; bas?: number; haut?: number; tour?: number; s?: number; vide?: boolean; coince?: number }> = ({ x, y, z = 1, bas = 0, haut = 0, tour = 0, s = 0, vide = false, coince = 0 }) => {
  const d = 34 * bas - 40 * haut + (tour ? Math.sin(s * 26) * 3 : 0), tr = coince * Math.sin(s * 60) * 3;
  return (
    <g transform={`translate(${x + tr} ${y}) scale(${z})`} strokeLinejoin="round">
      <ellipse cy={4} rx={440} ry={22} fill="#000" opacity={0.35} />
      <g transform={`translate(0 ${d})`}>
        <rect x={-430} y={-116} width={840} height={34} rx={8} fill="#3A3F5C" stroke={A.encre} strokeWidth={T} />
        <path d="M196 -116 V-372 Q196 -396 220 -396 H322 Q346 -396 358 -372 L400 -250 Q418 -240 418 -214 V-116 Z" fill="#E8453C" stroke={A.encre} strokeWidth={T} /><path d="M246 -348 H314 Q324 -348 328 -338 L356 -246 H246 Z" fill="#BFEFFF" stroke={A.encre} strokeWidth={T * 0.8} /><path d="M264 -328 L252 -262 M286 -328 L268 -262" stroke="#fff" strokeWidth={9} strokeLinecap="round" /><rect x={392} y={-190} width={34} height={34} rx={8} fill={A.or} stroke={A.encre} strokeWidth={8} /><path d="M204 -210 H250" stroke={A.encre} strokeWidth={9} strokeLinecap="round" />
        <rect x={-430} y={-596} width={610} height={480} rx={14} fill={vide ? "#6A7196" : "#FFF3DC"} stroke={A.encre} strokeWidth={T} />
        {vide ? <><rect x={-398} y={-564} width={546} height={416} rx={6} fill="#1B1F38" stroke={A.encre} strokeWidth={8} /><text x={-125} y={-322} textAnchor="middle" fontFamily="Anton" fontSize={104} fill="#59608A">VIDE</text></>
          : <><path d="M-430 -510 H180 M-430 -206 H180" stroke="#E8453C" strokeWidth={24} /><text x={-125} y={-318} textAnchor="middle" fontFamily="Anton" fontSize={128} fill="#E8453C">FRAGILE</text></>}
        <path d="M-428 -588 H178" stroke="#fff" strokeWidth={7} opacity={0.7} />
      </g>
      {[-300, -110, 296].map((k) => <Roue key={k} x={k} y={0} r={74} tour={tour} plat={bas} />)}
    </g>
  );
};

/** Le pont. `y` : le sol. Le dessous du tablier est à 584 au-dessus du sol : le camion dépasse, de très peu. */
export const Pont: React.FC<{ x: number; y: number; z?: number; l?: number; fissure?: number; s?: number; /** Le camion passe entre les piles (derrière lui) et le tablier (devant). */ partie?: "piles" | "tablier" }> = ({ x, y, z = 1, l = 760, fissure = 0, s = 0, partie }) => (
  <g transform={`translate(${x} ${y}) scale(${z})`} strokeLinejoin="round">
    {partie !== "tablier" && [-1, 1].map((k) => <g key={k}><rect x={k * (l / 2 - 62) - 58} y={-600} width={116} height={604} fill="#7C86A8" stroke={A.encre} strokeWidth={T} /><path d={`M${k * (l / 2 - 62) - 34} -560 V-20`} stroke="#9AA4C6" strokeWidth={14} strokeLinecap="round" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${k * (l / 2 - 62) - 50} ${-140 - i * 130} H${k * (l / 2 - 62) + 50}`} stroke="#5C6588" strokeWidth={7} />)}</g>)}
    {partie !== "piles" && <>
    <rect x={-l / 2 - 40} y={-742} width={l + 80} height={158} rx={10} fill="#98A2C4" stroke={A.encre} strokeWidth={T} /><path d={`M${-l / 2 - 34} -724 H${l / 2 + 34}`} stroke="#C5CDE8" strokeWidth={14} />
    <clipPath id="bandepont"><rect x={-l / 2 - 34} y={-628} width={l + 68} height={38} /></clipPath><rect x={-l / 2 - 34} y={-628} width={l + 68} height={38} fill={A.or} /><g clipPath="url(#bandepont)">{Array.from({ length: Math.ceil(l / 60) + 3 }).map((_, i) => <path key={i} d={`M${-l / 2 - 80 + i * 60} -586 l44 -48 h30 l-44 48 Z`} fill={A.encre} />)}</g><path d={`M${-l / 2 - 40} -584 H${l / 2 + 40}`} stroke={A.encre} strokeWidth={T} />
    {fissure > 0 && Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${-150 + i * 80} -590 l${20 * (alea(4, i) - 0.5)} -40 l${30 * (alea(5, i) - 0.5)} -44`} stroke={A.encre} strokeWidth={8} fill="none" opacity={borne(fissure * 5 - i)} />)}
    {[-1, 1].map((k) => <path key={k} d={`M${k * l / 2} -742 V-800 M${k * l / 4} -742 V-800 M${k * (l / 2 + 40)} -800 H0`} stroke={A.encre} strokeWidth={14} strokeLinecap="round" />)}
    <g transform={`translate(0 -690) rotate(${Math.sin(s * 2) * 1.5})`}><circle r={74} fill="#fff" stroke={A.rouge} strokeWidth={20} /><circle r={86} fill="none" stroke={A.encre} strokeWidth={8} /><text textAnchor="middle" y={22} fontFamily="Anton" fontSize={58} fill={A.encre}>3,50</text></g>
    </>}
  </g>
);

/** La loupe qui montre les deux centimètres. (x, y) : son centre. */
export const Loupe: React.FC<{ x: number; y: number; r?: number; p?: number; ecart?: number; txt?: string; c?: string }> = ({ x, y, r = 190, p = 1, ecart = 1, txt = "2 CM", c = A.rouge }) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${p})`}>
    <path d={`M${r * 0.72} ${r * 0.72} L${r * 1.34} ${r * 1.34}`} stroke={A.encre} strokeWidth={62} strokeLinecap="round" /><path d={`M${r * 0.74} ${r * 0.74} L${r * 1.34} ${r * 1.34}`} stroke="#E8453C" strokeWidth={36} strokeLinecap="round" />
    <clipPath id="loupe2"><circle r={r} /></clipPath><circle r={r + 14} fill={A.encre} />
    <g clipPath="url(#loupe2)"><rect x={-r} y={-r} width={2 * r} height={2 * r} fill="#3A3590" /><rect x={-r} y={-r} width={2 * r} height={r + 6} fill="#98A2C4" /><rect x={-r} y={-44} width={2 * r} height={50} fill={A.or} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-r - 60 + i * 70} 6 l50 -52 h32 l-50 52 Z`} fill={A.encre} />)}<path d={`M${-r} 6 H${r}`} stroke={A.encre} strokeWidth={10} />
      <rect x={-r} y={6 - 40 * ecart} width={r * 1.25} height={2 * r} fill="#FFF3DC" stroke={A.encre} strokeWidth={12} /><path d={`M${r * 0.52} ${6 - 40 * ecart} V6`} stroke={c} strokeWidth={14} />{ecart !== 0 && <path d={`M${r * 0.38} ${6 - 40 * ecart} H${r * 0.7} M${r * 0.38} 6 H${r * 0.7}`} stroke={c} strokeWidth={10} />}</g>
    <circle r={r} fill="none" stroke="#fff" strokeWidth={14} /><circle r={r + 12} fill="none" stroke={A.encre} strokeWidth={10} />
    <text textAnchor="middle" y={r * 0.68} fontFamily="Anton" fontSize={r * 0.46} fill="#fff" stroke={A.encre} strokeWidth={20} paintOrder="stroke" strokeLinejoin="round">{txt}</text>
  </g>
);
