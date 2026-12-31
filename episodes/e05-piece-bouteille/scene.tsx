import React from "react";
import { E, alea, cles, melange, pop, prog, useTemps } from "../../src/kit";
import {
  A, ASuivre, Aiguille, Aimant, Ardoise, BOUCHON0, BOUCHON1, Bouteille, Candidat, Cent, CinqSecondes, Compteur, Eclate, Ecran, EtToi, Fiche, Fond, FondArene, Frappe, GrandeBoule, Hadrien,
  Interdit, Karaoke, Lunettes, Marteau, Norbert, Odette, PIECE0, Pendule, Piece, Plafond, Plan2, Poing, Porte, PaumeQuiAppuie, ROLES, Table, TireBouchon, Trappe, Vignettage, Vitesse, chute, etoile, horsBouteille,
} from "../../src/arene";

const FORTS = { erreur: A.rouge, trappe: A.rouge, preuve: A.rouge, interdiction: A.rouge, "81": A.or, "7": A.or, "8": A.or, "9": A.or, "10": A.rouge, or: "#FFD04A", bouchee: A.rouge, pousse: A.vert, "22": A.or, etiquette: A.rouge, mer: "#B6E36A" };
const SOL = 1452;
type Trio = [number, number, number];

/** La table de l'énigme, et un fond de couleur. */
const Decor: React.FC<{ s: number; c?: string; l?: string; o?: number }> = ({ s, c = "#2A2A86", l = "#fff", o = 0.16 }) => <g><FondArene s={s} teinte={c} gradins={false} cy={42} sol={SOL + 90} /><Vitesse s={s} y={1000} c={l} o={o} /><Table y={SOL + 6} /></g>;
/** Un point du monde, vu par un personnage penché de `deg` degrés dont les pieds sont en (x, y). */
const vers = (x: number, y: number, z: number, deg: number, px: number, py: number): [number, number] => { const a = (-deg * Math.PI) / 180, dx = (px - x) / z, dy = (py - y) / z; return [dx * Math.cos(a) - dy * Math.sin(a), dx * Math.sin(a) + dy * Math.cos(a)]; };
/** Une poignée d'aiguilles, dans un poing. */
const Poignee: React.FC<{ n: number; x: number; y: number; z?: number; s: number }> = ({ n, x, y, z = 1, s }) => (
  <g transform={`translate(${x} ${y}) scale(${z})`}>{Array.from({ length: n }).map((_, i) => { const a = (i - 4) * 9.5 + Math.sin(s * 9 + i) * 0.8, r = (a * Math.PI) / 180; return <Aiguille key={i} x={Math.sin(r) * 190} y={-Math.cos(r) * 190} rot={a + 90} z={1.2} />; })}<Poing x={0} y={30} z={1.05} /></g>
);
/** Une spirale, pour des yeux qui tournent. */
const spirale = Array.from({ length: 44 }).map((_, i) => { const a = i * 0.42, q = (56 * i) / 43; return `${i ? "L" : "M"}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join(" ");
/** La racine carrée, écrite à la main. */
const Racine81: React.FC<{ p: number }> = ({ p }) => p <= 0 ? null : <g transform={`translate(540 380) rotate(-3) scale(${p})`} strokeLinejoin="round" strokeLinecap="round">{[[A.encre, 62], [A.froid, 26]].map(([c, w], i) => <path key={i} d="M-300 20 L-262 4 L-212 110 L-150 -128 H130" stroke={c as string} strokeWidth={w as number} fill="none" />)}<text x={-126} y={112} fontFamily="Anton" fontSize={230} fill="#fff" stroke={A.encre} strokeWidth={36} paintOrder="stroke">81</text><text x={130} y={112} fontFamily="Anton" fontSize={230} fill={A.or} stroke={A.encre} strokeWidth={36} paintOrder="stroke"> ?</text></g>;

export default () => {
  const T = useTemps(), { s, d, f, mot, parle } = T, B = parle("boule"), N = parle("norbert"), H = parle("hadrien"), O = parle("odette");
  const tBou = mot("accroche", "bouchon") - 0.12, tEt = mot("accroche", "et") - 0.08, tNor = mot("rappel", "norbert") - 0.06, tHad = mot("rappel", "et", 2) - 0.08, tRac = mot("h0", "racine") - 0.08, t7 = mot("n0", "7") - 0.1, tUne = mot("titre", "une") - 0.08, tFais = mot("titre", "fais") - 0.08, tSansB = mot("regle", "et") - 0.08;
  const tSeule = mot("h1", "la") - 0.08, tOr = mot("essai", "la") - 0.08, tLun = f("essai") + 0.1, tMal = mot("essai2", "il") - 0.08, R0 = d("rebours") + 0.05, tIl2 = mot("r1", "il", 2) - 0.08, tP = mot("r1", "pousse"), tSort = mot("r3", "sort"), tCest = mot("n4", "c'est") - 0.08;
  const tTire = d("chute") + 0.2, tC = f("chute") + 0.02, tTouj = mot("reste", "toujours") - 0.06, tDix = mot("f1", "il", 2) - 0.08, tEtiq = mot("f2", "étiquette") + 0.12, tConn = mot("f3", "connaît") - 0.1, tFin = f("n3") + 0.86;
  const tombes = chute(s, tC, 71, 7), vibre = (v: number, a: number) => Math.sin(s * v) * a;
  // le bouchon : le pouce l'enfonce, il cède, il tombe
  const bou: Trio = [cles(s, [[d("r2") + 0.2, 0], [d("r2") + 0.5, BOUCHON1[0]]]), cles(s, [[tIl2 + 0.12, BOUCHON0[1]], [tP + 0.02, -652, E.douce], [tP + 0.17, -652, E.lin], [tP + 0.3, -470, E.lin], [d("r2") + 0.14, -470, E.lin], [d("r2") + 0.5, BOUCHON1[1], E.rebond]]), cles(s, [[tP + 0.2, 0], [d("r2") + 0.14, 5], [d("r2") + 0.44, 90, E.lin]])];
  const saut = Math.max(0, Math.sin(prog(s, d("r2") + 0.3, d("r2") + 0.62) * Math.PI)) * 70;
  // la bouteille penchée : la pièce glisse le long du verre, puis sort par le goulot
  const inc = 128 * E.douce(prog(s, d("r3"), tSort - 0.3)), u = [d("r3") + 0.12, melange(d("r3"), tSort, 0.42), melange(d("r3"), tSort, 0.74), tSort - 0.12, tSort] as const;
  const pg: Trio = [cles(s, [[u[0], -78], [u[1], 98, E.douce], [u[2], 100, E.lin], [u[3], 12, E.lin], [u[4], 8, E.lin]]), cles(s, [[u[0], -66], [u[1], -80, E.lin], [u[2], -330, E.entree], [u[3], -560, E.lin], [u[4], -770, E.lin]]), (s - d("r3")) * 420];
  const bg: Trio = [cles(s, [[d("r3") + 0.2, 64], [u[1], 40], [u[2], -66]]), cles(s, [[d("r3") + 0.2, -72], [u[1], -110], [u[2], -330]]), cles(s, [[d("r3") + 0.2, 90], [u[2], 24]]) + (s > u[2] ? vibre(34, 5) : 0)];
  const main30 = (px: number, py: number) => vers(214, 1790, 1.24, 0, px, py);
  return (
    <>
      {/* 1. une pièce, une bouteille, un bouchon */}
      <Plan2 a={0} b={tBou} de={{ z: 1.06, y: 985 }} vers={{ z: 1.13, y: 990 }} courbe={E.lin} chocs={[[0.04, 16], [mot("accroche", "bouteille"), 12]]}>
        <Decor s={s} c="#3A2A9A" l="#FFE27A" o={0.24} /><Bouteille x={540} y={SOL} s={s} brille={1} eclat={prog(s, mot("accroche", "bouteille") - 0.06, mot("accroche", "bouteille")) * (1 - prog(s, mot("accroche", "bouteille"), mot("accroche", "bouteille") + 0.3))} piece={[-78, -66 - 60 * Math.max(0, Math.sin(prog(s, 0, 0.3) * Math.PI)), -12]} />
      </Plan2>
      <Plan2 a={tBou} b={tEt} entree="frappe" de={{ z: 2.0, x: 540, y: 842 }} vers={{ z: 2.14, x: 540, y: 836 }} chocs={[[mot("accroche", "bouchon"), 16]]}>
        <Decor s={s} c="#6A4A14" l={A.or} o={0.2} /><Bouteille x={540} y={SOL} s={s} />
      </Plan2>
      <Plan2 a={tEt} b={d("rappel") - 0.06} entree="frappe" de={{ z: 1.0, y: 985 }} vers={{ z: 1.07, y: 1000 }} chocs={[[mot("accroche", "interdiction") + 0.06, 30]]}>
        <Decor s={s} c="#7A1730" l={A.rouge} o={0.22} /><Bouteille x={540} y={SOL} s={s} brille={1} /><Interdit x={540} y={760} r={124} p={pop(s, mot("accroche", "interdiction") - 0.04, 0.32)} />
      </Plan2>
      {/* 2. le rappel */}
      <Plan2 a={d("rappel") - 0.06} b={tNor} entree="gauche" de={{ z: 1.08 }} vers={{ z: 1.0 }} chocs={[[mot("rappel", "trappe"), 30]]}>
        <Fond s={s} graine={6} teinte="#7A1730" />{(() => { const t = mot("rappel", "trappe"), o = prog(s, t, t + 0.1), k = s - t - 0.1, y = k > 0 ? 2600 * k * k : 0; return <><Trappe x={540} y={1600} r={260} s={s} ouverte={E.vive(o)} couleur={A.rouge} /><clipPath id="trou5"><path d="M-400 -600 H1500 V1600 H800 A260 78 0 0 1 280 1600 H-400 Z" /></clipPath><g clipPath={k > 0 ? "url(#trou5)" : undefined}><Candidat s={s} n={14} x={540} y={1600 + y} z={1.24} peau="#F0B58A" habit="#2E8C86" chev="#8A3A2A" cheveux="boucles" lunettes tenue="blouse" moue="choc" mg={k > 0 ? [-280, -720] : [-200, -330]} md={k > 0 ? [280, -720] : [200, -330]} sueur={1} tete={k > 0 ? Math.sin(s * 40) * 6 : 0} /></g></>; })()}
      </Plan2>
      <Plan2 a={tNor} b={tHad} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.1, y: 930 }} chocs={[[mot("rappel", "pizzas"), 18]]}>
        <Fond s={s} teinte="#7A3A1C" de={94} /><Vitesse s={s} y={900} c={A.or} o={0.28} r={620} /><Trappe x={510} y={1570} r={262} s={s} couleur={A.or} /><Norbert s={s} x={510} y={1580} z={1.1} moue="sourire" regard={{ x: 0.5, y: 0.1 }} />
      </Plan2>
      <Plan2 a={tHad} b={d("h0") - 0.07} entree="droite" de={{ z: 1.0, x: 540 }} vers={{ z: 1.18, x: 570, y: 900 }} chocs={[[mot("rappel", "preuve"), 20]]}>
        <Eclate s={s} c="#1C3F7A" l={A.froid} o={0.26} y={760} /><Hadrien s={s} x={500} y={2380} z={1.95} moue="soupcon" regard={{ x: vibre(5, 0.7), y: 0.1 }} reflet={0.1} mg={[-160, -330]} md={[214, -742]} tete={3} />
        <g transform={`translate(${618 + vibre(5, 22)} ${700 + vibre(3.4, 12)})`}><path d="M118 118 L250 262" stroke={A.encre} strokeWidth={74} strokeLinecap="round" /><path d="M122 122 L250 262" stroke="#C4603A" strokeWidth={46} strokeLinecap="round" /><circle r={196} fill={A.encre} /><circle r={178} fill="#F4CDAE" /><ellipse rx={150} ry={132} fill="#fff" stroke={A.encre} strokeWidth={12} /><circle cx={vibre(5, 46)} r={76} fill="#59D8FF" /><circle cx={vibre(5, 50)} r={44} fill={A.encre} /><circle cx={vibre(5, 50) + 18} cy={-18} r={15} fill="#fff" /><path d="M-178 -40 A182 182 0 0 1 178 -40 Q0 -112 -178 -40 Z" fill="#D29E7C" stroke={A.encre} strokeWidth={11} /><circle r={184} fill="none" stroke="#E8EEFA" strokeWidth={18} /><path d="M-130 -96 A162 162 0 0 1 -60 -150" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" /></g>
      </Plan2>
      {/* 3. la question piège, et les aiguilles */}
      <Plan2 a={d("h0") - 0.07} b={tRac} entree="frappe" de={{ z: 1.0, x: 520 }} vers={{ z: 1.08, x: 550 }}>
        <Fond s={s} graine={13} /><Trappe x={270} y={1590} r={230} s={s} /><Trappe x={810} y={1590} r={250} s={s} couleur={A.or} /><Norbert s={s} x={836} y={1600} z={1.06} moue="neutre" regard={{ x: -0.9, y: -0.4 }} /><Hadrien s={s} x={262} y={1600} z={1.24} moue="colere" parle={H} regard={{ x: 0.9, y: 0.2 }} mg={[-150, -330]} md={[142, -500]} gd="index" rd={-2} tete={4} penche={2} />
      </Plan2>
      <Plan2 a={tRac} b={f("h0") + 0.08} entree="frappe" de={{ z: 1.0, y: 1000 }} vers={{ z: 1.1, y: 980 }} chocs={[[mot("h0", "81"), 16]]}>
        <Eclate s={s} c="#1C3F7A" l={A.froid} o={0.32} /><Hadrien s={s} x={540} y={2460} z={1.85} moue="malin" parle={H} regard={{ x: 0, y: 0 }} reflet={0.5} />
      </Plan2>
      <Plan2 a={f("h0") + 0.08} b={d("o0") - 0.06} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.14, y: 920 }} courbe={E.lin}>
        <Fond s={s} graine={3} regard={-0.4} /><Norbert s={s} x={500} y={2170} z={1.9} moue="peur" sueur={1} regard={{ x: vibre(16, 0.9), y: -0.2 }} boite={false} tete={vibre(30, 1.4)} />
      </Plan2>
      <Plan2 a={d("o0") - 0.06} b={d("n0") - 0.06} entree="droite" de={{ z: 1.0, rot: -2 }} vers={{ z: 1.1, rot: 1 }} chocs={[[mot("o0", "mes"), 14]]}>
        <Eclate s={s} c="#6A3A9A" l="#E8C8FF" o={0.3} y={900} /><Odette s={s} x={540} y={2040} z={1.78} moue="malin" regard={{ x: 0.7, y: -0.4 }} parle={O} tricot={0} mg={[-206, -500]} md={[206, -500]} gg="paume" gd="paume" rg={-120} rd={-60} tete={-4} />
        {Array.from({ length: 10 }).map((_, i) => { const t = s - d("o0") + 0.06 - (i % 5) * 0.05, k = i < 5 ? -1 : 1, vx = k * (60 + 150 * alea(51, i)) - k * (i % 2) * 330; return t < 0 ? null : <Aiguille key={i} x={540 + k * 350 + vx * t} y={1110 - (820 + 260 * alea(53, i)) * t + 1900 * t * t} rot={(k > 0 ? 200 : -20) + i * 23 + k * t * (240 + 200 * alea(52, i))} z={0.96} etiquette={i === 3 ? "" : undefined} bal={Math.sin(s * 14) * 30} />; })}
      </Plan2>
      <Plan2 a={d("n0") - 0.06} b={t7} entree="bas" de={{ z: 1.0, y: 1040 }} vers={{ z: 1.1, y: 1080 }}>
        <Fond s={s} graine={9} /><Norbert s={s} x={250} y={1960} z={1.36} moue="blase" parle={N} boite={false} penche={22} regard={{ x: 0.7, y: 0.9 }} mg={[-250, -300]} md={[290 + vibre(10, 14), -330]} gd="paume" rd={20} coude="bas" />
        {Array.from({ length: 10 }).map((_, i) => { const parti = i < 6 && s > d("n0") + 0.12 + i * 0.13; return parti ? null : <Aiguille key={i} x={[790, 640, 900, 730, 560, 860, 690, 480, 800, 930][i]} y={[1640, 1700, 1730, 1770, 1660, 1590, 1840, 1760, 1860, 1500][i]} rot={[12, -20, 40, -8, 66, 24, -30, 15, 4, -34][i]} z={0.92} etiquette={i === 9 ? "" : undefined} />; })}
      </Plan2>
      <Plan2 a={t7} b={d("h2") - 0.07} entree="frappe" de={{ z: 1.0, y: 1000 }} vers={{ z: 1.1, y: 990 }} chocs={[[mot("n0", "7"), 10], [mot("n0", "8"), 12], [mot("n0", "9"), 26]]}>
        <Eclate s={s} c="#9A3318" l={A.or} o={0.34} y={1040} /><Poignee n={s < mot("n0", "7") ? 6 : s < mot("n0", "8") ? 7 : s < mot("n0", "9") ? 8 : 9} x={540} y={1290} s={s} />
      </Plan2>
      <Plan2 a={d("h2") - 0.07} b={d("titre") - 0.08} entree="frappe" de={{ z: 1.0, rot: -1.5 }} vers={{ z: 1.16, rot: 1 }} courbe={E.lin}>
        <Eclate s={s} c="#1C3F7A" l={A.froid} o={0.3} y={900} /><Hadrien s={s} x={540} y={2560} z={2.0} moue="choc" parle={H} regard={{ x: 0.5, y: 0.3 }} reflet={0.12} tete={vibre(26, 0.8)} />
      </Plan2>
      {/* 4. l'énigme */}
      <Plan2 a={d("titre") - 0.08} b={tUne} entree="frappe" eclair de={{ z: 1.02 }} vers={{ z: 1.1 }} chocs={[[mot("titre", "cinq"), 18]]}>
        <Fond s={s} rang={false} /><GrandeBoule s={s} y={1010} r={330} tete="malin" parle={B} ampoules={prog(s, d("titre") - 0.1, tUne)} />
      </Plan2>
      <Plan2 a={tUne} b={tFais} entree="bas" de={{ z: 2.1, x: 470, y: 1340 }} vers={{ z: 1.0, x: 540, y: 1010 }} courbe={E.douce} chocs={[[mot("titre", "bouteille"), 12]]}>
        <Decor s={s} /><Bouteille x={540} y={SOL} z={0.92} s={s} brille={1} />
      </Plan2>
      <Plan2 a={tFais} b={d("regle") - 0.06} entree="frappe" de={{ z: 1.34, x: 540, y: 1130 }} vers={{ z: 1.44, x: 540, y: 1110 }} chocs={[[tFais + 0.2, 10], [tFais + 0.46, 10]]}>
        <Decor s={s} c="#1E5B4C" l={A.vert} o={0.18} />{(() => { const k = ((s - tFais) / 0.27) % 1, h = Math.sin(k * Math.PI) * 330; return <Bouteille x={540} y={SOL} s={s} brille={1} piece={[-20, -66 - h, (s - tFais) * 380]} />; })()}
      </Plan2>
      <Plan2 a={d("regle") - 0.06} b={tSansB} entree="frappe" de={{ z: 1.0, y: 1010 }} vers={{ z: 1.08, y: 1020 }} chocs={[[mot("regle", "casser") + 0.05, 24]]}>
        <Decor s={s} c="#7A1730" l={A.rouge} o={0.2} /><Bouteille x={380} y={SOL} z={0.92} s={s} /><Marteau x={760} y={1130} z={0.86} rot={-16 + 24 * Math.sin(prog(s, d("regle"), mot("regle", "casser")) * Math.PI)} /><Interdit x={780} y={1240} r={200} p={pop(s, mot("regle", "casser") - 0.02, 0.32)} />
      </Plan2>
      <Plan2 a={tSansB} b={d("h1") - 0.07} entree="gauche" de={{ z: 1.0, y: 1010 }} vers={{ z: 1.1, y: 1000 }} chocs={[[mot("regle", "retirer") + 0.05, 24]]}>
        <Decor s={s} c="#7A1730" l={A.rouge} o={0.2} /><Bouteille x={380} y={SOL} z={0.92} s={s} /><TireBouchon x={790} y={1400} z={1.16} rot={8 + vibre(9, 4)} /><Interdit x={780} y={1220} r={200} p={pop(s, mot("regle", "retirer") - 0.02, 0.32)} />
      </Plan2>
      <Plan2 a={d("h1") - 0.07} b={tSeule} entree="frappe" de={{ z: 1.0, rot: 1.5 }} vers={{ z: 1.1, rot: -1 }} chocs={[[mot("h1", "issue"), 16]]}>
        <Eclate s={s} c="#1C4A8A" l={A.froid} o={0.3} /><Hadrien s={s} x={480} y={2290} z={1.62} moue="malin" parle={H} mg={[-160, -330]} md={[250, -520]} gd="paume" rd={-34} regard={{ x: 0, y: 0 }} tete={3} />
      </Plan2>
      <Plan2 a={tSeule} b={d("essai") - 0.07} entree="droite" de={{ z: 1.24, x: 540, y: 960 }} vers={{ z: 1.34, x: 540, y: 960 }} chocs={[[mot("h1", "bouchée"), 22]]}>
        <Decor s={s} c="#241D5C" o={0.12} /><Bouteille x={400} y={SOL + 110} s={s} />{(() => { const p = pop(s, mot("h1", "sortie") - 0.06, 0.3); return p <= 0 ? null : <g transform={`translate(770 836) scale(${p * 1.06})`}><rect x={-104} y={-52} width={208} height={104} rx={14} fill="#0F0C26" stroke={A.encre} strokeWidth={10} /><rect x={-94} y={-42} width={188} height={84} rx={9} fill="none" stroke={A.rouge} strokeWidth={6} /><text textAnchor="middle" y={27} fontFamily="Anton" fontSize={70} fill={A.rouge}>SORTIE</text><path d="M-112 0 H-196 M-168 -34 L-204 0 L-168 34" stroke={A.rouge} strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>; })()}
      </Plan2>
      {/* 5. le numéro 30 et son aimant */}
      {([[d("essai") - 0.07, tOr, 0], [tOr, tLun - 0.04, 1], [tLun - 0.04, d("h6") - 0.04, 2]] as Trio[]).map(([a, b, k]) => (
        <Plan2 key={k} a={a} b={b} entree={k === 0 ? "droite" : "frappe"} de={[{ z: 1.0, x: 540, y: 1010 }, { z: 1.9, x: 770, y: 1330 }, { z: 1.04, x: 552, y: 1060 }][k]} vers={[{ z: 1.08, x: 560, y: 1020 }, { z: 2.1, x: 780, y: 1350 }, { z: 1.16, x: 580, y: 1100 }][k]} chocs={k === 2 ? [[tLun + 0.2, 26]] : [[mot("essai", "aimant"), 14]]}>
          <Decor s={s} c="#7A2A5A" l="#FFC8F0" o={0.18} /><Bouteille x={860} y={SOL} z={0.94} s={s} brille={k === 1 ? 1 : 0.5} />
          <Candidat s={s} n={30} x={214} y={1790} z={1.24} peau="#8A5A3C" habit="#1FA7A0" pantalon="#2B2F4A" chev="#241630" cheveux="chignon" tenue="pull" moue={k === 2 ? "choc" : "sourire"} regard={{ x: 1, y: 0.1 }} mg={main30(414, 1330)} md={main30(436, 1180)} />
          <Aimant x={646} y={1240 + vibre(18, 3)} z={0.86} s={s} force={s > mot("essai", "aimant") ? 1 : 0} />
          {k === 1 && [0, 1, 2].map((i) => { const u2 = ((s - tOr) * 0.9 + i / 3) % 1; return s < mot("essai", "elle") ? null : <text key={i} x={846 + u2 * 56 + Math.sin(u2 * 7) * 10} y={1352 - u2 * 170} fontFamily="Anton" fontSize={36 + 44 * u2} fill="#fff" stroke={A.encre} strokeWidth={12} paintOrder="stroke" opacity={Math.min(1, 2.4 * (1 - u2))}>Z</text>; })}
          {k === 2 && (() => { const v = E.entree(prog(s, tLun, tLun + 0.2)), w = s > tLun + 0.2 ? Math.sin((s - tLun - 0.2) * 60) * 14 * Math.exp(-(s - tLun - 0.2) * 9) : 0; return <Lunettes x={melange(1240, 700, v)} y={melange(480, 1240, v) + w} z={1.6} rot={melange(560, 90, v) + w} />; })()}
        </Plan2>))}
      <Plan2 a={d("h6") - 0.04} b={d("essai2") - 0.07} entree="coupe" de={{ z: 1.0, rot: -2 }} vers={{ z: 1.1, rot: 2 }}>
        <Eclate s={s} c="#1C3F7A" l={A.froid} o={0.26} /><Hadrien s={s} x={540} y={2360} z={1.7} moue="peur" parle={H} lunettes={false} regard={{ x: vibre(8, 0.9), y: 0 }} mg={[-246 + vibre(9, 20), -620]} md={[246 + vibre(11, 20), -640]} gg="paume" gd="paume" rg={-150} rd={-30} tete={vibre(7, 5)} />
      </Plan2>
      {/* 6. le numéro 6 et le mal de mer */}
      <Plan2 a={d("essai2") - 0.07} b={tMal} entree="gauche" de={{ z: 1.0, y: 1000 }} vers={{ z: 1.1, y: 1020 }} chocs={[[mot("essai2", "secoue"), 14], [mot("essai2", "heure"), 14]]}>
        <Eclate s={s} c="#8A4A14" l={A.or} y={1000} o={0.24} />{(() => { const h = vibre(44, 34), r = vibre(31, 12); return <><Candidat s={s} n={6} x={440} y={1810 + h * 0.1} z={1.32} peau="#E2A47C" habit="#22222E" pantalon="#4A4F6A" chev="#5A3A1E" cheveux="carre" tenue="pull" moue="colere" sueur={1} regard={{ x: 0, y: 0.6 }} tete={vibre(40, 4)} mg={[-86, -350 + h * 0.8]} md={[86, -350 + h * 0.8]} /><Bouteille x={440} y={1546 + h} z={0.56} rot={r + 4.1} s={s} piece={[vibre(37, 90), -200 + vibre(53, 120), s * 900]} />{[-1, 1].map((k) => <path key={k} d={`M${440 + k * 210} 1220 q${k * 26} 60 0 120 M${440 + k * 262} 1190 q${k * 30} 90 0 180`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.5 + 0.4 * Math.sin(s * 40)} />)}</>; })()}
        <Pendule x={850} y={860} r={126} min={60 * E.douce(prog(s, d("essai2"), mot("essai2", "heure") + 0.1))} part={60 * E.douce(prog(s, d("essai2"), mot("essai2", "heure") + 0.1)) - 0.01} />
      </Plan2>
      <Plan2 a={tMal} b={d("metier") - 0.07} entree="frappe" de={{ z: 1.0, rot: -5 }} vers={{ z: 1.1, rot: 5 }} courbe={E.douce}>
        <Eclate s={s} c="#3E5A1E" l="#D8F59A" y={900} o={0.2} />{(() => { const t = vibre(3.2, 9), z = 2.0, y = 2330; return <><Candidat s={s} n={6} x={540} y={y} z={z} peau="#A9C76B" habit="#22222E" chev="#5A3A1E" cheveux="carre" tenue="pull" moue="peur" tete={t} mg={[-190, -240]} md={[190, -240]} />
          <g transform={`rotate(${t} 540 ${y - 550 * z})`}>{[-1, 1].map((k) => <g key={k} transform={`translate(${540 + k * 48 * z} ${y - 682 * z}) rotate(${k * s * 260})`}><circle r={76} fill="#fff" stroke={A.encre} strokeWidth={15} /><path d={spirale} stroke={A.encre} strokeWidth={11} fill="none" strokeLinecap="round" /></g>)}</g></>; })()}
      </Plan2>
      {/* 7. Norbert et le tire-bouchon */}
      <Plan2 a={d("metier") - 0.07} b={d("toi") - 0.08} entree="frappe" de={{ z: 1.0, y: 970 }} vers={{ z: 1.1, y: 960 }} chocs={[[mot("metier", "tire") + 0.05, 16]]}>
        <Eclate s={s} c="#9A3318" l={A.or} o={0.32} y={900} /><Norbert s={s} x={310} y={1990} z={1.52} moue="malin" boite={false} regard={{ x: 0.8, y: -0.5 }} mg={[-250, -262]} md={[232, -640]} gd="index" rd={-128} coude="bas" tete={5} />
        <circle cx={540} cy={640} r={20} fill="#fff" stroke={A.encre} strokeWidth={9} /><circle cx={604} cy={668} r={32} fill="#fff" stroke={A.encre} strokeWidth={10} /><circle cx={820} cy={820} r={206} fill="#fff" stroke={A.encre} strokeWidth={14} /><TireBouchon x={820} y={972} z={0.9} rot={vibre(3, 6)} /><Interdit x={820} y={822} r={164} p={pop(s, mot("metier", "tire") - 0.04, 0.32)} />
      </Plan2>
      <Plan2 a={d("toi") - 0.08} b={R0 + 0.5} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.1, y: 940 }} chocs={[[mot("toi", "toi"), 26]]}><EtToi s={s} a={d("toi")} parle={B} /></Plan2>
      {/* 8. cinq secondes */}
      <Plan2 a={R0 + 0.5} b={R0 + 1} entree="frappe" de={{ z: 1, y: 1030 }} vers={{ z: 1.05, y: 1040 }}><Decor s={s} c="#241D5C" o={0.12} /><Bouteille x={540} y={SOL - 70} s={s} brille={1} z={0.86} /></Plan2>
      <Plan2 a={R0 + 1} b={R0 + 2} entree="frappe" de={{ z: 1, rot: -1 }} vers={{ z: 1.1, rot: 1 }}>
        <Eclate s={s} c="#1C3F7A" l={A.froid} o={0.2} /><Hadrien s={s} x={540} y={2090} z={1.5} moue="colere" regard={{ x: vibre(9, 0.8), y: 0.8 }} mg={[-170, -560]} md={[110 + vibre(22, 26), -520 + Math.cos(s * 19) * 12]} gd="index" rd={-150} tete={5} />
        {["1 sortie", "1 bouchon", "0 issue", "???"].map((x, i) => <text key={i} x={[96, 742, 96, 860][i]} y={[850, 860, 1010, 1060][i] - (s - R0 - 1) * 60} fontFamily="Anton" fontSize={62} fill={A.froid} opacity={0.8} transform={`rotate(${[-6, 5, 5, -6][i]} ${[130, 860, 130, 880][i]} 900)`}>{x}</text>)}
      </Plan2>
      <Plan2 a={R0 + 2} b={R0 + 3} entree="frappe" de={{ z: 1, rot: 1 }} vers={{ z: 1.08, rot: -1 }}>
        <Eclate s={s} c="#8A4A14" l={A.or} o={0.2} /><Norbert s={s} x={440} y={2110} z={1.6} moue="neutre" boite={false} regard={{ x: 0.6, y: -0.8 }} mg={[-250, -262]} md={[232, -640]} gd="index" rd={-128} coude="bas" tete={5} />
      </Plan2>
      <Plan2 a={R0 + 3} b={R0 + 4} entree="frappe" de={{ z: 1.42, x: 540, y: 900 }} vers={{ z: 1.54, x: 540, y: 900 }}>
        <Decor s={s} c="#1E5B4C" l={A.vert} o={0.2} /><Bouteille x={540} y={SOL + 60} s={s} /><TireBouchon x={748} y={1022} z={0.66} rot={10} /><Interdit x={764} y={914} r={100} />
      </Plan2>
      <Plan2 a={R0 + 4} b={d("r1") - 0.05} entree="frappe" de={{ y: 1530, z: 1.9, x: 510 }} vers={{ y: 1550, z: 2.2, x: 510 }} chocs={[[R0 + 4.05, 14], [R0 + 4.5, 20]]}>
        <Fond s={s} teinte="#7A1730" /><Trappe x={510} y={1570} r={262} s={s} couleur={A.rouge} ouverte={0.08 + 0.2 * prog(s, R0 + 4, R0 + 5) + 0.04 * Math.sin(s * 40)} /><Norbert s={s} x={510} y={1580} z={1.1} moue="peur" penche={Math.sin(s * 40)} />
      </Plan2>
      {/* 9. la solution : il pousse, le bouchon tombe, il penche, la pièce sort */}
      <Plan2 a={d("r1") - 0.05} b={tIl2} entree="frappe" eclair de={{ z: 1.0, y: 1000 }} vers={{ z: 1.08, y: 1010 }}>
        <Decor s={s} c="#1E5B4C" l={A.vert} o={0.18} /><Bouteille x={440} y={SOL} z={0.92} s={s} brille={1} />{(() => { const k = E.entree(prog(s, mot("r1", "pas") - 0.05, tIl2)); return <TireBouchon x={850 + 420 * k} y={1330 - 260 * k} z={1.0} rot={12 + 220 * k} />; })()}<PaumeQuiAppuie x={440} y={SOL - 784 * 0.92 - 24 - 330 * (1 - E.sortie(prog(s, d("r1") - 0.05, tIl2 - 0.2))) + vibre(6, 6)} z={0.8} />
      </Plan2>
      <Plan2 a={tIl2} b={d("r2") - 0.06} entree="frappe" de={{ z: 1.5, x: 590, y: 640 }} vers={{ z: 1.62, x: 580, y: 690 }} chocs={[[tP, 10], [tP + 0.17, 40]]}>
        <Decor s={s} c="#1E5B4C" l={A.vert} o={0.24} /><Bouteille x={540} y={SOL} s={s} bouchon={bou} />{(() => { const leve = 150 * Math.sin(prog(s, tP + 0.04, tP + 0.17) * Math.PI) * (s < tP + 0.17 ? 1 : 0), y = SOL - (s < tP + 0.04 ? 72 - bou[1] : 726) - leve, k = s - tP - 0.17; return <><PaumeQuiAppuie x={540} y={y} z={0.86} />{k > 0 && k < 0.22 && [-160, -140, -40, -20].map((a, i) => <path key={i} d="M150 0 H250" stroke="#fff" strokeWidth={20} strokeLinecap="round" transform={`translate(540 ${SOL - 700}) rotate(${a}) translate(${k * 420} 0)`} opacity={1 - k / 0.22} />)}</>; })()}
      </Plan2>
      <Plan2 a={d("r2") - 0.06} b={d("r3") - 0.06} entree="bas" de={{ z: 1.2, x: 540, y: 1090 }} vers={{ z: 1.3, x: 540, y: 1130 }} chocs={[[d("r2") + 0.28, 22], [d("r2") + 0.46, 10]]}>
        <Decor s={s} c="#1E5B4C" l={A.vert} o={0.18} /><Bouteille x={540} y={SOL} s={s} bouchon={bou} piece={[-78, -66 - saut, -12 + saut * 3]} brille={1} />
      </Plan2>
      <Plan2 a={d("r3") - 0.06} b={tSort + 0.14} entree="coupe" de={{ z: 1.0, x: 540, y: 1000 }} vers={{ z: 1.08, x: 580, y: 1010 }} chocs={[[tSort, 20]]}>
        <Decor s={s} c="#1E5B4C" l={A.vert} o={0.18} />{(() => { const bx = 500, by = melange(SOL, 1372, prog(inc, 0, 60)), dehors = s > tSort, [px, py] = horsBouteille(bx, by, 1, inc, 8, -770), k = s - tSort; return <><Bouteille x={bx} y={by} rot={inc} s={s} bouchon={s > d("r3") + 0.2 ? bg : BOUCHON1} piece={dehors ? null : s > u[0] ? pg : PIECE0} brille={1} />{dehors && <Piece x={px + 900 * k} y={py + 500 * k + 900 * k * k} rot={k * 900} s={s} brille={1} />}</>; })()}
      </Plan2>
      <Plan2 a={tSort + 0.14} b={f("r3") + 0.34} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.12 }} chocs={[[tSort + 0.18, 22]]}>
        <Eclate s={s} c="#B8860B" l="#FFF3B0" o={0.55} y={1010} /><g transform={`translate(540 1010) scale(${3.6 * Math.min(1.08, pop(s, tSort + 0.1, 0.34))}) rotate(${melange(-60, 0, E.sortie(prog(s, tSort + 0.1, tSort + 0.5)))})`}><Piece x={0} y={0} s={s} brille={0.3} /></g>
        {Array.from({ length: 26 }).map((_, i) => { const k = s - tSort - 0.14, a = alea(61, i) * 6.283, v = 700 + 900 * alea(62, i); return <rect key={i} x={-14} y={-9} width={28} height={18} fill={[A.or, A.vert, A.froid, A.rose, "#fff"][i % 5]} stroke={A.encre} strokeWidth={4} transform={`translate(${540 + Math.cos(a) * v * k} ${1010 + Math.sin(a) * v * k + 900 * k * k}) rotate(${k * 700 + i * 40})`} />; })}
      </Plan2>
      <Plan2 a={f("r3") + 0.34} b={d("h3") - 0.07} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.12, y: 930 }}>
        <Fond s={s} graine={3} teinte="#1E6B4C" /><Norbert s={s} x={440} y={2030} z={1.64} moue={s > f("n2") ? "sourire" : "blase"} parle={N} regard={{ x: s < mot("n2", "dit") ? 0.9 : 0, y: s < mot("n2", "dit") ? -0.1 : 0 }} boite={false} mg={[-250, -262]} md={[250, -500]} gd="paume" rd={-70} coude="bas" />
        <g transform={`translate(858 ${1070 - 46 * Math.abs(Math.sin(s * 5))}) scale(${0.25 + 0.75 * Math.abs(Math.cos(s * 6))} 1)`}><Piece x={0} y={0} r={66} s={s} brille={0.7} /></g>
      </Plan2>
      <Plan2 a={d("h3") - 0.07} b={d("n4") - 0.06} entree="frappe" de={{ z: 1.0, rot: -2 }} vers={{ z: 1.26, rot: 1 }} courbe={E.lin}>
        <Eclate s={s} c="#1C3F7A" l={A.froid} o={0.34} y={760} /><Hadrien s={s} x={530} y={2820} z={2.38} moue="choc" regard={{ x: 0, y: 0.35 }} parle={H} reflet={0.12} tete={vibre(30, 0.8)} />
      </Plan2>
      <Plan2 a={d("n4") - 0.06} b={tCest} entree="coupe" de={{ z: 1.0, y: 970 }} vers={{ z: 1.06, y: 950 }}>
        <Eclate s={s} c="#9A3318" l={A.or} o={0.3} y={900} /><Norbert s={s} x={480} y={2130} z={1.8} moue="blase" parle={N} regard={{ x: 0, y: 0 }} boite={false} mg={[-250, -262]} md={[330, -470]} gd="paume" rd={-50} coude="bas" />
      </Plan2>
      <Plan2 a={tCest} b={f("n4") + 0.08} entree="gauche" de={{ z: 1.0, x: 540, y: 1010 }} vers={{ z: 1.12, x: 600, y: 1000 }} chocs={[[mot("n4", "portes"), 20]]}>
        <Eclate s={s} c="#241D5C" y={1000} o={0.14} /><rect x={-900} y={1560} width={3000} height={1400} fill="#1D1946" stroke={A.encre} strokeWidth={14} />
        {(() => { const o = 0.5 * E.sortie(prog(s, mot("n4", "portes"), mot("n4", "portes") + 0.24)), l = melange(300, 70, o), k = l / 300; return <><Porte x={740} y={1562} z={1.4} ouverte={o} lumiere={o} pousse /><g transform={`translate(${740 + 1.4 * (-150 + l / 2)} ${1562 - 1.4 * 452 + 24 * o}) scale(${1.4 * k} 1.4) skewY(${o * 8})`}><rect x={-112} y={-50} width={224} height={100} rx={10} fill="#fff" stroke={A.encre} strokeWidth={9} /><text textAnchor="middle" y={26} fontFamily="Anton" fontSize={62} fill={A.rouge}>POUSSEZ</text></g><Norbert s={s} x={270 + 40 * o} y={1660} z={1.16} moue="blase" boite={false} parle={N} regard={{ x: s < mot("n4", "toutes") ? 0.9 : 0, y: 0 }} mg={[-250, -262]} md={[250 + 60 * o, -400]} gd="paume" rd={0} penche={6 * o} /></>; })()}
      </Plan2>
      {/* 10. l'ardoise, ceux qui tirent, puis sept trappes */}
      <Plan2 a={f("n4") + 0.08} b={tTire} entree="droite" de={{ z: 1.0 }} vers={{ z: 1.1, y: 1000 }}>
        <Fond s={s} graine={7} />{(() => { const t = f("n4") + 0.2, q = s > t + 0.26, r = prog(s, t, t + 0.18); return <><Hadrien s={s} x={540} y={2010} z={1.5} moue={q ? "malin" : "choc"} regard={{ x: q ? 0.9 : -0.9, y: 0 }} mg={[-190, -300]} md={[190, -300]} tete={q ? 3 : -3} /><Ardoise x={540} y={1500 + (q ? 0 : vibre(40, 4))} txt={q ? "POUSSER" : "BOUCHÉ"} w={560} c={q ? A.vert : "#fff"} z={1.12} barre={q ? 0 : r} /></>; })()}
      </Plan2>
      <Plan2 a={tTire} b={tC - 0.1} entree="gauche" de={{ z: 1.0, x: 540, y: 1080 }} vers={{ z: 1.08, x: 570, y: 1090 }} chocs={[[mot("chute", "tiraient"), 10]]}>
        <Eclate s={s} c="#7A3A1C" l={A.or} y={1100} o={0.2} /><rect x={-900} y={1560} width={3000} height={1400} fill="#1D1946" stroke={A.encre} strokeWidth={14} />
        {(() => { const j = vibre(26, 7), z = 0.82, corde = (x: number) => 1080 + (x - 250) * 0.16, G: [number, number, React.ComponentProps<typeof Candidat>][] = [[430, 10, { s, n: 19, peau: "#F6CDA8", habit: "#C4472F", chev: "#C9A253", cheveux: "brosse", tenue: "gilet" }], [655, 12, { s, n: 48, peau: "#8A5A3C", habit: "#7A54C7", chev: "#101018", cheveux: "carre", tenue: "pull" }], [890, 14, { s, n: 71, peau: "#E2A47C", habit: "#3F7D6E", chev: "#B9B9C8", cheveux: "chignon", tenue: "blouse", lunettes: true }]];
          return <><Bouteille x={164 + j * 0.3} y={1560} z={0.5} s={s} brille={1} /><TireBouchon x={164 + j * 0.3} y={1560 - 680 * 0.5} z={0.52} />{[[A.encre, 34], ["#E9D3A4", 17]].map(([c, w], i) => <path key={i} d={`M${230 + j * 0.3} ${corde(230)} L1500 ${corde(1500)}`} stroke={c as string} strokeWidth={w as number} fill="none" />)}
            {G.map(([x, a, p], i) => <Candidat key={i} {...p} x={x + j} y={1580} z={z} penche={a + vibre(22 + i, 1.6)} moue="colere" sueur={1} regard={{ x: -1, y: 0 }} mg={vers(x, 1580, z, a, x - 104, corde(x - 104))} md={vers(x, 1580, z, a, x - 26, corde(x - 26))} />)}</>; })()}
      </Plan2>
      <Plan2 a={tC - 0.1} b={tTouj} entree="frappe" de={{ z: 1.0, y: 960 }} vers={{ z: 1.14, y: 1040 }} chocs={[[tC, 30], [tC + 0.3, 22], [tC + 0.6, 18]]}>
        <FondArene s={s} sol={1050} teinte="#7A1730" /><Cent s={s} y0={1090} tombe={tombes} /><GrandeBoule s={s} y={700} r={196} tete="rire" regard={{ x: -0.5, y: 1 }} parle={B} />
      </Plan2>
      <Plan2 a={tTouj} b={d("f1") - 0.08} entree="frappe" de={{ z: 1.28, rot: -8 }} vers={{ z: 0.98, rot: 5 }} courbe={E.douce} chocs={[[mot("reste", "toi"), 20]]}><Plafond s={s} trous={0.8} graine={34} /></Plan2>
      {/* 11. la dixième aiguille */}
      <Plan2 a={d("f1") - 0.08} b={tDix} entree="droite" de={{ z: 1.0, y: 1000 }} vers={{ z: 1.08, y: 1000 }} chocs={[[mot("f1", "9"), 14]]}>
        <Eclate s={s} c="#5A2A14" l={A.or} o={0.2} y={1040} /><Poignee n={9} x={540} y={1290} s={s} />
      </Plan2>
      <Plan2 a={tDix} b={d("f2") - 0.06} entree="frappe" de={{ z: 1.0, y: 1010 }} vers={{ z: 1.2, y: 1160 }} courbe={E.lin} chocs={[[mot("f1", "10"), 28]]}>
        <Fond s={s} graine={12} /><rect x={-900} y={-900} width={3000} height={4000} fill="#05040F" opacity={0.66} /><path d="M470 -300 H610 L930 1450 A390 128 0 0 1 150 1450 Z" fill="#FFE08A" opacity={0.26} /><ellipse cx={540} cy={1450} rx={390} ry={128} fill="#FFE08A" opacity={0.4} /><Aiguille x={590} y={1400} z={1.5} rot={-9} etiquette="" bal={-34} />
      </Plan2>
      <Plan2 a={d("f2") - 0.06} b={d("h4") - 0.07} entree="bas" de={{ z: 1.0, y: 960 }} vers={{ z: 1.12, x: 510, y: 930 }} courbe={E.douce} chocs={[[tEtiq, 24]]}>
        <Eclate s={s} c="#3A3490" l={A.or} y={900} o={s > tEtiq ? 0.34 : 0.1} />{(() => { const m = 1 - E.sortie(prog(s, d("f2") - 0.06, d("f2") + 0.4)), vu = s > tEtiq; return <g transform={`translate(0 ${m * 500})`}><Aiguille x={650} y={690} z={2.9} rot={-30} etiquette={vu ? "PIZZA\nDU COIN" : ""} bal={(vu ? 5 : 16) * Math.sin(s * 5)} /><Poing x={900} y={552} z={1.04} rot={-24} peau="#F4CDAE" manche="#262B4A" manchette="#fff" bande="" /></g>; })()}
      </Plan2>
      <Plan2 a={d("h4") - 0.07} b={d("f3") - 0.08} entree="frappe" de={{ z: 1.0, x: 566 }} vers={{ z: 1.13, x: 612 }} chocs={[[mot("h4", "tiens"), 14]]}>
        <Eclate s={s} c="#1A1838" l={A.rouge} o={0.18} y={760} /><Hadrien s={s} x={470} y={2330} z={1.84} moue="malin" parle={H} regard={{ x: s < mot("h4", "tiens") ? 0.9 : 0, y: s < mot("h4", "tiens") ? 0.5 : 0 }} lum={A.rouge} reflet={s > mot("h4", "tiens") ? 0.9 : 0.2} mg={[-160, -330]} md={[176, -520]} /><Aiguille x={862} y={1214} z={1.72} rot={112} etiquette={"PIZZA\nDU COIN"} bal={7 * Math.sin(s * 4)} /><path d="M756 1404 Q792 1352 846 1362" stroke={A.encre} strokeWidth={62} fill="none" strokeLinecap="round" /><path d="M756 1404 Q792 1352 846 1362" stroke="#F4CDAE" strokeWidth={42} fill="none" strokeLinecap="round" />
      </Plan2>
      <Plan2 a={d("f3") - 0.08} b={tConn} entree="haut" de={{ z: 1.24, x: 430, y: 1240 }} vers={{ z: 1.24, x: 650, y: 1240 }} courbe={E.lin}>
        <FondArene s={s} sol={1050} /><Cent s={s} y0={1090} tombe={tombes} regarde={540 + vibre(4, 500)} />
      </Plan2>
      <Plan2 a={tConn} b={d("n3") - 0.07} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.14 }} courbe={E.lin}>
        <Eclate s={s} c="#4A2A7A" l="#E8C8FF" o={0.18} y={900} /><Odette s={s} x={540} y={2330} z={2.35} moue="peur" regard={{ x: vibre(9, 0.95), y: 0.1 }} tricot={2.2} tete={vibre(24, 1)} />
      </Plan2>
      <Plan2 a={d("n3") - 0.07} b={f("n3") + 0.14} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.1, y: 940 }} chocs={[[mot("n3", "notée"), 16]]}>
        <Eclate s={s} c="#9A3318" l={A.or} o={0.36} y={900} /><Norbert s={s} x={500} y={1960} z={1.5} moue={s > f("n3") ? "sourire" : "blase"} parle={N} regard={{ x: 0, y: 0 }} />
        {[0, 1, 2, 3, 4].map((i) => { const p = pop(s, d("n3") + 0.12 + i * 0.13, 0.3); return p <= 0 ? null : <path key={i} d={etoile(84, 0.5)} fill={A.or} stroke={A.encre} strokeWidth={14} strokeLinejoin="round" transform={`translate(${540 + (i - 2) * 176} ${360 + Math.abs(i - 2) * 26}) scale(${p}) rotate(${(i - 2) * 8})`} />; })}
      </Plan2>
      <Plan2 a={f("n3") + 0.14} b={tFin} entree="coupe" de={{ z: 1.0, x: 540, y: 900 }} vers={{ z: 1.3, x: 540, y: 820 }} courbe={E.lin}>
        <rect x={-900} y={-900} width={3000} height={4000} fill="#05040F" /><Vitesse s={s} y={760} c={A.rouge} o={0.28} /><Hadrien s={s} x={530} y={2820} z={2.4} moue="malin" regard={{ x: melange(-0.95, 0.95, E.douce(prog(s, f("n3") + 0.2, f("n3") + 0.5))), y: 0 }} lum={A.rouge} reflet={s > f("n3") + 0.5 ? 0.85 : 0.1} tete={melange(-5, 4, E.douce(prog(s, f("n3") + 0.2, f("n3") + 0.5)))} />
      </Plan2>
      <Plan2 a={tFin} b={T.duree + 1}><rect x={-900} y={-900} width={3000} height={4000} fill="#05040F" /></Plan2>

      <Vignettage />

      {/* ---------- textes ---------- */}
      <Frappe txt="Sors la pièce" a={-1} b={d("rappel") - 0.1} y={262} taille={180} c="#FFD04A" rot={-3} /><Frappe txt="sans retirer le bouchon" a={-1} b={mot("accroche", "interdiction") - 0.14} y={436} taille={120} c={A.rouge} rot={-3} /><Frappe txt="sans retirer le bouchon" a={mot("accroche", "interdiction") - 0.02} b={d("rappel") - 0.1} y={436} taille={128} c={A.rouge} rot={-3} />
      <Fiche a={tNor + 0.08} b={tHad - 0.06} nom="Norbert" role="livreur de pizza" y={330} />
      <Frappe txt="Une preuve !" a={mot("rappel", "preuve") - 0.04} b={d("h0") - 0.12} y={300} taille={180} c={A.rouge} rot={-3} />
      {s > tRac && s < f("h0") + 0.08 && <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><Racine81 p={pop(s, mot("h0", "81") - 0.06, 0.3)} /></svg>}
      <Frappe txt="7" a={mot("n0", "7") - 0.02} b={mot("n0", "8") - 0.14} y={340} taille={300} c="#fff" rot={-6} /><Frappe txt="8" a={mot("n0", "8") - 0.02} b={mot("n0", "9") - 0.14} y={340} taille={330} c="#fff" rot={5} /><Frappe txt="9 !" a={mot("n0", "9") - 0.02} b={d("h2") - 0.12} y={340} taille={390} c={A.or} rot={-4} />
      <Fiche a={mot("h2", "exact") - 0.06} b={d("titre") - 0.14} nom="9 x 9 = 81" role="c'est exact" y={330} c="#1E9E62" taille={170} />
      <Frappe txt="Énigme 5" a={d("titre")} b={tUne - 0.02} y={350} taille={230} c={A.or} rot={-3} />
      <Ecran a={tUne - 0.02} b={d("metier") - 0.12} titre="Énigme 5" reste={29} lignes={[["Fais sortir la pièce", "#FFD04A", tUne + 0.1], ["Sans casser la bouteille", "#fff", mot("regle", "casser") - 0.04], ["Sans retirer le bouchon", A.rouge, mot("regle", "retirer") - 0.04]]} />
      <Fiche a={mot("metier", "tire") - 0.08} b={d("toi") - 0.12} nom="Tire-bouchon" role="encore oublié" y={330} c="#E8590C" taille={150} />
      <Frappe txt="Et toi ?" a={d("toi")} b={R0 - 0.1} y={330} taille={260} c={A.or} rot={-3} />
      <Ecran a={R0} b={d("r1") - 0.1} titre="Énigme 5" reste={29} lignes={[["Fais sortir la pièce", "#FFD04A", 0], ["Sans casser la bouteille", "#fff", 0], ["Sans retirer le bouchon", A.rouge, 0]]} alerte={s > R0 + 3} />
      {s >= R0 && s < d("r1") - 0.06 && <CinqSecondes s={s - R0} indice="qui a dit de tirer ?" />}
      <Ecran a={tIl2 - 0.02} b={tSort - 0.14} titre="Réponse" couleur={A.vert} lignes={[["1. Pousser le bouchon", "#fff", tP - 0.12], ["2. Il tombe au fond", "#fff", d("r2") + 0.05], ["3. Pencher la bouteille", A.vert, d("r3") + 0.05]]} />
      <Frappe txt="Sortie !" a={tSort + 0.16} b={f("r3") + 0.28} y={370} taille={270} c={A.vert} rot={-4} />
      <Compteur a={tC - 0.08} b={tTouj - 0.2} y={350} valeurs={[[0, 29], ...Array.from({ length: 7 }, (_, i) => [tC + 0.06 + i * 0.08, 28 - i] as [number, number])]} />
      <Frappe txt="9 aiguilles" a={mot("f1", "9") - 0.04} b={tDix - 0.13} y={340} taille={210} c="#fff" rot={-3} /><Frappe txt="Il y en avait" a={tDix + 0.04} b={d("f2") - 0.12} y={300} taille={150} c="#fff" rot={-3} /><Frappe txt="10" a={mot("f1", "10") - 0.06} b={d("f2") - 0.12} y={560} taille={400} c={A.rouge} rot={-3} />
      <ASuivre s={s} a={tFin + 0.02} ligne="Épisode 6 : 9 points, 4 traits" />
      <Karaoke roles={ROLES} forts={FORTS} y={1262} tais={[[R0 - 0.1, R0 + 1], [d("titre") - 0.1, mot("titre", "une") - 0.06], [tDix - 0.02, d("f2") - 0.06], [f("n4") + 0.08, d("chute") - 0.06], [f("n3") + 0.12, f("n3") + 1]]} yParLigne={{ accroche: 1560, rappel: 1400, h0: 1440, o0: 1500, n0: 1560, h2: 1440, titre: 1560, regle: 1560, h1: 1500, essai: 1560, h6: 1500, essai2: 1560, metier: 1500, toi: 1420, r1: 1560, r2: 1560, r3: 1560, n2: 1440, h3: 1400, n4: 1500, chute: s < tC - 0.1 ? 1290 : 1130, reste: s < tTouj ? 1130 : 1330, f1: 1560, f2: 1560, h4: 1560, f3: 1500, n3: 1440 }} />
    </>
  );
};
