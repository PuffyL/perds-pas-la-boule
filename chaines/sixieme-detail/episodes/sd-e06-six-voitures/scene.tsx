import React from "react";
import { Frappe, Karaoke, alea, borne, prog, ton, useTemps } from "../../../../src/commun";
import { Basile, CinqSecondes, Delmas, Detail, Facade, Portail, ROLES, S6, Salon, Suspects } from "../../kit";
import { CinqDonnes, Fin, Gros, LesSix, Montage, Plan, VideVitrine } from "../../kit/plans";

type Sorte = "berline" | "break" | "citadine" | "van";
const FORMES: Record<Sorte, { cab: string; toit: string; vitre: string; capot: string; L: number }> = {
  berline: { cab: "M-150 -128 L-104 -214 H40 L104 -128 Z", toit: "M-116 -208 Q-110 -246 -70 -246 Q-20 -256 20 -246 Q50 -244 52 -208 Q-30 -222 -116 -208 Z", vitre: "M-130 -130 L-94 -200 H-34 V-130 Z M-20 -130 V-200 H34 L82 -130 Z", capot: "M92 -126 Q96 -160 130 -158 Q180 -160 206 -128 L214 -104 Q150 -128 92 -126 Z", L: 216 },
  break: { cab: "M-212 -128 L-196 -218 H40 L104 -128 Z", toit: "M-206 -212 Q-204 -252 -160 -250 Q-60 -262 20 -250 Q50 -246 52 -212 Q-80 -228 -206 -212 Z", vitre: "M-194 -130 L-184 -202 H-104 V-130 Z M-90 -130 V-202 H-24 V-130 Z M-10 -130 V-202 H34 L82 -130 Z", capot: "M92 -126 Q96 -160 130 -158 Q180 -160 206 -128 L214 -104 Q150 -128 92 -126 Z", L: 216 },
  citadine: { cab: "M-168 -124 L-140 -226 H10 L82 -124 Z", toit: "M-150 -220 Q-146 -260 -100 -260 Q-40 -268 0 -258 Q22 -252 22 -220 Q-70 -236 -150 -220 Z", vitre: "M-152 -128 L-128 -210 H-66 V-128 Z M-52 -128 V-210 H4 L58 -128 Z", capot: "M70 -122 Q74 -154 104 -154 Q144 -156 166 -124 L172 -102 Q120 -124 70 -122 Z", L: 176 },
  van: { cab: "M-212 -120 V-292 H56 L122 -128 Z", toit: "M-220 -286 Q-218 -326 -170 -326 Q-60 -338 34 -326 Q66 -322 66 -286 Q-80 -302 -220 -286 Z", vitre: "M-30 -140 V-266 H46 L96 -140 Z", capot: "M110 -126 Q112 -158 142 -158 Q186 -158 206 -128 L214 -104 Q160 -126 110 -126 Z", L: 216 },
};
/** Une voiture de profil, le capot à droite. `capot` : la neige est encore dessus. */
const Voiture: React.FC<{ x: number; y: number; z?: number; c: string; f: Sorte; capot?: boolean; phares?: boolean; toit?: boolean; sec?: boolean }> = ({ x, y, z = 1, c, f, capot = true, phares, toit = true, sec }) => { const F = FORMES[f], L = F.L, G = f === "van" || f === "break" || f === "berline" ? 214 : 182; return <g transform={`translate(${x} ${y}) scale(${z})`}>
  <ellipse cy={4} rx={L + 34} ry={22} fill="#7F96D2" opacity={0.6} />{phares && <path d={`M${L - 6} -84 L${L + 520} -190 V60 L${L - 6} -60 Z`} fill="#FFF0B8" opacity={0.5} />}
  <path d={F.cab} fill={ton(c, 0.86)} /><path d={F.vitre} fill="#1C2650" /><path d={`M${-G} -36 V-112 Q${-G} -130 ${-G + 26} -130 H${L - 120} Q${L - 20} -128 ${L} -92 V-36 Z`} fill={c} /><path d={`M${-G} -72 H${L} V-36 H${-G} Z`} fill="#000" opacity={0.18} /><rect x={L - 22} y={-94} width={24} height={26} rx={8} fill="#FFF0B8" /><rect x={-G - 2} y={-104} width={18} height={30} rx={6} fill="#E5484D" />
  {[-124, L - 88].map((v) => <g key={v}><circle cx={v} cy={-32} r={44} fill="#14121F" /><circle cx={v} cy={-32} r={20} fill="#8A93A8" /></g>)}
  {toit && <path d={F.toit} fill="#fff" />}{capot ? <path d={F.capot} fill="#fff" /> : <g><path d={`M${L - 116} -126 Q${L - 50} -128 ${L - 16} -104`} stroke={ton(c, 1.7)} strokeWidth={11} fill="none" strokeLinecap="round" />{!sec && [0, 1, 2].map((i) => <path key={i} d={`M${L - 96 + i * 34} ${-112 + i * 5} v${20 + 8 * i}`} stroke="#BFD6FF" strokeWidth={7} strokeLinecap="round" />)}</g>}
</g>; };
const Nuit: React.FC<{ neige?: boolean; s: number }> = ({ neige, s }) => <g><rect x={-900} y={-900} width={2900} height={3800} fill="#141E4A" />{Array.from({ length: 34 }).map((_, i) => <circle key={i} cx={-60 + alea(101, i) * 1200} cy={-100 + alea(102, i) * 480} r={2 + 3 * alea(103, i)} fill="#fff" opacity={0.75} />)}<circle cx={880} cy={270} r={58} fill={S6.creme} />{[-40, 70, 180, 300, 780, 900, 1020, 1120].map((v, i) => <path key={i} d={`M${v - 70} 520 L${v} ${290 + 60 * alea(104, i)} L${v + 70} 520 Z`} fill="#1E2C60" />)}<path d="M-900 505 Q300 486 640 506 T2000 500 V2900 H-900 Z" fill="#C3D0F4" /><path d="M-900 740 Q300 716 700 744 T2000 736 V2900 H-900 Z" fill="#D6E1FF" /><path d="M-900 1000 Q300 976 800 1008 T2000 996 V2900 H-900 Z" fill={S6.neige} />{neige && Array.from({ length: 50 }).map((_, i) => <circle key={i} cx={alea(105, i) * 1080} cy={(alea(106, i) * 1900 + s * 160) % 1900} r={5} fill="#fff" />)}</g>;
/** Les traces de roues, de la voiture du docteur jusqu'au portail, et retour. */
const Traces: React.FC<{ o?: number }> = ({ o = 1 }) => <g fill="none" stroke="#7088C8" strokeLinecap="round" opacity={o}><path d="M640 752 Q500 720 512 548" strokeWidth={13} strokeDasharray="16 9" /><path d="M700 758 Q548 700 562 548" strokeWidth={13} strokeDasharray="16 9" /></g>;
/** Le parking : quatre voitures devant, les deux dernières côte à côte au fond, le portail bouché derrière. */
const Parking: React.FC<{ s: number; traces?: number }> = ({ s, traces = 1 }) => <g><Nuit s={s} /><Portail x={540} y={520} z={0.72} /><path d="M400 530 Q440 448 540 452 Q640 446 684 530 Z" fill="#fff" /><Traces o={traces} />
  <Voiture x={270} y={758} z={0.92} c="#5F7D6B" f="citadine" /><Voiture x={800} y={762} z={0.98} c="#2F63B8" f="berline" capot={false} sec /><Voiture x={258} y={1010} z={1.02} c="#C8322F" f="citadine" /><Voiture x={800} y={1020} z={1.02} c="#23212E" f="berline" /><Voiture x={272} y={1290} z={1.06} c="#C9A24B" f="van" /><Voiture x={812} y={1294} z={1.08} c="#6B4B7E" f="break" /></g>;
/** La démonstration : le moteur chauffe, la neige du capot fond, celle du toit reste. */
const Moteur: React.FC<{ s: number; t: number }> = ({ s, t }) => { const q = prog(s, t, t + 1.4); return <g><Nuit s={s} /><g transform="translate(500 1130)"><circle cx={300} cy={-200} r={190 + 10 * Math.sin(s * 9)} fill="#FF8B2E" opacity={0.4 * q} /><Voiture x={0} y={0} z={2} c="#2F63B8" f="berline" capot={false} /><g opacity={1 - q} transform={`translate(0 ${20 * q})`}><g transform="scale(2)"><path d={FORMES.berline.capot} fill="#fff" /></g></g>{q > 0 && [0, 1, 2].map((i) => { const v = (s * 0.8 + i / 3) % 1; return <path key={i} d={`M${230 + i * 70} ${-300 - v * 190} q24 -30 0 -60 q-24 -30 0 -60`} stroke="#fff" strokeWidth={14} fill="none" opacity={(1 - v) * 0.7} strokeLinecap="round" />; })}</g></g>; };
/** Depuis la cuisine : des phares près du portail. */
const Phares: React.FC<{ s: number }> = ({ s }) => <g><rect x={-900} y={-900} width={2900} height={3800} fill="#0E1024" /><rect x={170} y={330} width={740} height={760} fill="#2A2F58" /><clipPath id="s6ku"><rect x={200} y={360} width={680} height={700} /></clipPath><g clipPath="url(#s6ku)"><g transform="translate(60 250) scale(.9)"><Nuit s={s} /><Portail x={760} y={560} z={0.8} /><Voiture x={370} y={740} z={0.85} c="#2F63B8" f="berline" capot={false} phares /></g></g><path d="M540 360 V1060 M200 700 H880" stroke="#2A2F58" strokeWidth={20} /><Basile s={s} x={840} y={1760} z={1.05} moue="choc" regard={{ x: -0.9, y: -0.3 }} /></g>;
/** Le salon vu du parc : quelqu'un derrière la vitre, debout. */
const Guet: React.FC<{ s: number }> = ({ s }) => <g><Facade s={s} combien={0} /><clipPath id="s6gu"><rect x={430} y={444} width={236} height={378} /></clipPath><g clipPath="url(#s6gu)"><rect x={374} y={444} width={332} height={420} fill="#F2B955" /><Delmas s={s} x={548} y={920} z={0.45} moue="neutre" regard={{ x: 0, y: 0.6 }} /></g></g>;

export default () => {
  const { s, d, f, parle, mot, duree } = useTemps(), u = (l: string) => d(l) - 0.06, m = (l: string, x: string, n = 1) => mot(l, x, n) - 0.08;
  const t0 = d("rebours"), t1 = u("r1"), fin = f("r11") + 0.5, p = <Parking s={s} />, G = { s, parle }, N = <Nuit s={s} />;
  const det = (n: number, txt: string, cx: number, cy: number, r: number, z: number, x = 200, y = 275): Plan => [n === 1 ? m("d1", "Un") : u(`d${n}`), <g>{p}<Detail s={s} a={d(`d${n}`) + (n === 1 ? 0.9 : 0.2)} n={n} txt={txt} x={x} y={y} cx={cx} cy={cy} r={r} /></g>, { de: { z: 1 }, vers: { z, x: 540 + (cx - 540) * 0.2, y: 960 + (cy - 960) * 0.15 } }];
  const plans: Plan[] = [
    [0, p, { de: { z: 1.02 }, vers: { z: 1.1, y: 920 } }],
    [m("accroche", "Enfin"), <Gros {...G} qui="gabriel" moue="malin" geste="index" fond={N} />, { entree: "frappe", dessus: <Frappe txt="ENFIN, CINQ" a={mot("accroche", "cinq")} y={1300} taille={230} c={S6.laiton} /> }],
    [u("rappel"), <VideVitrine s={s} />],
    [m("rappel", "coupure"), <g><Salon s={s} lampe={0.05} sol={1360} /><g opacity={0.45}><LesSix s={s} /></g></g>, { entree: "coupe" }],
    [m("rappel", "quelqu'un"), <g><Salon s={s} sol={1360} /><LesSix s={s} vers={Math.sin(s * 3)} /><Suspects s={s} a={m("rappel", "quelqu'un") + 0.05} y={290} /></g>],
    [u("a1"), p, { entree: "droite", de: { z: 1.2, x: 460, y: 1000 }, vers: { z: 1.2, x: 620, y: 900 } }],
    [m("a1", "Personne"), <Gros {...G} qui="ines" moue="blase" fond={N} />],
    [u("a2"), <Gros {...G} qui="irene" moue="colere" fond={N} geste="paume" />],
    [m("a2", "Laissez"), <Gros {...G} qui="irene" moue="blase" fond={N} z={2.1} />, { entree: "coupe" }],
    [u("d1"), <Gros {...G} qui="gabriel" moue="sourire" fond={N} clin />],
    det(1, "la berline", 800, 920, 190, 1.1), det(2, "le break", 812, 1200, 200, 1.12), det(3, "la petite rouge", 250, 900, 180, 1.12), det(4, "la camionnette", 270, 1130, 210, 1.1), det(5, "portail bouché", 540, 470, 130, 1.12, 150, 260),
    [u("toi"), <CinqDonnes s={s} a={u("toi")} parle={parle} />],
    [m("toi", "Le"), p, { entree: "droite", de: { z: 1.04, y: 1010 }, vers: { z: 1, y: 1010 } }],
    [t0, p, { entree: "coupe", de: { z: 1, y: 1010 }, vers: { z: 1.05, y: 990 }, dessus: <CinqSecondes t={s - t0} indice="compare les toits et les capots" y={1440} /> }],
    [t1, <g>{p}<Detail s={s} a={d("r1") + 0.15} n={6} txt="capot nu" x={560} y={500} cx={905} cy={655} r={95} /></g>, { entree: "frappe", eclair: true, chocs: [[t1 + 0.1, 26]], de: { z: 1.5, x: 720, y: 760 }, vers: { z: 1.6, x: 720, y: 760 } }],
    [m("r1", "Son"), <g><Nuit s={s} /><Voiture x={400} y={760} z={1.45} c="#5F7D6B" f="citadine" /><Voiture x={480} y={1240} z={1.75} c="#2F63B8" f="berline" capot={false} /></g>, { entree: "gauche" }],
    [u("r2"), <Moteur s={s} t={d("r2") + 0.5} />, { entree: "droite" }],
    [m("r2", "La"), <Moteur s={s} t={d("r2") + 0.5} />, { entree: "coupe", de: { z: 1.35, x: 700, y: 900 }, vers: { z: 1.45, x: 740, y: 880 } }],
    [u("r3"), <g><Nuit s={s} /><Voiture x={500} y={1130} z={2} c="#2F63B8" f="berline" capot={false} /></g>, { entree: "coupe", de: { z: 1.4, x: 440, y: 760 }, vers: { z: 1.5, x: 430, y: 740 } }],
    [m("r3", "Donc"), <Gros {...G} qui="gabriel" moue="malin" geste="index" fond={N} />],
    [u("r4"), <Gros {...G} qui="ines" moue="soupcon" fond={N} geste="paume" />],
    [u("r5"), <Gros {...G} qui="irene" moue="triste" fond={N} />],
    [m("r5", "J'ai"), <g><Nuit s={s} /><Voiture x={380 + 40 * borne(s - m("r5", "J'ai"))} y={1130} z={1.6} c="#2F63B8" f="berline" capot={false} phares /></g>, { entree: "gauche" }],
    [m("r5", "Je"), p, { de: { z: 1.5, x: 620, y: 740 }, vers: { z: 1.9, x: 560, y: 660 } }],
    [u("r6"), <Gros {...G} qui="ines" moue="colere" fond={N} geste="index" />],
    [u("r7"), <Gros {...G} qui="irene" moue="choc" fond={N} geste="deux" />],
    [m("r7", "Il"), <g><Salon s={s} mur="#7A5230" /><Delmas s={s} x={540} y={1960} z={1.65} moue="peur" regard={{ x: Math.sin(s * 6), y: 0 }} /></g>],
    [u("r8"), <Phares s={s} />, { entree: "droite" }],
    [m("r8", "Ce"), <Gros {...G} qui="gabriel" moue="neutre" fond={N} />],
    [u("r9"), <Gros {...G} qui="irene" moue="soupcon" fond={N} regard={{ x: 0.7, y: 0 }} />],
    [m("r9", "Je"), <Gros {...G} qui="irene" moue="peur" fond={N} z={2.2} />, { entree: "coupe" }],
    [u("r10"), <g><Gros {...G} qui="ines" moue="sourire" fond={N} z={1.6} /><Suspects s={s} a={u("r10") + 0.05} partis={1} y={290} /></g>],
    [u("r11"), <Gros {...G} qui="gabriel" moue="soupcon" fond={N} />],
    [m("r11", "la"), <Guet s={s} />, { entree: "bas", de: { z: 1.05, y: 860 }, vers: { z: 2.1, x: 545, y: 760 } }],
  ];
  return <><Montage plans={plans} fin={fin} /><Fin s={s} a={fin} b={duree + 1} l1="LA CLÉ EST DANS SON SAC." l2="C'EST TROP SIMPLE." /><Karaoke roles={ROLES} y={1420} taille={112} tais={[[mot("accroche", "cinq") - 0.1, u("rappel")], [fin, duree + 1]]} /></>;
};
