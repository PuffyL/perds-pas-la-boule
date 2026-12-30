import React from "react";
import { E, alea, borne, melange, pop, prog, useTemps } from "../../src/kit";
import {
  A, ASuivre, Ardoise, Brume, Carnet, Cent, CinqSecondes, Compteur, Eclate, Ecran, EtToi, Fiche, Fond, FondArene, Frappe, GrandeBoule, Hadrien, Karaoke, MainNorbert,
  Norbert, Numero12, Numero27, Numero8, Odette, Pastille, Plafond, Plan2, ROLES, Rangee, Table, Telephone, Trappe, Verdict, Verre, Vignettage, Vitesse, chute,
} from "../../src/arene";

const FORTS = { erreur: A.rouge, trappe: A.rouge, plein: "#FF9A2E", vide: A.froid, seul: A.vert, deux: A.rouge, absurde: A.rouge, "48": A.or, "12": A.rouge, soif: "#FF9A2E" };
const YT = 1180, XS = [140, 300, 460, 620, 780, 940], PLEINS = [1, 1, 1, 0, 0, 0];

/* ---------- les six verres ---------- */
type V = { x?: number; y?: number; rot?: number; plein?: number; vif?: boolean };
const Six: React.FC<{ s: number; v?: V[]; z?: number; numeros?: boolean; devant?: number }> = ({ s, v = [], z = 1.12, numeros = true, devant = -1 }) => {
  const un = (i: number) => <Verre key={i} s={s + i} x={v[i]?.x ?? XS[i]} y={v[i]?.y ?? YT} z={z} rot={v[i]?.rot ?? 0} plein={v[i]?.plein ?? PLEINS[i]} vif={v[i]?.vif} n={numeros && (v[i]?.y ?? YT) > YT - 6 ? i + 1 : undefined} />;
  return <g><Table y={YT} />{XS.map((_, i) => (i === devant ? null : un(i)))}{devant >= 0 && un(devant)}</g>;
};
/** Le geste : le n° 2 se lève, se vide dans le n° 5, revient. */
const Geste: React.FC<{ s: number; t: { prend: number; verse: number; repose: number } }> = ({ s, t }) => {
  const leve = E.douce(prog(s, t.prend, t.prend + 0.4)), va = E.douce(prog(s, t.verse - 0.1, t.verse + 0.35)), pen = E.douce(prog(s, t.verse + 0.25, t.verse + 0.55)) * (1 - E.douce(prog(s, t.repose - 0.12, t.repose + 0.1))), coule = prog(s, t.verse + 0.42, t.repose - 0.1), rev = E.douce(prog(s, t.repose, t.repose + 0.42));
  const x = melange(melange(XS[1], XS[4] - 176, va), XS[1], rev), y = YT - 210 * leve * (1 - rev) - 40 * va * (1 - rev), rot = 104 * pen, verse = coule > 0 && coule < 1;
  return (
    <g><Six s={s} devant={1} v={[{}, { x, y, rot, plein: 1 - coule, vif: true }, {}, {}, { plein: coule }, {}]} />
      {verse && <path d={`M${x + 128} ${y - 172} Q${XS[4] - 8} ${y - 150} ${XS[4] + 2} ${YT - 24 - 190 * coule}`} stroke="#FF9A2E" strokeWidth={26 + 5 * Math.sin(s * 40)} fill="none" strokeLinecap="round" />}
      {rev < 1 && leve > 0.02 && <MainNorbert x={x + (pen > 0.4 ? 14 : 58)} y={y - 120} z={0.95} rot={-pen * 26} />}
    </g>);
};
/** Une étiquette PLEIN ou VIDE au-dessus d'un verre. */
const Mot: React.FC<{ i: number; a: number; s: number; plein: boolean }> = ({ i, a, s, plein }) => { const p = pop(s, a, 0.28); return p <= 0 ? null : <g transform={`translate(${XS[i]} ${YT - 330}) scale(${p}) rotate(${i % 2 ? 4 : -4})`}><rect x={-76} y={-42} width={152} height={84} rx={12} fill={plein ? "#FF9A2E" : "#59D8FF"} stroke={A.encre} strokeWidth={10} /><text textAnchor="middle" y={27} fontFamily="Anton" fontSize={72} fill={A.encre}>{plein ? "PLEIN" : "VIDE"}</text></g>; };
const Bulle: React.FC<{ x: number; y: number; a: number; s: number; txt: string; w: number }> = ({ x, y, a, s, txt, w }) => { const p = pop(s, a, 0.3); return p <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${p})`}><path d={`M-40 60 L-96 150 L20 74 Z`} fill="#fff" stroke={A.encre} strokeWidth={11} strokeLinejoin="round" /><rect x={-w / 2} y={-80} width={w} height={150} rx={70} fill="#fff" stroke={A.encre} strokeWidth={11} /><path d="M-34 58 L-78 128 L10 66 Z" fill="#fff" /><text textAnchor="middle" y={24} fontFamily="Anton" fontSize={Math.min(72, (w - 70) / (txt.length * 0.44))} fill={A.encre}>{txt}</text></g>; };

export default () => {
  const T = useTemps(), { s, d, f, mot, parle } = T, B = parle("boule"), N = parle("norbert"), H = parle("hadrien"), O = parle("odette");
  const t6 = mot("accroche", "verres") - 0.36, tGeste = mot("accroche", "seul") - 0.24, tNor = mot("rappel", "norbert") - 0.06, tSait = mot("rappel", "personne") - 0.2, tPl = mot("titre", "trois") - 0.08, tEch = mot("h1", "échange") - 0.2, tRep = mot("essai", "ils") - 0.06, tJe = mot("o1", "je") - 0.05, tPresque = mot("boit", "presque") - 0.06, R0 = d("rebours") + 0.05;
  const g = { prend: d("r1") + 0.1, verse: d("r2"), repose: d("r3") }, tt = mot("r3", "plein") - 0.04, tC = f("chute") + 0.02, tLa = mot("reste", "toujours") - 0.06, tSuis = mot("n3", "suis") - 0.24;
  const MOTS = ["plein", "vide", "plein", "vide", "plein", "vide"], L = T.timing.mots.filter((m) => m.l === "regle" && /plein|vide/i.test(m.txt)), L3 = T.timing.mots.filter((m) => m.l === "r3" && /plein|vide/i.test(m.txt));
  const tombes = chute(s, tC, 40, 12);
  return (
    <>
      {/* 1. soixante génies, six verres, un geste */}
      <Plan2 a={0} b={t6} de={{ z: 1.18, y: 900 }} vers={{ z: 1, y: 960 }} courbe={E.vive} chocs={[[0.02, 18]]}>
        <FondArene s={s} sol={1050} /><Cent s={s} y0={1090} tombe={tombes} /><GrandeBoule s={s} y={700} r={196} tete="malin" parle={B} regard={{ x: 0, y: 1 }} />
      </Plan2>
      <Plan2 a={t6} b={tGeste} entree="frappe" de={{ z: 1.1, x: 420 }} vers={{ z: 1.0, x: 540 }} chocs={[[t6 + 0.05, 26]]}>
        <Eclate s={s} c="#1C4A8A" l={A.froid} y={1000} o={0.25} /><Six s={s} v={XS.map((_, i) => ({ y: YT - 420 * Math.pow(1 - prog(s, t6 + i * 0.04, t6 + 0.14 + i * 0.04), 2) }))} />
      </Plan2>
      <Plan2 a={tGeste} b={d("rappel") - 0.06} entree="frappe" de={{ z: 1.5, x: 420, y: 1040 }} vers={{ z: 1.75, x: 400, y: 1040 }}>
        <Eclate s={s} c="#1E6B4C" l={A.vert} y={1000} o={0.3} /><Six s={s} v={[{}, { vif: true }]} /><MainNorbert x={430} y={930 + Math.sin(s * 9) * 16} z={0.95} rot={Math.sin(s * 7) * 4} />
      </Plan2>
      {/* 2. le rappel, en trois images */}
      <Plan2 a={d("rappel") - 0.06} b={tNor} entree="gauche" de={{ z: 1.08 }} vers={{ z: 1.0 }} chocs={[[mot("rappel", "trappe"), 30]]}>
        <Fond s={s} graine={6} teinte="#7A1730" />{(() => { const t = mot("rappel", "trappe"), o = prog(s, t, t + 0.1), k = s - t - 0.1, y = k > 0 ? 2600 * k * k : 0; return <><Trappe x={540} y={1600} r={250} s={s} ouverte={E.vive(o)} couleur={A.rouge} /><clipPath id="trou2"><path d="M-400 -600 H1500 V1600 H790 A250 75 0 0 1 290 1600 H-400 Z" /></clipPath><g clipPath={k > 0 ? "url(#trou2)" : undefined}><Numero12 s={s} x={520} y={1612 + y} z={1.3} brule={1} moue="choc" tete={Math.sin(s * 30) * 4} /></g></>; })()}
      </Plan2>
      <Plan2 a={tNor} b={tSait} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.1, y: 930 }} chocs={[[mot("rappel", "pizzas"), 18]]}>
        <Fond s={s} teinte="#7A3A1C" de={94} /><Vitesse s={s} y={900} c={A.or} o={0.28} r={620} /><Trappe x={510} y={1570} r={262} s={s} couleur={A.or} /><Norbert s={s} x={510} y={1580} z={1.1} moue="blase" regard={{ x: 0.9, y: 0.4 }} />
      </Plan2>
      <Plan2 a={tSait} b={d("h0") - 0.07} entree="frappe" de={{ z: 1.05 }} vers={{ z: 1.15 }}>
        <Eclate s={s} c="#8A5A10" l={A.or} o={0.25} /><GrandeBoule s={s} y={860} r={390} tete="malin" clin={s > mot("rappel", "sait") ? 1 : 0} parle={B} chaine={false} balance={0} />
      </Plan2>
      {/* 3. ça sent le fromage */}
      <Plan2 a={d("h0") - 0.07} b={d("o0") - 0.06} entree="frappe" de={{ z: 1.0, rot: -1 }} vers={{ z: 1.12, rot: 1, x: 580 }}>
        <Fond s={s} graine={5} regard={1} /><Hadrien s={s} x={470} y={2230} z={1.8} moue="soupcon" parle={H} regard={{ x: 1, y: 0.1 }} tete={-8 + Math.sin(s * 11) * 3} />
        {[0, 1, 2].map((i) => <path key={i} d={`M1120 ${620 + i * 90} q -70 -44 -140 0 q -70 44 -140 0 q -70 -44 -140 0`} transform={`translate(${-((s * 260 + i * 60) % 140)} ${Math.sin(s * 3 + i) * 12})`} stroke="#FFC64A" strokeWidth={24} fill="none" strokeLinecap="round" opacity={0.7} />)}
      </Plan2>
      <Plan2 a={d("o0") - 0.06} b={d("h5") - 0.06} entree="droite" de={{ z: 1.02, x: 500 }} vers={{ z: 1.12, x: 450 }}>
        <Fond s={s} graine={8} /><Trappe x={330} y={1570} r={230} s={s} /><Trappe x={840} y={1570} r={240} s={s} couleur={A.or} /><Norbert s={s} x={850} y={1580} z={1.04} moue="peur" sueur={1} regard={{ x: -1, y: 0.2 }} mg={[-250, -262]} /><Odette s={s} x={320} y={1580} z={1.46} moue="blase" regard={{ x: -0.9, y: 0 }} parle={O} />
      </Plan2>
      <Plan2 a={d("h5") - 0.06} b={d("o1") - 0.06} entree="frappe" de={{ z: 1.1 }} vers={{ z: 1.2 }}>
        <Fond s={s} graine={5} regard={0.6} teinte="#2C5A1E" /><Hadrien s={s} x={520} y={2230} z={1.8} moue="choc" parle={H} regard={{ x: 0.8, y: 0.8 }} tete={-10} penche={-3} />
      </Plan2>
      <Plan2 a={d("o1") - 0.06} b={tJe} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.1 }}>
        <Eclate s={s} c="#6A3A9A" l="#E8C8FF" o={0.22} y={900} /><Odette s={s} x={540} y={2330} z={2.5} moue="blase" regard={{ x: -0.7, y: 0 }} parle={O} />
      </Plan2>
      <Plan2 a={tJe} b={d("titre") - 0.08} entree="coupe" de={{ z: 1.12, x: 470 }} vers={{ z: 1.02, x: 540 }}>
        <Fond s={s} graine={8} /><Trappe x={330} y={1570} r={230} s={s} /><Trappe x={840} y={1570} r={240} s={s} couleur={A.or} /><Norbert s={s} x={850} y={1580} z={1.04} moue="malin" regard={{ x: -0.8, y: 0.1 }} mg={[-250, -262]} /><Odette s={s} x={320} y={1580} z={1.46} moue="malin" regard={{ x: s > f("o1") ? 0.8 : -0.8, y: 0 }} parle={O} />
      </Plan2>
      {/* 4. la règle */}
      <Plan2 a={d("titre") - 0.08} b={tPl} entree="frappe" eclair de={{ z: 1.02 }} vers={{ z: 1.1 }} chocs={[[mot("titre", "deux"), 18]]}>
        <Fond s={s} rang={false} /><GrandeBoule s={s} y={1010} r={330} tete="malin" parle={B} ampoules={prog(s, d("titre") - 0.1, tPl)} />
      </Plan2>
      <Plan2 a={tPl} b={d("regle") - 0.06} entree="bas" de={{ z: 1.0 }} vers={{ z: 1.07 }} chocs={[[mot("titre", "pleins"), 16], [mot("titre", "vides"), 16]]}>
        <Eclate s={s} c="#4632A6" y={1000} o={0.18} /><Six s={s} v={XS.map((_, i) => ({ plein: i < 3 ? E.douce(prog(s, tPl + 0.12 + i * 0.12, tPl + 0.42 + i * 0.12)) : 0, vif: i < 3 ? s < mot("titre", "vides") - 0.3 : s >= mot("titre", "vides") - 0.3 }))} />
      </Plan2>
      <Plan2 a={d("regle") - 0.06} b={d("seul") - 0.06} de={{ z: 1.07 }} vers={{ z: 1.0, y: 940 }} chocs={L.map((m) => [m.d, 8] as [number, number])}>
        <Eclate s={s} c="#4632A6" y={1000} o={0.18} /><Six s={s} />{L.map((m, i) => <Mot key={i} i={i} a={m.d - 0.03} s={s} plein={i % 2 === 0} />)}
      </Plan2>
      <Plan2 a={d("seul") - 0.06} b={d("h1") - 0.08} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.12 }} chocs={[[mot("seul", "seul"), 26]]}>
        <Eclate s={s} c="#1E6B4C" l={A.vert} o={0.3} y={1000} /><g transform="translate(540 1230) scale(2.5)"><Verre x={0} y={100} s={s} plein={1} vif /></g>
      </Plan2>
      {/* 5. Hadrien en touche deux */}
      <Plan2 a={d("h1") - 0.08} b={tEch} entree="frappe" de={{ z: 1.0, rot: 1.5 }} vers={{ z: 1.12, rot: -1 }} chocs={[[d("h1") + 0.08, 22]]}>
        <Eclate s={s} c="#1C4A8A" l={A.froid} o={0.3} /><Hadrien s={s} x={540} y={2150} z={1.62} moue="malin" parle={H} mg={[-214, -872 + Math.sin(s * 14) * 16]} gg="index" rg={-96} md={[180, -340]} tete={Math.sin(s * 9) * 3} />
      </Plan2>
      <Plan2 a={tEch} b={d("essai") - 0.07} entree="droite" de={{ z: 1.0 }} vers={{ z: 1.05 }} chocs={[[mot("h1", "verres"), 24]]}>
        <Eclate s={s} c="#1C3F7A" l={A.froid} y={1000} o={0.14} />{(() => { const a = tEch + 0.15, b = mot("h1", "cinq") + 0.35, p = E.douce(prog(s, a, b)), h = Math.sin(p * Math.PI); return <Six s={s} devant={1} v={[{}, { x: melange(XS[1], XS[4], p), y: YT - 380 * h, vif: true }, {}, {}, { x: melange(XS[4], XS[1], p), y: YT - 150 * h, vif: true }, {}]} />; })()}
        <Pastille x={XS[4]} y={YT - 330} n={1} r={58} s={s} a={mot("h1", "ça") - 0.1} c={A.rouge} /><Pastille x={XS[1]} y={YT - 330} n={2} r={58} s={s} a={mot("h1", "verres") - 0.16} c={A.rouge} />
      </Plan2>
      {/* 6. le numéro 27 leur parle */}
      <Plan2 a={d("essai") - 0.07} b={tRep} entree="gauche" de={{ z: 1.0 }} vers={{ z: 1.08, x: 520 }}>
        <Eclate s={s} c="#6A3A7A" l="#FFC8F0" y={1000} o={0.16} /><Numero27 s={s} x={262} y={1720} z={1.36} parle={B * 0.8} tete={Math.sin(s * 5) * 5} mg={[-120, -420 + Math.sin(s * 6) * 14]} md={[214, -470 + Math.sin(s * 6 + 1) * 14]} />
        <Table y={1330} /><Verre s={s} x={690} y={1330} z={1.3} plein={0} /><Verre s={s} x={900} y={1330} z={1.3} plein={1} /><Bulle x={735} y={850} a={mot("essai", "parle")} s={s} txt="BOUGE, PETIT VERRE" w={530} />
      </Plan2>
      <Plan2 a={tRep} b={d("boit") - 0.07} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.16 }}>
        <Eclate s={s} c="#241D5C" y={1000} o={0.06} /><Table y={1300} /><Verre s={s} x={390} y={1300} z={2.3} plein={0} /><Verre s={s} x={740} y={1300} z={2.3} plein={1} />{[0, 1, 2].map((i) => { const p = pop(s, mot("essai", "répondent") + i * 0.12, 0.25); return <circle key={i} cx={500 + i * 60} cy={690} r={20 * p} fill="#fff" stroke={A.encre} strokeWidth={8 * Math.min(1, p)} />; })}
      </Plan2>
      {/* 6 bis. le numéro 8 en boit un : presque ! */}
      <Plan2 a={d("boit") - 0.07} b={tPresque} entree="droite" de={{ z: 1.0, x: 520 }} vers={{ z: 1.1, x: 580, y: 990 }}>
        <Eclate s={s} c="#2A6B8A" l="#C8F4FF" y={1000} o={0.18} />{(() => { const l = E.douce(prog(s, d("boit") + 0.1, d("boit") + 0.5)), b = prog(s, d("boit") + 0.5, tPresque - 0.12); return <Numero8 s={s} x={500} y={2110} z={1.56} boit={l > 0.9 && b < 1 ? 0.5 : 0} tete={-7 * l} mg={[-150, -300]} md={[melange(176, 140, l), melange(-330, -560, l)]} verre={<Verre s={s} x={melange(190, 92, l)} y={melange(-300, -524, l)} z={0.62} rot={-84 * l} plein={1 - b} />} />; })()}
      </Plan2>
      <Plan2 a={tPresque} b={d("metier") - 0.07} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.3, x: 690, y: 1010 }} courbe={E.douce} chocs={[[tPresque + 0.08, 14], [mot("boit", "manque"), 18]]}>
        <Eclate s={s} c="#4632A6" y={1000} o={0.16} /><Six s={s} v={XS.map((_, i) => ({ plein: i === 0 || i === 2 ? 1 : 0, vif: i === 4 && s > mot("boit", "manque") }))} />
        {XS.map((x, i) => <Verdict key={i} x={x} y={YT - 312} bon={i !== 4} s={s} a={i === 4 ? mot("boit", "manque") - 0.04 : tPresque + 0.06 + i * 0.07} r={i === 4 ? 74 : 54} />)}
      </Plan2>
      {/* 7. Norbert a soif */}
      <Plan2 a={d("metier") - 0.07} b={d("toi") - 0.08} entree="frappe" de={{ z: 1.0, y: 950 }} vers={{ z: 1.14, y: 900 }} chocs={[[mot("metier", "soif"), 16]]}>
        <Eclate s={s} c="#9A3318" l={A.or} o={0.4} y={760} /><Norbert s={s} x={450} y={2150} z={1.82} moue="malin" boite={false} mg={[-250, -262]} md={[250, -262]} regard={{ x: 1, y: 0.75 }} tete={5} /><Table y={1390} /><Verre s={s} x={836} y={1390} z={1.7} plein={1} vif />
      </Plan2>
      <Plan2 a={d("toi") - 0.08} b={R0 + 0.5} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.1, y: 940 }} chocs={[[mot("toi", "toi"), 26]]}><EtToi s={s} a={d("toi")} parle={B} /></Plan2>
      {/* 8. cinq secondes */}
      <Plan2 a={R0 + 0.5} b={R0 + 1} entree="frappe" de={{ z: 1 }} vers={{ z: 1.06 }}><Eclate s={s} c="#4632A6" y={1000} o={0.16} /><Six s={s} /></Plan2>
      <Plan2 a={R0 + 1} b={R0 + 2} entree="frappe" de={{ z: 1, rot: -1 }} vers={{ z: 1.1, rot: 1 }}>
        <Eclate s={s} c="#1C3F7A" l={A.froid} o={0.2} /><Hadrien s={s} x={540} y={2090} z={1.5} moue="colere" regard={{ x: Math.sin(s * 9) * 0.8, y: 0.8 }} mg={[-170, -560]} md={[110 + Math.sin(s * 22) * 26, -520 + Math.cos(s * 19) * 12]} gd="index" rd={-150} tete={5} />
        {["2 ↔ 5", "2 × 3", "6 ÷ 2 ?", "3 + 3"].map((x, i) => <text key={i} x={[90, 790, 110, 830][i]} y={[760, 700, 1130, 1040][i] - (s - R0 - 1) * 60} fontFamily="Anton" fontSize={76} fill={A.froid} opacity={0.75} transform={`rotate(${[-8, 6, 5, -6][i]} ${[90, 790, 110, 830][i]} 900)`}>{x}</text>)}
      </Plan2>
      <Plan2 a={R0 + 2} b={R0 + 3} entree="frappe" de={{ z: 1, rot: 1 }} vers={{ z: 1.08, rot: -1 }}>
        <Eclate s={s} c="#8A4A14" l={A.or} o={0.2} /><Norbert s={s} x={430} y={2120} z={1.66} moue="neutre" boite={false} regard={{ x: 0.8, y: 0.6 }} mg={[-250, -262]} md={[214, -420]} gd="paume" rd={-20} tete={7} /><Verre s={s} x={866} y={1300 - 60 * Math.abs(Math.sin((s - R0) * 5))} z={1.1} plein={1} />
      </Plan2>
      <Plan2 a={R0 + 3} b={R0 + 4} entree="frappe" de={{ z: 1 }} vers={{ z: 1.08 }}>
        <Eclate s={s} c="#1E6B4C" l={A.vert} y={1000} o={0.18} /><Table y={1230} c={A.vert} /><Verre s={s} x={540} y={1130} z={2} plein={0.72} rot={26 + 14 * Math.sin((s - R0 - 3) * 7)} />
      </Plan2>
      <Plan2 a={R0 + 4} b={d("r1") - 0.05} entree="frappe" de={{ y: 1440, z: 1.9, x: 510 }} vers={{ y: 1460, z: 2.2, x: 510 }} chocs={[[R0 + 4.05, 14], [R0 + 4.5, 20]]}>
        <Fond s={s} teinte="#7A1730" /><Trappe x={510} y={1570} r={262} s={s} couleur={A.rouge} ouverte={0.08 + 0.2 * prog(s, R0 + 4, R0 + 5) + 0.04 * Math.sin(s * 40)} /><Norbert s={s} x={510} y={1580} z={1.1} moue="peur" penche={Math.sin(s * 40)} />
      </Plan2>
      {/* 9. le geste */}
      <Plan2 a={d("r1") - 0.05} b={tt - 0.1} entree="frappe" eclair de={{ z: 1.12, x: 400, y: 990 }} vers={{ z: 1.06, x: 640, y: 990 }} courbe={E.douce} chocs={[[g.repose + 0.42, 18]]}>
        <Eclate s={s} c="#5A3AB0" y={1000} o={0.12} /><Geste s={s} t={g} />
      </Plan2>
      <Plan2 a={tt - 0.1} b={f("r3") + 0.26} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.05, y: 940 }} chocs={L3.map((m) => [m.d, 12] as [number, number])}>
        <Eclate s={s} c="#1E7A50" l={A.vert} y={1000} o={0.34} /><Six s={s} v={XS.map((_, i) => ({ plein: i % 2 === 0 ? 1 : 0, vif: L3[i] && s > L3[i].d - 0.04 && s < L3[i].d + 0.3 }))} />{L3.map((m, i) => <Mot key={i} i={i} a={m.d - 0.03} s={s} plein={i % 2 === 0} />)}
      </Plan2>
      {/* 10. « Je sers à boire. » */}
      <Plan2 a={f("r3") + 0.26} b={d("n4") - 0.06} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.12, y: 930 }}>
        <Fond s={s} graine={3} teinte="#1E6B4C" /><Trappe x={510} y={1570} r={262} s={s} couleur={A.vert} /><Norbert s={s} x={510} y={1580} z={1.12} moue={s > f("n2") ? "malin" : "blase"} parle={N} regard={{ x: s < mot("n2", "sers") ? 0.6 : 0, y: 0 }} boite={false} mg={[-250, -262]} md={[250, -470]} gd="paume" rd={-30} />
      </Plan2>
      <Plan2 a={d("n4") - 0.06} b={d("h3") - 0.07} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.08, x: 570 }}>
        <Fond s={s} graine={9} regard={0.4} teinte="#8A4A14" /><Norbert s={s} x={450} y={2010} z={1.66} moue="neutre" parle={N} regard={{ x: Math.sin((s - d("n4")) * 5), y: -0.1 }} boite={false} mg={[-250, -262]} md={[236, -600]} gd="poing" rd={-80} tete={Math.sin((s - d("n4")) * 5) * 4} /><Verre s={s} x={846} y={1090 + Math.sin(s * 6) * 8} z={1.15} plein={0.9} />
      </Plan2>
      <Plan2 a={d("h3") - 0.07} b={d("chute") - 0.08} entree="frappe" de={{ z: 1.0, rot: -2 }} vers={{ z: 1.26, rot: 1 }} courbe={E.lin}>
        <Eclate s={s} c="#1C3F7A" l={A.froid} o={0.34} y={760} /><Hadrien s={s} x={530} y={2820} z={2.38} moue="choc" regard={{ x: 0, y: 0.35 }} parle={H} reflet={0.12} tete={Math.sin(s * 30) * 0.8} />
      </Plan2>
      {/* 11. l'ardoise, puis douze trappes */}
      <Plan2 a={d("chute") - 0.08} b={tC - 0.12} entree="droite" de={{ z: 1.0 }} vers={{ z: 1.1, y: 1000 }}>
        <Fond s={s} graine={7} />{(() => { const t = d("chute") + 0.1, q = s > t + 0.3, r = prog(s, t, t + 0.22); return <><Hadrien s={s} x={540} y={2010} z={1.5} moue={q ? "malin" : "choc"} regard={{ x: q ? 0.9 : -0.9, y: 0 }} mg={[-190, -300]} md={[190, -300]} tete={q ? 3 : -3} /><g transform={`translate(540 ${1500 + (q ? 0 : Math.sin(s * 40) * 4)})`}><Ardoise x={0} y={0} txt={q ? "2" : "2  +  5"} w={520} c={q ? A.vert : "#fff"} z={1.12} />{!q && r > 0 && <path d={`M0 30 L${220 * r} -10`} stroke={A.rouge} strokeWidth={22} strokeLinecap="round" />}</g></>; })()}
      </Plan2>
      <Plan2 a={tC - 0.12} b={tLa} entree="frappe" de={{ z: 1.0, y: 960 }} vers={{ z: 1.14, y: 1040 }} chocs={[[tC, 30], [tC + 0.3, 22], [tC + 0.6, 18]]}>
        <FondArene s={s} sol={1050} teinte="#7A1730" /><Cent s={s} y0={1090} tombe={tombes} /><GrandeBoule s={s} y={700} r={196} tete="rire" regard={{ x: 0, y: 1 }} parle={B} />
      </Plan2>
      <Plan2 a={tLa} b={d("h4") - 0.08} entree="frappe" de={{ z: 1.28, rot: 8 }} vers={{ z: 0.98, rot: -5 }} courbe={E.douce} chocs={[[mot("reste", "toi"), 20]]}><Plafond s={s} trous={0.6} graine={31} /></Plan2>
      {/* 12. le carnet */}
      <Plan2 a={d("h4") - 0.08} b={d("f1") - 0.08} entree="gauche" de={{ z: 1.0, x: 560 }} vers={{ z: 1.14, x: 520 }}>
        <Fond s={s} graine={13} regard={0.5} teinte="#1C3F7A" /><Hadrien s={s} x={500} y={2130} z={1.66} moue="soupcon" regard={{ x: s < mot("h4", "calcule") ? 1 : -0.1, y: s < mot("h4", "calcule") ? 0 : 0.9 }} parle={H} mg={[-60, -470]} md={[96 + Math.sin(s * 24) * 14, -520]} gd="index" rd={-160} tete={3} /><g transform="translate(400 1350) rotate(-8)"><rect x={-130} y={-100} width={260} height={190} rx={14} fill="#1B1F38" stroke={A.encre} strokeWidth={13} /><rect x={-114} y={-86} width={228} height={162} rx={8} fill="#FFFDF4" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-90 ${-54 + i * 34} H${40 + 40 * alea(3, i)}`} stroke="#8A93B8" strokeWidth={9} strokeLinecap="round" />)}</g>
      </Plan2>
      <Plan2 a={d("f1") - 0.08} b={d("n3") - 0.08} entree="bas" de={{ z: 0.94, rot: -2 }} vers={{ z: 1.2, rot: 1, y: 1010 }} courbe={E.douce} chocs={[[mot("f1", "entouré"), 24]]}>
        <Eclate s={s} c="#7A1730" l={A.rouge} o={0.22} y={960} /><Carnet x={540} y={950} z={1.18} p={E.douce(prog(s, mot("f1", "nom") - 0.1, mot("f1", "entouré") + 0.24))} />
      </Plan2>
      {/* 13. « Allô ? » */}
      <Plan2 a={d("n3") - 0.08} b={tSuis} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.1 }}>
        <Fond s={s} graine={3} regard={0.2} /><Norbert s={s} x={500} y={2130} z={1.9} moue="blase" boite={false} parle={N} regard={{ x: 0.5, y: -0.6 }} mg={[-250, -262]} md={[196, -640]} gd="poing" rd={-100} tete={6} /><Telephone x={878} y={860} z={1.5} rot={14} />
      </Plan2>
      <Plan2 a={tSuis} b={d("f2") - 0.08} entree="coupe" de={{ x: 478, y: 1300, z: 1.55 }} vers={{ x: 500, y: 1120, z: 1.0 }} courbe={E.douce}>
        <FondArene s={s} sol={1050} /><Cent s={s} y0={1090} vise={99} regarde={450} tombe={tombes} />
      </Plan2>
      {/* 14. la menace */}
      <Plan2 a={d("f2") - 0.08} b={f("f2") + 0.22} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.25 }} courbe={E.lin} chocs={[[mot("f2", "attaque"), 26]]}>
        <rect x={-900} y={-900} width={3000} height={4000} fill="#05040F" /><Vitesse s={s} y={760} c={A.rouge} o={0.3} /><g opacity={0.9}><Rangee y={1500} s={s} z={1.2} n={6} graine={17} yeux={0.5} lum="#3A3670" fond="#0B0920" de={21} /></g><Brume y={1520} h={420} c="#05040F" /><Hadrien s={s} x={530} y={2420} z={2.0} moue="malin" regard={{ x: 0, y: 0 }} lum={A.rouge} reflet={s > mot("f2", "attaque") ? 0.95 : 0.3} />
      </Plan2>
      <Plan2 a={f("f2") + 0.22} b={T.duree + 1}><rect x={-900} y={-900} width={3000} height={4000} fill="#05040F" /></Plan2>

      <Vignettage />

      {/* ---------- textes ---------- */}
      <Frappe txt="60 génies" a={-1} b={t6 - 0.02} y={262} taille={164} rot={-2} /><Frappe txt="1 livreur" a={-1} b={t6 - 0.02} y={410} taille={164} c="#FF8A1F" rot={-2} />
      <Frappe txt="6 verres" a={t6 + 0.04} b={tGeste - 0.02} y={360} taille={230} c={A.froid} rot={-3} /><Frappe txt="1 seul geste" a={tGeste + 0.04} b={d("rappel") - 0.1} y={340} taille={200} c={A.vert} rot={-3} />
      <Fiche a={d("o1") + 0.02} b={tJe - 0.04} nom="Odette" role="championne d'échecs" y={330} c="#8A4FD0" /><Fiche a={tNor + 0.08} b={tSait - 0.06} nom="Norbert" role="livreur de pizza" y={330} />
      <Frappe txt="3 pleins" a={mot("titre", "pleins") - 0.06} b={mot("titre", "vides") - 0.34} y={420} taille={210} c="#FF9A2E" rot={-3} /><Frappe txt="3 vides" a={mot("titre", "vides") - 0.1} b={d("regle") - 0.12} y={420} taille={210} c={A.froid} rot={3} />
      <Frappe txt="Énigme 2" a={d("titre")} b={tPl - 0.02} y={350} taille={230} c={A.or} rot={-3} />
      <Ecran a={d("regle") - 0.1} b={d("metier") - 0.12} titre="Énigme 2" reste={60} lignes={[["Plein, vide, plein, vide…", "#fff", d("regle")], ["1 seul verre touché", A.vert, d("seul") - 0.02]]} />
      <Frappe txt="Absurde" a={d("h1") + 0.02} b={tEch - 0.04} y={1500} taille={210} c={A.rouge} rot={-6} />
      <Fiche a={mot("metier", "soif") - 0.04} b={d("toi") - 0.12} nom="20 ans" role="qu'il court partout" y={330} c="#E8590C" taille={150} />
      <Frappe txt="Et toi ?" a={d("toi")} b={R0 - 0.1} y={330} taille={260} c={A.or} rot={-3} />
      <Ecran a={R0} b={d("r1") - 0.1} titre="Énigme 2" reste={60} lignes={[["Plein, vide, plein, vide…", "#fff", 0], ["1 seul verre touché", A.vert, 0]]} alerte={s > R0 + 3} />
      {s >= R0 && s < d("r1") - 0.06 && <CinqSecondes s={s - R0} indice="un verre, ça se vide" />}
      <Ecran a={d("r1") - 0.02} b={f("r3") + 0.22} titre="Réponse" couleur={A.vert} lignes={[["1. Prendre le verre 2", "#fff", d("r1") + 0.05], ["2. Le vider dans le 5", "#fff", d("r2") + 0.05], ["3. Le reposer", A.vert, d("r3") + 0.05]]} />
      <Compteur a={tC - 0.1} b={tLa - 0.2} y={350} valeurs={[[0, 60], ...Array.from({ length: 6 }, (_, i) => [tC + 0.1 + i * 0.12, 60 - (i + 1) * 2] as [number, number])]} />
      <ASuivre s={s} a={f("f2") + 0.24} ligne="Épisode 3 : 1 camion, 1 pont, 2 cm" />
      <Karaoke roles={ROLES} forts={FORTS} y={1262} tais={[[-1, d("rappel") - 0.06], [R0 - 0.1, R0 + 1], [d("h1") - 0.1, mot("h1", "échange") - 0.06], [d("titre") - 0.1, mot("titre", "trois") - 0.06]]} yParLigne={{ accroche: 1470, titre: 1470, regle: 1470, seul: 1500, h1: 1470, essai: 1560, boit: 1540, h5: 1400, o1: 1480, toi: 1420, r1: 1470, r2: 1470, r3: 1470, h3: 1400, reste: 1330, f1: 1560, f2: 1400, n3: 1400, n4: 1440, metier: 1560 }} />
    </>
  );
};
void borne; void Numero12;
