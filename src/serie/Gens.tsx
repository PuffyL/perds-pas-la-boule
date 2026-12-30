import React from "react";
import { C, Tenue, alea, borne } from "../kit";

/* Les personnages de la série. Tous dessinés pour <Perso> : la tête est centrée en 0,0, rayon 88. */

/** Hugo : manteau corail, écharpe jaune, bonnet menthe, montre parfaite. « Tout est normal. » */
export const HUGO: Tenue = { peau: "#F0B58A", manteau: C.corail, echarpe: C.jaune, bonnet: C.menthe, cheveux: "#4A2C1D" };

/** La couleur des sous-titres de chacun. */
export const COULEURS: Record<string, string> = { boule: C.jaune, hugo: "#FF8A70", horloger: C.lilas, nora: C.ciel, passant: C.menthe, passante: C.menthe, vieux: C.menthe };

/* ---------- Coiffures ratées ---------- */
/** Une explosion d'épis. */
export const Explosion: React.FC<{ c?: string; g?: number; n?: number; r?: number }> = ({ c = "#4A2C1D", g = 3, n = 15, r = 176 }) => {
  const p: string[] = [];
  for (let i = 0; i <= n; i++) {
    const a = ((-198 + (216 * i) / n) * Math.PI) / 180, a2 = ((-198 + (216 * (i + 0.5)) / n) * Math.PI) / 180, R = r * (0.72 + 0.42 * alea(g, i));
    p.push(`L${Math.cos(a) * 84} ${Math.sin(a) * 84}`); if (i < n) p.push(`L${Math.cos(a2) * R} ${Math.sin(a2) * R}`);
  }
  return <path d={`M${-80} 26 ${p.join(" ")} L80 26 Z`} fill={c} strokeLinejoin="round" stroke={c} strokeWidth={12} />;
};
/** Couettes-palmiers dans tous les sens, une sur le front. */
export const Palmiers: React.FC<{ c?: string; s?: number }> = ({ c = "#C8752E", s = 0 }) => (
  <g>{[-74, -24, 30, 78].map((a, i) => (
    <g key={a} transform={`rotate(${a}) translate(0 -88) rotate(${Math.sin(s * 3 + i * 2) * 5})`}>
      <path d="M-8 6 Q-10 -40 -46 -66 Q-14 -64 -6 -48 Q-12 -84 -34 -104 Q2 -96 4 -58 Q18 -92 44 -96 Q18 -72 12 -46 Q30 -60 54 -54 Q14 -34 10 6 Z" fill={c} /><rect x={-14} y={-6} width={28} height={16} rx={6} fill={C.corail} />
    </g>))}</g>
);
/** Une moumoute qui a glissé sur l'oreille. */
export const Moumoute: React.FC<{ c?: string; s?: number }> = ({ c = "#6B4423", s = 0 }) => (
  <g transform={`rotate(${47 + Math.sin(s * 2.2) * 2})`}><path d="M-86 -52 Q-96 -128 -20 -134 Q60 -144 88 -92 Q104 -60 84 -34 Q60 -70 20 -64 Q-30 -74 -86 -52 Z" fill={c} /><path d="M-60 -92 Q-20 -118 30 -108 M-40 -76 Q10 -98 62 -80" fill="none" stroke={C.encre} strokeOpacity={0.3} strokeWidth={7} strokeLinecap="round" /></g>
);
/** Des bigoudis d'un seul côté, le reste oublié. */
export const Bigoudis: React.FC = () => (
  <g>{[[-66, -72, -34], [-22, -102, -8], [-96, -26, -62]].map(([x, y, a], i) => (<g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><rect x={-30} y={-19} width={60} height={38} rx={14} fill={["#F48BA8", C.ciel, "#F48BA8"][i]} /><path d="M-14 -19 V19 M2 -19 V19 M18 -19 V19" stroke={C.encre} strokeOpacity={0.35} strokeWidth={5} /></g>))}</g>
);
/** Du rouge à lèvres un peu partout, sauf sur les lèvres. */
export const RougePartout: React.FC = () => (
  <g fill="#D93A55"><path d="M16 52 Q40 40 62 26 Q74 34 58 50 Q40 68 18 66 Z" /><path d="M-52 -2 q10 -8 18 0 q-4 12 -18 0" opacity={0.8} /></g>
);
/** Hugo rasé d'une moitié : barbe d'un côté, mousse sur l'oreille et le nez. */
export const DemiBarbe: React.FC<{ sens?: 1 | -1 }> = ({ sens = 1 }) => (
  <g transform={`scale(${sens} 1)`}>
    <path d="M2 34 Q-14 24 -30 32 Q-60 34 -87 4 Q-84 92 2 96 Q-6 82 4 70 Q-8 60 2 54 Q-20 58 -26 48 Q-14 40 2 44 Z" fill="#4A2C1D" />
    <g fill="#fff"><circle cx={84} cy={24} r={21} /><circle cx={96} cy={4} r={15} /><circle cx={72} cy={42} r={16} /><circle cx={52} cy={62} r={13} /><circle cx={2} cy={16} r={11} /></g>
    <path d="M36 72 l15 -6 M40 66 l8 14" stroke="#D93A55" strokeWidth={6} strokeLinecap="round" />
  </g>
);

const assombrir = (hex: string, k: number) => {
  const lire = (x: string) => { const v = x.length === 4 ? [...x.slice(1)].map((c) => c + c).join("") : x.slice(1); return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16)); };
  const a = lire(hex), b = lire("#150F28"); return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * borne(k))).join(",")})`;
};

/** L'Horloger : très grand, très mince. Sa moustache est une paire d'aiguilles, son nez en est l'axe. (x, y) = entre ses pieds. */
export const Horloger: React.FC<{ x: number; y: number; h?: number; s?: number; /** 1 = une silhouette où seule la moustache brille. */ ombre?: number; heure?: [number, number]; penche?: number; regard?: number; parle?: number }> = ({ x, y, h = 900, s = 0, ombre = 0, heure = [10, 10], penche = 0, regard = 0, parle = 0 }) => {
  const u = h / 900, t = (c: string) => assombrir(c, ombre), peau = (c: string) => assombrir(c, ombre * 0.4), nuit = ombre > 0.4;
  const [hh, mm] = heure, dore = "#F6B73C";
  return (
    <g transform={`translate(${x} ${y}) scale(${u}) rotate(${penche})`}>
      <path d="M-56 0 V-250 H-8 V0 Z M8 0 V-250 H56 V0 Z" fill={t("#241C3C")} /><path d="M-78 4 q4 -30 40 -30 h30 v30 Z M78 4 q-4 -30 -40 -30 h-30 v30 Z" fill={t(C.encre)} />
      {/* manteau long, col haut */}
      <path d="M-92 -606 Q-120 -360 -150 -112 Q-78 -84 0 -92 Q78 -84 150 -112 Q120 -360 92 -606 Q46 -650 0 -650 Q-46 -650 -92 -606 Z" fill={t("#3A2D5E")} />
      <path d="M0 -640 L-26 -92 M0 -640 L26 -92" stroke={t("#241C3C")} strokeWidth={8} /><path d="M-26 -600 L0 -560 L26 -600 L26 -648 H-26 Z" fill={t(C.creme)} />
      {/* bras, gants blancs, chaîne */}
      <path d="M-86 -590 Q-160 -470 -138 -330 M86 -590 Q160 -470 138 -330" fill="none" stroke={t("#33274F")} strokeWidth={50} strokeLinecap="round" />
      <circle cx={-138} cy={-306} r={30} fill={t("#fff")} /><circle cx={138} cy={-306} r={30} fill={t("#fff")} />
      <path d="M-52 -430 Q0 -380 52 -430" fill="none" stroke={dore} strokeWidth={6} opacity={nuit ? 0.6 : 1} /><circle cy={-388} r={20} fill={dore} opacity={nuit ? 0.6 : 1} />
      <path d="M-76 -640 L-104 -726 L-30 -668 Z M76 -640 L104 -726 L30 -668 Z" fill={t("#4A3A78")} />
      {/* tête ronde et pâle : douze grains de beauté tout autour, comme par hasard */}
{[[-104, -806, 42], [-124, -768, 33], [-98, -848, 29], [-116, -734, 24], [104, -806, 42], [124, -768, 33], [98, -848, 29], [116, -734, 24]].map(([a, b, r], i) => <circle key={`h${i}`} cx={a} cy={b} r={r} fill={t("#C9C4DA")} />)}
      <circle cy={-776} r={106} fill={peau("#F3E7D2")} />
      <path d="M58 -864 A106 106 0 0 1 -62 -690 A106 106 0 0 0 106 -776 A106 106 0 0 0 58 -864 Z" fill={C.encre} opacity={0.12} />
      {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={Math.sin((i * Math.PI) / 6) * 88} cy={-776 - Math.cos((i * Math.PI) / 6) * 88} r={i % 3 === 0 ? 6.5 : 4} fill={t("#6B5B52")} opacity={0.75} />)}
      <path d="M-26 -886 Q-4 -930 18 -906 Q32 -886 10 -880" fill="none" stroke={t("#B9B4CC")} strokeWidth={9} strokeLinecap="round" />
      {/* yeux, sourcils, monocle */}
      {[-1, 1].map((c) => (<g key={c} transform={`translate(${c * 38 + regard * 5} -800)`}>
        {nuit && <ellipse rx={30} ry={23} fill="#FFD873" opacity={0.28} />}<ellipse rx={nuit ? 17 : 17} ry={nuit ? 12 : 20} fill={nuit ? "#FFE9A6" : "#fff"} /><circle cx={regard * 5} r={nuit ? 4.5 : 8} fill={C.encre} />
        <path d={c < 0 ? "M-26 -30 L20 -20" : "M26 -30 L-20 -20"} stroke={t("#8E88A8")} strokeWidth={13} strokeLinecap="round" />
      </g>))}
      <circle cx={38 + regard * 5} cy={-800} r={31} fill="none" stroke={dore} strokeWidth={8} /><path d={`M${68 + regard * 5} -792 Q104 -730 84 -640`} fill="none" stroke={dore} strokeWidth={4} />
      {parle > 0.07 ? <ellipse cy={-700} rx={19} ry={4 + 13 * parle} fill={C.encre} /> : <path d="M-16 -702 Q0 -708 16 -702" fill="none" stroke={C.encre} strokeWidth={7} strokeLinecap="round" />}
      {/* la moustache : deux aiguilles, le nez au milieu */}
      <g transform="translate(0 -752)">
        <path d="M-11 0 L-7 -52 L0 -74 L7 -52 L11 0 Z" fill={dore} stroke={C.encre} strokeWidth={6} strokeLinejoin="round" transform={`rotate(${(hh % 12) * 30 + mm / 2 + Math.sin(s * 6.28) * 0.8})`} />
        <path d="M-9 0 L-6 -86 L0 -112 L6 -86 L9 0 Z" fill={dore} stroke={C.encre} strokeWidth={6} strokeLinejoin="round" transform={`rotate(${mm * 6 + Math.sin(s * 6.28) * 1.2})`} />
        <circle r={20} fill={nuit ? dore : C.corail} stroke={C.encre} strokeWidth={7} />
      </g>
    </g>
  );
};
