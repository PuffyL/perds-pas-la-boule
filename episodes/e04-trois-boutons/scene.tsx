import React from "react";
import { E, alea, melange, pop, prog, useTemps } from "../../src/kit";
import {
  A, ASuivre, Ampoule, Ardoise, Brume, Candidat, Cent, CinqSecondes, Compteur, De, DeuxPieces, Eclate, Ecran, EtToi, Fiche, Fond, FondArene, Four, Frappe, GrandeBoule, Hadrien,
  Interrupteur, Karaoke, MainNorbert, Norbert, Odette, Pendule, Plafond, Plan2, Porte, PorteLivraisons, ROLES, Trappe, Vignettage, Vitesse, chute,
} from "../../src/arene";

const FORTS = { erreur: A.rouge, trappe: A.rouge, seul: A.rouge, seule: A.rouge, allumee: "#FFE27A", chaude: "#FF7A3A", froide: A.froid, chaleur: "#FF7A3A", "8": A.rouge, "29": A.or, coincee: A.rouge, brille: "#FFE27A", cent: "#FF9A2E" };

/** Le noir : il ne reste que la porte du fond, éclairée. */
const Noir: React.FC<{ s: number; o?: number }> = ({ s, o = 0.86 }) => <g><rect x={-900} y={-900} width={3000} height={4000} fill="#05040F" opacity={o} /><path d="M930 1050 L700 1500 H1240 L966 1050 Z" fill="#FFD55A" opacity={0.1 * Math.min(1, o * 1.2)} /><PorteLivraisons x={948} y={1050} s={s} /></g>;
/** Le panneau des trois boutons, en gros plan. */
const Panneau: React.FC<{ s: number; on: [number, number, number]; vif?: number; y?: number; z?: number }> = ({ s, on, vif = -1, y = 960, z = 1.5 }) => <g>{[0, 1, 2].map((i) => <Interrupteur key={i} x={540 + (i - 1) * 206 * z} y={y} z={z} n={i + 1} on={on[i]} vif={vif === i} s={s} />)}</g>;

export default () => {
  const T = useTemps(), { s, d, f, mot, parle } = T, B = parle("boule"), N = parle("norbert"), H = parle("hadrien");
  const tLampe = mot("accroche", "lampe") - 0.24, tSeul = mot("accroche", "seul") - 0.26, tNor = mot("rappel", "norbert") - 0.06, tEt = mot("rappel", "personne") - 0.2, tEnfin = mot("rappel", "enfin") - 0.08, tUn = mot("titre", "un") - 0.08, tAmp = mot("titre", "vieille") - 0.24;
  const tMais = mot("regle", "mais") - 0.08, tCe = mot("h1", "ce") - 0.08, tSa = mot("essai", "sa") - 0.1, tCa = mot("tout", "ça") - 0.08, R0 = d("rebours") + 0.05, tAtt = mot("r1", "attend") - 0.16, tEte = mot("r1", "éteint") - 0.24, tVa = mot("r2", "va") - 0.2;
  const tC = f("chute") + 0.02, tLa = mot("reste", "encore") - 0.06, tMeme = mot("f1", "toujours") - 0.16, tCent = mot("f1", "numéro") - 0.16;
  const tombes = chute(s, tC, 63, 8), clic = (t: number) => E.vive(prog(s, t, t + 0.1));
  return (
    <>
      {/* 1. trois boutons, une lampe, un seul voyage */}
      <Plan2 a={0} b={tLampe} de={{ z: 1.0, y: 960 }} vers={{ z: 1.12, y: 960 }} courbe={E.lin} chocs={[[0.02, 14], [0.2, 12], [0.38, 12]]}>
        <Eclate s={s} c="#3A2A9A" y={960} o={0.2} /><Panneau s={s} on={[clic(0.0), clic(0.2), clic(0.38)]} />
      </Plan2>
      <Plan2 a={tLampe} b={tSeul} entree="frappe" de={{ z: 1.0, y: 960 }} vers={{ z: 1.14, y: 960 }} chocs={[[mot("accroche", "lampe"), 18]]}>
        <Eclate s={s} c="#6A4A14" l="#FFE27A" y={900} o={0.3} /><Ampoule x={540} y={960} z={2.3} s={s} allumee={Math.floor(s * 11) % 4 ? 1 : 0.2} fil={900} />
      </Plan2>
      <Plan2 a={tSeul} b={d("rappel") - 0.06} entree="droite" de={{ z: 1.0, x: 520, y: 1000 }} vers={{ z: 1.1, x: 560, y: 990 }} chocs={[[mot("accroche", "voyage"), 18]]}>
        <Eclate s={s} c="#241D5C" y={900} o={0.1} /><DeuxPieces s={s} porte={1} /><path d="M330 1290 H700" stroke={A.encre} strokeWidth={58} strokeLinecap="round" /><path d={`M330 1290 H${melange(340, 700, E.vive(prog(s, tSeul + 0.1, tSeul + 0.4)))}`} stroke={A.rouge} strokeWidth={34} strokeLinecap="round" /><path d="M690 1226 L772 1290 L690 1354 Z" fill={A.rouge} stroke={A.encre} strokeWidth={14} strokeLinejoin="round" opacity={prog(s, tSeul + 0.34, tSeul + 0.42)} />
      </Plan2>
      {/* 2. le rappel */}
      <Plan2 a={d("rappel") - 0.06} b={tNor} entree="gauche" de={{ z: 1.08 }} vers={{ z: 1.0 }} chocs={[[mot("rappel", "trappe"), 30]]}>
        <Fond s={s} graine={6} teinte="#7A1730" />{(() => { const t = mot("rappel", "trappe"), o = prog(s, t, t + 0.1), k = s - t - 0.1, y = k > 0 ? 2600 * k * k : 0; return <><Trappe x={540} y={1600} r={260} s={s} ouverte={E.vive(o)} couleur={A.rouge} /><clipPath id="trou4"><path d="M-400 -600 H1500 V1600 H800 A260 78 0 0 1 280 1600 H-400 Z" /></clipPath><g clipPath={k > 0 ? "url(#trou4)" : undefined}><Candidat s={s} n={33} x={540} y={1600 + y} z={1.22} carrure={1.36} peau="#8A5A3C" habit="#F2C230" pantalon="#22315F" cheveux="bandeau" tenue="debardeur" moue="choc" mg={k > 0 ? [-300, -700] : [-240, -330]} md={k > 0 ? [300, -700] : [240, -330]} sueur={1} tete={k > 0 ? Math.sin(s * 40) * 6 : 0} /></g></>; })()}
      </Plan2>
      <Plan2 a={tNor} b={tEt} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.1, y: 930 }} chocs={[[mot("rappel", "pizzas"), 18]]}>
        <Fond s={s} teinte="#7A3A1C" de={94} /><Vitesse s={s} y={900} c={A.or} o={0.28} r={620} /><Trappe x={510} y={1570} r={262} s={s} couleur={A.or} /><Norbert s={s} x={510} y={1580} z={1.1} moue="malin" regard={{ x: -0.7, y: 0.1 }} />
      </Plan2>
      <Plan2 a={tEt} b={tEnfin} entree="frappe" de={{ z: 1.05 }} vers={{ z: 1.16 }}>
        <Eclate s={s} c="#8A5A10" l={A.or} o={0.25} /><GrandeBoule s={s} y={860} r={390} tete="malin" clin={s > mot("rappel", "sait") ? 1 : 0} parle={B} chaine={false} balance={0} />
      </Plan2>
      <Plan2 a={tEnfin} b={d("h0") - 0.07} entree="coupe" de={{ z: 1.0, x: 540 }} vers={{ z: 1.16, x: 540 }} courbe={E.lin}>
        <Eclate s={s} c="#1A1838" l={A.rouge} o={0.16} y={760} /><Hadrien s={s} x={540} y={2380} z={1.95} moue="soupcon" regard={{ x: Math.sin(s * 3) * 0.6, y: 0 }} lum={A.rouge} reflet={0.8} />
      </Plan2>
      {/* 3. docteur en pression */}
      <Plan2 a={d("h0") - 0.07} b={d("n0") - 0.06} entree="frappe" de={{ z: 1.0, x: 520 }} vers={{ z: 1.1, x: 560 }}>
        <Fond s={s} graine={13} /><Trappe x={270} y={1590} r={230} s={s} /><Trappe x={810} y={1590} r={250} s={s} couleur={A.or} /><Norbert s={s} x={815} y={1600} z={1.06} moue="neutre" regard={{ x: -0.9, y: -0.4 }} mg={[-250, -262]} /><Hadrien s={s} x={262} y={1600} z={1.24} moue="soupcon" parle={H} regard={{ x: 0.9, y: 0.2 }} mg={[-60, -400]} md={[60, -430]} tete={5} penche={4} />
      </Plan2>
      <Plan2 a={d("n0") - 0.06} b={mot("n0", "surtout") - 0.08} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.1, y: 930 }}>
        <Fond s={s} graine={3} regard={-0.4} /><Norbert s={s} x={500} y={2130} z={1.9} moue="blase" boite={false} parle={N} regard={{ x: -0.4, y: 0 }} mg={[-250, -262]} md={[330, -470]} gd="paume" rd={-50} coude="bas" />
      </Plan2>
      <Plan2 a={mot("n0", "surtout") - 0.08} b={d("titre") - 0.08} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.12, y: 920 }} chocs={[[mot("n0", "samedi"), 18]]}>
        <Eclate s={s} c="#9A3318" l={A.or} o={0.36} y={900} /><Norbert s={s} x={520} y={1850} z={1.44} moue={s > f("n0") ? "sourire" : "blase"} parle={N} regard={{ x: 0, y: 0 }} />
      </Plan2>
      {/* 4. l'énigme */}
      <Plan2 a={d("titre") - 0.08} b={tUn} entree="frappe" eclair de={{ z: 1.02 }} vers={{ z: 1.1 }} chocs={[[mot("titre", "quatre"), 18]]}>
        <Fond s={s} rang={false} /><GrandeBoule s={s} y={1010} r={330} tete="malin" parle={B} ampoules={prog(s, d("titre") - 0.1, tUn)} />
      </Plan2>
      <Plan2 a={tUn} b={tAmp} entree="bas" de={{ z: 1.0, y: 960 }} vers={{ z: 1.1, y: 960 }}>
        <Eclate s={s} c="#3A2A9A" y={960} o={0.18} /><Panneau s={s} on={[0, 0, 0]} vif={Math.floor((s - tUn) * 5) % 3} />
      </Plan2>
      <Plan2 a={tAmp} b={d("regle") - 0.06} entree="droite" de={{ z: 1.5, x: 790, y: 960 }} vers={{ z: 1.0, x: 540, y: 1000 }} courbe={E.douce}>
        <Eclate s={s} c="#241D5C" y={900} o={0.1} /><DeuxPieces s={s} allumee={s < mot("titre", "pièce") - 0.1 ? 1 : 0} />
      </Plan2>
      <Plan2 a={d("regle") - 0.06} b={tMais} entree="frappe" de={{ z: 1.0, y: 1010 }} vers={{ z: 1.1, y: 1010 }} chocs={[0, 1, 2, 3, 4, 5].map((i) => [d("regle") + 0.12 + i * 0.26, 9] as [number, number])}>
        <Eclate s={s} c="#1E5B4C" l={A.vert} y={960} o={0.18} />{(() => { const k = Math.floor((s - d("regle") - 0.06) / 0.26), on = [0, 1, 2].map((i) => ([0, 1, 2].map((j) => (k >= j * 1 && (k - i) % 3 === 0 && j === 0 ? 1 : 0)).some(Boolean) ? 1 : 0)) as [number, number, number], x = 540 + ((((k % 3) + 3) % 3) - 1) * 309; return <><Panneau s={s} on={on} y={1040} /><MainNorbert x={x + 120} y={1090} z={1.05} rot={4} /></>; })()}
      </Plan2>
      <Plan2 a={tMais} b={d("h1") - 0.07} entree="gauche" de={{ z: 1.0, x: 540, y: 1010 }} vers={{ z: 1.12, x: 600, y: 1030 }} chocs={[[mot("regle", "seule"), 26]]}>
        <Eclate s={s} c="#241D5C" y={900} o={0.1} /><DeuxPieces s={s} porte={s > mot("regle", "iras") ? 1 : 0} />{(() => { const p = pop(s, mot("regle", "seule") - 0.06, 0.34); return p <= 0 ? null : <g transform={`translate(800 1230) scale(${p}) rotate(-6)`}><rect x={-190} y={-92} width={380} height={184} rx={26} fill={A.rouge} stroke={A.encre} strokeWidth={16} /><text textAnchor="middle" y={52} fontFamily="Anton" fontSize={146} fill="#fff">1 FOIS</text></g>; })()}
      </Plan2>
      {/* 5. les probabilités */}
      <Plan2 a={d("h1") - 0.07} b={tCe} entree="frappe" de={{ z: 1.0, rot: 1.5 }} vers={{ z: 1.1, rot: -1 }} chocs={[[mot("h1", "trois"), 16]]}>
        <Eclate s={s} c="#1C4A8A" l={A.froid} o={0.3} /><Hadrien s={s} x={410} y={2190} z={1.6} moue="malin" parle={H} mg={[-160, -330]} md={[214, -640]} gd="paume" rd={-70} regard={{ x: 0.9, y: -0.1 }} tete={3} />{(() => { const k = prog(s, d("h1"), mot("h1", "trois") + 0.1), h = Math.abs(Math.sin(k * 9)) * 240 * (1 - k); return <De x={838} y={1010 - h} z={1.15} rot={(1 - k) * 700 - 8} n={k < 1 ? (1 + (Math.floor(s * 16) % 6)) : 3} />; })()}
      </Plan2>
      <Plan2 a={tCe} b={d("o0") - 0.06} entree="coupe" de={{ z: 1.1 }} vers={{ z: 1.24 }}>
        <Eclate s={s} c="#1C3F7A" l={A.froid} o={0.34} /><Hadrien s={s} x={540} y={2340} z={1.85} moue="malin" parle={H} regard={{ x: 0, y: 0 }} reflet={s > mot("h1", "probabilités") + 0.2 ? 0.9 : 0.1} />
      </Plan2>
      <Plan2 a={d("o0") - 0.06} b={d("essai") - 0.07} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.12 }}>
        <Eclate s={s} c="#6A3A9A" l="#E8C8FF" o={0.24} y={900} /><Odette s={s} x={540} y={2380} z={2.45} moue="blase" regard={{ x: -0.7, y: -0.3 }} parle={parle("odette")} />
      </Plan2>
      {/* 6. le numéro 60 et sa barbe */}
      <Plan2 a={d("essai") - 0.07} b={tSa} entree="droite" de={{ z: 1.0, x: 540, y: 1000 }} vers={{ z: 1.1, x: 560, y: 1030 }}>
        <Eclate s={s} c="#6A3A5A" l="#FFC8F0" y={1000} o={0.16} /><rect x={-900} y={1560} width={3000} height={1400} fill="#1D1946" stroke={A.encre} strokeWidth={14} /><Porte x={810} y={1562} z={1.24} />{(() => { const u = E.douce(prog(s, mot("essai", "regarde") - 0.05, mot("essai", "porte"))); return <Candidat s={s} n={60} x={melange(270, 330, u)} y={1590} z={1.12} peau="#D9A07A" habit="#7A54C7" pantalon="#2B2F4A" chev="#C9CEDC" cheveux="chauve" barbe tenue="pull" moue="soupcon" regard={{ x: 0.9, y: 0.4 + 0.6 * u }} penche={26 * u} mg={[-170, -330]} md={[230, -300 + 60 * u]} />; })()}
      </Plan2>
      <Plan2 a={tSa} b={d("tout") - 0.07} entree="frappe" de={{ z: 1.0, y: 1010 }} vers={{ z: 1.14, y: 1080 }} chocs={[[mot("essai", "coincée"), 22]]}>
        <Eclate s={s} c="#241D5C" y={1000} o={0.08} /><rect x={-900} y={1430} width={3000} height={1400} fill="#1D1946" stroke={A.encre} strokeWidth={14} /><Porte x={540} y={1432} z={1.3} />{(() => { const l = 60 + 250 * E.sortie(prog(s, tSa, tSa + 0.3)), w = Math.sin(s * 24) * (s > mot("essai", "coincée") ? 12 : 3); return <path d={`M400 1424 C392 ${1430 + l * 0.6} ${470 + w} ${1430 + l} ${540 + w} ${1444 + l} C${610 + w} ${1430 + l} 688 ${1430 + l * 0.6} 680 1424 Z`} fill="#C9CEDC" stroke={A.encre} strokeWidth={13} strokeLinejoin="round" />; })()}<path d="M480 1440 q12 70 38 130 M600 1440 q-8 70 -30 130 M540 1440 v150" stroke="#99A0B8" strokeWidth={9} fill="none" strokeLinecap="round" />
        {(() => { const p = pop(s, mot("essai", "coincée") - 0.05, 0.3); return p <= 0 ? null : <g transform={`translate(820 1010) scale(${p})`}><path d="M-60 60 L-140 150 L10 74 Z" fill="#fff" stroke={A.encre} strokeWidth={12} strokeLinejoin="round" /><rect x={-150} y={-86} width={300} height={164} rx={78} fill="#fff" stroke={A.encre} strokeWidth={12} /><path d="M-54 58 L-112 126 L4 64 Z" fill="#fff" /><text textAnchor="middle" y={34} fontFamily="Anton" fontSize={106} fill={A.encre}>AÏE</text></g>; })()}
      </Plan2>
      {/* 7. le numéro 14 allume tout */}
      <Plan2 a={d("tout") - 0.07} b={tCa} entree="gauche" de={{ z: 1.0, x: 540, y: 1000 }} vers={{ z: 1.1, x: 590, y: 1000 }} chocs={[0, 1, 2].map((i) => [mot("tout", "allume") + i * 0.14, 12] as [number, number])}>
        <Eclate s={s} c="#7A4A14" l={A.or} y={960} o={0.24} />{[0, 1, 2].map((i) => <Interrupteur key={i} x={560 + i * 190} y={1010} z={1.02} n={i + 1} on={clic(mot("tout", "allume") - 0.04 + i * 0.14)} s={s} />)}
        <Candidat s={s} n={14} x={206} y={1830} z={1.42} peau="#F0B58A" habit="#2E8C86" chev="#8A3A2A" cheveux="boucles" lunettes tenue="blouse" moue={s > mot("tout", "tout") ? "sourire" : "neutre"} regard={{ x: 1, y: 0 }} md={[250, -470]} gd="index" rd={-60} mg={[-190, -330]} />
      </Plan2>
      <Plan2 a={tCa} b={d("metier") - 0.07} entree="frappe" de={{ z: 1.24, x: 760, y: 1000 }} vers={{ z: 1.0, x: 540, y: 1010 }} courbe={E.douce}>
        <Eclate s={s} c="#241D5C" y={900} o={0.1} /><DeuxPieces s={s} on={[1, 1, 1]} allumee={1} />{[0, 1, 2].map((i) => { const p = pop(s, mot("tout", "sait") - 0.1 + i * 0.1, 0.3); return p <= 0 ? null : <text key={i} transform={`translate(${122 + i * 160} 780) scale(${p}) rotate(${(i - 1) * 8})`} textAnchor="middle" fontFamily="Anton" fontSize={150} fill={A.rouge} stroke={A.encre} strokeWidth={22} paintOrder="stroke" strokeLinejoin="round">?</text>; })}
      </Plan2>
      {/* 8. Norbert et le four */}
      <Plan2 a={d("metier") - 0.07} b={d("toi") - 0.08} entree="frappe" de={{ z: 1.0, y: 970 }} vers={{ z: 1.12, y: 950 }} chocs={[[mot("metier", "four"), 16]]}>
        <Eclate s={s} c="#9A3318" l={A.or} o={0.36} y={900} /><rect x={-900} y={1640} width={3000} height={1400} fill="#3A1410" stroke={A.encre} strokeWidth={14} /><Four x={770} y={1650} z={1.12} s={s} /><Norbert s={s} x={290} y={1720} z={1.22} moue="malin" boite={false} mg={[-250, -262]} md={[250, -430]} gd="paume" rd={0} regard={{ x: 1, y: 0.3 }} tete={4} />
      </Plan2>
      <Plan2 a={d("toi") - 0.08} b={R0 + 0.5} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.1, y: 940 }} chocs={[[mot("toi", "toi"), 26]]}><EtToi s={s} a={d("toi")} parle={B} /></Plan2>
      {/* 9. cinq secondes */}
      <Plan2 a={R0 + 0.5} b={R0 + 1} entree="frappe" de={{ z: 1, y: 1010 }} vers={{ z: 1.05, y: 1010 }}><Eclate s={s} c="#241D5C" y={900} o={0.1} /><DeuxPieces s={s} /></Plan2>
      <Plan2 a={R0 + 1} b={R0 + 2} entree="frappe" de={{ z: 1, rot: -1 }} vers={{ z: 1.1, rot: 1 }}>
        <Eclate s={s} c="#1C3F7A" l={A.froid} o={0.2} /><Hadrien s={s} x={540} y={2090} z={1.5} moue="colere" regard={{ x: Math.sin(s * 9) * 0.8, y: 0.8 }} mg={[-170, -560]} md={[110 + Math.sin(s * 22) * 26, -520 + Math.cos(s * 19) * 12]} gd="index" rd={-150} tete={5} />
        {["1/3", "33 %", "1 + 2 ?", "ou 3 ?"].map((x, i) => <text key={i} x={[80, 810, 70, 830][i]} y={[760, 700, 1130, 1040][i] - (s - R0 - 1) * 60} fontFamily="Anton" fontSize={80} fill={A.froid} opacity={0.75} transform={`rotate(${[-8, 6, 5, -6][i]} ${[90, 790, 110, 830][i]} 900)`}>{x}</text>)}
      </Plan2>
      <Plan2 a={R0 + 2} b={R0 + 3} entree="frappe" de={{ z: 1, rot: 1 }} vers={{ z: 1.08, rot: -1 }}>
        <Eclate s={s} c="#8A4A14" l={A.or} o={0.2} /><Norbert s={s} x={470} y={2120} z={1.66} moue="neutre" boite={false} regard={{ x: 0.6, y: -0.8 }} mg={[-250, -262]} md={[232, -640]} gd="index" rd={-128} coude="bas" tete={5} />
      </Plan2>
      <Plan2 a={R0 + 3} b={R0 + 4} entree="frappe" de={{ z: 1, y: 980 }} vers={{ z: 1.1, y: 980 }}>
        <Eclate s={s} c="#7A2A14" l="#FF7A3A" y={980} o={0.24} /><Ampoule x={540} y={1010} z={1.7} s={s} chaude={1} fil={700} />
      </Plan2>
      <Plan2 a={R0 + 4} b={d("r1") - 0.05} entree="frappe" de={{ y: 1440, z: 1.9, x: 510 }} vers={{ y: 1460, z: 2.2, x: 510 }} chocs={[[R0 + 4.05, 14], [R0 + 4.5, 20]]}>
        <Fond s={s} teinte="#7A1730" /><Trappe x={510} y={1570} r={262} s={s} couleur={A.rouge} ouverte={0.08 + 0.2 * prog(s, R0 + 4, R0 + 5) + 0.04 * Math.sin(s * 40)} /><Norbert s={s} x={510} y={1580} z={1.1} moue="peur" penche={Math.sin(s * 40)} />
      </Plan2>
      {/* 10. la solution */}
      <Plan2 a={d("r1") - 0.05} b={tAtt} entree="frappe" eclair de={{ z: 1.0, x: 500, y: 1010 }} vers={{ z: 1.1, x: 460, y: 1010 }} chocs={[[mot("r1", "premier"), 12]]}>
        <Eclate s={s} c="#1E5B4C" l={A.vert} y={960} o={0.18} /><Panneau s={s} on={[clic(mot("r1", "allume") + 0.12), 0, 0]} vif={0} y={1040} /><MainNorbert x={360} y={1090 - 50 * (1 - prog(s, d("r1"), mot("r1", "allume") + 0.12))} z={1.05} rot={4} />
      </Plan2>
      <Plan2 a={tAtt} b={tEte} entree="droite" de={{ z: 1.0, y: 1000 }} vers={{ z: 1.12, y: 1000 }} chocs={[[mot("r1", "dix"), 14]]}>
        <Eclate s={s} c="#9A3318" l={A.or} o={0.26} y={1010} />{(() => { const m = 10 * E.douce(prog(s, tAtt + 0.08, tEte - 0.06)); return <Pendule x={540} y={1010} r={300} min={m} part={m} />; })()}
      </Plan2>
      <Plan2 a={tEte} b={d("r2") - 0.06} entree="coupe" de={{ z: 1.1, x: 460, y: 1010 }} vers={{ z: 1.0, x: 520, y: 1010 }} chocs={[[mot("r1", "éteint"), 12]]}>
        <Eclate s={s} c="#241D5C" y={960} o={0.18} /><Panneau s={s} on={[1 - clic(mot("r1", "éteint")), 0, 0]} vif={0} y={1040} /><MainNorbert x={360} y={1090} z={1.05} rot={4} />
      </Plan2>
      <Plan2 a={d("r2") - 0.06} b={tVa} entree="frappe" de={{ z: 1.0, x: 540, y: 1010 }} vers={{ z: 1.08, x: 540, y: 1010 }} chocs={[[mot("r2", "deuxième"), 12]]}>
        <Eclate s={s} c="#1E5B4C" l={A.vert} y={960} o={0.18} /><Panneau s={s} on={[0, clic(mot("r2", "allume") + 0.12), 0]} vif={1} y={1040} /><MainNorbert x={669} y={1090 - 50 * (1 - prog(s, d("r2"), mot("r2", "allume") + 0.12))} z={1.05} rot={4} />
      </Plan2>
      <Plan2 a={tVa} b={d("r3") - 0.06} entree="gauche" de={{ z: 1.0, x: 540, y: 1000 }} vers={{ z: 1.1, x: 520, y: 990 }}>
        <Eclate s={s} c="#241D5C" y={960} o={0.12} /><rect x={-900} y={1560} width={3000} height={1400} fill="#1D1946" stroke={A.encre} strokeWidth={14} /><Porte x={730} y={1562} z={1.24} ouverte={E.douce(prog(s, tVa + 0.05, tVa + 0.4))} lumiere={0} /><Norbert s={s} x={melange(180, 380, E.lin(prog(s, tVa, d("r3"))))} y={1650} z={1.12} moue="malin" boite={false} regard={{ x: 1, y: 0 }} mg={[-250, -262]} md={[250, -430]} gd="paume" rd={0} penche={Math.sin(s * 14) * 2.4} />
      </Plan2>
      {([["r3", 1, 0, 0, "#6A4A14", "#FFE27A"], ["r4", 0, 1, 0, "#7A2A14", "#FF7A3A"], ["r5", 0, 0, 1, "#14506A", A.froid]] as [string, number, number, number, string, string][]).map(([l, al, ch, fr, c, k], i) => (
        <Plan2 key={l} a={d(l) - 0.06} b={i < 2 ? d(["r4", "r5"][i]) - 0.06 : f("r5") + 0.2} entree="frappe" de={{ z: 1.0, y: 990 }} vers={{ z: 1.08, y: 990 }} chocs={[[mot(l, ["deuxième", "premier", "troisième"][i]), 22]]}>
          <Eclate s={s} c={c} l={k} y={980} o={0.26} /><Ampoule x={330} y={1010} z={1.5} s={s} allumee={al} chaude={ch} froide={fr} fil={700} />{i > 0 && <MainNorbert x={552} y={1130} z={0.9} rot={-8} />}
          {(() => { const p = pop(s, mot(l, ["deuxième", "premier", "troisième"][i]) - 0.08, 0.32); return p <= 0 ? null : <g transform={`translate(800 1010) scale(${p})`}><Interrupteur x={0} y={0} z={1.36} n={[2, 1, 3][i]} on={al} vif s={s} /></g>; })()}
        </Plan2>))}
      <Plan2 a={f("r5") + 0.2} b={d("h3") - 0.07} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.12, y: 930 }}>
        <Fond s={s} graine={3} teinte="#1E6B4C" /><Ampoule x={850} y={850} z={1.05} s={s} chaude={1} fil={900} /><Norbert s={s} x={420} y={1980} z={1.6} moue={s > f("n2") ? "malin" : "blase"} parle={N} regard={{ x: s < mot("n2", "sais") ? 0.9 : 0, y: s < mot("n2", "sais") ? -0.4 : 0 }} boite={false} mg={[-250, -262]} md={[270, -600]} gd="paume" rd={-70} coude="bas" />
      </Plan2>
      <Plan2 a={d("h3") - 0.07} b={d("n3") - 0.06} entree="frappe" de={{ z: 1.0, rot: -2 }} vers={{ z: 1.26, rot: 1 }} courbe={E.lin}>
        <Eclate s={s} c="#1C3F7A" l={A.froid} o={0.34} y={760} /><Hadrien s={s} x={530} y={2820} z={2.38} moue="choc" regard={{ x: 0, y: 0.35 }} parle={H} reflet={0.12} tete={Math.sin(s * 30) * 0.8} />
      </Plan2>
      <Plan2 a={d("n3") - 0.06} b={d("chute") - 0.08} entree="coupe" de={{ z: 1.0, y: 970 }} vers={{ z: 1.1, y: 940 }}>
        <Eclate s={s} c="#9A3318" l={A.or} o={0.3} y={900} /><Ampoule x={830} y={860} z={1.15} s={s} allumee={s > mot("n3", "chauffe") ? 1 : 0} chaude={1} fil={900} /><Norbert s={s} x={410} y={1980} z={1.6} moue="blase" parle={N} regard={{ x: 0, y: 0 }} boite={false} mg={[-250, -262]} md={[330, -470]} gd="paume" rd={-50} coude="bas" />
      </Plan2>
      {/* 11. l'ardoise, puis huit trappes */}
      <Plan2 a={d("chute") - 0.08} b={tC - 0.12} entree="droite" de={{ z: 1.0 }} vers={{ z: 1.1, y: 1000 }}>
        <Fond s={s} graine={7} />{(() => { const t = d("chute") + 0.3, q = s > t + 0.32, r = prog(s, t, t + 0.22); return <><Hadrien s={s} x={540} y={2010} z={1.5} moue={q ? "malin" : "choc"} regard={{ x: q ? 0.9 : -0.9, y: 0 }} mg={[-190, -300]} md={[190, -300]} tete={q ? 3 : -3} /><Ardoise x={540} y={1500 + (q ? 0 : Math.sin(s * 40) * 4)} txt={q ? "CHAUD" : "1 SUR 3"} w={560} c={q ? A.vert : "#fff"} z={1.12} barre={q ? 0 : r} /></>; })()}
      </Plan2>
      <Plan2 a={tC - 0.12} b={tLa} entree="frappe" de={{ z: 1.0, y: 960 }} vers={{ z: 1.14, y: 1040 }} chocs={[[tC, 30], [tC + 0.3, 22], [tC + 0.6, 18]]}>
        <FondArene s={s} sol={1050} teinte="#7A1730" /><Cent s={s} y0={1090} tombe={tombes} /><GrandeBoule s={s} y={700} r={196} tete="rire" regard={{ x: 0, y: 1 }} parle={B} />
      </Plan2>
      <Plan2 a={tLa} b={d("f1") - 0.08} entree="frappe" de={{ z: 1.28, rot: 8 }} vers={{ z: 0.98, rot: -5 }} courbe={E.douce} chocs={[[mot("reste", "toi"), 20]]}><Plafond s={s} trous={0.76} graine={31} /></Plan2>
      {/* 12. le projecteur */}
      <Plan2 a={d("f1") - 0.08} b={tMeme} entree="bas" de={{ z: 1.0, y: 960 }} vers={{ z: 1.06, y: 980 }} chocs={[[mot("f1", "énigmes"), 14]]}>
        <FondArene s={s} sol={1050} /><Cent s={s} y0={1090} tombe={tombes} /><Noir s={s} o={0.8 * prog(s, mot("f1", "énigmes"), tMeme)} />
      </Plan2>
      <Plan2 a={tMeme} b={tCent} entree="coupe" de={{ z: 1.0, y: 980 }} vers={{ z: 1.1, x: 520, y: 1040 }}>
        {(() => { const x = 540 + Math.sin((s - tMeme) * 5.2) * 330; return <><FondArene s={s} sol={1050} /><Cent s={s} y0={1090} tombe={tombes} regarde={x} /><Noir s={s} o={0.8} /><path d={`M${x - 40} -300 H${x + 40} L${x + 130} 1500 A130 36 0 0 1 ${x - 130} 1500 Z`} fill="#FFF6D8" opacity={0.3} /></>; })()}
      </Plan2>
      <Plan2 a={tCent} b={mot("f1", "cent") + 0.06} entree="frappe" de={{ x: 500, y: 1200, z: 1.9 }} vers={{ x: 500, y: 1130, z: 1.3 }} courbe={E.douce} chocs={[[mot("f1", "cent"), 30]]}>
        <FondArene s={s} sol={1050} /><Cent s={s} y0={1090} vise={99} regarde={450} tombe={tombes} />
      </Plan2>
      <Plan2 a={mot("f1", "cent") + 0.06} b={d("h4") - 0.08} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.12 }}>
        <rect x={-900} y={-900} width={3000} height={4000} fill="#0B0920" /><path d="M400 -300 H640 L900 1700 A390 90 0 0 1 120 1700 Z" fill="#FFF6D8" opacity={0.26} /><Norbert s={s} x={510} y={1700} z={1.24} moue="peur" sueur={1} regard={{ x: Math.sin(s * 9) * 0.9, y: 0 }} />
      </Plan2>
      {/* 13. la menace */}
      <Plan2 a={d("h4") - 0.08} b={f("h4") + 0.22} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.24 }} courbe={E.lin} chocs={[[mot("h4", "démasque"), 26]]}>
        <rect x={-900} y={-900} width={3000} height={4000} fill="#05040F" /><Vitesse s={s} y={760} c={A.rouge} o={0.3} /><Brume y={1520} h={420} c="#05040F" /><Hadrien s={s} x={530} y={2420} z={2.0} moue="malin" parle={H} regard={{ x: 0, y: 0 }} lum={A.rouge} reflet={s > mot("h4", "démasque") ? 0.95 : 0.3} />
      </Plan2>
      <Plan2 a={f("h4") + 0.22} b={T.duree + 1}><rect x={-900} y={-900} width={3000} height={4000} fill="#05040F" /></Plan2>

      <Vignettage />

      {/* ---------- textes ---------- */}
      <Frappe txt="3 boutons" a={-1} b={tLampe - 0.02} y={330} taille={220} rot={-3} /><Frappe txt="1 lampe" a={tLampe + 0.04} b={tSeul - 0.02} y={330} taille={240} c="#FFE27A" rot={-3} /><Frappe txt="1 seul voyage" a={tSeul + 0.04} b={d("rappel") - 0.1} y={400} taille={200} c={A.rouge} rot={-3} />
      <Fiche a={tNor + 0.08} b={tEt - 0.06} nom="Norbert" role="livreur de pizza" y={330} />
      <Fiche a={mot("n0", "samedi") - 0.06} b={d("titre") - 0.14} nom="Samedi soir" role="47 pizzas" y={330} c="#E8590C" taille={150} />
      <Frappe txt="Énigme 4" a={d("titre")} b={tUn - 0.02} y={350} taille={230} c={A.or} rot={-3} />
      <Ecran a={tUn - 0.02} b={d("metier") - 0.12} titre="Énigme 4" reste={37} lignes={[["Quel bouton l'allume ?", "#fff", tUn + 0.1], ["Tu y vas 1 seule fois", A.rouge, mot("regle", "seule") - 0.04]]} />
      <Fiche a={mot("metier", "four") - 0.1} b={d("toi") - 0.12} nom="20 ans" role="devant le four" y={330} c="#E8590C" taille={160} />
      <Frappe txt="Et toi ?" a={d("toi")} b={R0 - 0.1} y={330} taille={260} c={A.or} rot={-3} />
      <Ecran a={R0} b={d("r1") - 0.1} titre="Énigme 4" reste={37} lignes={[["Quel bouton l'allume ?", "#fff", 0], ["Tu y vas 1 seule fois", A.rouge, 0]]} alerte={s > R0 + 3} />
      {s >= R0 && s < d("r1") - 0.06 && <CinqSecondes s={s - R0} indice="ça chauffe, une lampe" />}
      <Ecran a={d("r1") - 0.02} b={d("r3") - 0.1} titre="Réponse" couleur={A.vert} lignes={[["1. Bouton 1, dix minutes", "#fff", d("r1") + 0.05], ["2. L'éteindre", "#fff", tEte + 0.04], ["3. Bouton 2, et y aller", A.vert, d("r2") + 0.05]]} />
      <Ecran a={d("r3") - 0.08} b={f("r5") + 0.2} titre="Réponse" couleur={A.vert} lignes={[["Allumée : le 2", "#FFE27A", d("r3")], ["Éteinte et chaude : le 1", "#FF9A5A", d("r4")], ["Éteinte et froide : le 3", A.froid, d("r5")]]} />
      <Compteur a={tC - 0.1} b={tLa - 0.2} y={350} valeurs={[[0, 37], ...Array.from({ length: 8 }, (_, i) => [tC + 0.06 + i * 0.07, 36 - i] as [number, number])]} />
      <ASuivre s={s} a={f("h4") + 0.24} ligne="Épisode 5 : 1 pièce, 1 bouteille" />
      <Karaoke roles={ROLES} forts={FORTS} y={1262} tais={[[-1, d("rappel") - 0.06], [R0 - 0.1, R0 + 1], [d("titre") - 0.1, mot("titre", "un") - 0.06]]} yParLigne={{ rappel: 1330, h0: 1330, n0: 1400, titre: 1540, regle: 1560, h1: 1480, o0: 1500, n3: 1440, essai: 1560, tout: 1560, metier: 1560, toi: 1420, r1: 1560, r2: 1560, r3: 1500, r4: 1500, r5: 1500, n2: 1440, h3: 1400, chute: 1250, reste: 1330, f1: 1560, h4: 1400 }} />
    </>
  );
};
void alea;
