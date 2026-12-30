import React from "react";
import { C, alea, borne, melange, prog, useTemps, E } from "./base";

export type Tenue = { peau?: string; manteau?: string; echarpe?: string; bonnet?: string | null; cheveux?: string; coiffure?: "court" | "long" | "chignon" | "chauve"; barbe?: boolean; lunettes?: boolean };
/** Angles en degrés : 0 = bras le long du corps, 90 = à l'horizontale vers l'extérieur, 180 = en l'air. */
export type Bras = { epaule: number; coude: number };
export type Mine = "neutre" | "content" | "hurle" | "gene" | "surpris" | "fier" | "doute";

export const POSES: Record<string, { g: Bras; d: Bras }> = {
  repos: { g: { epaule: 12, coude: 8 }, d: { epaule: 12, coude: 8 } },
  regardeMontre: { g: { epaule: 34, coude: 118 }, d: { epaule: 14, coude: 10 } },
  victoire: { g: { epaule: 158, coude: 12 }, d: { epaule: 158, coude: 12 } },
  fige: { g: { epaule: 146, coude: 34 }, d: { epaule: 146, coude: 34 } },
  hausse: { g: { epaule: 48, coude: 84 }, d: { epaule: 48, coude: 84 } },
  montre: { g: { epaule: 12, coude: 8 }, d: { epaule: 96, coude: 4 } },
  mainsTete: { g: { epaule: 128, coude: 104 }, d: { epaule: 128, coude: 104 } },
};
/** Passe d'une pose à l'autre : melangePose("repos", "victoire", p). */
export const melangePose = (a: keyof typeof POSES, b: keyof typeof POSES, p: number) => {
  const m = (u: Bras, v: Bras) => ({ epaule: melange(u.epaule, v.epaule, p), coude: melange(u.coude, v.coude, p) });
  return { g: m(POSES[a].g, POSES[b].g), d: m(POSES[a].d, POSES[b].d) };
};

/** Un personnage debout. (x, y) = le point entre ses pieds. h = sa taille en pixels. */
export const Perso: React.FC<{
  x: number; y: number; h?: number; tenue?: Tenue; pose?: { g: Bras; d: Bras }; mine?: Mine;
  regard?: { x: number; y: number }; penche?: number; ecrase?: number; montre?: boolean; sueur?: number; s?: number;
  /** Ouverture de la bouche, de 0 à 1 : T.parle("hugo"). */
  parle?: number;
  ombre?: boolean;
  /** Dessins ajoutés sur la tête (centre 0,0 ; rayon 88) : devant le visage, ou derrière le crâne. */
  tete?: React.ReactNode; derriere?: React.ReactNode;
  /** Objet tenu dans la main à droite de l'image, dessiné droit, la main en 0,0. */
  tient?: React.ReactNode;
}> = ({ x, y, h = 620, tenue = {}, pose = POSES.repos, mine = "neutre", regard = { x: 0, y: 0 }, penche = 0, ecrase = 0, montre = false, sueur = 0, s = 0, parle = 0, ombre = true, tete, derriere, tient }) => {
  const { peau = "#F0B58A", manteau = C.corail, echarpe = C.jaune, bonnet = C.menthe, cheveux = "#4A2C1D", coiffure = "court", barbe = false, lunettes = false } = tenue;
  const u = h / 620, ep = 46, av = 118, bz = 112;
  const bras = (cote: -1 | 1, b: Bras) => {
    // cote -1 = bras à gauche de l'image
    const a1 = (90 - b.epaule) * (Math.PI / 180), ax = cote * 98, ay = -372;
    const cx = ax + cote * Math.cos(a1) * av, cy = ay + Math.sin(a1) * av;
    const a2 = (90 - b.epaule - b.coude) * (Math.PI / 180);
    const mx = cx + cote * Math.cos(a2) * bz, my = cy + Math.sin(a2) * bz;
    const ang = (Math.atan2(my - cy, mx - cx) * 180) / Math.PI;
    const gx = mx + Math.cos((ang * Math.PI) / 180) * 26, gy = my + Math.sin((ang * Math.PI) / 180) * 26;
    return (
      <g>
        {cote === 1 && tient && <g transform={`translate(${gx} ${gy}) rotate(${-penche})`}>{tient}</g>}
        <path d={`M${ax} ${ay} L${cx} ${cy} L${mx} ${my}`} fill="none" stroke={manteau} strokeWidth={ep + 10} strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M${ax} ${ay} L${cx} ${cy} L${mx} ${my}`} fill="none" stroke={C.encre} strokeOpacity={0.12} strokeWidth={ep + 10} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={gx} cy={gy} r={33} fill={peau} />
        {montre && cote === -1 && (
          <g transform={`translate(${mx - Math.cos((ang * Math.PI) / 180) * 8} ${my - Math.sin((ang * Math.PI) / 180) * 8}) rotate(${ang})`}>
            <rect x={-15} y={-36} width={30} height={72} rx={8} fill={C.encre} />
            <rect x={-23} y={-27} width={46} height={54} rx={12} fill={C.creme} stroke={C.encre} strokeWidth={6} />
            <rect x={-13} y={-16} width={26} height={32} rx={5} fill={C.jaune} />
          </g>
        )}
      </g>
    );
  };
  const rx = borne(regard.x, -1, 1), ry = borne(regard.y, -1, 1), cl = s % 3.1 > 3.0 ? 0.1 : 1;
  const oeil = (c: -1 | 1) => (
    <g transform={`translate(${c * 34 + rx * 13} ${-8 + ry * 9})`}>
      {mine === "content" ? <path d="M-15 4 Q 0 -16 15 4" fill="none" stroke={C.encre} strokeWidth={9} strokeLinecap="round" />
        : mine === "surpris" || mine === "gene" ? (<><ellipse rx={20} ry={23 * cl} fill="#fff" /><circle cx={rx * 8} cy={ry * 8} r={10 * cl} fill={C.encre} /></>)
        : <ellipse rx={10} ry={13 * cl} fill={C.encre} />}
    </g>
  );
  const bouche = {
    neutre: <path d="M-16 0 L16 0" stroke={C.encre} strokeWidth={8} strokeLinecap="round" />,
    content: <path d="M-24 -4 Q0 26 24 -4" fill="none" stroke={C.encre} strokeWidth={9} strokeLinecap="round" />,
    fier: <path d="M-18 4 Q6 14 22 -8" fill="none" stroke={C.encre} strokeWidth={9} strokeLinecap="round" />,
    hurle: <g><path d="M-32 -14 Q0 -26 32 -14 Q36 34 0 38 Q-36 34 -32 -14" fill={C.encre} /><path d="M-18 24 Q0 10 18 24 Q8 34 0 34 Q-8 34 -18 24" fill={C.corail} /></g>,
    gene: <path d="M-24 4 Q-12 -10 0 4 Q12 16 24 2" fill="none" stroke={C.encre} strokeWidth={8} strokeLinecap="round" />,
    surpris: <ellipse rx={13} ry={17} fill={C.encre} />,
    doute: <path d="M-18 6 Q0 -6 20 -2" fill="none" stroke={C.encre} strokeWidth={8} strokeLinecap="round" />,
  }[mine];
  return (
    <g transform={`translate(${x} ${y}) scale(${u * (1 + ecrase)} ${u * (1 - ecrase)}) rotate(${penche})`}>
      {ombre && <ellipse cx={0} cy={4} rx={150} ry={20} fill={C.encre} opacity={0.35} />}
      <rect x={-66} y={-96} width={50} height={96} rx={18} fill="#1D2B3A" /><rect x={16} y={-96} width={50} height={96} rx={18} fill="#1D2B3A" />
      <rect x={-82} y={-24} width={72} height={28} rx={13} fill={C.encre} /><rect x={10} y={-24} width={72} height={28} rx={13} fill={C.encre} />
      {bras(1, pose.d)}
      <path d="M-104 -374 Q-108 -424 -52 -430 L52 -430 Q108 -424 104 -374 L128 -92 Q0 -58 -128 -92 Z" fill={manteau} />
      <path d="M0 -420 L0 -74" stroke={C.encre} strokeOpacity={0.25} strokeWidth={7} />
      {[-330, -250, -170].map((b) => <circle key={b} cx={20} cy={b} r={9} fill={C.encre} opacity={0.4} />)}
      {bras(-1, pose.g)}
      <g transform={`translate(${rx * 5} -512)`}>
        {derriere}
        {coiffure === "long" && <path d="M-92 -20 Q-104 -104 0 -108 Q104 -104 92 -20 L98 88 Q0 124 -98 88 Z" fill={cheveux} />}
        <rect x={-28} y={56} width={56} height={56} fill={peau} />
        <circle cx={-88} cy={8} r={19} fill={peau} /><circle cx={88} cy={8} r={19} fill={peau} />
        <circle r={88} fill={peau} />
        {barbe && <path d="M-86 6 Q-80 92 0 94 Q80 92 86 6 Q56 40 0 34 Q-56 40 -86 6" fill={cheveux} />}
        {coiffure !== "chauve" && !bonnet && <path d="M-90 -6 Q-100 -104 0 -106 Q100 -104 90 -6 Q70 -58 0 -58 Q-70 -58 -90 -6" fill={cheveux} />}
        {coiffure === "chignon" && !bonnet && <circle cy={-116} r={34} fill={cheveux} />}
        {bonnet && (<g><path d="M-93 -22 Q-96 -116 0 -118 Q96 -116 93 -22 Z" fill={bonnet} /><rect x={-101} y={-44} width={202} height={38} rx={19} fill={C.creme} /><circle cy={-126} r={25} fill={C.creme} /></g>)}
        {oeil(-1)}{oeil(1)}
        {lunettes && <g fill="none" stroke={C.encre} strokeWidth={7}><circle cx={-34 + rx * 8} cy={-6} r={27} /><circle cx={34 + rx * 8} cy={-6} r={27} /><path d={`M${-7 + rx * 8} -6 h14`} /></g>}
        {(mine === "gene" || mine === "doute") && <g stroke={C.encre} strokeWidth={8} strokeLinecap="round"><path d="M-50 -40 L-24 -48" /><path d="M50 -40 L24 -48" /></g>}
        {mine === "hurle" && <g stroke={C.encre} strokeWidth={8} strokeLinecap="round"><path d="M-52 -38 L-26 -34" /><path d="M52 -38 L26 -34" /></g>}
        <g transform={`translate(${rx * 13} ${42 + ry * 6})`}>{parle > 0.07 ? (<g><ellipse rx={20 + 5 * Math.sin(s * 21)} ry={5 + 19 * parle} fill={C.encre} />{parle > 0.35 && <ellipse cy={3 + 11 * parle} rx={12} ry={7 * parle} fill={C.corail} />}</g>) : bouche}</g>
        <circle cx={-58} cy={26} r={13} fill={C.corail} opacity={0.35} /><circle cx={58} cy={26} r={13} fill={C.corail} opacity={0.35} />
        {sueur > 0 && <path d={`M70 ${-52 + sueur * 46} q 17 26 0 34 q -17 -8 0 -34`} fill={C.ciel} opacity={borne(sueur * 3)} />}
        {tete}
      </g>
      <path d="M-70 -424 Q0 -388 70 -424 L76 -396 Q0 -352 -76 -396 Z" fill={echarpe} />
      <path d="M30 -392 L64 -404 L78 -286 L42 -280 Z" fill={echarpe} />
    </g>
  );
};

/** Des têtes au premier plan. `tourne` de 0 (de dos) à 1 (tout le monde te regarde). */
export const Foule: React.FC<{ y?: number; n?: number; graine?: number; tourne?: number; cible?: number; saute?: number; ton?: string[]; rangees?: number; taille?: number }> = ({
  y = 1560, n = 7, graine = 5, tourne = 0, cible = 540, saute = 0, ton = ["#1B4A42", "#24584F", "#2E675D"], rangees = 2, taille = 92,
}) => {
  const { s } = useTemps();
  return (
    <g>
      {Array.from({ length: rangees }).map((_, k) => (
        <g key={k}>{Array.from({ length: n }).map((_, i) => {
          const g = graine + k * 17, pas = 1080 / (n - 1), r = taille * (0.86 + 0.32 * alea(g, i)) * (1 + 0.14 * k);
          const x = i * pas + (k % 2 ? pas / 2 : 0) + (alea(g + 1, i) - 0.5) * 34;
          const h = saute * Math.abs(Math.sin(s * 7.4 + alea(g + 2, i) * 6)) * 84;
          const yy = y + k * taille * 1.5 + (alea(g + 3, i) - 0.5) * 34 - h + Math.sin(s * 1.6 + i) * 3;
          const t = borne(tourne * 1.5 - alea(g + 4, i) * 0.5), dir = x < cible ? 1 : -1, c = ton[(i + k) % ton.length];
          const dx = melange(-dir * r * 1.5, dir * r * 0.12, E.sortie(t)), id = `f${graine}-${k}-${i}`;
          const bon = alea(g + 5, i), coul = [C.corail, C.jaune, C.ciel, C.creme, C.menthe, C.lilas][Math.floor(alea(g + 6, i) * 6)];
          const sombre = (cc: string) => <g><rect x={-r * 1.05} y={-r * 0.36} width={r * 2.1} height={r * 0.36} rx={r * 0.18} fill={cc} opacity={0.55} /></g>;
          return (
            <g key={i} transform={`translate(${x} ${yy})`}>
              <path d={`M${-r * 1.5} ${r * 2.6} Q${-r * 1.4} ${r * 0.95} 0 ${r * 0.9} Q${r * 1.4} ${r * 0.95} ${r * 1.5} ${r * 2.6} Z`} fill={c} />
              <clipPath id={id}><circle r={r} /></clipPath>
              <circle r={r} fill={c} />
              <g clipPath={`url(#${id})`} opacity={borne(t * 4)}>
                <circle cx={dx} cy={r * 0.12} r={r * 0.86} fill={melangeCouleur(c)} />
                {[-1, 1].map((o) => (<g key={o} transform={`translate(${dx + o * r * 0.32} ${r * 0.08})`}><ellipse rx={r * 0.17} ry={r * 0.2} fill={C.creme} /><circle cx={dir * r * 0.05} cy={-r * 0.03} r={r * 0.085} fill={C.encre} /></g>))}
                <path d={`M${dx - r * 0.13} ${r * 0.5} h${r * 0.26}`} stroke={C.encre} strokeWidth={r * 0.07} strokeLinecap="round" />
              </g>
              {bon > 0.3 ? (<g><path d={`M${-r} ${-r * 0.2} Q${-r} ${-r * 1.24} 0 ${-r * 1.24} Q${r} ${-r * 1.24} ${r} ${-r * 0.2} Z`} fill={c} style={{ filter: "brightness(1.28)" }} />{sombre(coul)}<circle cy={-r * 1.28} r={r * 0.22} fill={coul} opacity={0.6} /></g>)
                : <path d={`M${-r * 1.02} 0 Q${-r * 1.1} ${-r * 1.16} 0 ${-r * 1.14} Q${r * 1.1} ${-r * 1.16} ${r * 1.02} 0 Q${r * 0.6} ${-r * 0.5} 0 ${-r * 0.5} Q${-r * 0.6} ${-r * 0.5} ${-r * 1.02} 0`} fill={C.nuit} />}
              {saute > 0.2 && alea(g + 7, i) > 0.45 && (<g stroke={c} strokeWidth={r * 0.42} strokeLinecap="round"><path d={`M${-r * 1.1} ${r * 1.2} L${-r * 1.5} ${-r * 0.7 - h * 0.5}`} /><path d={`M${r * 1.1} ${r * 1.2} L${r * 1.5} ${-r * 0.7 - h * 0.5}`} /></g>)}
            </g>
          );
        })}</g>
      ))}
    </g>
  );
};
const melangeCouleur = (hex: string) => {
  const n = parseInt(hex.slice(1), 16), m = (v: number) => Math.round(v + (255 - v) * 0.22);
  return `rgb(${m(n >> 16)},${m((n >> 8) & 255)},${m(n & 255)})`;
};
export const apparait = (s: number, a: number, d = 0.4) => E.depasse(prog(s, a, a + d));
