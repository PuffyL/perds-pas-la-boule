import React, { useMemo } from "react";
import { geoOrthographic, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import terres from "./donnees/terres-110m.json";
import { C, alea, borne } from "./base";

export type Humeur = "neutre" | "sourire" | "rire" | "oh" | "coupable" | "siffle" | "dort" | "clin" | "malin";
export type Peau = "lisse" | "numero" | "terre" | "neige" | "disco" | "petanque" | "bonbon" | "lune";

type Props = {
  x: number; y: number; r: number;
  /** Rotation du décor de la boule, en degrés (le visage reste droit). */
  rot?: number;
  peau?: Peau;
  couleur?: string;
  numero?: number;
  humeur?: Humeur;
  /** Direction du regard, de -1 à 1. */
  regard?: { x: number; y: number };
  /** Écrasement : 0.2 = aplatie, -0.2 = étirée. */
  ecrase?: number;
  /** Position du sol pour l'ombre ; sans valeur, pas d'ombre. */
  sol?: number;
  /** Seconde courante, pour les clignements. */
  s?: number;
  visage?: boolean;
  sueur?: number;
  /** Ouverture de la bouche, de 0 à 1 : T.parle("boule"). */
  parle?: number;
  /** Le petit reflet blanc sur la boule : 1 visible, 0 éteint. */
  eclat?: number;
};

const monde = feature(terres as never, (terres as never as { objects: { land: never } }).objects.land) as never;

const Terre: React.FC<{ r: number; rot: number }> = ({ r, rot }) => {
  const d = useMemo(() => {
    const p = geoOrthographic().scale(r).translate([0, 0]).rotate([-rot, -18, 0]).clipAngle(90).precision(0.5);
    return geoPath(p)(monde) ?? "";
  }, [r, rot]);
  return (<><circle r={r} fill="#3E9FD8" /><path d={d} fill="#57C98B" /></>);
};

const Decor: React.FC<Required<Pick<Props, "peau" | "r" | "rot" | "couleur" | "numero">>> = ({ peau, r, rot, couleur, numero }) => {
  if (peau === "terre") return <Terre r={r} rot={rot} />;
  if (peau === "numero")
    return (
      <g transform={`rotate(${rot})`}>
        <circle r={r} fill={C.creme} />
        <rect x={-r} y={-r * 0.56} width={2 * r} height={r * 1.12} fill={couleur} />
        <g transform={`translate(0 ${-r * 0.74})`}>
          <circle r={r * 0.2} fill={C.creme} stroke={C.encre} strokeWidth={r * 0.02} />
          <text textAnchor="middle" dy={r * 0.1} fontFamily="Bowlby" fontSize={r * 0.27} fill={C.encre}>{numero}</text>
        </g>
      </g>
    );
  if (peau === "petanque")
    return (
      <g transform={`rotate(${rot})`}>
        <circle r={r} fill="#A9B4B8" />
        {[-0.62, -0.38, 0.38, 0.62].map((k) => (
          <ellipse key={k} cx={0} cy={k * r} rx={r * Math.sqrt(1 - k * k)} ry={r * 0.07} fill="none" stroke="#7E8B90" strokeWidth={r * 0.035} />
        ))}
      </g>
    );
  if (peau === "bonbon")
    return (
      <g transform={`rotate(${rot})`}>
        <circle r={r} fill={C.creme} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} transform={`rotate(${i * 60})`} fill={couleur}
            d={`M0 0 Q ${r * 0.55} ${-r * 0.1} ${r * 1.02} ${-r * 0.02} L ${r * 0.9} ${r * 0.5} Q ${r * 0.5} ${r * 0.12} 0 0`} />
        ))}
      </g>
    );
  if (peau === "disco") {
    const n = 9;
    return (
      <g>
        <circle r={r} fill="#8FA6AD" />
        {Array.from({ length: n }).flatMap((_, j) => {
          const y0 = -1 + (2 * j) / n, y1 = -1 + (2 * (j + 1)) / n, w = Math.sqrt(1 - Math.pow((y0 + y1) / 2, 2));
          return Array.from({ length: 12 }).map((_, i) => {
            const a0 = ((i / 12) * 360 + rot * 0.6) % 360, a1 = a0 + 27;
            const x0 = Math.sin(((a0 - 180) * Math.PI) / 360) * w, x1 = Math.sin(((a1 - 180) * Math.PI) / 360) * w;
            const t = alea(i * 7 + j * 13, Math.floor(rot / 9));
            return <rect key={`${i}-${j}`} x={x0 * r} y={y0 * r + 2} width={Math.max(0, (x1 - x0) * r - 3)} height={(2 * r) / n - 4}
              fill={t > 0.86 ? C.creme : t > 0.7 ? couleur : t > 0.4 ? "#C4D4D8" : "#9DB2B8"} />;
          });
        })}
      </g>
    );
  }
  if (peau === "lune")
    return (
      <g transform={`rotate(${rot})`}>
        <circle r={r} fill="#E9DDBF" />
        {[[-0.4, -0.45, 0.2], [0.5, -0.3, 0.13], [0.2, 0.55, 0.24], [-0.55, 0.35, 0.12], [0.7, 0.3, 0.1]].map(([a, b, k], i) => (
          <circle key={i} cx={a * r} cy={b * r} r={k * r} fill="#D3C29B" />
        ))}
      </g>
    );
  if (peau === "neige")
    return (
      <g transform={`rotate(${rot})`}>
        <circle r={r} fill="#F4FBFF" />
        {Array.from({ length: 10 }).map((_, i) => (
          <circle key={i} cx={(alea(3, i) - 0.5) * 1.5 * r} cy={(alea(9, i) - 0.5) * 1.5 * r} r={r * (0.03 + 0.05 * alea(5, i))} fill="#D7E9F2" />
        ))}
      </g>
    );
  return (<g transform={`rotate(${rot})`}><circle r={r} fill={couleur} /></g>);
};

const Visage: React.FC<{ r: number; humeur: Humeur; regard: { x: number; y: number }; s: number; parle?: number; eclat?: number }> = ({ r, humeur, regard, s, parle = 0, eclat = 1 }) => {
  const cligne = s % 3.4 > 3.28 ? 0.08 : 1;
  const ferme = humeur === "dort" ? 0.12 : cligne;
  const rx = borne(regard.x, -1, 1), ry = borne(regard.y, -1, 1);
  const dx = rx * r * 0.1, dy = ry * r * 0.08;
  const oeil = (cote: -1 | 1) => {
    const clin = humeur === "clin" && cote === 1;
    const k = clin ? 0.1 : humeur === "coupable" ? ferme * 0.86 : humeur === "malin" ? ferme * 0.62 : humeur === "rire" ? 0.2 : ferme;
    return (
      <g transform={`translate(${cote * r * 0.29 + dx} ${-r * 0.12 + dy})`}>
        <ellipse rx={r * 0.215} ry={r * 0.27 * k} fill="#fff" />
        {k > 0.3 && <ellipse cx={rx * r * 0.09} cy={ry * r * 0.11 * k} rx={r * 0.105} ry={r * 0.125 * Math.min(1, k + 0.12)} fill={C.encre} />}
        {k > 0.3 && <circle cx={rx * r * 0.09 + r * 0.04} cy={ry * r * 0.11 * k - r * 0.05} r={r * 0.034} fill="#fff" opacity={eclat} />}
        {k <= 0.3 && <path d={`M${-r * 0.2} 0 Q 0 ${(humeur === "dort" ? 1 : -1) * r * 0.13} ${r * 0.2} 0`} fill="none" stroke={C.encre} strokeWidth={r * 0.06} strokeLinecap="round" />}
      </g>
    );
  };
  const sourcil = (cote: -1 | 1) => {
    const a = humeur === "coupable" ? cote * 20 : humeur === "malin" ? -cote * 14 : humeur === "oh" ? cote * 6 : 0;
    const h = humeur === "oh" ? -0.56 : humeur === "coupable" ? -0.5 : -0.46;
    if (["neutre", "sourire", "dort", "rire", "siffle"].includes(humeur)) return null;
    return <rect x={-r * 0.17} y={-r * 0.035} width={r * 0.34} height={r * 0.075} rx={r * 0.04} fill={C.encre}
      transform={`translate(${cote * r * 0.3 + dx} ${h * r + dy}) rotate(${a})`} />;
  };
  const by = r * 0.36 + dy * 0.7, bx = dx;
  const trait = { fill: "none", stroke: C.encre, strokeWidth: r * 0.065, strokeLinecap: "round" as const };
  const bouche = {
    neutre: <path d={`M${-r * 0.13} 0 L ${r * 0.13} 0`} {...trait} />,
    sourire: <path d={`M${-r * 0.2} ${-r * 0.03} Q 0 ${r * 0.18} ${r * 0.2} ${-r * 0.03}`} {...trait} />,
    clin: <path d={`M${-r * 0.2} ${-r * 0.02} Q ${r * 0.02} ${r * 0.2} ${r * 0.22} ${-r * 0.06}`} {...trait} />,
    malin: <path d={`M${-r * 0.16} ${r * 0.03} Q ${r * 0.06} ${r * 0.1} ${r * 0.22} ${-r * 0.07}`} {...trait} />,
    rire: <path d={`M${-r * 0.24} ${-r * 0.05} Q 0 ${-r * 0.0} ${r * 0.24} ${-r * 0.05} Q ${r * 0.18} ${r * 0.24} 0 ${r * 0.24} Q ${-r * 0.18} ${r * 0.24} ${-r * 0.24} ${-r * 0.05}`} fill={C.encre} />,
    oh: <ellipse rx={r * 0.1} ry={r * 0.13} fill={C.encre} />,
    siffle: <ellipse rx={r * 0.06} ry={r * 0.065} cx={r * 0.05} fill={C.encre} />,
    coupable: <path d={`M${-r * 0.2} ${r * 0.02} Q ${-r * 0.1} ${-r * 0.08} 0 ${r * 0.02} Q ${r * 0.1} ${r * 0.1} ${r * 0.2} 0`} {...trait} />,
    dort: <ellipse rx={r * 0.075} ry={r * 0.06 + r * 0.03 * Math.sin(s * 3)} fill={C.encre} />,
  }[humeur];
  // une bouche ouverte, qui s'élargit et s'arrondit avec la voix
  const k = borne(parle), ouverte = (
    <g><ellipse rx={r * (0.15 + 0.05 * Math.sin(s * 21))} ry={r * (0.045 + 0.15 * k)} cy={r * 0.04 * k} fill={C.encre} />
      {k > 0.35 && <ellipse rx={r * 0.09} ry={r * 0.055 * k} cy={r * (0.03 + 0.13 * k)} fill={C.corail} />}</g>);
  return (<g>{oeil(-1)}{oeil(1)}{sourcil(-1)}{sourcil(1)}<g transform={`translate(${bx} ${by})`}>{k > 0.07 ? ouverte : bouche}</g></g>);
};

/** La mascotte. Dessinée en SVG : à placer dans un <Scene>. */
export const Boule: React.FC<Props> = ({
  x, y, r, rot = 0, peau = "numero", couleur = C.jaune, numero = 1, humeur = "neutre",
  regard = { x: 0, y: 0 }, ecrase = 0, sol, s = 0, visage = true, sueur = 0, parle = 0, eclat = 1,
}) => {
  const sx = 1 + ecrase, sy = 1 - ecrase;
  const id = `b${Math.round(x)}-${Math.round(y)}-${Math.round(r)}-${peau}`;
  const haut = sol === undefined ? 0 : borne((sol - (y + r)) / 600);
  return (
    <g>
      {sol !== undefined && (
        <ellipse cx={x} cy={sol + 4} rx={r * (0.92 - 0.45 * haut) * sx} ry={r * 0.13 * (1 - 0.5 * haut)} fill={C.encre} opacity={0.42 * (1 - 0.7 * haut)} />
      )}
      <g transform={`translate(${x} ${y + r * ecrase}) scale(${sx} ${sy})`}>
        <clipPath id={id}><circle r={r} /></clipPath>
        <g clipPath={`url(#${id})`}>
          <Decor peau={peau} r={r} rot={rot} couleur={couleur} numero={numero} />
          <path d={`M ${r * 0.62} ${-r * 0.9} A ${r * 1.12} ${r * 1.12} 0 0 1 ${-r * 0.75} ${r * 0.78} L ${-r} ${r * 1.2} L ${r * 1.3} ${r * 1.2} L ${r * 1.3} ${-r} Z`} fill={C.encre} opacity={0.17} />
          <ellipse cx={-r * 0.42} cy={-r * 0.62} rx={r * 0.24} ry={r * 0.12} transform={`rotate(-38 ${-r * 0.42} ${-r * 0.62})`} fill="#fff" opacity={0.55 * eclat} />
        </g>
        {visage && <Visage r={r} humeur={humeur} regard={regard} s={s} parle={parle} eclat={eclat} />}
        {sueur > 0 && (
          <g opacity={borne(sueur * 2)}>
            <path d={`M${r * 0.72} ${-r * 0.62 + sueur * r * 0.5} q ${r * 0.13} ${r * 0.2} 0 ${r * 0.26} q ${-r * 0.13} ${-r * 0.06} 0 ${-r * 0.26}`} fill={C.ciel} />
          </g>
        )}
      </g>
    </g>
  );
};
