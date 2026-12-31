import React from "react";
import { E, L, alea, borne, entre, perso, pop, prog, ton } from "../../../src/commun";

/* Le Sixième Détail : une nuit, une lampe, un détail. Violet nuit, bordeaux, laiton, et l'orange réservé au sixième. */
export const S6 = { nuit: "#241640", violet: "#5B3A7C", prune: "#3A2459", bordeaux: "#7A2236", laiton: "#FFC55A", orange: "#FF5A3C", menthe: "#1FAF90", neige: "#EAF0FF", creme: "#F3EAD7", encre: "#17101F", bois: "#6B3F2A" };
export const ROLES = { gabriel: S6.laiton, ines: "#7FE0C2", delmas: "#E3B98A", hector: "#C9B4F2", mathilde: "#FF9DB0", basile: "#C6CDDC", irene: "#9CC4FF", loup: "#B6E48A" };

/* ---------- les personnages ---------- */
export const Diapason: React.FC<{ x?: number; y?: number; z?: number; rot?: number; s?: number; vibre?: number }> = ({ x = 0, y = 0, z = 1, rot = 14, s = 0, vibre = 0 }) => <g transform={`translate(${x + Math.sin(s * 90) * 3 * vibre} ${y}) rotate(${rot}) scale(${z})`} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M0 40 V-92 M-42 -260 V-140 Q-42 -92 0 -92 Q42 -92 42 -140 V-260" stroke={S6.encre} strokeWidth={38} /><path d="M0 40 V-92 M-42 -260 V-140 Q-42 -92 0 -92 Q42 -92 42 -140 V-260" stroke={S6.laiton} strokeWidth={22} /></g>;
export const Gabriel = perso({ peau: "#D99E7A", habit: S6.bordeaux, tenue: "colroule", bas: "#241C30", cheveux: "meche", chev: "#17131C", iris: S6.menthe });
export const Ines = perso({ peau: "#C68A62", habit: "#22513F", tenue: "manteau", dessous: "#E9E4F2", detail: "#C9D6CF", bas: "#20242F", cheveux: "carre", chev: "#15121B", carrure: 0.88, taille: 0.96 });
/** `canne` : "g" ou "d", la main qui la tient à l'image. */
export const Delmas = perso({ peau: "#F0BE9C", habit: "#C08A55", tenue: "manteau", dessous: "#F6EFE2", detail: "#6B3F2A", bas: "#3B3040", cheveux: "couronne", chev: "#E9E6EE", moustache: "#E9E6EE", joues: true, rides: true, carrure: 1.12 });
export const Canne: React.FC<{ z?: number }> = ({ z = 1 }) => <g transform={`scale(${z})`}><path d="M0 -20 V290" stroke="#2A1B22" strokeWidth={20} strokeLinecap="round" /><circle cy={-30} r={30} fill={S6.laiton} /><circle cx={-9} cy={-39} r={8} fill="#fff" opacity={0.7} /></g>;
export const Hector = perso({ peau: "#EDB493", habit: "#4A3A6E", tenue: "costume", detail: S6.laiton, bas: "#2B2340", cheveux: "plaque", chev: "#B9B4C6", sourcils: "#8E889E", rides: true, carrure: 0.94 });
export const Mathilde = perso({ peau: "#F0C0A0", habit: "#8C2F46", tenue: "robe", cheveux: "chignon", chev: "#5A2B22", carrure: 0.82, taille: 0.97, surCorps: <path d="M-52 -640 Q0 -560 52 -640" stroke={S6.creme} strokeWidth={12} strokeDasharray="1 18" strokeLinecap="round" fill="none" /> });
export const Basile = perso({ peau: "#9A6547", habit: "#1E2230", tenue: "costume", detail: "#1E2230", bas: "#171A25", cheveux: "couronne", chev: "#D8D8E0", rides: true, carrure: 0.86, taille: 0.95 });
export const Irene = perso({ peau: "#E9BC9C", habit: "#2C4E7C", tenue: "manteau", dessous: "#DCE6F6", detail: S6.laiton, cheveux: "carre", chev: "#C9C4D2", lunettes: "#1A2438", rides: true, carrure: 0.88 });
export const Loup = perso({ peau: "#F3C7A2", habit: "#5C8A3E", tenue: "pull", bas: "#3A4666", chaussures: "#F0EADB", cheveux: "boucles", chev: "#8A4B22", joues: true, carrure: 0.82, taille: 0.97 });

/* ---------- les décors ---------- */
/** Un salon la nuit : murs, parquet, halo de lampe. `lampe` de 0 (coupure de courant) à 1. */
export const Salon: React.FC<{ s: number; lampe?: number; mur?: string; sol?: number; children?: React.ReactNode }> = ({ s, lampe = 1, mur = S6.violet, sol = 1420, children }) => (
  <g><defs><radialGradient id="s6h" cx="50%" cy="42%" r="55%"><stop offset="0" stopColor="#FFD98A" stopOpacity="0.5" /><stop offset="1" stopColor="#FFD98A" stopOpacity="0" /></radialGradient></defs>
    <rect x={-900} y={-900} width={2900} height={3800} fill={ton(mur, 0.72)} />{Array.from({ length: 15 }).map((_, i) => <rect key={i} x={-900 + i * 200} y={-900} width={92} height={3000} fill="#000" opacity={0.07} />)}
    <rect x={-900} y={sol - 190} width={2900} height={190} fill={ton(S6.bois, 0.7)} /><rect x={-900} y={sol - 196} width={2900} height={14} fill={S6.laiton} opacity={0.5} /><rect x={-900} y={sol} width={2900} height={1600} fill={S6.bois} />{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M-900 ${sol + 40 + i * i * 18} H2000`} stroke="#000" strokeWidth={5} opacity={0.16} />)}
    {children}<rect x={-900} y={-900} width={2900} height={3800} fill="url(#s6h)" opacity={lampe * (0.9 + 0.1 * Math.sin(s * 3))} /><rect x={-900} y={-900} width={2900} height={3800} fill="#0D0720" opacity={(1 - lampe) * 0.72} /></g>
);
/** La fenêtre sur la neige. `ouverte` de 0 à 1 (vers l'intérieur), `neige` : l'épaisseur sur le rebord, `rideau` : arraché ou non. */
export const Fenetre: React.FC<{ x: number; y: number; z?: number; s: number; ouverte?: number; neige?: number; tombe?: boolean; rideau?: "droit" | "arrache" }> = ({ x, y, z = 1, s, ouverte = 0, neige = 34, tombe = false, rideau = "droit" }) => (
  <g transform={`translate(${x} ${y}) scale(${z})`}>
    <rect x={-230} y={-620} width={460} height={620} fill="#D9CFE6" /><rect x={-205} y={-595} width={410} height={570} fill="#16224E" /><circle cx={96} cy={-470} r={44} fill={S6.creme} /><path d="M-205 -190 Q-60 -250 60 -200 T205 -210 V-25 H-205 Z" fill={S6.neige} opacity={0.9} />
    {tombe && Array.from({ length: 34 }).map((_, i) => <circle key={i} cx={-200 + alea(5, i) * 400} cy={-590 + ((alea(6, i) * 560 + s * (60 + 50 * alea(7, i))) % 560)} r={3 + 4 * alea(8, i)} fill="#fff" />)}
    {[-1, 1].map((k) => { const w = 200 * (1 - 0.72 * ouverte); return <g key={k} transform={`translate(${k * 205} 0)`}><path d={`M0 -595 L${-k * w} ${-595 - 40 * ouverte} V${-25 + 40 * ouverte} L0 -25 Z`} fill="#BFD4FF" fillOpacity={0.13} stroke="#D9CFE6" strokeWidth={18} /><path d={`M0 -310 L${-k * w} -310`} stroke="#D9CFE6" strokeWidth={12} /></g>; })}
    <rect x={-262} y={-14} width={524} height={44} rx={6} fill="#EFE8F6" />{neige > 0 && <path d={`M-256 -12 Q-250 ${-12 - neige} -200 ${-12 - neige} Q-60 ${-20 - neige} 40 ${-12 - neige} T210 ${-12 - neige} Q252 ${-10 - neige} 256 -12 Z`} fill={S6.neige} />}
    <path d="M-330 -660 H330" stroke={S6.laiton} strokeWidth={20} strokeLinecap="round" /><path d="M-320 -652 H-190 Q-210 -300 -250 40 H-330 Z" fill={S6.bordeaux} />{rideau === "droit" ? <path d="M320 -652 H190 Q210 -300 250 40 H330 Z" fill={S6.bordeaux} /> : <path d={`M300 -652 L250 -640 Q300 -320 ${270 + Math.sin(s * 2) * 8} -150 L330 -40 Q380 10 330 40 L420 44 Q400 -200 330 -640 Z`} fill={S6.bordeaux} />}
  </g>
);
/** La vitrine de l'objet volé. `brisee`, `vide` ; sinon ce qu'on met dedans. */
export const Vitrine: React.FC<{ x: number; y: number; z?: number; brisee?: boolean; children?: React.ReactNode }> = ({ x, y, z = 1, brisee, children }) => (
  <g transform={`translate(${x} ${y}) scale(${z})`}><path d="M-120 0 L-96 -210 H96 L120 0 Z" fill={S6.bois} /><path d="M4 -210 H96 L120 0 H4 Z" fill="#000" opacity={0.18} /><rect x={-140} y={-238} width={280} height={34} rx={6} fill={ton(S6.bois, 1.25)} /><ellipse cy={-246} rx={92} ry={18} fill={S6.bordeaux} /><g transform="translate(0 -250)">{children}</g>
    {brisee ? <g fill="#CFE2FF" opacity={0.55}><path d="M-128 -238 V-420 L-92 -330 L-60 -400 L-40 -238 Z M128 -238 V-560 L92 -470 L70 -520 L44 -238 Z" />{Array.from({ length: 9 }).map((_, i) => <path key={i} d="M0 -14 L12 8 L-10 10 Z" transform={`translate(${-190 + i * 46} ${-8 + 26 * alea(2, i)}) rotate(${i * 67}) scale(${1 + alea(4, i)})`} />)}</g> : <><rect x={-128} y={-560} width={256} height={324} rx={8} fill="#CFE2FF" opacity={0.2} /><path d="M-96 -300 L-30 -520" stroke="#fff" strokeWidth={12} opacity={0.4} strokeLinecap="round" /></>}</g>
);
/** Le métronome d'argent, base en (0, 0). */
export const Metronome: React.FC<{ s: number; z?: number; bat?: number }> = ({ s, z = 1, bat = 1 }) => <g transform={`scale(${z})`}><path d="M-74 0 L-34 -220 H34 L74 0 Z" fill="#D5DAE6" /><path d="M2 -220 H34 L74 0 H2 Z" fill="#000" opacity={0.17} /><path d="M-40 -40 L-20 -190 H20 L40 -40 Z" fill="#8A93A8" /><g transform={`translate(0 -44) rotate(${Math.sin(s * 5) * 24 * bat})`}><path d="M0 0 V-168" stroke={S6.encre} strokeWidth={9} strokeLinecap="round" /><rect x={-18} y={-130} width={36} height={28} rx={5} fill={S6.laiton} /></g><rect x={-84} y={-14} width={168} height={24} rx={8} fill="#A9B1C4" /></g>;

/* ---------- le jeu ---------- */
/** L'étiquette d'un détail nommé (1 à 5), avec son trait vers (cx, cy). Le sixième ne s'affiche qu'à la réponse, en orange. */
export const Detail: React.FC<{ s: number; a: number; b?: number; n: number; txt: string; x: number; y: number; cx: number; cy: number; r?: number }> = ({ s, a, b = 1e9, n, txt, x, y, cx, cy, r = 110 }) => {
  if (s < a || s > b) return null;
  const p = pop(s, a, 0.36), c = n === 6 ? S6.orange : S6.laiton, t = prog(s, a, a + 0.28), w = txt.length * 27 + 60;
  return <g><circle cx={cx} cy={cy} r={r * (1.5 - 0.5 * E.vive(t))} fill="none" stroke={c} strokeWidth={13} strokeDasharray={`${2 * Math.PI * r * t} 4000`} strokeLinecap="round" /><g transform={`translate(${x} ${y}) scale(${p})`}><rect x={-50} y={-50} width={100 + w} height={100} rx={50} fill={S6.encre} /><circle r={50} fill={c} /><text y={27} textAnchor="middle" fontFamily="Anton" fontSize={72} fill={S6.encre}>{n}</text><text x={72} y={18} fontFamily="Rubik" fontWeight={800} fontSize={48} fill="#fff" textLength={w - 40} lengthAdjust="spacingAndGlyphs">{txt}</text></g></g>;
};
/** Les suspects encore possibles, en silhouettes dans le haut de l'image. `partis` : combien sont écartés. */
export const Suspects: React.FC<{ s: number; a: number; b?: number; n?: number; partis?: number; y?: number }> = ({ s, a, b = 1e9, n = 6, partis = 0, y = 300 }) => {
  if (s < a || s > b) return null;
  const p = pop(s, a, 0.4), pas = 128;
  return <g transform={`translate(540 ${y}) scale(${p})`}><rect x={-n * pas / 2 - 30} y={-96} width={n * pas + 60} height={186} rx={36} fill={S6.encre} opacity={0.92} />{Array.from({ length: n }).map((_, i) => { const hors = i >= n - partis; return <g key={i} transform={`translate(${(i - (n - 1) / 2) * pas} 0)`} opacity={hors ? 0.25 : 1}><circle cy={-28} r={30} fill={hors ? "#7D7490" : S6.laiton} /><path d="M-48 66 Q-48 10 0 10 Q48 10 48 66 Z" fill={hors ? "#7D7490" : S6.laiton} />{hors && <path d="M-42 -58 L42 62" stroke={S6.creme} strokeWidth={10} strokeLinecap="round" />}</g>; })}</g>;
};
/** Cinq secondes : cinq points s'allument, le sixième bat en orange. `t` de 0 à 5. */
export const CinqSecondes: React.FC<{ t: number; indice?: string; y?: number }> = ({ t, indice, y = 1330 }) => {
  if (t < 0 || t >= 5.02) return null;
  return <><svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><g transform={`translate(540 ${y})`}><rect x={-440} y={-92} width={880} height={184} rx={92} fill={S6.encre} opacity={0.92} />{Array.from({ length: 6 }).map((_, i) => { const on = i < Math.floor(t) + 1, six = i === 5; return <g key={i} transform={`translate(${(i - 2.5) * 136} 0) scale(${six ? 1 + 0.12 * Math.sin(t * 9) : i === Math.floor(t) ? 1 + 0.3 * Math.pow(1 - borne((t % 1) / 0.25), 2) : 1})`}><circle r={50} fill={six ? S6.orange : on ? S6.laiton : "#4A3F60"} /><text y={25} textAnchor="middle" fontFamily="Anton" fontSize={64} fill={S6.encre}>{six ? "?" : i + 1}</text></g>; })}</g></svg>
    {indice && t >= 2.8 && <div style={{ position: "absolute", left: 0, width: L, top: y + 108, textAlign: "center", fontFamily: "Anton", fontSize: Math.min(60, 900 / (indice.length * 0.47)), color: S6.creme, textTransform: "uppercase", WebkitTextStroke: `11px ${S6.encre}`, paintOrder: "stroke fill", opacity: entre(t, 2.8, 3, 0, 1) }}>{indice}</div>}</>;
};
/** Une lettre anonyme : une feuille, un chiffre à l'encre verte. */
export const Lettre: React.FC<{ x: number; y: number; z?: number; rot?: number; txt?: string }> = ({ x, y, z = 1, rot = -5, txt = "6" }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`}><rect x={-190} y={-250} width={380} height={500} fill="#FBF8F0" /><path d="M-190 0 H190" stroke="#D9D2C2" strokeWidth={5} /><text y={96} textAnchor="middle" fontFamily="Rubik" fontWeight={600} fontSize={270} fill="#1D7A52">{txt}</text></g>;
