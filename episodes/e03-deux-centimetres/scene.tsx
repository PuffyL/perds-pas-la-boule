import React from "react";
import { E, alea, borne, melange, pop, prog, useTemps } from "../../src/kit";
import {
  A, ASuivre, Ardoise, BoitePizza, Brume, Camion, Candidat, Cent, CinqSecondes, Compteur, Eclate, Ecran, EtToi, Fiche, Fond, FondArene, Frappe, GrandeBoule, Hadrien,
  Karaoke, Loupe, MainNorbert, Norbert, Numero8, Odette, Plafond, Plan2, Pont, ROLES, Rangee, Roue, Trappe, Vignettage, Vitesse, chute,
} from "../../src/arene";

const FORTS = { erreur: A.rouge, trappe: A.rouge, deux: A.rouge, centimetres: A.rouge, casser: A.rouge, "48": A.or, "11": A.rouge, perdu: A.rouge, remonte: A.rouge, air: A.froid, passe: A.vert, pneus: "#FF9A2E" };
const SOL = 1330;

/** La route, et l'arène derrière. */
const Route: React.FC<{ s: number; c?: string; l?: string; o?: number }> = ({ s, c = "#4632A6", l = "#fff", o = 0.14 }) => (
  <g><Eclate s={s} c={c} l={l} y={960} o={o} /><rect x={-900} y={SOL} width={3000} height={1600} fill="#1D1946" /><path d={`M-900 ${SOL} H2100`} stroke={A.encre} strokeWidth={16} /><path d={`M-900 ${SOL + 12} H2100`} stroke="#4A41A0" strokeWidth={8} />{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-700 + i * 240} y={SOL + 86} width={130} height={18} rx={9} fill="#F4F0FF" opacity={0.55} />)}</g>
);
/** Le camion sous le pont. `cx` : le camion, `px` : le pont. */
const Coince: React.FC<{ s: number; cx?: number; px?: number; cam?: Partial<React.ComponentProps<typeof Camion>>; choc?: number; fissure?: number }> = ({ s, cx = 420, px = 640, cam = {}, choc = -9, fissure = 0 }) => {
  const k = s - choc;
  return (
    <g><g opacity={0.92}><Pont x={px} y={SOL} s={s} partie="piles" /></g><Camion x={cx} y={SOL} s={s} {...cam} /><Pont x={px} y={SOL} s={s} partie="tablier" fissure={fissure} />
      {k > 0 && k < 0.45 && Array.from({ length: 9 }).map((_, i) => <path key={i} d="M-26 0 L-7 -7 L0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 Z" fill={i % 2 ? A.or : "#fff"} stroke={A.encre} strokeWidth={6} transform={`translate(${cx - 120 + i * 40 + (i - 4) * k * 260} ${SOL - 590 - k * (240 + 120 * alea(3, i)) + k * k * 700}) scale(${1.4 - k * 2})`} />)}
    </g>);
};
/** Un carton. */
const Carton: React.FC<{ x: number; y: number; z?: number; rot?: number }> = ({ x, y, z = 1, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`}><rect x={-80} y={-120} width={160} height={120} rx={8} fill="#D9A066" stroke={A.encre} strokeWidth={11} /><rect x={-14} y={-120} width={28} height={120} fill="#F3CF9C" /><path d="M-62 -34 h30 M-62 -18 h30" stroke={A.encre} strokeWidth={6} opacity={0.6} /></g>;
/** De l'air qui sort. */
const Air: React.FC<{ x: number; y: number; s: number; a: number; f: number; sens?: number }> = ({ x, y, s, a, f, sens = 1 }) => s < a || s > f + 0.4 ? null : <g>{Array.from({ length: 12 }).map((_, i) => { const u = ((s - a) * 1.7 + i / 12) % 1; return s - a < u * 0.5 && s < a + 0.4 ? null : <circle key={i} cx={x + sens * u * 420} cy={y + (alea(6, i) - 0.5) * 240 * u} r={(14 + 34 * u) * (1 - prog(s, f, f + 0.4))} fill="#EAF8FF" stroke={A.encre} strokeWidth={7} opacity={1 - u * 0.75} />; })}</g>;

export default () => {
  const T = useTemps(), { s, d, f, mot, parle } = T, B = parle("boule"), N = parle("norbert"), H = parle("hadrien"), O = parle("odette");
  const tDeux = mot("accroche", "deux") - 0.1, tBam = tDeux - 0.12, tReste = mot("rappel", "reste") - 0.14, tDont = mot("rappel", "dont") - 0.06, tCe = mot("titre", "ce") - 0.08, tFais = mot("regle", "fais") - 0.08, tSans = mot("regle", "sans") - 0.1, tRab = mot("h1", "rabote") - 0.3, tCest = mot("essai", "c'est") - 0.08, tPerdu = mot("vide", "perdu") - 0.08, R0 = d("rebours") + 0.05;
  const tPasse = mot("r3", "passe") - 0.32, tC = f("chute") + 0.02, tEt = mot("reste", "et") - 0.06, tDoc = mot("o1", "docteur", 2) - 0.08, tAuto = mot("n3", "auto") - 0.12, tNoir = mot("f1", "prochaine") - 0.14;
  const tombes = chute(s, tC, 52, 11);
  return (
    <>
      {/* 1. un camion, un pont, bam */}
      <Plan2 a={0} b={tDeux} de={{ z: 1.0, x: 540, y: 1000 }} vers={{ z: 1.08, x: 520, y: 980 }} courbe={E.lin} chocs={[[tBam, 34]]}>
        <Route s={s} c="#3A2A9A" o={0.2} /><Coince s={s} cx={melange(-520, 420, E.lin(prog(s, -0.25, tBam)))} choc={tBam} cam={{ tour: Math.min(s, tBam) * 900, coince: s > tBam ? 1 : 0 }} fissure={prog(s, tBam, tBam + 0.1) * 0.5} />
      </Plan2>
      <Plan2 a={tDeux} b={d("rappel") - 0.06} entree="frappe" de={{ z: 1.16, x: 470, y: 900 }} vers={{ z: 1.26, x: 470, y: 890 }} chocs={[[mot("accroche", "centimètres"), 16]]}>
        <Route s={s} c="#7A1730" l={A.rouge} o={0.24} /><Coince s={s} cam={{ coince: 0.6 }} fissure={0.5} /><Loupe x={470} y={1010} r={210} p={pop(s, tDeux + 0.04, 0.34)} />
      </Plan2>
      {/* 2. le rappel */}
      <Plan2 a={d("rappel") - 0.06} b={tReste} entree="gauche" de={{ z: 1.08 }} vers={{ z: 1.0 }} chocs={[[mot("rappel", "trappe"), 30]]}>
        <Fond s={s} graine={6} teinte="#7A1730" />{(() => { const t = mot("rappel", "trappe"), o = prog(s, t, t + 0.1), k = s - t - 0.1, y = k > 0 ? 2600 * k * k : 0; return <><Trappe x={540} y={1600} r={260} s={s} ouverte={E.vive(o)} couleur={A.rouge} /><clipPath id="trou3"><path d="M-400 -600 H1500 V1600 H800 A260 78 0 0 1 280 1600 H-400 Z" /></clipPath><g clipPath={k > 0 ? "url(#trou3)" : undefined}><Numero8 s={s} x={540} y={1612 + y} z={1.24} moue="choc" mg={k > 0 ? [-260, -760] : [-150, -300]} md={k > 0 ? [260, -760] : [150, -300]} tete={k > 0 ? Math.sin(s * 40) * 6 : 0} /></g></>; })()}
      </Plan2>
      <Plan2 a={tReste} b={tDont} entree="frappe" de={{ z: 1.0, y: 980 }} vers={{ z: 1.08, y: 1000 }}>
        <FondArene s={s} sol={1050} /><Cent s={s} y0={1090} tombe={tombes} /><GrandeBoule s={s} y={700} r={196} tete="malin" regard={{ x: 0, y: 1 }} parle={B} />
      </Plan2>
      <Plan2 a={tDont} b={d("h0") - 0.07} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.1, y: 930 }} chocs={[[mot("rappel", "pizza"), 16]]}>
        <Fond s={s} teinte="#7A3A1C" de={94} /><Vitesse s={s} y={900} c={A.or} o={0.28} r={620} /><Trappe x={510} y={1570} r={262} s={s} couleur={A.or} /><Norbert s={s} x={510} y={1580} z={1.1} moue="blase" regard={{ x: -0.8, y: 0.2 }} />
      </Plan2>
      {/* 3. l'interrogatoire */}
      <Plan2 a={d("h0") - 0.07} b={d("n0") - 0.06} entree="droite" de={{ z: 1.0, rot: 1 }} vers={{ z: 1.1, rot: -1 }} chocs={[[mot("h0", "douze"), 18]]}>
        <Eclate s={s} c="#1C3F7A" l={A.froid} o={0.3} /><Hadrien s={s} x={500} y={2280} z={1.62} moue="soupcon" parle={H} regard={{ x: 0.9, y: 0 }} md={[250 + Math.sin(s * 16) * 8, -560]} gd="index" rd={-6} mg={[-150, -330]} tete={4} />
      </Plan2>
      <Plan2 a={d("n0") - 0.06} b={d("o0") - 0.06} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.12, y: 920 }}>
        <Fond s={s} graine={3} regard={-0.6} /><Norbert s={s} x={500} y={2130} z={1.9} moue="neutre" boite={false} parle={N} regard={{ x: 0.3, y: -0.9 }} mg={[-250, -262]} md={[232, -640]} gd="index" rd={-128} coude="bas" tete={6} />
      </Plan2>
      <Plan2 a={d("o0") - 0.06} b={d("h2") - 0.06} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.1 }}>
        <Eclate s={s} c="#6A3A9A" l="#E8C8FF" o={0.24} y={900} /><Odette s={s} x={540} y={2290} z={2.45} moue="choc" regard={{ x: 0.6, y: 0 }} parle={O} tete={Math.sin(s * 22) * 3} />
      </Plan2>
      <Plan2 a={d("h2") - 0.06} b={d("n1") - 0.06} entree="frappe" de={{ z: 1.05 }} vers={{ z: 1.18 }} chocs={[[mot("h2", "quarante"), 18]]}>
        <Eclate s={s} c="#7A1730" l={A.rouge} o={0.3} /><Hadrien s={s} x={540} y={2440} z={1.8} moue="colere" parle={H} regard={{ x: 0.6, y: 0 }} tete={Math.sin(s * 20) * 2} />
      </Plan2>
      <Plan2 a={d("n1") - 0.06} b={d("titre") - 0.08} entree="bas" de={{ z: 0.92, y: 1000 }} vers={{ z: 1.02, y: 960 }}>
        <Fond s={s} graine={9} regard={0.3} teinte="#8A4A14" /><Trappe x={420} y={1600} r={262} s={s} couleur={A.or} /><Norbert s={s} x={420} y={1610} z={1.12} moue="neutre" boite={false} parle={N} regard={{ x: 1, y: -0.8 }} mg={[-250, -262]} md={[250, -300]} tete={8} />
        {Array.from({ length: 13 }).map((_, i) => { const t = d("n1") + i * 0.055, u = prog(s, t, t + 0.14); return u <= 0 ? null : <BoitePizza key={i} x={840 + Math.sin(i * 2.3) * 12 + Math.sin(s * 3 + i * 0.4) * i} y={1600 - i * 74 - (1 - E.sortie(u)) * 500} z={0.92} fume={false} />; })}
      </Plan2>
      {/* 4. l'énigme */}
      <Plan2 a={d("titre") - 0.08} b={tCe} entree="frappe" eclair de={{ z: 1.02 }} vers={{ z: 1.1 }} chocs={[[mot("titre", "trois"), 18]]}>
        <Fond s={s} rang={false} /><GrandeBoule s={s} y={1010} r={330} tete="malin" parle={B} ampoules={prog(s, d("titre") - 0.1, tCe)} />
      </Plan2>
      <Plan2 a={tCe} b={d("regle") - 0.06} entree="droite" de={{ z: 1.12, x: 560, y: 1000 }} vers={{ z: 1.0, x: 540, y: 980 }} courbe={E.douce} chocs={[[mot("titre", "coincé"), 22]]}>
        <Route s={s} /><Coince s={s} cam={{ coince: s > mot("titre", "coincé") ? 1 : 0 }} fissure={0.5} choc={mot("titre", "coincé")} />
      </Plan2>
      <Plan2 a={d("regle") - 0.06} b={tFais} entree="frappe" de={{ z: 1.5, x: 470, y: 820 }} vers={{ z: 1.7, x: 470, y: 810 }} chocs={[[mot("regle", "deux"), 16]]}>
        <Route s={s} c="#7A1730" l={A.rouge} o={0.2} /><Coince s={s} fissure={0.5} /><Loupe x={470} y={930} r={150} p={pop(s, mot("regle", "deux") - 0.1, 0.3)} />
      </Plan2>
      <Plan2 a={tFais} b={tSans} entree="coupe" de={{ z: 1.0, y: 980 }} vers={{ z: 1.06, y: 980, x: 600 }}>
        <Route s={s} /><Coince s={s} fissure={0.5} />{(() => { const u = (s * 2.2) % 1; return [0, 1, 2].map((i) => <path key={i} d={`M${700 + i * 120 + u * 60} ${SOL - 190} l60 50 l-60 50`} stroke={A.vert} strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.35 + 0.65 * ((i + Math.floor(s * 7)) % 3 === 0 ? 1 : 0)} />); })()}
      </Plan2>
      <Plan2 a={tSans} b={d("h1") - 0.07} entree="frappe" de={{ z: 1.5, x: 300, y: 1050 }} vers={{ z: 1.66, x: 300, y: 1040 }} chocs={[[mot("regle", "casser"), 22]]}>
        <Route s={s} c="#7A1730" l={A.rouge} o={0.2} /><Coince s={s} fissure={0.5} />
      </Plan2>
      {/* 5. raboter le pont */}
      <Plan2 a={d("h1") - 0.07} b={tRab} entree="frappe" de={{ z: 1.0, rot: 1.5 }} vers={{ z: 1.12, rot: -1 }} chocs={[[d("h1") + 0.06, 20]]}>
        <Eclate s={s} c="#1C4A8A" l={A.froid} o={0.3} /><Hadrien s={s} x={540} y={2190} z={1.62} moue="malin" parle={H} mg={[-214, -872 + Math.sin(s * 14) * 16]} gg="index" rg={-96} md={[180, -340]} tete={Math.sin(s * 9) * 3} />
      </Plan2>
      <Plan2 a={tRab} b={d("non") - 0.06} entree="droite" de={{ z: 1.3, x: 640, y: 860 }} vers={{ z: 1.4, x: 640, y: 850 }} chocs={[[mot("h1", "pont"), 16]]}>
        <Route s={s} c="#1C3F7A" l={A.froid} /><Coince s={s} fissure={1} />{(() => { const x = 560 + Math.sin(s * 17) * 130; return <g><g transform={`translate(${x} ${SOL - 566})`}><rect x={-120} y={0} width={240} height={58} rx={16} fill="#C98A4B" stroke={A.encre} strokeWidth={12} /><path d="M-20 2 L20 -34 H54 L30 2 Z" fill="#DDE6F5" stroke={A.encre} strokeWidth={9} /><circle cx={-86} cy={78} r={26} fill="#C98A4B" stroke={A.encre} strokeWidth={11} /></g>{Array.from({ length: 10 }).map((_, i) => { const u = (s * 2.4 + i / 10) % 1; return <path key={i} d="M0 0 q14 -16 28 0 q-14 10 -28 0" fill="#B9C2DE" stroke={A.encre} strokeWidth={5} transform={`translate(${x + (alea(8, i) - 0.5) * 260} ${SOL - 560 + u * u * 520}) rotate(${u * 400 + i * 30})`} opacity={1 - u * 0.6} />; })}</g>; })()}
      </Plan2>
      <Plan2 a={d("non") - 0.06} b={d("h6") - 0.06} entree="frappe" de={{ z: 1.08 }} vers={{ z: 1.18 }} chocs={[[d("non"), 22], [mot("non", "casser"), 16]]}>
        <Eclate s={s} c="#7A1730" l={A.rouge} o={0.34} /><GrandeBoule s={s} y={1010} r={350} tete="ennui" parle={B} chaine={false} balance={0} />
      </Plan2>
      <Plan2 a={d("h6") - 0.06} b={d("non2") - 0.06} entree="droite" de={{ z: 1.0, rot: -1 }} vers={{ z: 1.1, rot: 1 }}>
        <Eclate s={s} c="#1C4A8A" l={A.froid} o={0.3} /><Hadrien s={s} x={500} y={2190} z={1.62} moue="malin" parle={H} mg={[-170, -330]} md={[214, -560 + Math.sin(s * 13) * 20]} regard={{ x: 0.7, y: 0.3 }} tete={Math.sin(s * 8) * 3} /><g transform={`translate(858 ${1290 + Math.sin(s * 13) * 32}) rotate(14)`}><path d="M0 -470 V260" stroke={A.encre} strokeWidth={48} strokeLinecap="round" /><path d="M0 -470 V260" stroke="#C98A4B" strokeWidth={26} strokeLinecap="round" /><path d="M-84 -740 Q0 -790 84 -740 L78 -520 Q0 -452 -78 -520 Z" fill="#C9D1EA" stroke={A.encre} strokeWidth={14} strokeLinejoin="round" /><path d="M-50 -712 L-46 -560" stroke="#fff" strokeWidth={13} strokeLinecap="round" /></g>
      </Plan2>
      <Plan2 a={d("non2") - 0.06} b={d("essai") - 0.07} entree="frappe" de={{ z: 1.2 }} vers={{ z: 1.34 }} chocs={[[d("non2") + 0.02, 28]]}>
        <Eclate s={s} c="#7A1730" l={A.rouge} o={0.4} /><GrandeBoule s={s} y={1010} r={350} tete="ennui" parle={B} chaine={false} balance={0} />
      </Plan2>
      {/* 6. le numéro 33 pousse */}
      <Plan2 a={d("essai") - 0.07} b={tCest} entree="gauche" de={{ z: 1.0, x: 540, y: 980 }} vers={{ z: 1.12, x: 470, y: 1010 }} chocs={[[mot("essai", "pousse"), 14]]}>
        <Route s={s} c="#1E5B4C" l={A.vert} /><Coince s={s} cx={1010} px={1230} cam={{ coince: s > mot("essai", "pousse") ? 1 : 0 }} fissure={0.5} /><Candidat s={s} n={33} x={70} y={SOL + 84} z={0.94} carrure={1.36} peau="#8A5A3C" habit="#F2C230" pantalon="#22315F" cheveux="bandeau" tenue="debardeur" moue="colere" regard={{ x: 1, y: 0 }} penche={19} mg={[-330, -250]} md={[396, -520]} gd="paume" rd={-20} sueur={s > mot("essai", "pousse") ? 1 : 0} tete={-6 + Math.sin(s * 40) * 1.5} />
      </Plan2>
      <Plan2 a={tCest} b={d("vide") - 0.07} entree="coupe" de={{ z: 1.2, x: 420, y: 1060 }} vers={{ z: 1.05, x: 480, y: 1000 }}>
        <Route s={s} c="#1E5B4C" l={A.vert} /><Coince s={s} cx={1010} px={1230} cam={{ coince: 0.5 }} fissure={0.5} />{(() => { const u = E.lin(prog(s, tCest, d("vide"))), x = 150 - 170 * u; return <g><path d={`M${190} ${SOL + 96} L${x + 60} ${SOL + 96} M${270} ${SOL + 118} L${x + 130} ${SOL + 118}`} stroke="#4A41A0" strokeWidth={16} strokeLinecap="round" /><Candidat s={s} n={33} x={x} y={SOL + 84} z={0.94} carrure={1.36} peau="#8A5A3C" habit="#F2C230" pantalon="#22315F" cheveux="bandeau" tenue="debardeur" moue="peur" regard={{ x: 0.2, y: 1 }} penche={24 + 9 * u} pas={s * 22} mg={[-330, -300 + Math.sin(s * 20) * 40]} md={[396 + 60 * u, -520 + 70 * u]} gd="paume" rd={-24} sueur={1} /></g>; })()}
      </Plan2>
      {/* 7. le numéro 9 vide le camion */}
      <Plan2 a={d("vide") - 0.07} b={tPerdu} entree="droite" de={{ z: 1.0, x: 540, y: 1000 }} vers={{ z: 1.08, x: 500, y: 1010 }}>
        <Route s={s} c="#7A4A14" l={A.or} /><Coince s={s} cx={960} px={1180} fissure={0.5} />{[[60, 0], [230, 0], [145, 118]].map(([x, y], i) => <Carton key={i} x={x} y={SOL + 6 - y * 1.02} z={0.98} rot={i === 2 ? 3 : 0} />)}
        {(() => { const u = E.douce(prog(s, d("vide") + 0.1, tPerdu - 0.1)), x = melange(520, 380, u); return <Candidat s={s} n={9} x={x} y={SOL + 110} z={0.98} peau="#F3C7A2" habit="#FF9A2E" chev="#8A3A2A" cheveux="casque" tenue="gilet" moue="sourire" regard={{ x: -0.7, y: 0.2 }} pas={u < 1 ? s * 12 : 0} mg={[-96, -300]} md={[96, -300]} miroir={false} />; })()}
        {(() => { const u = E.douce(prog(s, d("vide") + 0.1, tPerdu - 0.1)); return <Carton x={melange(520, 380, u)} y={SOL - 136 + Math.abs(Math.sin(s * 12)) * -8} z={1.05} />; })()}
      </Plan2>
      <Plan2 a={tPerdu} b={mot("vide", "allégé") - 0.06} entree="frappe" de={{ z: 1.06 }} vers={{ z: 1.14 }} chocs={[[mot("vide", "perdu"), 26]]}>
        <Eclate s={s} c="#7A1730" l={A.rouge} o={0.34} /><Candidat s={s} n={9} x={540} y={2110} z={1.72} peau="#F3C7A2" habit="#FF9A2E" chev="#8A3A2A" cheveux="casque" tenue="gilet" moue="choc" regard={{ x: 0.4, y: -0.8 }} mg={[-150, -300]} md={[150, -300]} sueur={1} />
      </Plan2>
      <Plan2 a={mot("vide", "allégé") - 0.06} b={d("metier") - 0.07} entree="droite" de={{ z: 1.0, x: 540, y: 980 }} vers={{ z: 1.1, x: 480, y: 940 }} chocs={[[mot("vide", "remonte"), 30]]}>
        <Route s={s} c="#7A1730" l={A.rouge} />{(() => { const h = pop(s, mot("vide", "remonte") - 0.16, 0.4); return <><Coince s={s} cam={{ vide: true, haut: h * 0.9, coince: h > 0.5 ? 1 : 0 }} fissure={0.5 + h * 0.5} choc={mot("vide", "remonte")} />{h > 0 && [0, 1, 2].map((i) => <path key={i} d={`M${90 + i * 150} ${SOL - 150 - 60 * h} l44 -54 l44 54`} stroke={A.rouge} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.min(1, h)} />)}</>; })()}
      </Plan2>
      {/* 8. Norbert connaît bien les roues */}
      <Plan2 a={d("metier") - 0.07} b={d("toi") - 0.08} entree="frappe" de={{ z: 1.0, y: 980 }} vers={{ z: 1.12, y: 950 }} chocs={[[mot("metier", "roues"), 16]]}>
        <Eclate s={s} c="#9A3318" l={A.or} o={0.36} y={900} /><Norbert s={s} x={360} y={1720} z={1.36} moue="malin" boite={false} mg={[-250, -262]} md={[214, -330]} gd="paume" rd={10} regard={{ x: 1, y: 0.5 }} tete={4} /><Roue x={810} y={1700} r={236} tour={Math.sin(s * 4) * 8} valve />
      </Plan2>
      <Plan2 a={d("toi") - 0.08} b={R0 + 0.5} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.1, y: 940 }} chocs={[[mot("toi", "toi"), 26]]}><EtToi s={s} a={d("toi")} parle={B} /></Plan2>
      {/* 9. cinq secondes */}
      <Plan2 a={R0 + 0.5} b={R0 + 1} entree="frappe" de={{ z: 1, y: 980 }} vers={{ z: 1.06, y: 980 }}><Route s={s} /><Coince s={s} fissure={0.5} cam={{ coince: 0.4 }} /></Plan2>
      <Plan2 a={R0 + 1} b={R0 + 2} entree="frappe" de={{ z: 1, rot: -1 }} vers={{ z: 1.1, rot: 1 }}>
        <Eclate s={s} c="#1C3F7A" l={A.froid} o={0.2} /><Hadrien s={s} x={540} y={2090} z={1.5} moue="colere" regard={{ x: Math.sin(s * 9) * 0.8, y: 0.8 }} mg={[-170, -560]} md={[110 + Math.sin(s * 22) * 26, -520 + Math.cos(s * 19) * 12]} gd="index" rd={-150} tete={5} />
        {["3,50 m", "+ 2 cm", "= 3,52", "aïe"].map((x, i) => <text key={i} x={[60, 800, 80, 850][i]} y={[760, 700, 1130, 1040][i] - (s - R0 - 1) * 60} fontFamily="Anton" fontSize={76} fill={A.froid} opacity={0.75} transform={`rotate(${[-8, 6, 5, -6][i]} ${[90, 790, 110, 830][i]} 900)`}>{x}</text>)}
      </Plan2>
      <Plan2 a={R0 + 2} b={R0 + 3} entree="frappe" de={{ z: 1, rot: 1 }} vers={{ z: 1.08, rot: -1 }}>
        <Eclate s={s} c="#8A4A14" l={A.or} o={0.2} /><Norbert s={s} x={420} y={2120} z={1.66} moue="neutre" boite={false} regard={{ x: 0.9, y: 0.9 }} mg={[-250, -262]} md={[232, -640]} gd="index" rd={-128} coude="bas" tete={9} />
      </Plan2>
      <Plan2 a={R0 + 3} b={R0 + 4} entree="frappe" de={{ z: 1, y: 1010 }} vers={{ z: 1.1, y: 1010 }}>
        <Route s={s} c="#1E6B4C" l={A.vert} /><Roue x={540} y={SOL - 40} r={264} tour={Math.sin((s - R0) * 6) * 14} valve />
      </Plan2>
      <Plan2 a={R0 + 4} b={d("r1") - 0.05} entree="frappe" de={{ y: 1440, z: 1.9, x: 510 }} vers={{ y: 1460, z: 2.2, x: 510 }} chocs={[[R0 + 4.05, 14], [R0 + 4.5, 20]]}>
        <Fond s={s} teinte="#7A1730" /><Trappe x={510} y={1570} r={262} s={s} couleur={A.rouge} ouverte={0.08 + 0.2 * prog(s, R0 + 4, R0 + 5) + 0.04 * Math.sin(s * 40)} /><Norbert s={s} x={510} y={1580} z={1.1} moue="peur" penche={Math.sin(s * 40)} />
      </Plan2>
      {/* 10. la solution */}
      <Plan2 a={d("r1") - 0.05} b={d("r2") - 0.06} entree="frappe" eclair de={{ z: 1.0, x: 540, y: 1000 }} vers={{ z: 1.1, x: 560, y: 1030 }}>
        <Route s={s} c="#5A3AB0" /><Norbert s={s} x={360} y={SOL + 540 - 300 * (1 - E.douce(prog(s, d("r1") - 0.05, d("r1") + 0.35)))} z={1.16} moue="malin" boite={false} regard={{ x: 1, y: 0.7 }} mg={[-250, -262]} md={[250, -430]} gd="index" rd={6} tete={6} /><rect x={-900} y={SOL + 60} width={3000} height={1600} fill="#1D1946" /><Roue x={810} y={SOL + 56} r={250} valve />
      </Plan2>
      <Plan2 a={d("r2") - 0.06} b={d("r3") - 0.08} entree="frappe" de={{ z: 1.0, y: 1000 }} vers={{ z: 1.12, x: 580, y: 1010 }} chocs={[[mot("r2", "air"), 12]]}>
        <Route s={s} c="#1C5A8A" l={A.froid} /><Roue x={420} y={SOL + 30} r={300} plat={E.douce(prog(s, mot("r2", "sortir") - 0.1, d("r3") - 0.15))} valve /><Air x={650} y={SOL - 250} s={s} a={mot("r2", "sortir")} f={d("r3") - 0.2} /><MainNorbert x={660} y={SOL - 270} z={1.05} rot={6 + Math.sin(s * 30) * 1.5} />
      </Plan2>
      <Plan2 a={d("r3") - 0.08} b={tPasse} entree="droite" de={{ z: 1.0, y: 980 }} vers={{ z: 1.14, x: 480, y: 920 }}>
        <Route s={s} c="#1E6B4C" l={A.vert} />{(() => { const b = E.douce(prog(s, d("r3") + 0.1, mot("r3", "descend") + 0.42)); return <><Coince s={s} cam={{ bas: b }} fissure={0.5} /><Air x={140} y={SOL - 40} s={s} a={d("r3")} f={mot("r3", "descend") + 0.3} sens={-1} /><Loupe x={210} y={1090} r={120} p={pop(s, mot("r3", "descend"), 0.3)} ecart={1 - 1.7 * b} txt="ÇA PASSE" c={A.vert} /></>; })()}
      </Plan2>
      <Plan2 a={tPasse} b={f("r3") + 0.3} entree="coupe" de={{ z: 1.0, x: 540, y: 980 }} vers={{ z: 1.0, x: 680, y: 980 }} courbe={E.lin} chocs={[[mot("r3", "passe"), 20]]}>
        <Route s={s} c="#1E7A50" l={A.vert} o={0.3} />{(() => { const u = E.entree(prog(s, tPasse, f("r3") + 0.34)); return <><Coince s={s} cx={420 + 1300 * u} cam={{ bas: 1, tour: u * 1500 }} fissure={0.5} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-60 + 1300 * u - i * 90} ${SOL - 460 + i * 110} h-${120 + i * 40}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.7 * u} />)}</>; })()}
      </Plan2>
      <Plan2 a={f("r3") + 0.3} b={d("h3") - 0.07} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.12, y: 930 }}>
        <Fond s={s} graine={3} teinte="#1E6B4C" /><Trappe x={510} y={1570} r={262} s={s} couleur={A.vert} /><Norbert s={s} x={510} y={1580} z={1.12} moue={s > f("n2") ? "malin" : "blase"} parle={N} regard={{ x: s < mot("n2", "tous") ? 0.6 : 0, y: 0 }} boite={false} mg={[-250, -262]} md={[330, -470]} gd="paume" rd={-50} coude="bas" />
      </Plan2>
      <Plan2 a={d("h3") - 0.07} b={d("chute") - 0.08} entree="frappe" de={{ z: 1.0, rot: -2 }} vers={{ z: 1.26, rot: 1 }} courbe={E.lin}>
        <Eclate s={s} c="#1C3F7A" l={A.froid} o={0.34} y={760} /><Hadrien s={s} x={530} y={2820} z={2.38} moue="choc" regard={{ x: 0, y: 0.35 }} parle={H} reflet={0.12} tete={Math.sin(s * 30) * 0.8} />
      </Plan2>
      {/* 11. l'ardoise, puis onze trappes */}
      <Plan2 a={d("chute") - 0.08} b={tC - 0.12} entree="droite" de={{ z: 1.0 }} vers={{ z: 1.1, y: 1000 }}>
        <Fond s={s} graine={7} />{(() => { const t = d("chute") + 0.28, q = s > t + 0.34, r = prog(s, t, t + 0.24); return <><Hadrien s={s} x={540} y={2010} z={1.5} moue={q ? "malin" : "choc"} regard={{ x: q ? 0.9 : -0.9, y: 0 }} mg={[-190, -300]} md={[190, -300]} tete={q ? 3 : -3} /><Ardoise x={540} y={1500 + (q ? 0 : Math.sin(s * 40) * 4)} txt={q ? "PNEUS" : "RABOT"} w={560} c={q ? A.vert : "#fff"} z={1.12} barre={q ? 0 : r} /></>; })()}
      </Plan2>
      <Plan2 a={tC - 0.12} b={tEt} entree="frappe" de={{ z: 1.0, y: 960 }} vers={{ z: 1.14, y: 1040 }} chocs={[[tC, 30], [tC + 0.3, 22], [tC + 0.6, 18]]}>
        <FondArene s={s} sol={1050} teinte="#7A1730" /><Cent s={s} y0={1090} tombe={tombes} /><GrandeBoule s={s} y={700} r={196} tete="rire" regard={{ x: 0, y: 1 }} parle={B} />
      </Plan2>
      <Plan2 a={tEt} b={d("h4") - 0.08} entree="frappe" de={{ z: 1.28, rot: 8 }} vers={{ z: 0.98, rot: -5 }} courbe={E.douce} chocs={[[mot("reste", "toi"), 20]]}><Plafond s={s} trous={0.68} graine={31} /></Plan2>
      {/* 12. docteur en pression */}
      <Plan2 a={d("h4") - 0.08} b={d("o1") - 0.06} entree="gauche" de={{ z: 1.0, x: 520 }} vers={{ z: 1.12, x: 560 }}>
        <Fond s={s} graine={13} /><Trappe x={300} y={1590} r={230} s={s} /><Trappe x={810} y={1590} r={250} s={s} couleur={A.or} /><Norbert s={s} x={815} y={1600} z={1.06} moue="peur" sueur={1} regard={{ x: -0.9, y: -0.4 }} mg={[-250, -262]} /><Hadrien s={s} x={270} y={1600} z={1.24} moue="soupcon" parle={H} regard={{ x: 0.9, y: 0.2 }} md={[190, -480]} gd="index" rd={4} penche={5} />
      </Plan2>
      <Plan2 a={d("o1") - 0.06} b={tDoc} entree="droite" de={{ z: 1.0, x: 560 }} vers={{ z: 1.08, x: 520 }}>
        <Fond s={s} graine={8} /><Trappe x={330} y={1580} r={230} s={s} /><Trappe x={850} y={1580} r={240} s={s} couleur={A.or} /><Norbert s={s} x={860} y={1590} z={1.04} moue="choc" regard={{ x: -1, y: 0.2 }} mg={[-250, -262]} /><Odette s={s} x={330} y={1590} z={1.5} moue="malin" regard={{ x: -0.9, y: -0.2 }} parle={O} />
      </Plan2>
      <Plan2 a={tDoc} b={d("h5") - 0.06} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.12 }} chocs={[[mot("o1", "pression"), 18]]}>
        <Eclate s={s} c="#6A3A9A" l="#E8C8FF" o={0.26} y={900} /><Odette s={s} x={540} y={2330} z={2.5} moue="malin" regard={{ x: -0.6, y: 0 }} parle={O} />
      </Plan2>
      <Plan2 a={d("h5") - 0.06} b={d("n3") - 0.07} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.2, x: 560 }} chocs={[[mot("h5", "école"), 14]]}>
        <Fond s={s} graine={5} regard={0.6} teinte="#1C3F7A" /><Hadrien s={s} x={500} y={2230} z={1.8} moue="soupcon" parle={H} regard={{ x: 1, y: 0.1 }} tete={-6} reflet={s > f("h5") ? 0.8 : 0} />
      </Plan2>
      <Plan2 a={d("n3") - 0.07} b={tAuto} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.1 }}>
        <Fond s={s} graine={3} regard={-0.4} /><Norbert s={s} x={500} y={2130} z={1.9} moue="peur" boite={false} sueur={1} parle={N} regard={{ x: Math.sin(s * 8) * 0.9, y: -0.4 }} mg={[-250, -262]} md={[250, -262]} />
      </Plan2>
      <Plan2 a={tAuto} b={d("f1") - 0.08} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.1, y: 930 }} chocs={[[tAuto + 0.12, 20]]}>
        <Eclate s={s} c="#9A3318" l={A.or} o={0.34} /><Norbert s={s} x={420} y={1800} z={1.4} moue="sourire" boite={false} parle={N} regard={{ x: 0.2, y: 0 }} mg={[-250, -262]} md={[270, -640]} gd="pouce" rd={0} coude="bas" />
        {(() => { const p = pop(s, tAuto + 0.02, 0.36); return <g transform={`translate(800 720) scale(${p}) rotate(${6 + Math.sin(s * 6) * 2})`}><rect x={-190} y={-150} width={380} height={300} rx={34} fill="#fff" stroke={A.encre} strokeWidth={16} /><rect x={-164} y={-124} width={328} height={248} rx={20} fill="none" stroke={A.rouge} strokeWidth={18} /><text textAnchor="middle" y={-14} fontFamily="Anton" fontSize={104} fill={A.encre}>AUTO</text><text textAnchor="middle" y={88} fontFamily="Anton" fontSize={92} fill={A.encre}>ÉCOLE</text></g>; })()}
      </Plan2>
      {/* 13. le noir */}
      <Plan2 a={d("f1") - 0.08} b={tNoir} entree="gauche" de={{ z: 1.0, x: 560 }} vers={{ z: 1.14, x: 520 }}>
        <Fond s={s} graine={13} regard={0.5} teinte="#1C3F7A" /><Hadrien s={s} x={500} y={2130} z={1.66} moue="soupcon" regard={{ x: -0.1, y: 0.9 }} mg={[-60, -470]} md={[96 + Math.sin(s * 24) * 14, -520]} gd="index" rd={-160} tete={3} /><g transform="translate(400 1350) rotate(-8)"><rect x={-130} y={-100} width={260} height={190} rx={14} fill="#1B1F38" stroke={A.encre} strokeWidth={13} /><rect x={-114} y={-86} width={228} height={162} rx={8} fill="#FFFDF4" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-90 ${-54 + i * 34} H${40 + 40 * alea(3, i)}`} stroke="#8A93B8" strokeWidth={9} strokeLinecap="round" />)}</g>
      </Plan2>
      <Plan2 a={tNoir} b={f("f1") + 0.24} entree="coupe" de={{ z: 1.0, y: 960 }} vers={{ z: 1.16, y: 1000 }} courbe={E.lin} chocs={[[mot("f1", "noir"), 26]]}>
        {(() => { const n = mot("f1", "noir") - 0.06, k = s < n ? 1 - 0.75 * prog(s, tNoir, n) * (Math.floor(s * 14) % 3 ? 1 : 0.55) : 0; return <><FondArene s={s} sol={1050} /><Cent s={s} y0={1090} tombe={tombes} /><rect x={-900} y={-900} width={3000} height={4000} fill="#05040F" opacity={1 - k} />{s >= n && <Rangee y={1560} s={s} z={1.35} n={6} graine={23} yeux={1} lum="#1A1838" fond="#05040F" de={31} />}</>; })()}<Brume y={1700} h={300} c="#05040F" />
      </Plan2>
      <Plan2 a={f("f1") + 0.24} b={T.duree + 1}><rect x={-900} y={-900} width={3000} height={4000} fill="#05040F" /></Plan2>

      <Vignettage />

      {/* ---------- textes ---------- */}
      <Frappe txt="1 camion" a={-1} b={mot("accroche", "pont") - 0.24} y={300} taille={220} rot={-3} /><Frappe txt="1 pont" a={mot("accroche", "pont") - 0.16} b={tDeux - 0.03} y={300} taille={240} c={A.froid} rot={-3} />
      <Frappe txt="2 cm de trop" a={tDeux + 0.04} b={d("rappel") - 0.1} y={330} taille={210} c={A.rouge} rot={-3} />
      <Compteur a={tReste + 0.04} b={tDont - 0.16} y={350} valeurs={[[0, 48]]} />
      <Fiche a={tDont + 0.1} b={d("h0") - 0.14} nom="Norbert" role="livreur de pizza" y={330} />
      <Frappe txt="12 X 12" a={mot("h0", "douze") - 0.04} b={d("n0") - 0.1} y={300} taille={250} c={A.froid} rot={-3} />
      <Frappe txt="= 144" a={mot("h2", "cent") - 0.02} b={d("n1") - 0.1} y={300} taille={250} c={A.rouge} rot={-3} />
      <Frappe txt="Énigme 3" a={d("titre")} b={tCe - 0.02} y={350} taille={230} c={A.or} rot={-3} />
      <Ecran a={d("regle") - 0.1} b={d("metier") - 0.12} titre="Énigme 3" reste={48} lignes={[["Le camion doit passer", "#fff", d("regle") + 0.02], ["Sans rien casser", A.vert, mot("regle", "sans") - 0.04]]} />
      <Fiche a={mot("metier", "roues") - 0.1} b={d("toi") - 0.12} nom="3 crevaisons" role="par semaine" y={330} c="#E8590C" taille={150} />
      <Frappe txt="Et toi ?" a={d("toi")} b={R0 - 0.1} y={330} taille={260} c={A.or} rot={-3} />
      <Ecran a={R0} b={d("r1") - 0.1} titre="Énigme 3" reste={48} lignes={[["Le camion doit passer", "#fff", 0], ["Sans rien casser", A.vert, 0]]} alerte={s > R0 + 3} />
      {s >= R0 && s < d("r1") - 0.06 && <CinqSecondes s={s - R0} indice="sur quoi il roule ?" />}
      <Ecran a={d("r2") - 0.12} b={f("r3") + 0.26} titre="Réponse" couleur={A.vert} lignes={[["1. Dégonfler un peu les pneus", "#fff", mot("r2", "laisse")], ["2. Le camion descend", "#fff", mot("r3", "descend") - 0.05], ["3. Il passe", A.vert, mot("r3", "passe") - 0.05]]} />
      <Compteur a={tC - 0.1} b={tEt - 0.2} y={350} valeurs={[[0, 48], ...Array.from({ length: 11 }, (_, i) => [tC + 0.06 + i * 0.05, 47 - i] as [number, number])]} />
      <ASuivre s={s} a={f("f1") + 0.26} ligne="Épisode 4 : 3 boutons, 1 lampe" />
      <Karaoke roles={ROLES} forts={FORTS} y={1262} tais={[[-1, d("rappel") - 0.06], [R0 - 0.1, R0 + 1], [d("titre") - 0.1, mot("titre", "ce") - 0.06]]} yParLigne={{ rappel: 1300, h0: 1420, n0: 1400, o0: 1480, h2: 1400, n1: 1330, titre: 1530, regle: 1530, h1: 1480, non: 1500, h6: 1480, non2: 1500, essai: 1540, vide: 1540, metier: 1540, toi: 1420, r1: 1560, r2: 1560, r3: 1540, h3: 1400, chute: 1250, reste: 1330, h4: 1330, o1: 1400, h5: 1400, n3: 1440, f1: 1540 }} />
    </>
  );
};
void borne;
