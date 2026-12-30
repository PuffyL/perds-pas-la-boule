import React from "react";
import {
  Afficheur, Boule, C, Confettis, E, Etiquette, Etoiles, Feu, Fond, Foule, GrosTexte, L, Logo,
  Neige, POSES, Perso, Plan, Rayons, Rebours, Scene, SousTitres, Surtitre, Tampon, borne, cles, entre, melangePose, pop, prog, secousse, useTemps,
} from "../../src/kit";

/* ---------- Objets propres à cet épisode ---------- */

/** Un cadran de 60 traits. `intrus` de 0 à 1 : le 61e trait s'enfonce en haut et pousse les autres. */
const Cadran: React.FC<{ x: number; y: number; r: number; allumes: number; intrus: number; chute?: number; choc?: number }> = ({ x, y, r, allumes, intrus, chute = 0, choc = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${1 + 0.05 * choc} ${1 - 0.05 * choc})`}>
    {Array.from({ length: 60 }).map((_, i) => {
      const normal = (i / 60) * 360 + 3, serre = ((i + 1) / 61) * 360;
      const a = normal + (serre - normal) * intrus, gros = i % 5 === 4;
      return <rect key={i} x={-7} y={-r - 20} width={14} height={gros ? 56 : 40} rx={7} fill={i < allumes ? C.creme : C.feutre3} transform={`rotate(${a})`} />;
    })}
    <rect x={-11} y={-r - 30 - chute} width={22} height={74} rx={11} fill={C.corail} />
  </g>
);

const Immeubles: React.FC<{ y: number; couleur: string; graine: number; fenetres?: string; dx?: number }> = ({ y, couleur, graine, fenetres, dx = 0 }) => {
  let x = -60;
  const T: React.ReactNode[] = [];
  for (let i = 0; x < 1200; i++) {
    const w = 90 + ((i * 53 + graine * 31) % 90), h = 180 + ((i * 97 + graine * 71) % 260), k = (i + graine) % 4;
    T.push(<g key={i} transform={`translate(${x + dx} ${y - h})`}>
      <rect width={w} height={h + 700} fill={couleur} />
      {k === 0 && <path d={`M0 0 L${w / 2} -52 L${w} 0 Z`} fill={couleur} />}
      {k === 2 && <rect x={w * 0.3} y={-46} width={w * 0.16} height={60} fill={couleur} />}
      {fenetres && Array.from({ length: 12 }).map((_, j) => (j * 7 + i * 5 + graine) % 5 < 2 && <rect key={j} x={16 + (j % 3) * ((w - 32) / 3)} y={34 + Math.floor(j / 3) * 62} width={18} height={28} rx={3} fill={fenetres} />)}
    </g>);
    x += w + 6;
  }
  return <g>{T}</g>;
};

const Tour: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-62 -640 L0 -800 L62 -640 Z" fill={C.feutre3} /><rect x={-5} y={-850} width={10} height={70} fill={C.feutre3} />
    <rect x={-84} y={-646} width={168} height={186} fill="#2A6A5E" /><rect x={-96} y={-654} width={192} height={22} rx={6} fill={C.feutre3} />
    <rect x={-70} y={-462} width={140} height={1200} fill={C.feutre3} />
    {[-44, 0, 44].map((k) => <rect key={k} x={k - 6} y={-430} width={12} height={1100} rx={6} fill="#2A6A5E" />)}
    <circle cy={-556} r={70} fill={C.creme} /><circle cy={-556} r={70} fill="none" stroke={C.jaune} strokeWidth={9} />
    <path d="M0 -556 L0 -606" stroke={C.encre} strokeWidth={10} strokeLinecap="round" transform={`rotate(-1 0 -556)`} />
    <path d="M0 -556 L0 -592" stroke={C.encre} strokeWidth={12} strokeLinecap="round" transform={`rotate(-2 0 -556)`} />
    <path d="M0 -540 L0 -614" stroke={C.corail} strokeWidth={5} strokeLinecap="round" transform={`rotate(${Math.floor(s) * 6 - 60} 0 -556)`} />
  </g>
);

const Londres: React.FC<{ s: number }> = ({ s }) => (
  <g>
    <path d="M232 800 A84 84 0 1 0 232 950 A70 70 0 1 1 232 800 Z" fill={C.creme} />
    <Immeubles y={1290} couleur="#143C35" graine={3} />
    <Tour x={842} y={1440} s={s} />
    <Immeubles y={1420} couleur="#1A4A42" graine={8} fenetres="#D9A93A" dx={-30} />
  </g>
);

const GrandeMontre: React.FC<{ x: number; y: number; txt: string; z?: number; rot?: number; alerte?: boolean }> = ({ x, y, txt, z = 1, rot = 0, alerte }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`}>
    <rect x={-120} y={-520} width={240} height={1040} rx={46} fill={C.corail} />
    {[-420, -350, -280, 280, 350, 420].map((k) => <rect key={k} x={-16} y={k - 9} width={32} height={18} rx={9} fill={C.encre} opacity={0.35} />)}
    <rect x={286} y={-36} width={34} height={72} rx={12} fill={C.jaune} />
    <rect x={-298} y={-198} width={596} height={396} rx={96} fill={C.creme} />
    <rect x={-258} y={-158} width={516} height={316} rx={64} fill={C.encre} />
    <Afficheur txt={txt} x={0} y={0} h={98} cadre={false} on={alerte ? C.jaune : C.menthe} off="#152A26" />
  </g>
);

const Chaise: React.FC<{ x: number; y: number; z?: number }> = ({ x, y, z = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${z})`}>
    <path d="M-96 0 L-84 -190 M96 0 L84 -190 M-56 -20 L-52 -190 M56 -20 L52 -190" stroke="#8A5228" strokeWidth={24} strokeLinecap="round" />
    <rect x={-118} y={-216} width={236} height={42} rx={18} fill={C.bois} />
    <path d="M-92 -200 L-98 -452 M92 -200 L98 -452" stroke={C.bois} strokeWidth={26} strokeLinecap="round" />
    <rect x={-112} y={-470} width={224} height={74} rx={24} fill={C.bois} /><rect x={-94} y={-352} width={188} height={36} rx={16} fill="#A56532" />
  </g>
);

/* ---------- Épisode ---------- */
export default function MinuteDe61Secondes() {
  const T = useTemps();
  const { s } = T;
  const bam = T.mot("accroche", "61"), qui = T.mot("accroche", "Qui"), triche = T.mot("accroche", "triché");
  const p2 = T.d("lieu") - 0.3, cri = T.mot("cri", "hurle"), minuit = T.mot("cri", "minuit");
  const silence = T.f("cri") + 0.02, rate = T.d("rate"), i1 = T.d("indice1") - 0.1, i2 = T.d("indice2") - 0.08, i3 = T.d("indice3") - 0.1;
  const top = T.d("top") - 0.12, cr = T.d("rebours"), terre = T.d("terre"), ajout = T.d("ajout") - 0.12, soir = T.d("soixante") - 0.12;
  const soix = T.mot("soixante", "soixante"), aveu = T.d("aveu") - 0.15, appel = T.d("appel") - 0.12;

  /* Plan 1 : le cadran */
  const compte = Math.min(60, Math.floor(entre(s, 0.1, bam - 0.12, 8, 60, E.lin)));
  const k1 = secousse(s, bam, 26, 0.5), choc1 = Math.max(0, 1 - (s - bam) / 0.18) * (s >= bam ? 1 : 0);
  const cy = 958, R = 250, posee = cy - R - 30 - 84;
  const by = s < bam ? entre(s, bam - 0.42, bam, -140, posee, E.entree) : posee - Math.abs(Math.sin(prog(s, bam, bam + 0.5) * Math.PI)) * 64;
  const file = prog(s, triche + 0.12, p2 + 0.3);
  const bx = entre(s, triche + 0.12, p2 + 0.35, L / 2, 1240, E.entree);
  const byf = by + E.entree(file) * 260;

  /* Hugo */
  const saut = s > cri && s < silence ? Math.abs(Math.sin((s - cri) * 7.2)) * 120 : 0;
  const pose = s < cri ? melangePose("repos", "regardeMontre", E.douce(prog(s, T.d("hugo") + 0.15, T.d("hugo") + 0.5)))
    : s < rate + 0.3 ? melangePose("regardeMontre", s < silence ? "victoire" : "fige", E.vive(prog(s, cri, cri + 0.18)))
    : melangePose("fige", "repos", E.douce(prog(s, rate + 0.35, rate + 1.1)));

  const montreTxt = s < minuit - 0.5 ? "23:59:58" : s < minuit + 0.02 ? "23:59:59" : "00:00:00";

  return (
    <>
      {/* 1. Soixante traits, et un de trop */}
      <Plan a={0} b={p2} sortie="gauche">
        <Fond hy={46} />
        <Scene camera={{ x: L / 2 + k1.x, y: 960 + k1.y }}>
          <circle cx={L / 2} cy={cy} r={R - 58} fill={C.nuit} />
          <Cadran x={L / 2} y={cy} r={R} allumes={compte} intrus={E.depasse(prog(s, bam - 0.02, bam + 0.16))} chute={s < bam ? 74 + Math.sin(s * 9) * 7 : 0} choc={choc1} />
          <text x={L / 2} y={cy + 78} textAnchor="middle" fontFamily="Bowlby" fontSize={s >= bam ? 226 * (1 + 0.35 * (1 - pop(s, bam, 0.4))) : 200} fill={s >= bam ? C.corail : C.creme}>{s >= bam ? 61 : compte}</text>
          <Boule x={bx} y={byf} r={84} peau="lisse" couleur={C.jaune} rot={(bx - L / 2) * 0.7} s={s} sol={undefined}
            humeur={s < bam ? "malin" : s < qui ? "rire" : "siffle"} regard={{ x: s > qui ? 0.95 : 0, y: s < bam ? 1 : s > qui ? -0.5 : 0 }}
            ecrase={s < bam ? -0.12 * prog(s, bam - 0.4, bam) : cles(s, [[bam, 0.32], [bam + 0.14, -0.08], [bam + 0.3, 0]])} />
        </Scene>
      </Plan>

      {/* 2. Londres, Hugo et sa montre */}
      <Plan a={p2} b={i1} entree="droite" sortie="gauche">
        <Fond couleur={C.feutre} halo="#1D544A" hy={30} />
        <Scene camera={s < cri - 0.02 ? { x: L / 2, y: 960 - 14 * prog(s, p2, T.d("hugo")), z: entre(s, p2, T.d("hugo") + 1, 1, 1.05, E.lin) } : { x: entre(s, cri, cri + 0.2, 540, 540, E.vive), y: entre(s, cri, cri + 0.2, 960, 1010, E.vive), z: entre(s, cri, cri + 0.22, 1, 1.1, E.vive) }}>
          <Etoiles n={36} bas={900} />
          <Londres s={s} />
          {s > cri && s < silence && [0.05, 0.4, 0.75].map((d, i) => <Feu key={i} a={cri + d} x={[230, 860, 520][i]} y={[560, 470, 380][i]} couleur={[C.corail, C.ciel, C.jaune][i]} r={150} />)}
          {s >= T.d("hugo") - 0.25 && (
            <Perso x={L / 2} y={1700 - saut + entre(s, T.d("hugo") - 0.25, T.d("hugo") + 0.12, 900, 0, E.depasse)} h={830} montre s={s}
              pose={pose} penche={s > cri && s < silence ? Math.sin((s - cri) * 14) * 4 : 0}
              mine={s < cri ? (s > minuit - 0.4 ? "surpris" : "fier") : s < silence ? "hurle" : s < rate + 0.3 ? "surpris" : "gene"}
              regard={s < cri ? { x: -0.7, y: 0.7 } : s > silence + 0.12 ? { x: Math.sin((s - silence) * 5) * 0.95, y: 0 } : { x: 0, y: -0.5 }}
              sueur={prog(s, silence + 0.25, silence + 1.4)} />
          )}
          <Confettis a={cri + 0.02} x={L / 2} y={980} n={110} force={2300} ouverture={2.3} gel={silence} chute={rate} />
          <Foule y={1560} n={6} taille={104} graine={5} tourne={s < rate + 0.9 ? E.lin(prog(s, silence + 0.1, silence + 0.6)) : 1} cible={L / 2} />
          {s < T.d("hugo") + 0.2 && (() => {
            const t = (s - p2 - 0.35) / 0.46, h = t - Math.floor(t), x = -140 + t * 262;
            return <Boule x={x} y={1392 - 4 * h * (1 - h) * 190} r={66} couleur={C.jaune} peau="lisse" rot={x} s={s} humeur="sourire" regard={{ x: 0.8, y: 0 }} ecrase={h < 0.14 ? 0.22 * (1 - h / 0.14) : -0.05} />;
          })()}
          {s > silence - 0.1 && (() => {
            const x = entre(s, silence - 0.05, i1 + 0.1, 1170, 250, E.lin);
            return <Boule x={x} y={1404 + Math.sin(s * 9) * 5} r={66} couleur={C.jaune} peau="lisse" rot={x * 0.8} s={s} humeur="siffle" regard={{ x: Math.sin(s * 3.2) * 0.9, y: -0.6 }} />;
          })()}
          <Neige n={34} vitesse={s > silence && s < rate ? 0.35 : 1} />
        </Scene>
        {s < T.d("hugo") - 0.05 && <GrosTexte txt="LONDRES" a={T.d("lieu")} b={T.d("hugo") - 0.3} y={618} taille={164} style="lettres" />}
        <GrosTexte txt="31.12.2016" a={T.mot("lieu", "31")} b={T.d("hugo") - 0.3} y={766} taille={118} couleur={C.jaune} />
        <GrosTexte txt={"BONNE\nANNÉE !"} a={T.mot("cri", "bonne")} b={silence + 0.25} y={470} taille={196} couleur={C.jaune} style="lettres" rot={-4} />
        <Tampon txt="RATÉ" a={rate} y={520} taille={178} />
        <Etiquette txt="+ 1 SECONDE" a={T.mot("rate", "seconde")} y={738} taille={66} fond={C.jaune} rot={3} />
      </Plan>

      {/* Gros plan sur la montre */}
      <Plan a={T.mot("hugo", "montre") - 0.05} b={cri - 0.05} entree="iris" duree={0.25}>
        <Fond couleur="#123A33" halo="#25675B" hy={44} />
        <Scene>
          <Rayons y={830} couleur="#1D5449" vitesse={s < minuit ? 14 : 60} />
          <GrandeMontre x={L / 2} y={830} txt={montreTxt} rot={-8 + Math.sin(s * 3) * 1.5} z={1.08 * (1 + 0.1 * Math.max(0, 1 - (s - minuit) / 0.2) * (s > minuit ? 1 : 0))} alerte={s > minuit} />
        </Scene>
      </Plan>

      {/* 3. Les trois suspects */}
      <Plan a={i1} b={i2} entree="droite" sortie="gauche" duree={0.3}>
        <Fond couleur="#123A33" halo="#25675B" />
        <Scene><GrandeMontre x={L / 2 - 20} y={800} txt="00:00:00" rot={-8} z={0.98} /></Scene>
        <Tampon txt="INNOCENTE" a={T.mot("indice1", "marche")} y={1075} taille={96} couleur={C.feutre3} />
        <Etiquette txt="SUSPECT 1" a={i1 + 0.12} y={300} taille={76} />
      </Plan>
      <Plan a={i2} b={i3} entree="droite" sortie="haut" duree={0.34}>
        <Fond couleur={C.feutre} halo="#1D544A" hy={34} />
        <Scene>
          <Etoiles n={30} bas={800} /><Immeubles y={1500} couleur="#143C35" graine={3} />
          <g transform="translate(540 1810) scale(1.72)"><Tour x={0} y={0} s={s} /></g>
        </Scene>
        <Tampon txt="INNOCENTE" a={T.mot("indice2", "officielle")} y={1075} taille={96} couleur={C.feutre3} rot={7} />
        <Etiquette txt="SUSPECT 2" a={i2 + 0.12} y={300} taille={76} />
      </Plan>
      <Plan a={i3} b={top} entree="bas" sortie="coupe" duree={0.34}>
        <Fond couleur={C.feutre} halo="#1D544A" hy={24} />
        <Scene>
          <Etoiles n={40} bas={1000} />
          <circle cx={L / 2} cy={2010} r={900} fill={C.jaune} /><path d="M1010 1240 Q1300 1560 1180 1960 L1400 1960 L1400 1240 Z" fill={C.encre} opacity={0.13} />
          {/* le visage dépasse du bas de l'image */}
          {[-1, 1].map((k) => (<g key={k} transform={`translate(${L / 2 + k * 205} ${1500 + entre(s, i3 + 0.55, i3 + 0.8, 170, 0, E.depasse)})`}>
            <ellipse rx={104} ry={122 * (s % 1.9 > 1.8 ? 0.1 : 1)} fill="#fff" /><circle cx={Math.sin((s - i3) * 4.4) * 34} cy={-44} r={52} fill={C.encre} />
            <rect x={-84} y={-190} width={168} height={30} rx={15} fill={C.encre} transform={`rotate(${k * 18})`} /></g>))}
          <path d={`M905 ${1210 + entre(s, i3 + 0.5, i3 + 1.7, 0, 110, E.entree)} q 46 72 0 92 q -46 -20 0 -92`} fill={C.ciel} opacity={prog(s, i3 + 0.5, i3 + 0.7)} />
          <Chaise x={L / 2} y={1118 + Math.sin(s * 22) * (s > T.mot("indice3", "assis") ? 3 : 0)} z={1.12} />
          <g transform={`translate(${L / 2} ${430 + Math.sin(s * 9) * 16})`} opacity={prog(s, T.mot("indice3", "assis") - 0.05, T.mot("indice3", "assis") + 0.08)}><path d="M-44 0 h88 v78 h58 L0 176 L-102 78 h58 Z" fill={C.corail} stroke={C.encre} strokeWidth={12} strokeLinejoin="round" /></g>
        </Scene>
        <Etiquette txt="SUSPECT 3" a={i3 + 0.16} y={300} taille={76} />
      </Plan>

      {/* 4. Compte à rebours : cinq points, six battements */}
      <Plan a={top} b={terre} entree="coupe">
        <Fond couleur={Math.floor(s - cr) % 2 === 0 || s < cr ? C.feutre : "#133A33"} halo={Math.floor(s - cr) % 2 === 0 || s < cr ? C.feutre2 : "#205A4F"} />
        <GrosTexte txt="QUI A TRICHÉ ?" a={top + 0.05} y={282} taille={100} style="lettres" max={860} contour={null} />
        <Scene>
          {s < cr - 0.3 && (() => {
            const p = E.douce(prog(s, top, top + 0.5)), q = prog(s, top + 0.42, cr - 0.3);
            return <Boule x={L / 2} y={entre(p, 0, 1, 2010, 1235, E.lin) - E.sortie(q) * 1290} r={entre(p, 0, 1, 900, 108, E.lin)} rot={0} peau="lisse" couleur={C.jaune} s={s} humeur={q > 0 ? "oh" : "coupable"} regard={{ x: 0, y: -0.9 }} ecrase={q > 0 ? -0.12 : 0.14 * prog(s, top + 0.34, top + 0.42)} />;
          })()}
          <Rebours a={cr} chiffres={[5, 4, 3, 2, 1, 1]} points={5} y={985} accent={C.jaune} peau="lisse"
            humeur={(i) => (["neutre", "neutre", "siffle", "coupable", "oh", "malin"] as const)[i]} regard={(i) => [{ x: 0, y: 0.6 }, { x: 0.5, y: 0.2 }, { x: 0.9, y: -0.2 }, { x: -0.8, y: 0 }, { x: 0, y: 0 }, { x: 0.95, y: 0 }][i]} />
        </Scene>
      </Plan>

      {/* 5. C'est la Terre */}
      <Plan a={terre} b={ajout} entree="coupe" sortie="gauche" duree={0.34}>
        <Fond couleur={C.nuit} halo={C.feutre2} hy={42} />
        <Scene camera={{ x: L / 2 + secousse(s, terre, 22).x, y: 960 + secousse(s, terre, 22).y }}>
          <Etoiles n={80} /><Rayons y={810} couleur="#14463D" opacite={1 - prog(s, T.d("traine") - 0.1, T.d("traine") + 0.3)} vitesse={26} />
          {s > T.d("traine") - 0.05 && (() => {
            const t0 = T.d("traine"), tour = entre(s, t0 + 0.1, T.mot("traine", "millièmes") + 0.1, -300, 0, E.douce), late = entre(s, t0 + 0.1, T.mot("traine", "seconde") + 0.1, -300, -17, E.douce);
            const pt = (a: number, r: number) => ({ x: L / 2 + Math.sin((a * Math.PI) / 180) * r, y: 810 - Math.cos((a * Math.PI) / 180) * r });
            const A = pt(tour, 372), B = pt(late, 372), ap = pop(s, t0, 0.4);
            return (<g opacity={ap}>
              <circle cx={L / 2} cy={810} r={372} fill="none" stroke={C.creme} strokeOpacity={0.28} strokeWidth={9} strokeDasharray="3 22" strokeLinecap="round" />
              <path d={`M${pt(late, 372).x} ${pt(late, 372).y} A372 372 0 0 1 ${pt(tour, 372).x} ${pt(tour, 372).y}`} fill="none" stroke={C.corail} strokeWidth={22} strokeLinecap="round" />
              <circle cx={A.x} cy={A.y} r={33} fill={C.creme} stroke={C.encre} strokeWidth={8} /><circle cx={B.x} cy={B.y} r={33} fill={C.corail} stroke={C.encre} strokeWidth={8} />
              <path d={`M${L / 2 + Math.sin((late * Math.PI) / 180) * 292} ${810 - Math.cos((late * Math.PI) / 180) * 292} L${B.x} ${B.y}`} stroke={C.corail} strokeWidth={12} strokeLinecap="round" />
            </g>);
          })()}
          {s < terre + 0.3 && <circle cx={L / 2} cy={810} r={entre(s, terre + 0.1, terre + 0.3, 200, 900, E.sortie)} fill="none" stroke={C.creme} strokeWidth={entre(s, terre + 0.1, terre + 0.3, 90, 0, E.lin)} />}
          <Boule x={L / 2} y={810} r={entre(s, terre, terre + 0.34, 108, 292, E.depasse)} couleur={C.jaune} peau={s < terre + 0.14 ? "lisse" : "terre"} rot={s < T.d("traine") ? entre(s, terre, T.d("traine"), -560, -20, E.sortie) : -20 + (s - T.d("traine")) * 13}
            humeur={s < terre + 0.35 ? "oh" : s < T.d("traine") + 0.1 ? "coupable" : "dort"} regard={{ x: 0, y: s < T.d("traine") ? 0.1 : 0.4 }} s={s} />
        </Scene>
        <GrosTexte txt="LA TERRE !" a={terre + 0.12} b={T.d("traine") - 0.05} y={360} taille={168} couleur={C.jaune} />
        <Tampon txt="COUPABLE" a={terre + 0.34} b={T.d("traine") + 0.12} y={1085} taille={104} />
        <Etiquette txt="HORLOGE" a={T.d("traine") + 0.35} x={760} y={360} taille={44} fond={C.creme} rot={4} />
        <Etiquette txt="TERRE" a={T.d("traine") + 0.5} x={318} y={372} taille={44} fond={C.corail} rot={-5} />
        <Etiquette txt="+ 0,002 s / JOUR" a={T.mot("traine", "millièmes")} y={250} taille={66} rot={-2} />
      </Plan>

      {/* 6. On rajoute un trait */}
      <Plan a={ajout} b={soir} entree="droite" sortie="haut" duree={0.34}>
        <Fond hy={46} />
        {(() => {
          const pousse = T.mot("ajout", "seconde"), kk = secousse(s, pousse, 20, 0.4), dedans = s >= pousse;
          return (<Scene camera={{ x: L / 2 + kk.x, y: 960 + kk.y }}>
            <circle cx={L / 2} cy={880} r={232} fill={C.nuit} />
            <Cadran x={L / 2} y={880} r={290} allumes={60} intrus={E.depasse(prog(s, pousse - 0.02, pousse + 0.16))} chute={dedans ? 0 : 78} choc={dedans ? Math.max(0, 1 - (s - pousse) / 0.18) : 0} />
            <text x={L / 2} y={880 + 62} textAnchor="middle" fontFamily="Bowlby" fontSize={172} fill={dedans ? C.corail : C.creme}>{dedans ? "+1 s" : "60 s"}</text>
            <Boule x={L / 2} y={dedans ? 480 - Math.abs(Math.sin(prog(s, pousse, pousse + 0.45) * Math.PI)) * 90 : entre(s, pousse - 0.42, pousse, -160, 480, E.entree)} r={92} peau="terre" rot={-20 + s * 14} s={s} humeur={dedans ? "rire" : "malin"} ecrase={dedans ? cles(s, [[pousse, 0.3], [pousse + 0.16, 0]]) : -0.08} />
          </Scene>);
        })()}
        <Etiquette txt="27 FOIS DEPUIS 1972" a={T.mot("ajout", "officielle") - 0.25} y={300} taille={62} fond={C.creme} rot={-2} />
      </Plan>

      {/* 7. 23:59:60 */}
      <Plan a={soir} b={aveu} entree="bas" sortie="zoom" duree={0.34}>
        <Fond couleur={s > soix ? "#143F37" : C.feutre} halo={s > soix ? "#2C7567" : "#1D544A"} hy={32} />
        {(() => {
          const k = secousse(s, soix, 30, 0.6), fete = s > soix + 0.75, txt = s < soix - 2.25 ? "23:59:57" : s < soix - 1.2 ? "23:59:58" : s < soix ? "23:59:59" : fete ? "00:00:00" : "23:59:60";
          return (<Scene camera={{ x: L / 2 + k.x, y: 960 + k.y - 60 * prog(s, soir, soix) * (s < soix ? 1 : 0), z: s < soix ? entre(s, soir + 0.3, soix, 1, 1.14, E.entree) : 1 }}>
            <Etoiles n={36} bas={900} />
            {fete && [0, 0.18, 0.36, 0.5].map((d, i) => <Feu key={i} a={soix + 0.78 + d} x={[210, 860, 420, 700][i]} y={[430, 380, 330, 520][i]} couleur={[C.corail, C.ciel, C.jaune, C.lilas][i]} r={190} />)}
            <Immeubles y={1290} couleur="#143C35" graine={3} /><Immeubles y={1420} couleur="#1A4A42" graine={8} fenetres="#D9A93A" dx={-30} />
            <g transform={`translate(${L / 2} 780) scale(${1 + 0.16 * (s > soix && !fete ? pop(s, soix, 0.35) : 0)}) rotate(${s > soix && !fete ? Math.sin(s * 40) * 0.8 : 0})`}>
              <rect x={-20} y={60} width={40} height={600} fill="#143C35" />
              <Afficheur txt={txt} x={0} y={0} h={158} accentDes={s > soix && !fete ? 6 : undefined} on={fete ? C.menthe : C.jaune} />
            </g>
            <Perso x={L / 2} y={1690} h={620} montre s={s} pose={fete ? melangePose("mainsTete", "victoire", E.douce(prog(s, soix + 1.0, soix + 1.3))) : melangePose("repos", "mainsTete", E.vive(prog(s, soix, soix + 0.25)))} mine={fete ? "content" : s > soix ? "surpris" : "doute"} regard={{ x: 0.7, y: -1 }} />
            <Foule y={1590} n={6} taille={100} graine={21} saute={fete ? 1 : 0} />
            {fete && <Confettis a={soix + 0.78} y={1300} n={90} graine={7} force={2300} ouverture={2.4} />}
          </Scene>);
        })()}
        <Tampon txt="60 ?!" a={soix + 0.08} b={soix + 0.72} y={480} taille={170} rot={-6} />
      </Plan>

      {/* 8. L'aveu : six battements */}
      <Plan a={aveu} b={appel} entree="coupe" sortie="haut" duree={0.3}>
        <Fond couleur={C.nuit} halo={C.feutre2} />
        <Scene>
          {[5, 4, 3, 2, 1, 1].map((n, i) => {
            const a = T.d("aveu") + 0.22 + i * 0.24, p = pop(s, a, 0.35), der = i === 5, x = L / 2 + ((i % 3) - 1) * 306, y = 610 + Math.floor(i / 3) * 330;
            const z = der && s > T.mot("aveu", "six") - 0.05 ? 1.2 + 0.05 * Math.sin(s * 16) : 1;
            return (<g key={i} transform={`translate(${x} ${y}) scale(${p * z})`}><circle r={132} fill={der && s > T.mot("aveu", "six") - 0.05 ? C.corail : C.feutre3} stroke={C.creme} strokeWidth={der ? 12 : 0} /><text textAnchor="middle" y={66} fontFamily="Bowlby" fontSize={184} fill={C.creme}>{n}</text></g>);
          })}
          <Boule x={entre(s, aveu, aveu + 0.6, -160, 826, E.sortie)} y={300 - Math.abs(Math.sin(prog(s, aveu, aveu + 0.6) * Math.PI * 2)) * 60} r={98} peau="lisse" couleur={C.jaune} rot={(s - aveu) * 260 * (s < aveu + 0.6 ? 1 : 0)} s={s} humeur={s > T.mot("aveu", "six") ? "rire" : "malin"} regard={{ x: -0.4, y: 0.8 }} />
        </Scene>
        <Etiquette txt="6 SECONDES" a={T.mot("aveu", "six")} x={410} y={312} taille={80} fond={C.corail} couleur={C.creme} rot={-4} />
      </Plan>

      {/* 9. Appel et signature */}
      <Plan a={appel} b={T.duree + 1} entree="bas" duree={0.3}>
        <Fond hy={40} />
        <GrosTexte txt={"POSE-LA À\nQUELQU'UN"} a={appel + 0.1} y={452} taille={158} style="lettres" couleur={C.jaune} />
        <Etiquette txt="JUSTE AVANT MINUIT" a={T.mot("appel", "avant") - 0.05} y={708} taille={62} fond={C.creme} rot={-2} />
        <Scene>
          <Logo a={appel + 0.35} boule={appel + 1.0} y={960} taille={126} couleur={C.jaune} humeur="clin" fuite={T.duree - 0.52} />
        </Scene>
      </Plan>

      <Surtitre lignes={["QUI", "A TRICHÉ ?"]} a={-1} b={5.3} y={226} taille={126} />
      <SousTitres y={1270} yParLigne={{ accroche: 1290, hugo: 1390, indice3: 1300, soixante: 1400, aveu: 1250 }} masquer={["lieu", "top", "appel"]} />
    </>
  );
}
