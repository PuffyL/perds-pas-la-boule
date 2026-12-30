import React, { useId } from "react";
import { borne } from "../kit";

/* Les pantins des chaînes 2 à 5 : aplats sans contour, demi-visage dans l'ombre, comme les images de profil.
   Un personnage est un `Allure` (à quoi il ressemble, fixe) plus une `Pose` (ce qu'il fait dans ce plan). Pieds en (0, 0), y négatif vers le haut, environ 960 de haut. */

export type P = [number, number];
export type Moue = "neutre" | "sourire" | "rire" | "malin" | "peur" | "choc" | "soupcon" | "blase" | "colere" | "triste";
export type Geste = "poing" | "index" | "paume" | "pouce";
export type Pose = {
  x?: number; y?: number; z?: number; s: number;
  /** Ouverture de la bouche, de 0 à 1 : parle("gabriel"). */
  parle?: number; moue?: Moue; regard?: { x: number; y: number };
  /** Où vont les mains, à gauche et à droite de l'image, leur geste et leur angle. */
  mg?: P; md?: P; gg?: Geste; gd?: Geste; rg?: number; rd?: number;
  tete?: number; penche?: number; miroir?: boolean; clin?: boolean;
  /** Ce qu'il tient, dessiné autour de (0, 0), la main au centre. */
  objetG?: React.ReactNode; objetD?: React.ReactNode;
};
export type Allure = {
  peau: string; habit: string; bas?: string; chaussures?: string;
  tenue?: "pull" | "colroule" | "costume" | "survet" | "manteau" | "blouse" | "tablier" | "combi" | "robe";
  /** Chemise, doublure ou tablier, puis cravate, fermeture ou boutons. */
  dessous?: string; detail?: string;
  cheveux?: "ras" | "plaque" | "carre" | "chignon" | "boucles" | "meche" | "long" | "queue" | "chauve" | "couronne"; chev?: string; sourcils?: string;
  iris?: string; barbe?: string; moustache?: string; lunettes?: string; masque?: string; joues?: boolean; rides?: boolean;
  carrure?: number; taille?: number; cape?: string;
  /** Dessins propres au personnage : derrière lui, sur son torse, sur sa tête (centre du visage en (0, 0)). `cache` : la tête entière est remplacée par `surTete`. */
  derriere?: React.ReactNode; surCorps?: React.ReactNode; surTete?: React.ReactNode; cache?: boolean;
};

export const OMBRE = 0.15;
/** Fonce (k < 1) ou éclaircit (k > 1) une couleur. */
export const ton = (c: string, k: number) => { const v = c.startsWith("#") ? null : c.match(/\d+/g)!.map(Number), n = v ? (v[0] << 16) | (v[1] << 8) | v[2] : parseInt(c.slice(1), 16), f = (v: number) => Math.round(borne(k <= 1 ? v * k : v + (255 - v) * (k - 1), 0, 255)); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
const NOIR = "#0A0E1C";

/* ---------- morceaux ---------- */
const Main: React.FC<{ x: number; y: number; rot: number; geste: Geste; peau: string; sens: 1 | -1 }> = ({ x, y, rot, geste, peau, sens }) => {
  const doigts: [number, string][] = geste === "index" ? [[24, "M10 -12 L78 -16"], [22, "M2 -20 L14 -44"]]
    : geste === "paume" ? [[22, "M14 -20 L62 -36"], [22, "M18 -6 L74 -12"], [22, "M18 9 L70 14"], [20, "M12 20 L54 36"], [22, "M-4 -22 L14 -56"]]
      : geste === "pouce" ? [[26, "M2 -16 L-2 -62"]] : [];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(1 ${sens})`}>
      {doigts.map(([w, c], i) => <path key={i} d={c} stroke={peau} strokeWidth={w} strokeLinecap="round" />)}<circle cx={6} r={35} fill={peau} />
      {(geste === "poing" || geste === "index") && <path d="M16 -8 H34 M16 8 H33" stroke={ton(peau, 0.72)} strokeWidth={6} strokeLinecap="round" />}
    </g>
  );
};
/** Bras à deux os : l'épaule et la main sont imposées, le coude se place vers l'extérieur. */
const Bras: React.FC<{ e: P; m: P; w: number; c: string; peau: string; geste: Geste; rot?: number; sens: 1 | -1; objet?: React.ReactNode; manchette?: string }> = ({ e, m, w, c, peau, geste, rot, sens, objet, manchette }) => {
  const l = 158; let dx = m[0] - e[0], dy = m[1] - e[1], D = Math.hypot(dx, dy) || 1;
  if (D > 2 * l - 2) { dx *= (2 * l - 2) / D; dy *= (2 * l - 2) / D; D = 2 * l - 2; }
  const a = Math.atan2(dy, dx), k = Math.acos(borne(D / (2 * l), -1, 1)), cotes = [1, -1].map((q) => [e[0] + Math.cos(a + q * k) * l, e[1] + Math.sin(a + q * k) * l]);
  const dehors = (q: number[]) => q[0] * sens, [cx, cy] = dehors(cotes[0]) >= dehors(cotes[1]) ? cotes[0] : cotes[1], mx = e[0] + dx, my = e[1] + dy, av = Math.atan2(my - cy, mx - cx), px = mx - Math.cos(av) * 34, py = my - Math.sin(av) * 34;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${e[0]} ${e[1]} L${cx} ${cy} L${px} ${py}`} stroke={c} strokeWidth={w} />
      <path d={`M${cx} ${cy} L${px} ${py}`} stroke="#000" opacity={0.08} strokeWidth={w} />
      {manchette && <path d={`M${px - Math.cos(av) * 6} ${py - Math.sin(av) * 6} L${px + Math.cos(av) * 6} ${py + Math.sin(av) * 6}`} stroke={manchette} strokeWidth={w * 0.96} />}
      {objet && <g transform={`translate(${mx} ${my})`}>{objet}</g>}
      <Main x={mx} y={my} rot={rot ?? (av * 180) / Math.PI} geste={geste} peau={peau} sens={sens} />
    </g>
  );
};

const HUMEUR: Record<Moue, { haut: number; pente: number; leve: number; bouche: string; ouverte?: number }> = {
  neutre: { haut: 0, pente: 0, leve: 0, bouche: "M-34 4 Q0 12 34 4" },
  sourire: { haut: 0, pente: -3, leve: -4, bouche: "M-48 -6 Q0 34 48 -10" },
  rire: { haut: 0.25, pente: -6, leve: -10, bouche: "", ouverte: 0.85 },
  malin: { haut: 0.22, pente: 9, leve: 2, bouche: "M-42 8 Q12 22 50 -16" },
  peur: { haut: 0, pente: -15, leve: -14, bouche: "M-36 10 Q-18 -6 0 8 Q18 20 36 4" },
  choc: { haut: 0, pente: -9, leve: -26, bouche: "", ouverte: 0.7 },
  soupcon: { haut: 0.36, pente: 13, leve: 8, bouche: "M-32 6 H34" },
  blase: { haut: 0.48, pente: 0, leve: 4, bouche: "M-34 8 H34" },
  colere: { haut: 0.16, pente: 21, leve: 12, bouche: "M-36 12 Q0 -10 36 12" },
  triste: { haut: 0.2, pente: -19, leve: 0, bouche: "M-34 14 Q0 -10 34 14" },
};

/** Le visage seul, centre en (0, 0), environ 250 × 300. Sert aussi pour les gros plans. */
export const Visage: React.FC<{ a: Allure; s: number; parle?: number; moue?: Moue; regard?: { x: number; y: number }; clin?: boolean }> = ({ a, s, parle = 0, moue = "neutre", regard = { x: 0, y: 0 }, clin }) => {
  const id = "v" + useId().replace(/[^a-zA-Z0-9]/g, ""), h = HUMEUR[moue], ch = a.chev ?? "#1A1420", so = a.sourcils ?? ch, bat = (s + a.peau.charCodeAt(2) * 0.31 + a.habit.charCodeAt(3) * 0.17) % 3.8 > 3.68, style = a.cheveux ?? "ras";
  const visage = "M-122 -40 C-122 -200 122 -200 122 -40 C122 70 82 148 0 150 C-82 148 -122 70 -122 -40 Z", ouvre = Math.max(parle, h.ouverte ?? 0), trait = ton(a.peau, 0.68);
  if (a.cache) return <g>{a.surTete}</g>;
  const oeil = (k: 1 | -1) => {
    const f = bat || (clin && k === 1);
    return (
      <g key={k} transform={`translate(${k * 52} -18)`}>
        {f ? <path d="M-30 4 Q0 26 30 4" stroke={NOIR} strokeWidth={11} fill="none" strokeLinecap="round" /> : <>
          <clipPath id={`${id}o${k}`}><ellipse rx={32} ry={moue === "choc" ? 42 : 36} /></clipPath><g clipPath={`url(#${id}o${k})`}><rect x={-40} y={-50} width={80} height={100} fill="#fff" />
            <g transform={`translate(${borne(regard.x, -1, 1) * 14} ${borne(regard.y, -1, 1) * 14})`}>{a.iris && <circle r={24} fill={a.iris} />}<circle r={a.iris ? 13 : 18} fill={NOIR} /><circle cx={7} cy={-8} r={6} fill="#fff" /></g>
            {h.haut > 0 && <rect x={-40} y={-50} width={80} height={14 + 72 * h.haut} fill={a.masque ?? ton(a.peau, 0.86)} />}</g></>}
        <path d="M-30 6 Q0 -14 32 4" transform={`translate(0 ${-62 + h.leve}) scale(${k} 1) rotate(${-h.pente})`} stroke={so} strokeWidth={a.sourcils ? 19 : 14} fill="none" strokeLinecap="round" />
      </g>
    );
  };
  return (
    <g>
      {style === "long" && <path d="M-140 -60 C-170 60 -160 170 -140 200 H140 C160 170 170 60 140 -60 Z" fill={ton(ch, 0.8)} />}{style === "carre" && <path d="M-142 -70 C-156 40 -150 100 -132 122 H132 C150 100 156 40 142 -70 Z" fill={ton(ch, 0.8)} />}
      {style === "queue" && <path d={`M90 -130 C190 -120 214 -10 ${176 + Math.sin(s * 3) * 8} 96 C150 40 130 -40 80 -80 Z`} fill={ch} />}{style === "chignon" && <circle cy={-182} r={56} fill={ch} />}
      {style === "boucles" && [[-122, -60], [-118, -122], [-66, -166], [0, -184], [66, -166], [118, -122], [122, -60]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={52} fill={ch} />)}
      <circle cx={-124} cy={-2} r={28} fill={ton(a.peau, 0.93)} /><circle cx={124} cy={-2} r={28} fill={ton(a.peau, 0.8)} />
      <clipPath id={id}><path d={visage} /></clipPath><path d={visage} fill={a.peau} />
      <g clipPath={`url(#${id})`}>
        {a.joues && [-1, 1].map((k) => <circle key={k} cx={k * 78} cy={44} r={24} fill="#FF6A5E" opacity={0.32} />)}
        {a.barbe && <path d="M-130 20 C-80 40 -60 40 -44 56 Q0 34 44 56 C60 40 80 40 130 20 V170 H-130 Z" fill={a.barbe} />}
        {a.masque && <path d="M-130 -66 Q-60 -78 0 -50 Q60 -78 130 -66 V20 C90 40 40 40 0 6 C-40 40 -90 40 -130 20 Z" fill={a.masque} />}
        <rect x={6} y={-220} width={150} height={400} fill="#000" opacity={OMBRE} />
      </g>
      {a.rides && <path d="M-94 22 q8 14 4 26 M94 22 q-8 14 -4 26 M-42 -112 H42" stroke={trait} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />}
      {/* cheveux de devant */}
      {(style === "ras" || style === "queue" || style === "chignon") && <path d="M-128 -44 C-136 -206 136 -206 128 -44 C116 -96 78 -120 0 -118 C-78 -120 -116 -96 -128 -44 Z" fill={ch} />}
      {style === "plaque" && <path d="M-132 -30 C-152 -220 120 -236 134 -34 C122 -84 96 -106 66 -110 C10 -100 -40 -108 -70 -122 C-104 -104 -122 -76 -132 -30 Z" fill={ch} />}
      {(style === "carre" || style === "long") && <path d="M-138 -20 C-152 -214 152 -214 138 -20 C130 -70 112 -96 84 -108 L-30 -110 C-90 -100 -126 -70 -138 -20 Z" fill={ch} />}
      {style === "boucles" && <path d="M-124 -60 C-90 -120 90 -120 124 -60 C120 -190 -120 -190 -124 -60 Z" fill={ch} />}
      {style === "meche" && <><path d="M-134 -10 C-152 -220 146 -234 134 -20 C126 -66 108 -92 78 -102 C30 -92 -10 -104 -34 -132 C-60 -96 -90 -90 -108 -88 C-124 -66 -130 -40 -134 -10 Z" fill={ch} /><path d="M-34 -132 C-40 -176 -14 -198 20 -196 C42 -190 30 -174 22 -160 C12 -136 16 -118 24 -100 C0 -104 -20 -116 -34 -132 Z" fill="#F3EAD7" /></>}
      {style === "couronne" && [-1, 1].map((k) => <path key={k} d={`M${k * 128} 20 C${k * 156} -30 ${k * 146} -96 ${k * 104} -112 C${k * 118} -70 ${k * 116} -30 ${k * 128} 20 Z`} fill={ch} />)}
      {oeil(-1)}{oeil(1)}
      {a.lunettes && <g fill="none" stroke={a.lunettes} strokeWidth={10}><circle cx={-52} cy={-18} r={44} /><circle cx={52} cy={-18} r={44} /><path d="M-8 -20 H8" /></g>}
      <path d="M0 4 C16 26 16 42 -8 42" stroke={trait} strokeWidth={10} fill="none" strokeLinecap="round" />
      <g transform="translate(0 92)">{ouvre > 0.06 ? <g><path d={`M-44 -14 Q0 ${moue === "rire" || moue === "sourire" || moue === "malin" ? 0 : -18} 44 -14 C44 ${8 + 34 * ouvre} -44 ${8 + 34 * ouvre} -44 -14 Z`} fill={NOIR} /><path d={`M-34 -10 Q0 ${moue === "rire" || moue === "sourire" ? 0 : -14} 34 -10 L30 ${-2 + 4 * ouvre} Q0 ${4 + 4 * ouvre} -30 ${-2 + 4 * ouvre} Z`} fill="#fff" /></g> : <path d={h.bouche} stroke={ton(a.peau, 0.4)} strokeWidth={10} fill="none" strokeLinecap="round" />}</g>
      {a.moustache && <path d="M0 58 C-30 44 -66 52 -78 78 C-50 82 -20 82 0 70 C20 82 50 82 78 78 C66 52 30 44 0 58 Z" fill={a.moustache} />}
      {a.surTete}
    </g>
  );
};

/** Un personnage en pied. */
export const Pantin: React.FC<Pose & { a: Allure }> = ({ a, x = 540, y = 1600, z = 1, s, parle = 0, moue = "neutre", regard = { x: 0, y: 0 }, mg, md, gg = "poing", gd = "poing", rg, rd, tete = 0, penche = 0, miroir, clin, objetG, objetD }) => {
  const id = "p" + useId().replace(/[^a-zA-Z0-9]/g, ""), k = a.carrure ?? 1, t = a.taille ?? 1, tenue = a.tenue ?? "pull", souffle = Math.sin(s * 2.1 + k * 9) * 3, ep = 132 * k, d = a.detail ?? "#F6F4FF", des = a.dessous ?? "#FFFFFF", w = 62 * (0.7 + 0.3 * k);
  const long = tenue === "manteau" || tenue === "blouse" ? -150 : tenue === "robe" ? -120 : -296, evase = tenue === "robe" ? 1.5 : long > -200 ? 1.16 : 1;
  const tronc = `M${-70 * k} -650 C${-150 * k} -640 ${-172 * k} -560 ${-150 * k} -440 L${-140 * k * evase} ${long} Q0 ${long + 22} ${140 * k * evase} ${long} L${150 * k} -440 C${172 * k} -560 ${150 * k} -640 ${70 * k} -650 Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${(miroir ? -1 : 1) * z * t} ${z * t}) rotate(${penche})`}>
      <ellipse rx={190 * k} ry={24} fill="#000" opacity={0.22} />
      {a.cape && <path d={`M${-90 * k} -640 C${-250 * k + Math.sin(s * 2.4) * 14} -420 ${-230 * k + Math.sin(s * 2) * 18} -200 ${-250 * k + Math.sin(s * 2.2) * 20} -70 Q0 -20 ${240 * k + Math.sin(s * 2.6) * 20} -70 C${230 * k} -200 ${250 * k} -420 ${90 * k} -640 Z`} fill={a.cape} />}
      {a.derriere}
      {tenue !== "robe" && [-1, 1].map((c) => <path key={c} d={`M${c * 62 * k} -330 L${c * 70 * k} -46`} stroke={c > 0 ? ton(a.bas ?? "#232842", 0.86) : a.bas ?? "#232842"} strokeWidth={92 * (0.6 + 0.4 * k)} strokeLinecap="butt" />)}
      {tenue === "robe" && [-1, 1].map((c) => <path key={c} d={`M${c * 56} -150 V-40`} stroke={ton(a.peau, c > 0 ? 0.86 : 1)} strokeWidth={44} />)}
      {[-1, 1].map((c) => <path key={c} d={`M${c * 24 * k} 0 V-30 Q${c * 34 * k} -58 ${c * 76 * k} -56 Q${c * 138 * k} -46 ${c * 142 * k} 0 Z`} fill={a.chaussures ?? "#11142A"} />)}
      <g transform={`translate(0 ${souffle})`}>
        <path d="M-40 -700 H40 V-620 Q0 -590 -40 -620 Z" fill={ton(a.peau, 0.82)} />
        <clipPath id={id}><path d={tronc} /></clipPath><path d={tronc} fill={a.habit} />
        <g clipPath={`url(#${id})`}>
          {(tenue === "costume" || tenue === "manteau" || tenue === "blouse") && <><path d={`M${-62 * k} -660 L0 -450 L${62 * k} -660 Z`} fill={des} /><path d={`M${-62 * k} -660 L${-104 * k} -560 L${-66 * k} -540 L0 -440 L${66 * k} -540 L${104 * k} -560 L${62 * k} -660 L0 -470 Z`} fill={ton(a.habit, 0.8)} /><path d={`M0 -440 V${long + 30}`} stroke={ton(a.habit, 0.7)} strokeWidth={7} />{tenue === "costume" ? <path d="M-15 -640 H15 L22 -520 L0 -478 L-22 -520 Z" fill={d} /> : [-400, -330, -260].map((v) => <circle key={v} cx={20} cy={v} r={9} fill={d} />)}</>}
          {tenue === "survet" && <><path d={`M0 -660 V${long + 30}`} stroke={d} strokeWidth={8} /><path d={`M${-128 * k} -650 L${-112 * k} -290 M${128 * k} -650 L${112 * k} -290`} stroke={d} strokeWidth={14} opacity={0.9} /></>}
          {tenue === "combi" && <><path d={`M0 -660 V${long + 30}`} stroke={ton(a.habit, 0.7)} strokeWidth={8} /><rect x={-104 * k} y={-560} width={64} height={58} rx={6} fill={ton(a.habit, 0.82)} /><rect x={-170 * k} y={-352} width={340 * k} height={30} fill={ton(a.habit, 0.62)} /></>}
          <rect x={4} y={-700} width={400} height={700} fill="#000" opacity={OMBRE} />
        </g>
        {tenue === "tablier" && <><path d={`M${-74 * k} -560 H${74 * k} L${116 * k} -430 L${128 * k} -190 Q0 -160 ${-128 * k} -190 L${-116 * k} -430 Z`} fill={des} /><path d={`M${-74 * k} -556 L-46 -648 M${74 * k} -556 L46 -648`} stroke={des} strokeWidth={18} /><rect x={-56} y={-400} width={112} height={80} rx={10} fill={ton(des, 0.86)} /></>}
        {(tenue === "colroule" || tenue === "survet") && <path d="M-58 -706 Q0 -686 58 -706 L62 -630 Q0 -600 -62 -630 Z" fill={ton(a.habit, tenue === "survet" ? 0.85 : 1.16)} />}
        {a.surCorps}
        {a.cape && <path d={`M${-92 * k} -664 Q0 -596 ${92 * k} -664 L${84 * k} -616 Q0 -550 ${-84 * k} -616 Z`} fill={ton(a.cape, 0.85)} />}
        <g transform={`translate(0 -690) rotate(${tete + parle * 2.4 * Math.sin(s * 15)}) translate(0 -128)`}><Visage a={a} s={s} parle={parle} moue={moue} regard={regard} clin={clin} /></g>
        <Bras e={[-ep, -590]} m={mg ?? [-168 * k, -300]} w={w} c={ton(a.habit, 0.93)} peau={a.peau} geste={gg} rot={rg} sens={-1} objet={objetG} manchette={tenue === "costume" ? des : undefined} />
        <Bras e={[ep, -590]} m={md ?? [168 * k, -300]} w={w} c={ton(a.habit, 0.82)} peau={a.peau} geste={gd} rot={rd} sens={1} objet={objetD} manchette={tenue === "costume" ? des : undefined} />
      </g>
    </g>
  );
};
/** Transforme une allure en personnage : `export const Gabriel = perso({ ... })`. */
export const perso = (a: Allure) => { const F: React.FC<Pose & { sur?: Partial<Allure> }> = ({ sur, ...p }) => <Pantin {...p} a={sur ? { ...a, ...sur } : a} />; return Object.assign(F, { allure: a }); };
