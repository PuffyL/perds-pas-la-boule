import React from "react";
import { E, L, P, Pose, alea, borne, perso, pop, prog, ton } from "../../../src/commun";

/* Carton Quiz : un plateau de télé dessiné comme un terrain. Bleu roi, lignes blanches, jaune du carton, rouge de la veste. */
export const Q = { bleu: "#1F45C4", vif: "#2B57E0", nuit: "#12277F", jaune: "#FFCF33", rouge: "#E8402F", vert: "#29B36B", blanc: "#FFFFFF", craie: "#B7C3F0", noir: "#0A0E1C" };
/** Couleur des sous-titres de chaque personnage : <Karaoke roles={ROLES} />. */
export const ROLES = { marco: "#FF7A66", lison: Q.jaune, come: "#9DB8FF", monique: "#D9DEEE", colette: "#FFB8D0" };

/* ---------- les personnages ---------- */
const Micro = <g fill="none"><path d="M-128 -10 C-136 -214 136 -214 128 -10" stroke={Q.noir} strokeWidth={17} /><rect x={-158} y={-46} width={44} height={84} rx={20} fill={Q.noir} /><path d="M-138 30 Q-134 104 -76 110" stroke={Q.noir} strokeWidth={11} /><ellipse cx={-66} cy={110} rx={22} ry={16} fill={Q.noir} /></g>;
export const Marco = perso({ peau: "#F5B487", habit: Q.rouge, tenue: "costume", detail: Q.noir, bas: "#1B2036", cheveux: "plaque", chev: "#FFFFFF", sourcils: "#8D97AE", rides: true, surTete: Micro, surCorps: <path d="M96 -560 V-496" stroke="#C3202A" strokeWidth={13} strokeLinecap="round" /> });
export const Lison = perso({ peau: "#EDB48E", habit: "#3A4A78", tenue: "survet", detail: "#E9EDFA", bas: "#2C3860", chaussures: "#F4F6FF", cheveux: "queue", chev: "#6B3A22", iris: "#5A7A3C",
  surCorps: <g><path d="M-100 -628 L-46 -640 Q0 -560 46 -640 L100 -628 L122 -318 Q0 -296 -122 -318 Z" fill={Q.jaune} /><path d="M4 -576 Q26 -590 46 -640 L100 -628 L122 -318 Q60 -304 4 -304 Z" fill="#000" opacity={0.12} /></g> });
export const Come = perso({ peau: "#C98E68", habit: "#1B2350", tenue: "costume", dessous: "#DCE4FF", detail: "#6F86D8", bas: "#161C40", cheveux: "ras", chev: "#17121A", lunettes: "#E3C25A", carrure: 0.9 });
/** La régie : on ne voit que les mains de Monique, et sa cassette. */
export const Regie: React.FC<{ s: number; cassette?: boolean; y?: number }> = ({ s, cassette = true, y = 1180 }) => (
  <g><rect x={-900} y={-900} width={2900} height={3800} fill="#0C1546" />{Array.from({ length: 12 }).map((_, i) => <g key={i} transform={`translate(${100 + (i % 4) * 230} ${330 + Math.floor(i / 4) * 190})`}><rect width={200} height={150} rx={12} fill={i === Math.floor(s * 1.5) % 12 ? Q.vif : "#1A2C86"} /><path d="M20 118 H180" stroke={Q.craie} strokeWidth={4} opacity={0.4} /></g>)}
    <rect x={-100} y={y} width={1280} height={900} fill="#1B2350" /><rect x={-100} y={y} width={1280} height={18} fill={Q.craie} opacity={0.4} />{Array.from({ length: 20 }).map((_, i) => <circle key={i} cx={90 + (i % 10) * 100} cy={y + 110 + Math.floor(i / 10) * 74} r={20} fill={[Q.jaune, Q.rouge, Q.craie, Q.vert][Math.floor(alea(3, i) * 4)]} opacity={Math.floor(s * 3 + i) % 5 ? 0.35 : 1} />)}
    {cassette && <Cassette x={540} y={y + 330} />}{[-1, 1].map((k) => <g key={k} transform={`translate(${540 + k * 270} ${y + 340 + Math.sin(s * 4 + k) * 8}) scale(${k} 1)`}><path d="M40 10 L330 330" stroke="#4A5170" strokeWidth={120} strokeLinecap="round" /><circle r={70} fill="#E9B892" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-30 ${-42 + i * 28} L-104 ${-52 + i * 30}`} stroke="#E9B892" strokeWidth={28} strokeLinecap="round" />)}</g>)}</g>
);
export const Cassette: React.FC<{ x: number; y: number; z?: number; txt?: string }> = ({ x, y, z = 1, txt = "" }) => (
  <g transform={`translate(${x} ${y}) scale(${z})`}><rect x={-170} y={-105} width={340} height={210} rx={18} fill={Q.noir} /><rect x={-140} y={-82} width={280} height={76} rx={8} fill="#F6F1DF" /><path d="M-120 -44 H120" stroke={Q.rouge} strokeWidth={6} /><text y={-52} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={34} fill={Q.noir}>{txt}</text>{[-66, 66].map((k) => <circle key={k} cx={k} cy={44} r={34} fill="#2A3152" stroke="#F6F1DF" strokeWidth={8} />)}</g>
);

/* ---------- le plateau ---------- */
/** Le fond : le grand chronomètre et le terrain. `tour` de 0 à 1 allume ses graduations, `sol` : hauteur de la ligne de fond. */
export const Plateau: React.FC<{ s: number; tour?: number; sol?: number; teinte?: string }> = ({ s, tour = 1, sol = 1330, teinte = Q.bleu }) => {
  const id = "pl" + teinte.slice(1);
  return (
    <g><defs><radialGradient id={id} cx="50%" cy="38%" r="60%"><stop offset="0" stopColor={ton(teinte, 1.16)} /><stop offset="1" stopColor={Q.nuit} /></radialGradient></defs><rect x={-900} y={-900} width={2900} height={3800} fill={`url(#${id})`} />
      {Array.from({ length: 60 }).map((_, i) => { const g = i % 5 === 0, on = i / 60 < tour, a = i * 6; return <rect key={i} x={-7} y={-640} width={14} height={g ? 86 : 44} rx={7} fill={on ? (i === 0 ? Q.jaune : Q.craie) : "#2340A8"} opacity={on ? (g ? 0.75 : 0.35) : 0.5} transform={`translate(540 760) rotate(${a})`} />; })}
      <path d={`M-900 ${sol} H2000 V2900 H-900 Z`} fill="#1A3AAA" /><path d={`M-900 ${sol} H2000`} stroke={Q.blanc} strokeWidth={9} /><path d={`M540 ${sol} V2900`} stroke={Q.blanc} strokeWidth={9} opacity={0.6} /><ellipse cx={540} cy={sol + 300} rx={430} ry={130} fill="none" stroke={Q.blanc} strokeWidth={9} opacity={0.75} /><path d={`M130 ${sol} L-420 2900 M950 ${sol} L1500 2900`} stroke={Q.blanc} strokeWidth={9} opacity={0.6} />
      {[180, 900].map((x, i) => <path key={i} d={`M${x} -60 L${x - 210 + Math.sin(s * 0.8 + i) * 60} ${sol + 200} H${x + 210 + Math.sin(s * 0.8 + i) * 60} Z`} fill="#fff" opacity={0.055} />)}
    </g>
  );
};
/** L'escalier de quatorze marches, vu de face. `marche` : l'étage atteint. `bache` : la bâche cadenassée, tout en haut. */
export const Escalier: React.FC<{ s: number; marche?: number; y?: number; z?: number; bache?: boolean }> = ({ s, marche = 0, y = 1560, z = 1, bache = true }) => (
  <g transform={`translate(540 ${y}) scale(${z})`}>
    {Array.from({ length: 14 }).map((_, i) => { const k = 13 - i, w = 860 - k * 40, yy = -k * 66, on = k < marche, vif = k === marche - 1; return <g key={k}><rect x={-w / 2} y={yy - 66} width={w} height={74} rx={6} fill={vif ? Q.jaune : on ? "#F3F6FF" : "#2C4FD0"} opacity={vif ? 0.85 + 0.15 * Math.sin(s * 9) : 1} /><rect x={-w / 2} y={yy - 14} width={w} height={22} fill="#000" opacity={0.2} /><text y={yy - 18} textAnchor="middle" fontFamily="Anton" fontSize={40} fill={on ? Q.nuit : "#7F98F0"}>{k < 13 ? k + 1 : ""}</text></g>; })}
    {bache && <g transform="translate(0 -924)"><path d="M-190 0 L-150 -220 Q0 -276 150 -220 L190 0 Q140 -22 96 0 Q48 -22 0 0 Q-48 -22 -96 0 Q-140 -22 -190 0 Z" fill="#8F9BC4" /><path d="M10 -248 Q100 -246 150 -220 L190 0 Q140 -22 96 0 Q48 -22 10 0 Z" fill="#000" opacity={0.14} /><rect x={-40} y={-120} width={80} height={66} rx={10} fill={Q.jaune} /><path d="M-24 -120 V-146 Q0 -176 24 -146 V-120" stroke={Q.jaune} strokeWidth={13} fill="none" /><circle cy={-92} r={9} fill={Q.noir} /></g>}
  </g>
);
/** Le bureau de Marco, et son cadre posé face contre table. */
export const Bureau: React.FC<{ x: number; y: number; z?: number }> = ({ x, y, z = 1 }) => <g transform={`translate(${x} ${y}) scale(${z})`}><path d="M-270 -300 H270 L230 0 H-230 Z" fill={Q.blanc} /><path d="M10 -300 H270 L230 0 H10 Z" fill="#000" opacity={0.12} /><rect x={-300} y={-330} width={600} height={42} rx={14} fill={Q.jaune} /><rect x={110} y={-348} width={130} height={20} rx={5} fill="#7A4A2A" /></g>;
/** Le banc de touche, avec la place du spectateur. */
export const Banc: React.FC<{ x: number; y: number; z?: number; s: number }> = ({ x, y, z = 1, s }) => <g transform={`translate(${x} ${y}) scale(${z})`}><path d="M-330 0 V-330 Q-330 -400 -260 -400 H260 Q330 -400 330 -330 V0" fill="#fff" opacity={0.14} /><rect x={-310} y={-150} width={620} height={36} rx={12} fill={Q.blanc} />{[-240, 240].map((k) => <rect key={k} x={k - 12} y={-120} width={24} height={120} fill={Q.craie} />)}<g opacity={0.75 + 0.25 * Math.sin(s * 6)}><rect x={-70} y={-280} width={140} height={86} rx={16} fill={Q.jaune} /><text y={-216} textAnchor="middle" fontFamily="Anton" fontSize={64} fill={Q.noir}>TOI</text></g></g>;
/** Un carton : `c` jaune ou rouge, `txt` dessus. Se tient dans la main avec objetD. */
export const Carton: React.FC<{ x?: number; y?: number; z?: number; rot?: number; c?: string; txt?: string }> = ({ x = 0, y = 0, z = 1, rot = 8, c = Q.jaune, txt = "?" }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`}><rect x={-86} y={-236} width={172} height={230} rx={22} fill={c} /><text y={-64} textAnchor="middle" fontFamily="Anton" fontSize={170} fill={Q.noir}>{txt}</text></g>;

/* ---------- le jeu ---------- */
/** La question et ses trois réponses. `t` : [question, réponse A, B, C] en secondes. `revele` : l'instant où la bonne s'allume. `choisie` : [laquelle, quand]. */
export const Question: React.FC<{ s: number; q: string; choix: [string, string, string]; bonne: number; t: [number, number, number, number]; revele?: number; choisie?: [number, number]; fin?: number; y?: number; etage?: number }> = ({ s, q, choix, bonne, t, revele = 1e9, choisie, fin = 1e9, y = 232, etage }) => {
  if (s < t[0] || s > fin + 0.2) return null;
  const p = pop(s, t[0], 0.4), o = E.entree(prog(s, fin, fin + 0.2)), lignes = q.length > 34 ? 2 : 1;
  return (
    <div style={{ position: "absolute", left: 60, width: L - 120, top: y - (1 - p) * 700 - o * 1300, fontFamily: "Rubik", fontWeight: 800 }}>
      <div style={{ background: "#fff", color: Q.noir, borderRadius: 30, padding: "30px 36px 32px", fontSize: Math.min(68, (850 * lignes) / (q.length * 0.54)), lineHeight: 1.12, textAlign: "center", boxShadow: "0 14px 0 rgba(10,14,28,.28)" }}>{etage !== undefined && <div style={{ fontFamily: "Anton", fontWeight: 400, fontSize: 40, color: Q.rouge, letterSpacing: "0.04em", marginBottom: 6 }}>ÉTAGE {etage}</div>}{q.replace(/ ([?!:])/g, "\u00a0$1")}</div>
      {choix.map((c, i) => {
        const e = pop(s, t[i + 1], 0.34), juste = s >= revele && i === bonne, prise = choisie && s >= choisie[1] && choisie[0] === i, faux = s >= revele && prise && !juste, k = juste ? 1 + 0.06 * Math.pow(1 - prog(s, revele, revele + 0.3), 2) : 1;
        return <div key={i} style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 24, background: juste ? Q.vert : faux ? Q.rouge : prise ? Q.jaune : Q.nuit, color: prise && !juste && !faux ? Q.noir : "#fff", borderRadius: 26, padding: "16px 24px", fontSize: Math.min(60, 700 / (c.length * 0.56)), lineHeight: 1.1, opacity: borne((s - t[i + 1]) * 12) * (s >= revele && !juste && !faux ? 0.45 : 1), transform: `translateX(${(1 - e) * (i % 2 ? 260 : -260)}px) scale(${k})`, boxShadow: "0 10px 0 rgba(10,14,28,.28)" }}>
          <span style={{ fontFamily: "Anton", fontWeight: 400, background: Q.jaune, color: Q.noir, borderRadius: 16, width: 78, height: 78, lineHeight: "78px", textAlign: "center", fontSize: 52, flex: "none" }}>{"ABC"[i]}</span><span>{c}</span></div>;
      })}
    </div>
  );
};
/** Cinq secondes : le chronomètre du plateau, en grand. `t` : secondes écoulées, de 0 à 5. */
export const Chrono: React.FC<{ t: number; x?: number; y?: number; z?: number }> = ({ t, x = 540, y = 1290, z = 1 }) => {
  if (t < 0 || t >= 5.02) return null;
  const n = Math.max(1, 5 - Math.floor(t)), k = 1 + 0.45 * Math.pow(1 - borne((t % 1) / 0.2), 3), c = n <= 2 ? Q.rouge : Q.jaune;
  return <g transform={`translate(${x} ${y}) scale(${z})`}><rect x={-26} y={-196} width={52} height={50} rx={10} fill={Q.blanc} /><circle r={158} fill={Q.blanc} /><circle r={132} fill={Q.noir} /><circle r={116} fill="none" stroke={c} strokeWidth={18} strokeDasharray={`${728.8 * (1 - t / 5)} 800`} transform="rotate(-90)" /><text y={64} textAnchor="middle" fontFamily="Anton" fontSize={176} fill={c} transform={`scale(${k})`}>{n}</text></g>;
};
/** Une scène de sport en silhouettes neutres, sans maillot reconnaissable (le joker « la Vidéo »). */
export const Silhouette: React.FC<{ x: number; y: number; z?: number; s: number; c?: string; pose?: "court" | "saute" | "leve" }> = ({ x, y, z = 1, s, c = Q.noir, pose = "court" }) => {
  const a = Math.sin(s * 9), J: [P, P][] = pose === "leve" ? [[[-40, 0], [-20, -90]], [[40, 0], [20, -90]]] : pose === "saute" ? [[[-90, -50], [-50, -120]], [[70, -30], [60, -120]]] : [[[-70 * a, -10 - 40 * Math.max(0, a)], [30 * a, -100]], [[70 * a, -10 - 40 * Math.max(0, -a)], [-30 * a, -100]]];
  const B: [P, P][] = pose === "leve" ? [[[-90, -470], [-70, -390]], [[90, -470], [70, -390]]] : [[[60 * a, -230], [-70, -270]], [[-60 * a, -230], [70, -270]]];
  return <g transform={`translate(${x} ${y - (pose === "saute" ? 90 : 0)}) scale(${z})`} stroke={c} fill="none" strokeLinecap="round" strokeLinejoin="round">{J.map(([m, k], i) => <path key={i} d={`M0 -190 L${k[0]} ${k[1]} L${m[0]} ${m[1]}`} strokeWidth={44} />)}<path d="M0 -200 L6 -330" strokeWidth={86} />{B.map(([m, k], i) => <path key={i} d={`M4 -345 L${k[0]} ${k[1]} L${m[0]} ${m[1]}`} strokeWidth={32} />)}<circle cx={12} cy={-436} r={40} fill={c} stroke="none" /></g>;
};
export type { Pose };
