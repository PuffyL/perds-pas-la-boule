import React from "react";
import { E, L, alea, borne, entre, melange, pop, prog, useTemps } from "../../src/kit";
import {
  A, BoitePizza, Brume, Cent, Charbon, Compteur, Coupe, Ecran, Fiche, FondArene, Frappe, GrandeBoule, Hadrien, Karaoke, Mortier, Norbert, Numero12, Odette, PartPizza, Pastille,
  Plan2, Plateau, PorteBlindee, PorteLivraisons, Professeure, Rangee, Relief, Scooter, Ticket, Trappe, Trophee, Vignettage, Vitesse,
} from "../../src/arene";

const ROLES = { boule: A.or, norbert: "#FF9A3C", hadrien: A.froid, odette: "#FF8FC0", professeure: "#B7A2FF" };
const FORTS = { erreur: A.rouge, trappe: A.rouge, pizza: "#FF9A3C", tombe: A.rouge, impossible: A.rouge, huit: A.vert, "8": A.vert, "3": A.vert, sept: A.rouge, chut: A.or };

/** Des repères au milieu d'une phrase : la voix dit tout d'un trait, l'image coupe. */
const SUITE: Record<string, [string, string]> = { pizza: ["sauf", "il"], secret: ["chut", "s'ils"], enonce: ["titre", "coupe"] };

/* ---------- décors ---------- */
const Fond: React.FC<{ s: number; graine?: number; regard?: number; teinte?: string; rang?: boolean; de?: number }> = ({ s, graine = 2, regard = 0, teinte, rang = true, de = 1 }) => (
  <g><FondArene s={s} teinte={teinte} />{rang && <><Rangee y={1250} s={s} z={1.05} graine={graine} regard={regard} de={de} /><Brume y={1250} /></>}</g>
);
/** Salle d'interrogatoire géante : fond uni qui éclate derrière un visage. */
const Eclate: React.FC<{ s: number; c: string; l?: string; y?: number; o?: number }> = ({ s, c, l = "#fff", y = 820, o = 0.4 }) => <g><FondArene s={s} teinte={c} gradins={false} cy={42} /><Vitesse s={s} y={y} c={l} o={o} /></g>;

/* ---------- la professeure qui tombe ---------- */
const Chute: React.FC<{ s: number; t: number; parle: number; erreur: number }> = ({ s, t, parle, erreur }) => {
  const o = prog(s, t, t + 0.1), k = s - t - 0.12, y = k > 0 ? 2600 * k * k : 0, vu = s > erreur, hy = k > 0 ? -60 * Math.sin(Math.min(k, 0.62) / 0.62 * Math.PI) + (k > 0.72 ? 5200 * (k - 0.72) ** 2 : 0) : 0;
  return (
    <g>
      <Fond s={s} graine={6} regard={vu ? 0 : -0.6} teinte={vu ? "#7A1730" : undefined} />
      <Trappe x={540} y={1610} r={244} s={s} ouverte={E.vive(o)} couleur={vu ? A.rouge : A.vert} />
      <clipPath id="trou"><path d="M-400 -600 H1500 V1610 H784 A244 73 0 0 1 296 1610 H-400 Z" /></clipPath>
      <g clipPath={k > 0 ? "url(#trou)" : undefined}><Professeure s={s} y={1622 + y} z={1.1} parle={parle} moue={s > t - 0.28 ? "choc" : "colere"} regard={{ x: 0, y: s > t - 0.28 ? 0.9 : 0 }} chapeau={k <= 0} mg={k > 0 ? [-210, -880] : [-170, -330]} md={k > 0 ? [210, -900] : [206, -830 + Math.sin(s * 16) * 14]} gg={k > 0 ? "paume" : "poing"} gd={k > 0 ? "paume" : "index"} rg={k > 0 ? -110 : undefined} rd={k > 0 ? -70 : -84} tete={vu && k <= 0 ? 0 : Math.sin(s * 9) * 3} /></g>
      {k > 0 && hy < 700 && <g clipPath="url(#trou)"><g transform={`translate(540 ${1622 + hy}) scale(1.1) rotate(${k > 0.72 ? (k - 0.72) * 60 : Math.sin(k * 9) * 5} 0 -930)`}><Relief><Mortier bal={Math.sin(s * 20) * 8} /></Relief></g></g>}
    </g>
  );
};

/* ---------- la pizza et l'énigme ---------- */
const CY = 1010, R = 330;
const Sept: React.FC<{ s: number; a: number; n: number }> = ({ s, a, n }) => {
  // trois coupes droites qui ne passent pas par le même point : sept morceaux
  const C: [number, number, number, number][] = [[-330, -120, 330, -60], [-190, 300, 60, -330], [230, 290, -120, -330]], P = [[-200, -200], [-30, -250], [180, -200], [-215, 60], [-5, 0], [205, 60], [10, 215]];
  return (
    <g transform={`translate(540 ${CY})`}><Plateau r={R} s={s} c={A.froid} /><PartPizza r={R} />
      {C.map(([x0, y0, x1, y1], i) => <Coupe key={i} x0={x0 * 1.03} y0={y0 * 1.03} x1={x1 * 1.03} y1={y1 * 1.03} p={E.douce(prog(s, a + i * 0.26, a + i * 0.26 + 0.24))} s={s} r={62} />)}
      {P.map(([x, y], i) => <Pastille key={i} x={x} y={y} n={i + 1} r={50} s={s} a={n + i * 0.075} c={i === 6 ? A.rouge : "#fff"} />)}
    </g>);
};

/* ---------- la solution : il empile ---------- */
const SOL2 = 1130, RP = 400;
const Solution: React.FC<{ s: number; t: { c1: number; e1: number; c2: number; e2: number; c3: number; huit: number } }> = ({ s, t }) => {
  const rad = Math.PI / 180, k1 = E.depasse(prog(s, t.c1 + 0.3, t.c1 + 0.55)) * (s > t.c1 + 0.3 ? 1 : 0), m1 = E.douce(prog(s, t.e1, t.e1 + 0.42)), k2 = E.depasse(prog(s, t.c2 + 0.3, t.c2 + 0.52)) * (s > t.c2 + 0.3 ? 1 : 0), m2 = E.douce(prog(s, t.e2, t.e2 + 0.42)), fini = s >= t.huit;
  // le centre de l'image suit le tas, qui devient de plus en plus petit et de plus en plus haut
  const cx = 540 + 170 * m1 * (fini ? 0 : 1), cy = SOL2 + 150 * m2 * (fini ? 0 : 1), z = fini ? 1 : 1 + 0.12 * m1 + 0.22 * m2, h1 = 14 + 26 * m1, h2 = h1 + 46 * m2;
  if (fini) return (
    <g transform={`translate(540 ${SOL2}) rotate(${(s - t.huit) * 9})`}>
      {Array.from({ length: 8 }).map((_, i) => { const p = E.depasse(prog(s, t.huit + i * 0.02, t.huit + 0.34 + i * 0.02)), a = (i + 0.5) * 45 * rad, q = 46 * p; return <PartPizza key={i} r={RP * (0.55 + 0.37 * p)} a0={i * 45} a1={(i + 1) * 45} x={Math.cos(a) * q} y={Math.sin(a) * q} h={12} />; })}
      {Array.from({ length: 8 }).map((_, i) => { const a = (i + 0.5) * 45 * rad; return <g key={i} transform={`translate(${Math.cos(a) * 288} ${Math.sin(a) * 288}) rotate(${-(s - t.huit) * 9})`}><Pastille x={0} y={0} n={i + 1} r={54} s={s} a={t.huit + 0.1 + i * 0.045} c={A.or} /></g>; })}
    </g>);
  return (
    <g transform={`translate(${cx} ${cy}) scale(${z})`}>
      {m1 < 1 && <PartPizza r={RP} a0={90} a1={270} x={-34 * k1} h={14} />}
      {m1 < 1 && <PartPizza r={RP} a0={-90} a1={90} x={34 * k1 * (1 - m1)} y={-150 * Math.sin(m1 * Math.PI)} rot={-180 * m1} z={1 + 0.16 * Math.sin(m1 * Math.PI)} h={14} />}
      {m1 >= 1 && <><PartPizza r={RP} a0={180} a1={270} y={-34 * k2} h={h2} />{m2 < 1 && <PartPizza r={RP} a0={90} a1={180} y={34 * k2 * (1 - m2) - 160 * Math.sin(m2 * Math.PI)} rot={90 * m2} z={1 + 0.16 * Math.sin(m2 * Math.PI)} h={h1} />}</>}
      <Coupe x0={0} y0={-RP * 1.16} x1={0} y1={RP * 1.12} p={E.douce(prog(s, t.c1, t.c1 + 0.34))} s={s} trait={k1 <= 0} />
      {m1 >= 1 && <Coupe x0={-RP * 1.14} y0={0} x1={40} y1={0} p={E.douce(prog(s, t.c2, t.c2 + 0.34))} s={s} trait={k2 <= 0} />}
      {m2 >= 1 && <Coupe x0={RP * 0.05} y0={RP * 0.02} x1={-RP * 0.78} y1={-RP * 0.84} p={E.douce(prog(s, t.c3, Math.min(t.c3 + 0.34, t.huit - 0.03)))} s={s} />}
    </g>);
};
/** L'ardoise d'un candidat. */
const Ardoise: React.FC<{ x: number; y: number; txt: string; rot?: number; w?: number; c?: string; barre?: number; z?: number }> = ({ x, y, txt, rot = 0, w = 420, c = "#fff", barre = 0, z = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`}><rect x={-w / 2} y={-110} width={w} height={220} rx={18} fill="#1D2B2A" stroke={A.encre} strokeWidth={12} /><rect x={-w / 2 + 12} y={-98} width={w - 24} height={196} rx={10} fill="none" stroke="#C99A5B" strokeWidth={14} /><text textAnchor="middle" y={txt.length > 3 ? 32 : 74} fontFamily="Anton" fontSize={txt.length > 3 ? 88 : 200} fill={c}>{txt}</text>{barre > 0 && <path d={`M${-w * 0.42} 20 L${-w * 0.42 + w * 0.84 * barre} ${-24}`} stroke={A.rouge} strokeWidth={20} strokeLinecap="round" />}</g>
);
/** Les 39 qui tombent : une vague, de gauche à droite. */
const DEDANS = new Set(Array.from({ length: 98 }, (_, i) => i).sort((a, b) => alea(21, a) - alea(21, b)).slice(0, 39));
const vague = (s: number, t: number) => (i: number) => (i === 52 ? 1 : DEDANS.has(i) ? prog(s, t + (i % 10) * 0.07 + alea(22, i) * 0.12, t + 0.62 + (i % 10) * 0.07 + alea(22, i) * 0.12) : 0);

/** Le titre de la série, et le mot « erreur » rayé. */
const TitreSerie: React.FC<{ s: number; a: number; barre: number }> = ({ s, a, barre }) => {
  const z = entre(s, a - 0.06, a + 0.08, 2.2, 1, E.vive), b = E.vive(prog(s, barre, barre + 0.18));
  return (
    <div style={{ position: "absolute", left: 0, width: L, top: 330, textAlign: "center", fontFamily: "Anton", textTransform: "uppercase", lineHeight: 1.04, transform: `scale(${z}) rotate(-3deg)` }}>
      <div style={{ position: "relative", display: "inline-block", fontSize: 320, color: b > 0 ? "#8A3A48" : A.rouge, WebkitTextStroke: `44px ${A.encre}`, paintOrder: "stroke fill" }}>Erreur
        <div style={{ position: "absolute", left: "-6%", top: "46%", width: `${112 * b}%`, height: 44, background: "#fff", border: `11px solid ${A.encre}`, transform: "rotate(-7deg)", transformOrigin: "left center", opacity: b > 0 ? 1 : 0 }} /></div>
      <div style={{ fontSize: 186, marginTop: -10, color: A.or, WebkitTextStroke: `30px ${A.encre}`, paintOrder: "stroke fill" }}>de livraison</div>
    </div>
  );
};

/** Le chiffre du compte à rebours, et l'appel à répondre. */
const Rebours5: React.FC<{ s: number; n: number; indice: boolean }> = ({ s, n, indice }) => {
  const k = s % 1, z = 1 + 0.6 * Math.pow(1 - borne(k / 0.2), 3), c = n <= 2 ? A.rouge : A.or;
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><g transform="translate(540 1500)"><circle r={132} fill={A.encre} /><circle r={112} fill="none" stroke="#2B2566" strokeWidth={20} /><circle r={112} fill="none" stroke={c} strokeWidth={20} strokeDasharray={`${703.7 * (1 - borne(s / 5))} 800`} transform="rotate(-90)" strokeLinecap="round" /><text textAnchor="middle" y={62} fontFamily="Anton" fontSize={170} fill={c} transform={`scale(${z})`}>{n}</text></g></svg>
      <div style={{ position: "absolute", left: 0, width: L, top: 1312, textAlign: "center", fontFamily: "Anton", fontSize: indice ? 74 : 62, color: indice ? A.vert : "#fff", textTransform: "uppercase", WebkitTextStroke: `12px ${A.encre}`, paintOrder: "stroke fill" }}>{indice ? "Indice : il peut les bouger" : "Mets pause si tu veux"}</div>
    </>
  );
};

export default () => {
  const T = useTemps(), { s, f, parle } = T, B = parle("boule");
  const mot = (id: string, m: string) => T.mot(SUITE[id]?.[0] ?? id, m), d = (id: string) => (SUITE[id] ? T.mot(...SUITE[id]) : T.d(id));
  const fin1 = d("rebours"); // la première moitié s'arrête au compte à rebours
  const tUn = mot("accroche", "seul") - 0.22, tJamais = mot("favori", "il") - 0.05, tFile = mot("n0", "je") - 0.06, tBrule = mot("essai", "mauvaise") - 0.05, tLa = mot("reste", "tu") - 0.06, tTrappe = mot("regle", "ouvre") + 0.06, tPizza = mot("pizza", "pizza"), tTete = f("n1") + 0.12, tTombe = mot("secret", "tombe") - 0.2, tCoups = mot("h1", "Trois"), tMetier = mot("metier", "coupe");
  const t8 = mot("enonce", "8"), t3 = mot("enonce", "3");
  const R0 = fin1 + 0.05, cpt = Math.max(1, 5 - Math.floor(Math.max(0, s - R0))), t39 = mot("chute", "impossible") + 0.12;
  const sol = { c1: d("r1") + 0.02, e1: mot("r2", "empile"), c2: mot("r2", "Deuxième") + 0.15, e2: mot("r3", "empile"), c3: mot("r3", "Troisième") + 0.1, huit: mot("r3", "huit") };
  return (
    <>
      {/* 1. l'arène : cent génies, un intrus déjà dans la foule */}
      <Plan2 a={0} b={mot("accroche", "génies") - 0.1} de={{ z: 1.16, y: 900 }} vers={{ z: 1, y: 960 }} courbe={E.vive} chocs={[[0.02, 16]]}>
        <FondArene s={s} sol={1050} /><Cent s={s} y0={1090} /><GrandeBoule s={s} y={700} r={196} tete="rire" parle={B} regard={{ x: Math.sin(s * 3) * 0.4, y: 1 }} />
      </Plan2>
      {/* 2. les génies de près, la caméra file */}
      <Plan2 a={mot("accroche", "génies") - 0.1} b={tUn} entree="droite" de={{ x: 900, y: 1010, z: 1.22 }} vers={{ x: 330, y: 985, z: 1.26 }} courbe={E.lin}>
        <Fond s={s} graine={9} /><Trappe x={960} y={1570} r={200} s={s} /><Trappe x={560} y={1570} r={210} s={s} /><Trappe x={140} y={1570} r={200} s={s} />
        <Odette s={s} x={960} y={1580} z={1.14} regard={{ x: -0.7, y: 0 }} /><Professeure s={s} x={140} y={1580} z={1.0} gd="poing" md={[190, -340]} rd={undefined} moue="soupcon" regard={{ x: 0.7, y: 0 }} /><Hadrien s={s} x={560} y={1580} z={1.06} regard={{ x: 0, y: 0 }} mg={[-40, -470]} md={[60, -430]} />
      </Plan2>
      <Plan2 a={tUn} b={d("regle") - 0.06} entree="frappe" de={{ z: 1.14 }} vers={{ z: 1, y: 950 }} chocs={[[tUn + 0.04, 24]]}>
        <Eclate s={s} c="#7A1730" l={A.rouge} y={980} o={0.22} /><PorteBlindee x={540} y={1000} r={330} s={s} />
      </Plan2>
      {/* 3. une erreur, la trappe s'ouvre */}
      <Plan2 a={d("regle") - 0.06} b={d("favori") - 0.08} entree="frappe" eclair de={{ z: 1.1, y: 1000 }} vers={{ z: 1.02, y: 985 }} chocs={[[mot("regle", "erreur"), 20], [tTrappe, 34]]}>
        <Chute s={s} t={tTrappe} erreur={mot("regle", "erreur")} parle={s < mot("regle", "erreur") ? 0.5 + 0.5 * Math.sin(s * 26) : 0} />
      </Plan2>
      {/* 3 bis. le favori */}
      <Plan2 a={d("favori") - 0.08} b={tJamais} entree="frappe" eclair de={{ z: 1.0, rot: 1.5 }} vers={{ z: 1.13, rot: -0.5 }} chocs={[[mot("favori", "hadrien"), 22]]}>
        <Eclate s={s} c="#8A6A14" l={A.or} o={0.4} y={820} /><Hadrien s={s} x={540} y={2180} z={1.66} moue="malin" regard={{ x: 0, y: 0 }} mg={[-40, -470]} md={[60, -430]} lum={A.or} tete={Math.sin(s * 3) * 2} />
      </Plan2>
      <Plan2 a={tJamais} b={d("sauf") - 0.08} entree="frappe" de={{ z: 1.12, y: 1010 }} vers={{ z: 1.0, y: 980 }}>
        <Eclate s={s} c="#8A6A14" l={A.or} o={0.25} y={900} />
        {[[150, 1500, 1.5, -8], [930, 1500, 1.5, 8], [300, 1580, 1.15, 4], [790, 1590, 1.15, -5], [96, 1150, 1.1, -14], [984, 1150, 1.1, 14], [70, 850, 0.9, -18], [1010, 850, 0.9, 18]].map(([x, y, z, r], i) => { const p = pop(s, tJamais + 0.04 + i * 0.07, 0.3); return p > 0 ? <Trophee key={i} x={x} y={y + 40 * (1 - p)} z={z * p} rot={r} c={i % 3 === 1 ? "#DDE6F5" : A.or} /> : null; })}
        <Hadrien s={s} x={540} y={1690} z={1.18} moue="blase" regard={{ x: 0.2, y: -0.3 }} mg={[-52, -560]} gg="index" rg={-70} md={[150, -330]} lum={A.or} />
      </Plan2>
      {/* 4. on file le long des numéros jusqu'au 100 */}
      <Plan2 a={d("sauf") - 0.08} b={d("pizza") - 0.05} de={{ x: -260, y: 1130, z: 1.75 }} vers={{ x: 1812, y: 1212, z: 3.7 }} courbe={(p) => E.douce(Math.min(1, p * 1.45))}>
        <FondArene s={s} /><g transform="translate(-300 0)"><Rangee y={1420} s={s} z={1.32} n={6} graine={4} de={92} regard={0.6} fin={96} /></g><g transform="translate(800 0)"><Rangee y={1420} s={s} z={1.32} n={6} graine={11} de={97} regard={1} dx={-60} fin={99} /></g>
        <Norbert s={s} x={1812} y={1580} z={1.05} />
      </Plan2>
      {/* 5. Norbert */}
      <Plan2 a={d("pizza") - 0.05} b={d("n1") - 0.06} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.1, y: 940 }} chocs={[[tPizza, 26]]}>
        <Fond s={s} teinte="#7A3A1C" graine={2} regard={0} de={94} /><Vitesse s={s} y={900} c={A.or} o={0.28} r={620} /><Trappe x={510} y={1570} r={262} s={s} couleur={A.or} />
        <Norbert s={s} x={510} y={1580} z={1.1} moue="blase" regard={{ x: s > tPizza ? 0.9 : 0, y: s > tPizza ? 0.4 : 0 }} ecrase={0.06 * Math.exp(-Math.max(0, s - d("pizza")) * 9) * Math.cos((s - d("pizza")) * 30)} />
      </Plan2>
      {/* 6. « C'est qui, la quatre fromages ? » */}
      <Plan2 a={d("n1") - 0.06} b={tTete} entree="frappe" de={{ z: 1.0, rot: -1.5 }} vers={{ z: 1.08, rot: 1 }}>
        <Fond s={s} graine={3} teinte="#4632A6" /><Norbert s={s} x={470} y={2130} z={2.0} moue="neutre" parle={parle("norbert")} regard={{ x: Math.sin((s - d("n1")) * 5.5), y: -0.1 }} tete={Math.sin((s - d("n1")) * 5) * 4} />
      </Plan2>
      {/* 7. quatre-vingt-dix-neuf têtes se tournent */}
      <Plan2 a={tTete} b={d("o0") - 0.06} entree="coupe" de={{ x: 478, y: 1380, z: 2.0 }} vers={{ x: 478, y: 1330, z: 1.55 }}>
        <FondArene s={s} sol={1050} /><Cent s={s} y0={1090} vise={99} regarde={450} />
      </Plan2>
      <Plan2 a={d("o0") - 0.06} b={d("n0") - 0.05} entree="gauche" de={{ z: 1.0, x: 540 }} vers={{ z: 1.13, x: 470 }} chocs={[[d("o0") + 0.03, 14]]}>
        <Fond s={s} graine={8} regard={0.4} /><Trappe x={300} y={1570} r={230} s={s} /><Trappe x={850} y={1570} r={240} s={s} couleur={A.or} /><Norbert s={s} x={850} y={1580} z={1.04} moue="neutre" regard={{ x: -1, y: 0.3 }} boite={false} mg={[-250, -262]} tete={-5} /><Odette s={s} x={300} y={1580} z={1.46} moue="soupcon" regard={{ x: 1, y: -0.2 }} parle={parle("odette")} tricot={0} mg={[-120, -240]} md={[140, -470]} gd="paume" rd={-62} penche={3} />
      </Plan2>
      <Plan2 a={d("n0") - 0.05} b={tFile} entree="frappe" de={{ z: 1.0, rot: -1 }} vers={{ z: 1.1, rot: 1 }}>
        <Fond s={s} graine={3} regard={-0.4} /><Norbert s={s} x={560} y={2130} z={1.96} moue="choc" parle={parle("norbert")} regard={{ x: -0.9, y: 0.1 }} tete={-5} />
      </Plan2>
      <Plan2 a={tFile} b={d("chut") - 0.05} entree="droite" de={{ z: 1.0 }} vers={{ z: 1.1, y: 1000 }} chocs={[[mot("n0", "file") + 0.12, 20]]}>
        <rect x={-900} y={-900} width={3000} height={4000} fill="#15113A" />{Array.from({ length: 26 }).map((_, i) => <rect key={i} x={-300 + (i % 2) * 90 + (i % 7) * 260} y={300 + Math.floor(i / 7) * 230} width={150} height={70} rx={8} fill="#1D1850" />)}
        <rect x={-900} y={1290} width={3000} height={1400} fill="#0F0C28" /><path d="M-900 1290 H2100" stroke={A.encre} strokeWidth={14} /><path d="M-900 1560 H2100" stroke={A.or} strokeWidth={12} strokeDasharray="120 80" opacity={0.6} />
        <PorteLivraisons x={800} y={1290} s={s} z={4.2} /><Scooter x={400} y={1450} z={1.18} s={s} />
        {(() => { const a = mot("n0", "file") + 0.1, p = pop(s, a, 0.3); return p > 0 ? <g transform={`translate(560 ${1010}) rotate(${-9 + (1 - p) * 60}) scale(${p * 1.25})`}><rect x={-128} y={-76} width={256} height={152} rx={8} fill="#FFFDF4" stroke={A.encre} strokeWidth={11} /><rect x={-128} y={-76} width={256} height={44} fill={A.rouge} stroke={A.encre} strokeWidth={8} /><text textAnchor="middle" y={44} fontFamily="Anton" fontSize={74} fill={A.encre}>AMENDE</text></g> : null; })()}
      </Plan2>
      {/* 8. « Chut ! » */}
      <Plan2 a={d("chut") - 0.05} b={d("secret") - 0.02} entree="frappe" de={{ z: 1.05 }} vers={{ z: 1.14 }}>
        <Eclate s={s} c="#8A5A10" l={A.or} o={0.25} /><GrandeBoule s={s} y={860} r={400} tete="chut" clin={s > mot("chut", "chut") + 0.2 ? 1 : 0} parle={B * 0.4} chaine={false} balance={0} />
      </Plan2>
      <Plan2 a={d("secret") - 0.02} b={tTombe} de={{ z: 1.0, x: 560 }} vers={{ z: 1.12, x: 520 }}>
        <Fond s={s} graine={5} regard={1} /><Hadrien s={s} x={520} y={2170} z={1.75} moue="soupcon" regard={{ x: 1, y: 0.1 }} reflet={0.35} tete={4} />
      </Plan2>
      <Plan2 a={tTombe} b={d("titre") - 0.08} de={{ y: 1500, z: 2.1, x: 510 }} vers={{ y: 1510, z: 2.35, x: 510 }} chocs={[[tTombe + 0.1, 18]]}>
        <Fond s={s} teinte="#7A1730" /><Trappe x={510} y={1570} r={262} s={s} couleur={A.rouge} ouverte={0.10 + 0.05 * Math.sin(s * 30)} /><Norbert s={s} x={510} y={1580} z={1.1} moue="peur" penche={Math.sin(s * 34) * 0.7} />
      </Plan2>
      {/* 9. première énigme */}
      <Plan2 a={d("titre") - 0.08} b={d("enonce") - 0.06} entree="frappe" eclair de={{ z: 1.02 }} vers={{ z: 1.1 }} chocs={[[mot("titre", "énigme"), 18]]}>
        <Fond s={s} rang={false} /><GrandeBoule s={s} y={1010} r={330} tete="malin" parle={B} ampoules={prog(s, d("titre") - 0.1, f("titre"))} />
      </Plan2>
      <Plan2 a={d("enonce") - 0.06} b={t3 - 0.12} entree="bas" de={{ z: 1.0, y: 960 }} vers={{ z: 1.1, y: 975 }} chocs={[[t8, 14]]}>
        <Eclate s={s} c="#4632A6" y={CY} o={0.18} /><g transform={`translate(540 ${CY})`}><Plateau r={R} s={s} /><g transform={`rotate(${s * 26})`}>
          {Array.from({ length: 8 }).map((_, i) => { const p = E.depasse(prog(s, t8 + i * 0.035, t8 + 0.22 + i * 0.035)) * (s > t8 ? 1 : 0), a = ((i + 0.5) * 45 * Math.PI) / 180; return <PartPizza key={i} r={R} a0={i * 45} a1={(i + 1) * 45} x={Math.cos(a) * 34 * p} y={Math.sin(a) * 34 * p} ombre={0} h={10} rot={0} />; })}</g>
          {Array.from({ length: 8 }).map((_, i) => { const a = ((i + 0.5) * 45 + s * 26) * (Math.PI / 180); return <Pastille key={i} x={Math.cos(a) * 218} y={Math.sin(a) * 218} n={i + 1} r={44} s={s} a={t8 + 0.1 + i * 0.05} />; })}
        </g>
      </Plan2>
      <Plan2 a={t3 - 0.12} b={d("h1") - 0.08} entree="frappe" de={{ z: 1.04 }} vers={{ z: 1.12, y: 985 }} chocs={[[t3 + 0.02, 14], [t3 + 0.2, 14], [t3 + 0.38, 14]]}>
        <Eclate s={s} c="#8A2A1C" l={A.or} y={CY} o={0.22} />
        <g transform={`translate(540 ${CY})`}><Plateau r={R * 0.8} s={s} /><PartPizza r={R * 0.8} rot={s * 26} />
          {[-1, 0, 1].map((k, i) => { const t = t3 + 0.02 + i * 0.18, p = E.vive(prog(s, t, t + 0.16)); return s < t ? null : <g key={k} transform={`translate(${k * 285} ${melange(-900, 40, p)}) rotate(${k * 9 + Math.sin(s * 4 + i) * 2})`}><Relief lum={A.or}><path d="M0 -330 C78 -190 74 -40 44 60 L-34 60 L-34 -330 Z" fill="#EDF3FF" stroke={A.encre} strokeWidth={13} strokeLinejoin="round" /><path d="M14 -250 C48 -150 46 -50 28 30" stroke="#AEB9D6" strokeWidth={10} fill="none" /><rect x={-46} y={56} width={102} height={34} rx={8} fill={A.or} stroke={A.encre} strokeWidth={11} /><path d="M-32 90 H40 L46 260 Q4 290 -38 260 Z" fill="#D9342B" stroke={A.encre} strokeWidth={13} strokeLinejoin="round" /></Relief><Pastille x={4} y={178} n={i + 1} r={42} s={s} a={t + 0.05} c={A.or} /></g>; })}
        </g>
      </Plan2>
      {/* 10. Hadrien : « Impossible ! » */}
      <Plan2 a={d("h1") - 0.08} b={tCoups - 0.06} entree="frappe" de={{ z: 1.0, rot: 1.5 }} vers={{ z: 1.12, rot: -1 }} chocs={[[d("h1") + 0.12, 24]]}>
        <Eclate s={s} c="#1C4A8A" l={A.froid} o={0.3} /><Hadrien s={s} x={540} y={2150} z={1.62} moue="malin" parle={parle("hadrien")} mg={[-214, -872 + Math.sin(s * 14) * 16]} gg="index" rg={-96 + Math.sin(s * 14) * 5} md={[180, -340]} regard={{ x: 0, y: 0 }} tete={Math.sin(s * 9) * 3} />
      </Plan2>
      <Plan2 a={tCoups - 0.06} b={d("essai") - 0.07} entree="droite" de={{ z: 1.0 }} vers={{ z: 1.07, y: 975 }} chocs={[[mot("h1", "sept"), 18]]}>
        <Eclate s={s} c="#1C3F7A" l={A.froid} y={CY} o={0.14} /><Sept s={s} a={tCoups + 0.02} n={mot("h1", "sept")} />
      </Plan2>
      {/* 10 bis. le numéro 12 essaie au laser */}
      <Plan2 a={d("essai") - 0.07} b={tBrule} entree="gauche" de={{ z: 1.0 }} vers={{ z: 1.1, x: 580, y: 985 }} chocs={[[mot("essai", "laser"), 16], [mot("essai", "laser") + 0.24, 16]]}>
        <Eclate s={s} c="#155E4A" l={A.vert} y={1000} o={0.16} /><g transform="translate(842 1060)"><Plateau r={176} s={s} c={A.vert} /><PartPizza r={176} rot={s * 40} /></g><Numero12 s={s} x={262} y={1690} z={1.32} tete={Math.sin(s * 14) * 3} />
        {s > mot("essai", "laser") - 0.04 && <g>{[[44, A.rouge, 0.5], [22, "#FF8A95", 1], [9, "#fff", 1]].map(([w, c, o], i) => <path key={i} d={`M652 1258 L${836 + Math.sin(s * 60) * 9} ${1070 + Math.cos(s * 47) * 9}`} stroke={c as string} strokeWidth={(w as number) * (1 + 0.25 * Math.sin(s * 80))} opacity={o as number} strokeLinecap="round" />)}<circle cx={838} cy={1068} r={46 + 18 * Math.sin(s * 70)} fill="#fff" opacity={0.85} /></g>}
      </Plan2>
      <Plan2 a={tBrule} b={d("metier") - 0.08} entree="frappe" eclair de={{ z: 1.16, x: 560 }} vers={{ z: 1.0, x: 560, y: 985 }} chocs={[[tBrule, 40]]}>
        <Eclate s={s} c="#5A2A14" l="#FF7A3C" y={1000} o={0.3} /><g transform="translate(822 1060)"><Plateau r={190} s={s} c={A.rouge} /><Charbon r={190} s={s} /></g><Numero12 s={s} x={272} y={1690} z={1.36} moue="choc" brule={1} tete={-6} />
        {[0, 1, 2].map((i) => { const u = (s * 0.8 + i * 0.34) % 1; return <circle key={i} cx={250 + i * 40 + Math.sin(s * 3 + i) * 18} cy={520 - u * 260} r={26 + 60 * u} fill="#8B88A6" opacity={0.5 * (1 - u)} />; })}
      </Plan2>
      {/* 11. mais Norbert... */}
      <Plan2 a={d("metier") - 0.08} b={tMetier - 0.06} entree="gauche" de={{ z: 1.0 }} vers={{ z: 1.16, y: 900 }}>
        <Fond s={s} graine={12} regard={-0.4} de={94} /><Trappe x={510} y={1570} r={262} s={s} couleur={A.or} /><Norbert s={s} x={510} y={1580} z={1.12} moue="blase" regard={{ x: -0.8, y: 0.2 }} boite={false} mg={[-52, -330]} md={[60, -322]} gd="poing" />
      </Plan2>
      <Plan2 a={tMetier - 0.06} b={d("toi") - 0.08} entree="frappe" eclair de={{ z: 1.0, y: 940 }} vers={{ z: 1.14, y: 860 }} chocs={[[tMetier, 28], [mot("metier", "vingt"), 16]]}>
        <Eclate s={s} c="#9A3318" l={A.or} o={0.55} y={760} /><Norbert s={s} y={1990} z={1.75} moue="malin" boite={false} roulette gd="poing" mg={[-250, -262]} md={[262, -560 - 18 * Math.sin(s * 5)]} rd={-80} regard={{ x: 0.1, y: 0 }} lum={A.or} tete={-2} />
      </Plan2>
      {/* 12. et toi ? la trappe est sous tes pieds */}
      <Plan2 a={d("toi") - 0.08} b={fin1 + 0.6} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.1, y: 940 }} chocs={[[mot("toi", "toi"), 26]]}>
        <Fond s={s} rang={false} teinte="#6A1E5A" /><GrandeBoule s={s} y={860} r={350 + 40 * E.vive(prog(s, d("toi"), d("toi") + 0.4))} tete="malin" parle={B} regard={{ x: 0, y: 0.15 }} chaine={false} balance={0.4} couleur={A.or} />
        <Trappe x={540} y={1690} r={420} s={s} couleur={A.rouge} ouverte={0.05 + 0.04 * Math.sin(s * 26)} e={0.36} />
      </Plan2>

      {/* 13. cinq secondes : un plan par seconde */}
      <Plan2 a={R0 + 0.55} b={R0 + 1} entree="frappe" de={{ z: 1 }} vers={{ z: 1.08 }}><Eclate s={s} c="#4632A6" y={CY} o={0.16} /><g transform={`translate(540 ${CY + 20})`}><Plateau r={R} s={s} /><PartPizza r={R} rot={s * 20} /></g></Plan2>
      <Plan2 a={R0 + 1} b={R0 + 2} entree="frappe" de={{ z: 1, rot: -1 }} vers={{ z: 1.1, rot: 1 }}>
        <Eclate s={s} c="#1C3F7A" l={A.froid} o={0.2} /><Hadrien s={s} x={540} y={2090} z={1.5} moue="colere" regard={{ x: Math.sin(s * 9) * 0.8, y: 0.8 }} mg={[-170, -560]} md={[110 + Math.sin(s * 22) * 26, -520 + Math.cos(s * 19) * 12]} gd="index" rd={-150} tete={5} />
        {["1 + x + x²", "√8 = ?", "n(n+1)/2", "π / 3"].map((x, i) => <text key={i} x={[90, 760, 110, 800][i]} y={[760, 700, 1130, 1040][i] - (s - R0 - 1) * 60} fontFamily="Anton" fontSize={76} fill={A.froid} opacity={0.75} transform={`rotate(${[-8, 6, 5, -6][i]} ${[90, 760, 110, 800][i]} 900)`}>{x}</text>)}
      </Plan2>
      <Plan2 a={R0 + 2} b={R0 + 3} entree="frappe" de={{ z: 1, rot: 1 }} vers={{ z: 1.08, rot: -1 }}>
        <Eclate s={s} c="#8A4A14" l={A.or} o={0.2} /><Norbert s={s} x={430} y={2120} z={1.66} moue="neutre" boite={false} regard={{ x: 0.7, y: -0.9 }} mg={[-250, -262]} md={[118, -556]} gd="index" rd={-130} tete={7} />
        {[0, 1, 2].map((i) => { const p = pop(s, R0 + 2.08 + i * 0.09, 0.3); return i < 2 ? <circle key={i} cx={742 + i * 34} cy={950 - i * 62} r={(14 + i * 9) * p} fill="#fff" stroke={A.encre} strokeWidth={8} /> : <g key={i} transform={`translate(826 748) scale(${p})`}><ellipse rx={168} ry={108} fill="#fff" stroke={A.encre} strokeWidth={12} /><text textAnchor="middle" y={27} fontFamily="Anton" fontSize={74} fill={A.encre}>J'AI FAIM</text></g>; })}
      </Plan2>
      <Plan2 a={R0 + 3} b={R0 + 4} entree="frappe" de={{ z: 1 }} vers={{ z: 1.08 }}>
        <Eclate s={s} c="#1E6B4C" l={A.vert} y={CY} o={0.18} /><g transform={`translate(540 ${CY + 40})`}><Plateau r={R} s={s} c={A.vert} /><PartPizza r={R} a0={-60} a1={300 - 60 + 0} /><PartPizza r={R} a0={-120} a1={-60} y={-60 - 40 * Math.sin((s - R0 - 3) * 6)} x={10} rot={Math.sin((s - R0) * 7) * 6} ombre={0.5} /></g>
      </Plan2>
      <Plan2 a={R0 + 4} b={d("r1") - 0.05} entree="frappe" de={{ y: 1440, z: 1.9, x: 510 }} vers={{ y: 1460, z: 2.2, x: 510 }} chocs={[[R0 + 4.05, 14], [R0 + 4.5, 20]]}>
        <Fond s={s} teinte="#7A1730" /><Trappe x={510} y={1570} r={262} s={s} couleur={A.rouge} ouverte={0.08 + 0.2 * prog(s, R0 + 4, R0 + 5) + 0.04 * Math.sin(s * 40)} /><Norbert s={s} x={510} y={1580} z={1.1} moue="peur" penche={Math.sin(s * 40)} />
      </Plan2>
      {/* 14. la solution */}
      <Plan2 a={d("r1") - 0.05} b={f("r3") + 0.24} entree="frappe" eclair de={{ z: 1 }} vers={{ z: 1.03 }} courbe={E.lin} chocs={[[sol.c1 + 0.34, 16], [sol.e1 + 0.42, 16], [sol.c2 + 0.34, 16], [sol.e2 + 0.42, 18], [sol.huit, 34]]}>
        <Eclate s={s} c={s >= sol.huit ? "#1E7A50" : "#5A3AB0"} l={s >= sol.huit ? A.vert : "#fff"} y={SOL2} o={s >= sol.huit ? 0.4 : 0.12} /><Solution s={s} t={sol} />
      </Plan2>
      {/* 15. « Huit parts. Et ça refroidit. » */}
      <Plan2 a={f("r3") + 0.24} b={d("h3") - 0.07} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.12, y: 930 }}>
        <Fond s={s} graine={3} regard={0.1} teinte="#1E6B4C" /><Trappe x={510} y={1570} r={262} s={s} couleur={A.vert} /><Norbert s={s} x={510} y={1580} z={1.12} moue={s > mot("n2", "refroidit") - 0.1 ? "malin" : "blase"} parle={parle("norbert")} regard={{ x: s > mot("n2", "ça") ? 0.9 : 0, y: s > mot("n2", "ça") ? 0.5 : 0 }} />
      </Plan2>
      <Plan2 a={d("h3") - 0.07} b={d("chute") - 0.08} entree="frappe" de={{ z: 1.0, rot: -2 }} vers={{ z: 1.26, rot: 1 }} courbe={E.lin}>
        <Eclate s={s} c="#1C3F7A" l={A.froid} o={0.34} y={760} /><Hadrien s={s} x={530} y={2820} z={2.38} moue="choc" regard={{ x: 0, y: 0.35 }} parle={parle("hadrien")} reflet={0.12} tete={Math.sin(s * 30) * 0.8} />
      </Plan2>
      {/* 16. Hadrien change son ardoise, 39 génies tombent */}
      <Plan2 a={d("chute") - 0.08} b={t39 - 0.1} entree="droite" de={{ z: 1.0 }} vers={{ z: 1.1, y: 1000 }}>
        <Fond s={s} graine={7} regard={0} teinte="#4632A6" />{(() => { const t = mot("chute", "avaient"), q = s > t + 0.24, r = prog(s, t, t + 0.24), e = Math.abs(Math.cos(borne((s - t - 0.24) / 0.3) * Math.PI)); return <><Hadrien s={s} x={540} y={2010} z={1.5} moue={q ? "malin" : "choc"} regard={{ x: q ? 0.9 : -0.9, y: 0 }} mg={[-190, -300]} md={[190, -300]} tete={q ? 3 : -3} /><g transform={`translate(540 ${1500 + (q ? 0 : Math.sin(s * 40) * 4)}) scale(${s > t + 0.24 ? Math.max(0.05, e) : 1} 1)`}><Ardoise x={0} y={0} txt={s > t + 0.39 ? "8" : "IMPOSSIBLE"} w={520} c={s > t + 0.39 ? A.vert : "#fff"} barre={s > t + 0.39 ? 0 : r} z={1.12} /></g></>; })()}
      </Plan2>
      <Plan2 a={t39 - 0.1} b={tLa} entree="frappe" de={{ z: 1.0, y: 960 }} vers={{ z: 1.14, y: 1040 }} chocs={[[t39, 30], [t39 + 0.3, 24], [t39 + 0.6, 20]]}>
        <FondArene s={s} sol={1050} teinte="#7A1730" /><Cent s={s} y0={1090} tombe={vague(s, t39)} /><GrandeBoule s={s} y={700} r={196} tete="rire" regard={{ x: 0, y: 1 }} />
      </Plan2>
      {/* vue du plafond : les trous, et la tienne */}
      <Plan2 a={tLa} b={d("h2") - 0.08} entree="frappe" de={{ z: 1.28, rot: -9 }} vers={{ z: 0.98, rot: 5 }} courbe={E.douce} chocs={[[mot("reste", "toi"), 20]]}>
        <rect x={-900} y={-900} width={3000} height={4000} fill="#120E33" />
        {Array.from({ length: 45 }).map((_, i) => { const cx = 540 + ((i % 5) - 2) * 330, cy = 960 + (Math.floor(i / 5) - 4) * 330, toi = i === 22, trou = !toi && alea(31, i) < 0.5, c = toi ? A.or : trou ? A.rouge : A.vert; return (
          <g key={i} transform={`translate(${cx} ${cy})`}><circle r={152} fill={c} opacity={0.14} /><circle r={134} fill={A.encre} />{trou ? <><circle r={118} fill="#000" /><circle r={118} fill={A.rouge} opacity={0.2} /><circle r={70} fill="#000" /></> : <><circle r={118} fill="#2B2566" /><path d="M0 -118 V118" stroke={A.encre} strokeWidth={9} /></>}<circle r={126} fill="none" stroke={c} strokeWidth={toi ? 16 : 10} opacity={toi && Math.floor(s * 9) % 2 ? 0.4 : 1} />{toi && <text textAnchor="middle" y={38} fontFamily="Anton" fontSize={104} fill="#fff" stroke={A.encre} strokeWidth={16} paintOrder="stroke">TOI ?</text>}</g>); })}
      </Plan2>
      {/* 17. l'interrogatoire */}
      <Plan2 a={d("h2") - 0.08} b={mot("h2", "ton") - 0.1} entree="gauche" de={{ z: 1.0, x: 540 }} vers={{ z: 1.1, x: 560 }}>
        <Fond s={s} graine={13} regard={0} /><Trappe x={250} y={1570} r={200} s={s} /><Trappe x={770} y={1570} r={230} s={s} /><Hadrien s={s} x={250 + 40 * E.douce(prog(s, d("h2"), f("h2")))} y={1580} z={1.12} moue="soupcon" regard={{ x: 1, y: 0.2 }} parle={parle("hadrien")} penche={5} tete={6} mg={[-120, -340]} md={[300, -600]} gd="index" /><Norbert s={s} x={790} y={1580} z={0.96} moue="peur" regard={{ x: -1, y: -0.2 }} sueur={1} mg={[-70, -330]} tete={5} />
      </Plan2>
      <Plan2 a={mot("h2", "ton") - 0.1} b={f("h2") + 0.14} entree="frappe" de={{ z: 1.0, rot: 2 }} vers={{ z: 1.18, rot: 0 }}>
        <Eclate s={s} c="#1C3F7A" l={A.froid} o={0.3} y={700} /><Hadrien s={s} x={520} y={2960} z={2.55} moue="soupcon" regard={{ x: 0.5, y: 0 }} parle={parle("hadrien")} reflet={0.3} />
      </Plan2>
      <Plan2 a={f("h2") + 0.14} b={d("o1") - 0.08} entree="frappe" de={{ z: 1.0 }} vers={{ z: 1.12 }}>
        <Eclate s={s} c={s > d("n3") ? "#8A4A14" : "#3A1E5A"} l={A.or} o={s > d("n3") ? 0.34 : 0.08} /><Norbert s={s} x={520} y={2130} z={2.0} moue={s > f("n3") ? "malin" : "peur"} regard={{ x: s > d("n3") ? 0 : Math.sin(s * 14) * 0.9, y: s > d("n3") ? 0 : 0.3 }} sueur={s > f("n3") ? 0 : 1.2} parle={parle("norbert")} />
      </Plan2>
      {/* 18. le ticket */}
      <Plan2 a={d("o1") - 0.08} b={mot("o1", "nom") - 0.04} entree="droite" de={{ z: 1.02, x: 520 }} vers={{ z: 1.14, x: 470 }}>
        <Fond s={s} graine={8} regard={0.2} /><Trappe x={250} y={1570} r={200} s={s} /><Trappe x={740} y={1570} r={230} s={s} /><Odette s={s} x={250} y={1580} z={1.24} moue="soupcon" regard={{ x: 1, y: -0.3 }} parle={parle("odette")} tricot={0} md={[196, -470]} gd="index" rd={-22} mg={[-120, -250]} /><Norbert s={s} x={740} y={1580} z={0.96} moue="neutre" regard={{ x: 0.7, y: 0.5 }} md={[250, -396]} mg={[-240, -262]} />
      </Plan2>
      <Plan2 a={mot("o1", "nom") - 0.04} b={d("titre2") - 0.08} entree="bas" de={{ z: 0.92, rot: -2 }} vers={{ z: 1.24, rot: 1, y: 1010 }} courbe={E.douce} chocs={[[mot("f1", "était"), 26]]}>
        <Eclate s={s} c="#8A6A14" l={A.or} o={0.25} y={960} /><Ticket x={540} y={960} z={1.28} p={prog(s, mot("f1", "était"), mot("f1", "était") + 0.26)} />
      </Plan2>
      <Plan2 a={d("titre2") - 0.08} b={d("f2") - 0.1} entree="frappe" eclair de={{ z: 1.0 }} vers={{ z: 1.1, y: 930 }} chocs={[[d("titre2"), 26], [mot("titre2", "pas") + 0.1, 30]]}>
        <Eclate s={s} c="#6A1430" l={A.rouge} y={1000} o={0.3} /><Relief lum={A.or}><BoitePizza x={540} y={1430} z={2.3} s={s} rot={Math.sin(s * 2) * 1.5} /></Relief>
      </Plan2>
      {/* 19. quelqu'un, dans la foule */}
      <Plan2 a={d("f2") - 0.1} b={d("f3") - 0.12} de={{ z: 1.1, y: 900, x: 420 }} vers={{ z: 1.35, y: 905, x: 700 }} courbe={E.lin} chocs={[[mot("f2", "entre"), 16]]}>
        <rect x={-900} y={-900} width={3000} height={4000} fill="#05040F" /><Rangee y={1380} s={s} z={1.35} n={5} graine={17} yeux={0.9} lum="#3A3670" fond="#0B0920" de={21} rouge={s > mot("f2", "entre") - 0.1 ? 3 : -1} /><Brume y={1420} h={420} c="#05040F" />
      </Plan2>
      <Plan2 a={d("f3") - 0.12} b={T.duree + 1} de={{ z: 1.0 }} vers={{ z: 1.2, y: 900 }} courbe={E.lin}>
        <rect x={-900} y={-900} width={3000} height={4000} fill="#05040F" /><g opacity={1 - prog(s, f("f3") + 0.1, f("f3") + 0.22)}><GrandeBoule s={s} y={860} r={330} tete="surprise" parle={B} regard={{ x: s > mot("f3", "pas") ? 0 : Math.sin(s * 7) * 0.6, y: 0 }} ampoules={1 - prog(s, d("f3") - 0.1, f("f3"))} chaine={false} balance={0.3} /></g>
      </Plan2>

      <Vignettage />

      {/* ---------- textes ---------- */}
      <Frappe txt="100 génies" a={-1} b={mot("accroche", "génies") - 0.12} y={262} taille={164} rot={-2} />
      <Frappe txt="1 seule sortie" a={tUn} b={d("regle") - 0.1} y={330} taille={180} c="#fff" rot={-3} />
      <Frappe txt="1 intrus" a={-1} b={mot("accroche", "génies") - 0.12} y={410} taille={164} c={A.rouge} rot={-2} />
      <Frappe txt="Erreur" a={mot("regle", "erreur")} b={tTrappe - 0.02} y={330} taille={210} c={A.rouge} rot={-5} />
      <Compteur a={tTrappe + 0.16} b={d("favori") - 0.1} valeurs={[[0, 100], [d("favori") - 0.5, 99]]} y={330} />
      <Fiche a={mot("favori", "hadrien") - 0.04} b={d("sauf") - 0.12} nom="Hadrien" role="génie n° 1" y={300} taille={170} c="#2F6BFF" />
      <Fiche a={tPizza - 0.04} b={d("n1") - 0.1} nom="Norbert" role="livreur de pizza" y={330} />
      <Frappe txt="Énigme 1" a={d("titre")} b={d("enonce") - 0.08} y={350} taille={230} c={A.or} rot={-3} />
      <Ecran a={t8 - 0.24} b={d("metier") - 0.12} titre="Énigme 1" reste={99} lignes={[["8 parts égales", "#fff", t8 - 0.06], ["3 coups de couteau", A.or, t3 - 0.02]]} />
      <Frappe txt="Impossible" a={d("h1") + 0.04} b={tCoups - 0.1} y={1500} taille={210} c={A.rouge} rot={-6} />
      <Fiche a={tMetier + 0.02} b={d("toi") - 0.12} nom="20 ans" role="de quatre fromages" y={330} c="#E8590C" />
      <Frappe txt="Et toi ?" a={d("toi")} b={fin1 - 0.05} y={330} taille={260} c={A.or} rot={-3} />
      <Ecran a={fin1 + 0.05} b={d("r1") - 0.1} titre="Énigme 1" reste={99} lignes={[["8 parts égales", "#fff", 0], ["3 coups de couteau", A.or, 0]]} alerte={s > R0 + 3} />
      {s >= R0 && s < d("r1") - 0.06 && <Rebours5 s={s - R0} n={cpt} indice={s > R0 + 3 && s < R0 + 4} />}
      <Ecran a={d("r1")} b={f("r3") + 0.2} titre="Réponse" couleur={A.vert} lignes={[["1 coup : 2 parts", "#fff", mot("r1", "deux") - 0.1], ["2 coups : 4 parts", "#fff", mot("r2", "quatre") - 0.1], ["3 coups : 8 parts", A.vert, mot("r3", "huit") - 0.05]]} />
      <Compteur a={t39 - 0.16} b={tLa - 0.2} y={350} valeurs={[[0, 99], ...Array.from({ length: 13 }, (_, i) => [t39 + 0.1 + i * 0.075, 99 - (i + 1) * 3] as [number, number])]} />
      {s > d("titre2") - 0.08 && s < d("f2") - 0.1 && <TitreSerie s={s} a={d("titre2")} barre={mot("titre2", "pas") + 0.06} />}
      {s > f("f3") + 0.3 && <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>{[-1, 1].map((k) => <g key={k} transform={`translate(${540 + k * 118} 640) scale(1 ${s % 1.3 > 1.2 ? 0.08 : 1})`}><ellipse rx={78} ry={98} fill="#fff" /><circle cy={14} r={40} fill={A.encre} /><circle cx={14} cy={-4} r={13} fill="#fff" /></g>)}</svg>}
      <Frappe txt="À suivre" a={f("f3") + 0.34} y={940} taille={230} c={A.or} rot={-3} />
      <Frappe txt="Épisode 2 : 6 verres, 1 geste" a={f("f3") + 0.6} y={1130} taille={92} rot={-3} />
      <Karaoke roles={ROLES} forts={FORTS} y={1262} tais={[[d("titre2") - 0.1, d("f2") - 0.06], [fin1 - 0.01, fin1 + 1], [d("h1") - 0.1, tCoups - 0.06], [d("titre") - 0.1, d("enonce") - 0.06]]} yParLigne={{ accroche: 1270, toi: 1420, sauf: 1330, h1: 1470, r1: 1640, r2: 1640, r3: 1640, o0: 1330, n0: 1330, essai: 1430, h3: 1400, reste: 1330, favori: 1330, chute: 1240, f1: 1500, o1: 1330, f3: 1390 }} />
    </>
  );
};
void borne;
