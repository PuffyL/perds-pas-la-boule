import React from "react";
import { AbsoluteFill } from "remotion";
import { C, E, H, L, alea, borne, entre, melange, pop, prog, useTemps } from "./base";

/** Toile SVG plein cadre. Tout ce qui est dessiné (boule, personnages, objets) va dedans. */
export const Scene: React.FC<{ children: React.ReactNode; camera?: { x?: number; y?: number; z?: number; rot?: number }; style?: React.CSSProperties }> = ({ children, camera = {}, style }) => {
  const { x = L / 2, y = H / 2, z = 1, rot = 0 } = camera;
  return (
    <svg viewBox={`0 0 ${L} ${H}`} width={L} height={H} style={{ position: "absolute", inset: 0, overflow: "visible", ...style }}>
      <g transform={`translate(${L / 2} ${H / 2}) rotate(${rot}) scale(${z}) translate(${-x} ${-y})`}>{children}</g>
    </svg>
  );
};

/** Fond « feutre » : aplat, halo doux et grain de tissu. */
export const Fond: React.FC<{ couleur?: string; halo?: string; hx?: number; hy?: number }> = ({ couleur = C.feutre, halo = C.feutre2, hx = 50, hy = 42 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 60% at ${hx}% ${hy}%, ${halo} 0%, ${couleur} 72%)` }}>
    <svg width={L} height={H} style={{ position: "absolute", opacity: 0.1 }}>
      <defs><pattern id="trame" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><circle cx="3" cy="3" r="1.7" fill={C.creme} /></pattern></defs>
      <rect width={L} height={H} fill="url(#trame)" />
    </svg>
  </AbsoluteFill>
);

type Passage = "coupe" | "droite" | "gauche" | "haut" | "bas" | "zoom" | "iris";
/** Un plan, visible de `a` à `b`. `entree` et `sortie` : d'où il arrive, vers où il part. */
export const Plan: React.FC<{ a: number; b: number; entree?: Passage; sortie?: Passage; duree?: number; children: React.ReactNode }> = ({ a, b, entree = "coupe", sortie = "coupe", duree = 0.42, children }) => {
  const { s } = useTemps();
  const da = entree === "coupe" ? 0 : duree, db = sortie === "coupe" ? 0 : duree;
  if (s < a - 0.001 || s >= b + db - 0.001) return null;
  const pa = da ? E.douce(prog(s, a, a + da)) : 1, pb = db ? E.douce(prog(s, b, b + db)) : 0;
  let x = 0, y = 0, z = 1, clip: string | undefined;
  if (entree === "droite") x += (1 - pa) * L; if (entree === "gauche") x -= (1 - pa) * L;
  if (entree === "bas") y += (1 - pa) * H; if (entree === "haut") y -= (1 - pa) * H;
  if (entree === "zoom") z *= melange(1.5, 1, pa);
  if (entree === "iris") clip = `circle(${pa * 76}% at 50% 46%)`;
  if (sortie === "droite") x += pb * L; if (sortie === "gauche") x -= pb * L;
  if (sortie === "bas") y += pb * H; if (sortie === "haut") y -= pb * H;
  if (sortie === "zoom") z *= melange(1, 0.7, pb);
  const op = entree === "zoom" && pa < 1 ? borne(pa * 4) : 1;
  return <AbsoluteFill style={{ transform: `translate(${x}px, ${y}px) scale(${z})`, clipPath: clip, opacity: op, overflow: "hidden" }}>{children}</AbsoluteFill>;
};

/* ---------- Particules ---------- */
const PALETTE = [C.jaune, C.corail, C.ciel, C.menthe, C.creme, C.lilas];
/** Confettis lancés à la seconde `a`. Avec `gel`, ils se figent puis tombent comme des pierres à `chute`. */
export const Confettis: React.FC<{ a: number; x?: number; y?: number; n?: number; force?: number; graine?: number; gel?: number; chute?: number; ouverture?: number }> = ({ a, x = L / 2, y = 900, n = 90, force = 1500, graine = 1, gel = 1e9, chute = 1e9, ouverture = 1.5 }) => {
  const { s } = useTemps();
  if (s < a) return null;
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const t = Math.min(s, gel) - a;
        const ang = -Math.PI / 2 + (alea(graine, i) - 0.5) * ouverture, v = force * (0.45 + 0.75 * alea(graine + 1, i));
        const fr = (1 - Math.exp(-2.2 * t)) / 2.2;
        const px = x + Math.cos(ang) * v * fr, tf = Math.max(0, s - chute - 0.12 * alea(graine + 6, i));
        const py = y + Math.sin(ang) * v * fr + 330 * t * t * 0.75 + 2600 * tf * tf;
        if (py > H + 60) return null;
        const rot = (Math.min(s, gel) - a) * (300 + 500 * alea(graine + 2, i)) + i * 40;
        const w = 16 + 16 * alea(graine + 3, i);
        return <rect key={i} x={-w / 2} y={-w * 0.32} width={w} height={w * 0.64} rx={3} fill={PALETTE[i % PALETTE.length]} transform={`translate(${px} ${py}) rotate(${rot}) scale(1 ${Math.cos(rot * 0.045)})`} />;
      })}
    </g>
  );
};

/** Bouquet de feu d'artifice. */
export const Feu: React.FC<{ a: number; x: number; y: number; r?: number; couleur?: string; n?: number }> = ({ a, x, y, r = 210, couleur = C.jaune, n = 14 }) => {
  const { s } = useTemps();
  const t = s - a;
  if (t < 0 || t > 1.25) return null;
  const p = E.sortie(borne(t / 0.6)), fin = borne((t - 0.45) / 0.8);
  return (
    <g transform={`translate(${x} ${y + 60 * t * t})`} opacity={1 - fin}>
      {t < 0.09 && <circle r={r * 0.35} fill={C.creme} opacity={0.85} />}
      {Array.from({ length: n }).map((_, i) => {
        const an = (i / n) * Math.PI * 2, r1 = r * p, r0 = r * E.sortie(borne((t - 0.12) / 0.7)) * 0.92;
        return (<g key={i}>
          <line x1={Math.cos(an) * r0} y1={Math.sin(an) * r0} x2={Math.cos(an) * r1} y2={Math.sin(an) * r1} stroke={i % 2 ? couleur : C.creme} strokeWidth={11} strokeLinecap="round" />
          <circle cx={Math.cos(an + 0.22) * r1 * 0.62} cy={Math.sin(an + 0.22) * r1 * 0.62} r={7 * (1 - fin)} fill={couleur} />
        </g>);
      })}
    </g>
  );
};

export const Neige: React.FC<{ n?: number; graine?: number; vitesse?: number }> = ({ n = 60, graine = 4, vitesse = 1 }) => {
  const { s } = useTemps();
  return (<g>{Array.from({ length: n }).map((_, i) => {
    const v = (70 + 110 * alea(graine, i)) * vitesse, y = (alea(graine + 1, i) * (H + 80) + s * v) % (H + 80) - 40;
    const x = alea(graine + 2, i) * L + Math.sin(s * (0.6 + alea(graine + 3, i)) + i) * 34;
    return <circle key={i} cx={x} cy={y} r={3 + 6 * alea(graine + 4, i)} fill={C.creme} opacity={0.35 + 0.45 * alea(graine + 5, i)} />;
  })}</g>);
};

export const Etoiles: React.FC<{ n?: number; graine?: number; bas?: number }> = ({ n = 70, graine = 8, bas = H }) => {
  const { s } = useTemps();
  return (<g>{Array.from({ length: n }).map((_, i) => (
    <circle key={i} cx={alea(graine, i) * L} cy={alea(graine + 1, i) * bas} r={2 + 4 * alea(graine + 2, i)} fill={C.creme} opacity={0.25 + 0.6 * Math.abs(Math.sin(s * (0.8 + alea(graine + 3, i)) + i))} />
  ))}</g>);
};

/** Rayons qui tournent derrière une révélation. */
export const Rayons: React.FC<{ x?: number; y?: number; couleur?: string; n?: number; opacite?: number; vitesse?: number }> = ({ x = L / 2, y = 800, couleur = C.feutre3, n = 12, opacite = 1, vitesse = 12 }) => {
  const { s } = useTemps();
  return (<g transform={`translate(${x} ${y}) rotate(${s * vitesse})`} opacity={opacite}>{Array.from({ length: n }).map((_, i) => {
    const a = (i / n) * Math.PI * 2, d = Math.PI / n / 1.05, R = 2000;
    return <path key={i} d={`M0 0 L ${Math.cos(a - d / 1) * R} ${Math.sin(a - d / 1) * R} L ${Math.cos(a) * R} ${Math.sin(a) * R} Z`} fill={couleur} />;
  })}</g>);
};

/* ---------- Afficheur à segments ---------- */
const SEG: Record<string, string> = { "0": "abcdef", "1": "bc", "2": "abged", "3": "abgcd", "4": "fgbc", "5": "afgcd", "6": "afgedc", "7": "abc", "8": "abcdefg", "9": "abcdfg", "-": "g", " ": "" };
const Chiffre: React.FC<{ c: string; h: number; on: string; off: string }> = ({ c, h, on, off }) => {
  const w = h * 0.54, e = h * 0.125, k = e * 0.16;
  const hz = (x: number, y: number) => `M${x + e / 2 + k} ${y} l${e / 2} ${-e / 2} h${w - 2 * e - 2 * k} l${e / 2} ${e / 2} l${-e / 2} ${e / 2} h${-(w - 2 * e - 2 * k)} Z`;
  const vt = (x: number, y: number) => `M${x} ${y + e / 2 + k} l${e / 2} ${e / 2} v${h / 2 - 1.5 * e - 2 * k} l${-e / 2} ${e / 2} l${-e / 2} ${-e / 2} v${-(h / 2 - 1.5 * e - 2 * k)} Z`;
  const p: Record<string, string> = { a: hz(0, e / 2), g: hz(0, h / 2), d: hz(0, h - e / 2), f: vt(e / 2, e / 2 - k), b: vt(w - e / 2, e / 2 - k), e: vt(e / 2, h / 2 - k), c: vt(w - e / 2, h / 2 - k) };
  return <g>{Object.entries(p).map(([s, d]) => <path key={s} d={d} fill={(SEG[c] ?? "").includes(s) ? on : off} />)}</g>;
};
/** Grand afficheur lumineux : <Afficheur txt="23:59:60" ... />, centré en x,y. */
export const Afficheur: React.FC<{ txt: string; x: number; y: number; h?: number; on?: string; fond?: string; off?: string; accentDes?: number; accent?: string; cadre?: boolean }> = ({ txt, x, y, h = 130, on = C.jaune, fond = C.encre, off = "#1B2F2A", accentDes, accent = C.corail, cadre = true }) => {
  const w = h * 0.54, g = h * 0.16, dp = h * 0.2;
  const larg = [...txt].reduce((a, c) => a + (c === ":" ? dp : w) + g, -g);
  let cx = -larg / 2;
  return (
    <g transform={`translate(${x} ${y})`}>
      {cadre && <rect x={-larg / 2 - h * 0.34} y={-h * 0.78} width={larg + h * 0.68} height={h * 1.56} rx={h * 0.2} fill={fond} stroke={C.creme} strokeWidth={h * 0.055} />}
      <g transform={`translate(0 ${-h / 2})`}>
        {[...txt].map((c, i) => {
          const x0 = cx; cx += (c === ":" ? dp : w) + g;
          const col = accentDes !== undefined && i >= accentDes ? accent : on;
          return (<g key={i} transform={`translate(${x0} 0)`}>
            {c === ":" ? (<><circle cx={dp / 2} cy={h * 0.32} r={h * 0.065} fill={col} /><circle cx={dp / 2} cy={h * 0.68} r={h * 0.065} fill={col} /></>) : <Chiffre c={c} h={h} on={col} off={off} />}
          </g>);
        })}
      </g>
    </g>
  );
};

/** Coche ou croix qui se dessine. */
export const Coche: React.FC<{ a: number; x: number; y: number; r?: number; ok?: boolean }> = ({ a, x, y, r = 70, ok = true }) => {
  const { s } = useTemps();
  if (s < a) return null;
  const p = pop(s, a, 0.35), t = entre(s, a + 0.08, a + 0.28, 1, 0, E.sortie);
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <circle r={r} fill={ok ? C.menthe : C.corail} stroke={C.encre} strokeWidth={r * 0.1} />
      <path d={ok ? `M${-r * 0.42} ${r * 0.02} L ${-r * 0.1} ${r * 0.34} L ${r * 0.46} ${-r * 0.34}` : `M${-r * 0.34} ${-r * 0.34} L ${r * 0.34} ${r * 0.34} M${r * 0.34} ${-r * 0.34} L ${-r * 0.34} ${r * 0.34}`} fill="none" stroke={C.encre} strokeWidth={r * 0.22} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={t} />
    </g>
  );
};
