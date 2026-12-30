import React from "react";
import { C, alea, borne } from "../kit";

/* La ville de la série : la place, la Grande Horloge, la flaque. Toujours les mêmes d'un épisode à l'autre. */

export const V = {
  cielHaut: "#07161F", cielMilieu: "#0E3540", cielBas: "#25695F",
  loin: "#123F42", mur: ["#1C5A54", "#22675F", "#184D4B", "#2A7267"], toit: "#0F3436",
  pierre: "#4E9686", pierre2: "#3C7F72", sol: "#16413C", sol2: "#0A2222", eau: "#0B2A2E", bord: "#2A6A62",
  fenetre: "#FFCB57", fenetre2: "#C98F2E", eteinte: "#123A3B",
};
/** Hauteur du sol au pied des immeubles. */
export const SOL = 1010;

/** Contour encré autour d'un personnage ou d'un objet : il se détache du décor. */
export const Contour: React.FC<{ e?: number; couleur?: string; children: React.ReactNode }> = ({ e = 7, couleur = C.encre, children }) => {
  const id = `ct${e}${couleur.replace("#", "")}`;
  return (
    <g>
      <defs>
        <filter id={id} x="-15%" y="-15%" width="130%" height="130%">
          <feMorphology in="SourceAlpha" operator="dilate" radius={e} result="gros" />
          <feFlood floodColor={couleur} /><feComposite in2="gros" operator="in" result="trait" />
          <feMerge><feMergeNode in="trait" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g filter={`url(#${id})`}>{children}</g>
    </g>
  );
};

/** Une étoile à cinq branches. */
export const Etoile: React.FC<{ x: number; y: number; r: number; c?: string; rot?: number; o?: number }> = ({ x, y, r, c = C.creme, rot = 0, o = 1 }) => (
  <path d={Array.from({ length: 10 }).map((_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, q = i % 2 ? r * 0.45 : r; return `${i ? "L" : "M"}${Math.cos(a) * q} ${Math.sin(a) * q}`; }).join(" ") + " Z"} transform={`translate(${x} ${y}) rotate(${rot})`} fill={c} opacity={o} strokeLinejoin="round" stroke={c} strokeWidth={r * 0.2} />
);

/** `etoiles` de 0 (ciel vide) à 1 : elles s'allument une par une. */
export const Ciel: React.FC<{ etoiles?: number; s?: number }> = ({ etoiles = 1, s = 0 }) => (
  <g>
    <defs><linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={V.cielHaut} /><stop offset="0.55" stopColor={V.cielMilieu} /><stop offset="1" stopColor={V.cielBas} /></linearGradient></defs>
    <rect x={-700} y={-900} width={2500} height={SOL + 960} fill="url(#ciel)" />
    {etoiles > 0 && Array.from({ length: 58 }).map((_, i) => {
      const x = alea(8, i) * 1260 - 90, y = alea(9, i) * 800 - 20, v = borne((etoiles - (i / 58) * 0.85) / 0.15), o = v * (0.45 + 0.5 * Math.abs(Math.sin(s * (0.7 + alea(11, i)) + i)));
      return v <= 0 ? null : i % 3 === 0 ? <Etoile key={i} x={x} y={y} r={(8 + 7 * alea(10, i)) * v} rot={alea(12, i) * 70} o={o} /> : <circle key={i} cx={x} cy={y} r={(2.2 + 2.8 * alea(10, i)) * v} fill={C.creme} opacity={o} />;
    })}
  </g>
);

export const Lune: React.FC<{ x: number; y: number; r?: number; halo?: number }> = ({ x, y, r = 62, halo = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r * 2.3} fill={C.creme} opacity={0.05 * halo} /><circle r={r * 1.6} fill={C.creme} opacity={0.08 * halo} />
    <circle r={r} fill={C.creme} />
    {[[-0.35, -0.4, 0.2], [0.42, -0.18, 0.13], [0.1, 0.45, 0.24], [-0.55, 0.3, 0.1]].map(([a, b, k], i) => <circle key={i} cx={a * r} cy={b * r} r={k * r} fill="#E2D0A6" />)}
  </g>
);

/** Le cadran seul. h et m placent les aiguilles, s la trotteuse (60 = le cran de trop). */
export const Cadran: React.FC<{ x: number; y: number; r: number; h?: number; m?: number; sec?: number; trop?: boolean; allume?: number }> = ({ x, y, r, h = 11, m = 59, sec, trop, allume = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    {allume > 0 && <circle r={r * 1.55} fill={C.jaune} opacity={0.1 * allume} />}
    <circle r={r * 1.13} fill={C.encre} /><circle r={r * 1.07} fill={C.jaune} /><circle r={r * 0.96} fill={C.creme} />
    {Array.from({ length: r > 150 ? 60 : 12 }).map((_, i) => {
      const n = r > 150 ? 60 : 12, gros = r > 150 ? i % 5 === 0 : i % 3 === 0;
      return <rect key={i} x={-r * (gros ? 0.03 : 0.014)} y={-r * 0.9} width={r * (gros ? 0.06 : 0.028)} height={r * (gros ? 0.17 : 0.08)} rx={r * 0.014} fill={C.encre} transform={`rotate(${(i / n) * 360})`} />;
    })}
    {trop && <rect x={-r * 0.035} y={-r * 1.16} width={r * 0.07} height={r * 0.36} rx={r * 0.035} fill={C.corail} stroke={C.encre} strokeWidth={r * 0.02} transform="rotate(3)" />}
    <rect x={-r * 0.045} y={-r * 0.52} width={r * 0.09} height={r * 0.62} rx={r * 0.045} fill={C.encre} transform={`rotate(${(h % 12) * 30 + m / 2})`} />
    <rect x={-r * 0.032} y={-r * 0.8} width={r * 0.064} height={r * 0.92} rx={r * 0.032} fill={C.encre} transform={`rotate(${m * 6})`} />
    {sec !== undefined && <rect x={-r * 0.012} y={-r * 0.86} width={r * 0.024} height={r * 1.06} rx={r * 0.012} fill={C.corail} transform={`rotate(${sec * 6})`} />}
    <circle r={r * 0.075} fill={C.corail} stroke={C.encre} strokeWidth={r * 0.03} />
  </g>
);

/** La Grande Horloge. Derrière la vitre, la tige du balancier bat dans le vide : au bout, un crochet et rien d'autre. */
export const Tour: React.FC<{ x: number; y?: number; s: number; z?: number; h?: number; m?: number; allume?: number }> = ({ x, y = SOL, s, z = 1, h = 11, m = 59, allume = 1 }) => {
  const a = 11 * Math.sin(s * Math.PI);
  return (
    <g transform={`translate(${x} ${y}) scale(${z})`}>
      <path d="M-4 -646 v-34 h8 v34 Z" fill={C.jaune} />
      <path d="M-112 -540 L0 -650 L112 -540 Z" fill="#B5432F" /><path d="M0 -650 L112 -540 L40 -540 Z" fill={C.encre} opacity={0.18} />
      <rect x={-104} y={-544} width={208} height={184} fill={V.pierre} /><rect x={-122} y={-552} width={244} height={22} rx={6} fill={V.pierre2} />
      <rect x={-122} y={-372} width={244} height={24} rx={6} fill={V.pierre2} /><rect x={-92} y={-350} width={184} height={360} fill={V.pierre} />
      <rect x={52} y={-350} width={40} height={360} fill={C.encre} opacity={0.14} /><rect x={62} y={-530} width={42} height={158} fill={C.encre} opacity={0.14} />
      <Cadran x={0} y={-452} r={68} h={h} m={m} allume={allume} />
      <rect x={-46} y={-318} width={92} height={204} rx={46} fill={C.encre} /><rect x={-38} y={-310} width={76} height={188} rx={38} fill="#E8A93A" />
      <clipPath id="vitre"><rect x={-38} y={-310} width={76} height={188} rx={38} /></clipPath>
      <g clipPath="url(#vitre)"><g transform={`rotate(${a} 0 -330)`}><rect x={-4} y={-330} width={8} height={150} fill={C.encre} /><path d="M0 -184 a15 15 0 1 0 15 15" fill="none" stroke={C.encre} strokeWidth={8} strokeLinecap="round" /></g></g>
      <path d="M-34 10 V-56 a34 34 0 0 1 68 0 V10 Z" fill={C.encre} /><path d="M-25 10 V-54 a25 25 0 0 1 50 0 V10 Z" fill="#7A4A2A" /><circle cx={13} cy={-26} r={5} fill={C.jaune} />
    </g>
  );
};

type Im = { x: number; w: number; h: number; c: string; toit?: "plat" | "pointe" | "cheminee"; g?: number; rez?: boolean };
export const Immeuble: React.FC<Im & { y?: number; fenetres?: boolean; reflets?: number }> = ({ x, w, h, c, toit = "plat", g = 1, y = SOL, fenetres = true, rez = false, reflets = 0 }) => {
  const nb = Math.max(1, Math.floor((w - 24) / 62)), pas = (w - 24) / nb, lignes = Math.floor((h - (rez ? 150 : 50)) / 84);
  return (
    <g transform={`translate(${x} ${y - h})`}>
      {toit === "cheminee" && <rect x={w * 0.66} y={-52} width={34} height={70} fill={V.toit} />}
      {toit === "pointe" ? <path d={`M-10 2 L${w / 2} -74 L${w + 10} 2 Z`} fill={V.toit} /> : <rect x={-8} y={-12} width={w + 16} height={20} rx={6} fill={V.toit} />}
      <rect width={w} height={h + 6} fill={c} /><rect x={w - 18} width={18} height={h + 6} fill={C.encre} opacity={0.13} />
      {fenetres && Array.from({ length: nb * lignes }).map((_, i) => {
        const k = alea(g, i), fx = 12 + (i % nb) * pas + pas / 2 - 18, fy = 34 + Math.floor(i / nb) * 84;
        return (<g key={i} transform={`translate(${fx} ${fy})`}>
          <rect width={36} height={50} rx={4} fill={k > 0.56 ? V.fenetre : k > 0.38 ? V.fenetre2 : V.eteinte} />
          <path d="M18 0 V50 M0 24 H36" stroke={c} strokeWidth={4} />
          {reflets > 0 && <path d="M6 40 L26 6 M16 46 L32 18" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.75 * reflets} />}
        </g>);
      })}
    </g>
  );
};

/** Une vitrine de magasin avec son store rayé. */
export const Boutique: React.FC<{ x: number; w: number; nom: string; couleur?: string; y?: number; reflets?: number; children?: React.ReactNode }> = ({ x, w, nom, couleur = C.corail, y = SOL, reflets = 0, children }) => {
  const n = Math.round(w / 38), p = w / n;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={0} y={-196} width={w} height={200} fill="#0F3436" />
      <rect x={14} y={-128} width={w - 28} height={106} rx={4} fill="#FFE2A0" />
      {children}
      {reflets > 0 && <g opacity={0.8 * reflets} stroke="#fff" strokeLinecap="round"><path d={`M${w * 0.3} -36 L${w * 0.52} -118`} strokeWidth={13} /><path d={`M${w * 0.44} -34 L${w * 0.64} -116`} strokeWidth={6} /></g>}
      <rect x={-6} y={-228} width={w + 12} height={50} rx={8} fill={C.encre} />
      <text x={w / 2} y={-192} textAnchor="middle" fontFamily="Bowlby" fontSize={Math.min(32, (w - 16) / (nom.length * 0.8))} fill={C.creme}>{nom}</text>
      {Array.from({ length: n }).map((_, i) => <path key={i} d={`M${i * p} -178 h${p} v34 a${p / 2} ${p / 2} 0 0 1 ${-p} 0 Z`} fill={i % 2 ? C.creme : couleur} />)}
    </g>
  );
};

export const Lampadaire: React.FC<{ x: number; y?: number; h?: number; z?: number; allume?: number; plie?: number }> = ({ x, y = SOL + 40, h = 330, z = 1, allume = 1, plie = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${z})`}>
    <path d={`M0 0 Q ${plie * 0.2} ${-h * 0.5} ${plie} ${-h}`} fill="none" stroke={C.encre} strokeWidth={17} strokeLinecap="round" /><rect x={-24} y={-22} width={48} height={26} rx={8} fill={C.encre} />
    <g transform={`translate(${plie} ${-h}) rotate(${plie * 0.22})`}>
      <circle cy={-34} r={150} fill={C.jaune} opacity={0.07 * allume} /><circle cy={-34} r={86} fill={C.jaune} opacity={0.12 * allume} />
      <path d="M-27 -4 L-34 -62 h68 L27 -4 Z" fill={allume > 0.4 ? "#FFE08A" : "#4A5A46"} stroke={C.encre} strokeWidth={8} strokeLinejoin="round" /><path d="M-42 -62 L0 -92 L42 -62 Z" fill={C.encre} />
    </g>
  </g>
);

/** Tout ce qui se tient debout au fond : ciel, lune, immeubles, tour. Sert deux fois : en vrai, et à l'envers dans la flaque. */
export const Decor: React.FC<{ s: number; reflets?: number; h?: number; m?: number; tour?: number; zTour?: number; lune?: [number, number] | null; simple?: boolean; etoiles?: number; /** Ciel couvert : pas d'étoiles, même si elles existent encore. */ couvert?: boolean }> = ({ s, reflets = 0, h = 11, m = 59, tour = 390, zTour = 1, lune = [840, 545], simple, etoiles = 1, couvert }) => (
  <g>
    <Ciel etoiles={couvert ? 0 : etoiles} s={s} />
    {lune && <Lune x={lune[0]} y={lune[1]} />}
    {!simple && [[-70, 150, 250], [70, 120, 330], [185, 130, 210], [500, 120, 280], [640, 150, 200], [770, 130, 300], [905, 190, 240]].map(([x, w, hh], i) => <Immeuble key={i} x={x} w={w} h={hh} c={V.loin} fenetres={false} toit={i % 2 ? "pointe" : "cheminee"} />)}
    <Immeuble x={-40} w={214} h={430} c={V.mur[0]} g={3} toit="cheminee" rez reflets={reflets} />
    <Immeuble x={520} w={170} h={330} c={V.mur[2]} g={7} toit="pointe" reflets={reflets} rez />
    <Immeuble x={702} w={200} h={280} c={V.mur[1]} g={11} toit="plat" reflets={reflets} rez />
    <Immeuble x={912} w={220} h={400} c={V.mur[3]} g={5} toit="cheminee" rez reflets={reflets} />
    <Tour x={tour} s={s} h={h} m={m} z={zTour} />
    <Boutique x={-46} w={226} nom="COIFFEUR" couleur={C.ciel} reflets={reflets} />
    <Boutique x={540} w={134} nom="CAFÉ" couleur={C.menthe} reflets={reflets} />
    <Boutique x={712} w={184} nom="PAINS" couleur={C.jaune} reflets={reflets} />
    <Boutique x={920} w={210} nom="HÔTEL" couleur={C.corail} reflets={reflets} />
    {etoiles > 0 && [958, 992, 1026].map((x) => <Etoile key={x} x={x} y={SOL - 258} r={17 * borne(etoiles * 1.6)} c={C.jaune} />)}
  </g>
);

export const Sol: React.FC<{ y?: number }> = ({ y = SOL }) => (
  <g>
    <defs>
      <linearGradient id="sol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={V.sol} /><stop offset="0.6" stopColor={V.sol2} /></linearGradient>
      <pattern id="paves" width="132" height="84" patternUnits="userSpaceOnUse">
        {[[4, 4, 58], [70, 4, 58], [-29, 46, 58], [37, 46, 58], [103, 46, 58]].map(([x, y, w], i) => <rect key={i} x={x} y={y} width={w} height={34} rx={13} fill="#2C6E63" opacity={[0.26, 0.16, 0.18, 0.3, 0.18][i]} />)}
      </pattern>
    </defs>
    <rect x={-700} y={y} width={2500} height={2200} fill="url(#sol)" /><rect x={-700} y={y} width={2500} height={2200} fill="url(#paves)" />
    <rect x={-700} y={y} width={2500} height={16} fill={C.encre} opacity={0.35} />
  </g>
);

/** Une flaque. `reflets` de 0 (vide) à 1 ; `children` = ce qui s'y reflète, déjà à l'envers. */
export const Flaque: React.FC<{ x: number; y: number; z?: number; zy?: number; reflets?: number; s: number; id?: string; ronds?: number; children?: React.ReactNode }> = ({ x, y, z = 1, zy, reflets = 0, s, id = "fl", ronds = 1, children }) => {
  const d = "M-372 6 C-366 -78 -170 -98 -18 -94 C176 -104 352 -70 366 -2 C374 74 196 104 14 100 C-184 110 -380 88 -372 6 Z";
  const t = `translate(${x} ${y}) scale(${z} ${zy ?? z})`;
  return (
    <g>
      <path d={d} transform={`${t} scale(1.035 1.07)`} fill={V.bord} opacity={0.55} /><path d={d} transform={t} fill={V.eau} />
      <clipPath id={id}><path d={d} transform={t} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {reflets > 0 && <g opacity={reflets}>{children}</g>}
        {ronds > 0 && [0, 1, 2].map((i) => {
          const p = ((s * 0.55 + i / 3) % 1), cx = x + (alea(40 + i, Math.floor(s * 0.55 + i / 3)) - 0.5) * 560 * z, cy = y + (alea(50 + i, Math.floor(s * 0.55 + i / 3)) - 0.5) * 110 * (zy ?? z);
          return <ellipse key={i} cx={cx} cy={cy} rx={90 * p * z} ry={26 * p * z} fill="none" stroke={V.bord} strokeWidth={5 * (1 - p)} opacity={ronds * (1 - p)} />;
        })}
        {reflets > 0 && [0, 1, 2, 3].map((i) => <rect key={i} x={x - 300 * z + i * 150 * z + Math.sin(s * 1.4 + i) * 26} y={y + (-52 + i * 34) * (zy ?? z)} width={(120 - i * 14) * z} height={6 * z} rx={3} fill="#fff" opacity={0.28 * reflets} />)}
      </g>
    </g>
  );
};

export const Pluie: React.FC<{ s: number; n?: number; force?: number }> = ({ s, n = 90, force = 1 }) => (
  <g stroke="#9CD0D8" strokeWidth={5} strokeLinecap="round" opacity={0.5 * force}>
    {Array.from({ length: n }).map((_, i) => {
      const v = 1500 + 700 * alea(31, i), y = ((alea(32, i) * 2200 + s * v) % 2200) - 140, x = alea(33, i) * 1240 - 80 - y * 0.08;
      return <path key={i} d={`M${x} ${y} l-5 ${46 + 30 * alea(34, i)}`} />;
    })}
  </g>
);

/** Une voiture de profil : l'avant à gauche, l'arrière à droite. `sens={-1}` la retourne. Le point 0,0 est au sol. */
export const Voiture: React.FC<{ x: number; y: number; z?: number; rot?: number; sens?: 1 | -1; couleur?: string; froisse?: number; roule?: number; recule?: boolean; conducteur?: React.ReactNode }> = ({ x, y, z = 1, rot = 0, sens = 1, couleur = C.corail, froisse = 0, roule = 0, recule, conducteur }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sens * z} ${z})`}>
    <path d={`M-178 -42 Q-182 -92 -138 -100 L-98 -108 Q-68 -176 -12 -178 L62 -178 Q112 -176 ${130 - 26 * froisse} -108 L${168 - 34 * froisse} -100 Q${184 - 34 * froisse} -92 ${182 - 40 * froisse} -42 Z`} fill={couleur} />
    <path d="M-72 -108 Q-50 -154 -14 -156 L18 -156 L18 -108 Z" fill="#BFE3E2" /><path d="M34 -156 L60 -156 Q92 -154 106 -108 L34 -108 Z" fill="#BFE3E2" />
    {conducteur && <g transform={`translate(-26 -118) scale(${sens} 1)`}>{conducteur}</g>}
    <path d="M-160 -62 H160" stroke={C.encre} strokeOpacity={0.18} strokeWidth={8} />
    <rect x={-188} y={-58} width={40} height={24} rx={10} fill={C.creme} /><rect x={150 - 34 * froisse} y={-58} width={40} height={24} rx={10} fill={C.creme} />
    <circle cx={-162} cy={-80} r={13} fill="#FFE08A" /><rect x={152 - 34 * froisse} y={-92} width={20} height={26} rx={6} fill={recule ? "#fff" : "#C23A2B"} />
    {froisse > 0 && <path d={`M${140 - 20 * froisse} -104 l-16 20 l18 14 l-20 24`} fill="none" stroke={C.encre} strokeWidth={8} strokeLinejoin="round" opacity={froisse} />}
    {[-98, 100].map((cx) => (<g key={cx} transform={`translate(${cx} -30) rotate(${roule})`}><circle r={35} fill={C.encre} /><circle r={16} fill="#9DB2B8" /><path d="M-13 0 H13 M0 -13 V13" stroke={C.encre} strokeWidth={5} /></g>))}
  </g>
);

export const doux = (x: number) => borne(x) * borne(x) * (3 - 2 * borne(x));
