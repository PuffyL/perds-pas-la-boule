import React from "react";
import { E, Frappe, Karaoke, Plan2, borne, entre, pop, prog, useTemps } from "../../../../src/commun";
import { Basile, Canne, CinqSecondes, Delmas, Detail, Diapason, Empreinte, Facade, Fenetre, Gabriel, Hector, Ines, Irene, Loup, Mathilde, Metronome, Parc, ROLES, S6, Salon, Suspects, Vitrine } from "../../kit";

const Touches: React.FC<{ s: number; t: number }> = ({ s, t }) => (
  <g><rect x={-300} y={-200} width={1700} height={2400} fill="#1B1126" /><rect x={-300} y={1000} width={1700} height={60} fill={S6.bordeaux} />
    {Array.from({ length: 9 }).map((_, i) => { const e = i === 4 ? 26 * pop(s, t, 0.25) : 0; return <rect key={i} x={-90 + i * 140} y={1060 + e} width={134} height={620} rx={12} fill={i === 4 ? "#FFE3A3" : S6.creme} />; })}
    {[0, 1, 3, 4, 5, 7].map((i) => <rect key={i} x={6 + i * 140} y={1060} width={84} height={360} rx={8} fill={S6.encre} />)}</g>
);
/** Le téléphone qui sonne : l'écran s'allume, les traits vibrent. */
const Sonnerie: React.FC<{ s: number }> = ({ s }) => <g transform={`translate(${Math.sin(s * 70) * 5} 0) rotate(${Math.sin(s * 60) * 5})`}><rect x={-40} y={-120} width={80} height={140} rx={14} fill={S6.encre} /><rect x={-30} y={-106} width={60} height={104} rx={6} fill="#7FE0C2" />{[-1, 1].map((k) => [0, 1].map((j) => <path key={`${k}${j}`} d={`M${k * (62 + j * 28)} ${-92 - j * 14} Q${k * (80 + j * 34)} -56 ${k * (62 + j * 28)} ${-20 + j * 14}`} stroke="#7FE0C2" strokeWidth={11} fill="none" strokeLinecap="round" />))}</g>;
const LesSix: React.FC<{ s: number; vers?: number; parle?: number }> = ({ s, vers = 0 }) => {
  const r = { x: vers, y: 0 };
  return <g><Mathilde s={s} x={120} y={1330} z={0.86} moue="soupcon" regard={r} /><Loup s={s} x={540} y={1310} z={0.86} moue="peur" regard={r} /><Irene s={s} x={950} y={1330} z={0.86} moue="blase" regard={r} /><Hector s={s} x={320} y={1500} z={0.96} moue="colere" regard={r} /><Basile s={s} x={560} y={1540} z={0.96} moue="triste" regard={r} /><Delmas s={s} x={800} y={1500} z={0.94} moue="sourire" regard={r} md={[200, -320]} rd={90} objetD={<Canne />} /></g>;
};
/** La pièce du vol. Le rebord enneigé s'y voit toujours. */
const Piece: React.FC<{ s: number; lampe?: number; vol?: boolean; children?: React.ReactNode }> = ({ s, lampe = 1, vol = true, children }) => (
  <g><Salon s={s} mur="#4A2F6B" /><Fenetre x={350} y={1150} z={1.12} s={s} ouverte={vol ? 0.9 : 0} neige={46} rideau={vol ? "arrache" : "droit"} pas={vol} /><Vitrine x={850} y={1450} z={0.98} brisee={vol}>{!vol && <Metronome s={s} z={0.95} />}</Vitrine>{children}{lampe < 1 && <rect x={-900} y={-900} width={2900} height={3800} fill="#0D0720" opacity={(1 - lampe) * 0.72} />}</g>
);

export default () => {
  const { s, d, f, parle, mot, duree } = useTemps(), u = (l: string) => d(l) - 0.06, m = (l: string, x: string, n = 1) => mot(l, x, n) - 0.08;
  const G = parle("gabriel"), I = parle("ines"), Ho = parle("hector"), t0 = d("rebours"), t1 = u("r1"), fin = f("f1") + 0.12;
  const faux = m("accroche", "C'est"), pia = m("rappel", "J'accordais"), cher = m("rappel", "Maintenant"), gens = m("rappel", "faux"), met = m("i1", "Un"), eur = m("i1", "300"), vole = m("i1", "Volé"), coup = m("i1", "coupure");
  const loin = m("i2", "Il"), ecoute = m("g1", "Ne"), reg = m("g1", "Regarde"), six = m("toi", "Le"), dix = m("r1", "Dix"), marque = m("r2", "Et"), seuls = m("h2", "Ils"), fab = m("g2", "Le"), fuite = m("g2", "Pour"), cam = m("f1", "nous");
  return (
    <>
      <Plan2 a={0} b={faux} de={{ z: 1.02, x: 545 }} vers={{ z: 1.1, x: 540 }}><Piece s={s}><Gabriel s={s} x={800} y={1760} z={1.35} moue="malin" parle={G} regard={{ x: -0.8, y: 0 }} mg={[-290, -560]} gg="index" rg={184} /></Piece></Plan2>
      <Plan2 a={faux} b={u("rappel")} entree="frappe" chocs={[[mot("accroche", "faux"), 30]]} de={{ z: 1 }} vers={{ z: 1.08 }} dessus={<Frappe txt="C'EST FAUX." a={faux + 0.05} y={1420} taille={250} c={S6.laiton} />}><Salon s={s} mur="#7A2236" /><Gabriel s={s} x={540} y={2130} z={1.95} moue="malin" clin={s > faux + 0.5} parle={G} /></Plan2>

      <Plan2 a={u("rappel")} b={pia} entree="droite" de={{ z: 1 }} vers={{ z: 1.08 }}><Salon s={s} /><Gabriel s={s} x={540} y={1960} z={1.65} moue="sourire" parle={G} md={[190, -560]} rd={-80} objetD={<Diapason s={s} z={0.75} />} /></Plan2>
      <Plan2 a={pia} b={cher} entree="bas" de={{ z: 1 }} vers={{ z: 1.12 }}><Touches s={s} t={mot("rappel", "pianos")} /><Diapason x={540} y={880} z={1.9} rot={0} s={s} vibre={s > mot("rappel", "pianos") ? 1.6 : 0} /></Plan2>
      <Plan2 a={cher} b={gens} entree="gauche" de={{ z: 1.5, x: 330, y: 900 }} vers={{ z: 1.5, x: 760, y: 900 }} courbe={E.douce}><Salon s={s} sol={1360} /><LesSix s={s} vers={0.6} /></Plan2>
      <Plan2 a={gens} b={u("i1")} entree="frappe" de={{ z: 1 }} vers={{ z: 1.1 }}><Salon s={s} mur="#3A2459" /><Gabriel s={s} x={540} y={2250} z={2.15} moue="soupcon" parle={G} regard={{ x: Math.sin(s * 3), y: 0 }} /></Plan2>

      <Plan2 a={u("i1")} b={met} entree="haut" de={{ z: 0.92, y: 900 }} vers={{ z: 1, y: 930 }}><Facade s={s} combien={0} /></Plan2>
      <Plan2 a={met} b={eur} entree="frappe" de={{ z: 1.4, y: 860 }} vers={{ z: 1.55, y: 840 }}><Salon s={s} mur="#4A2F6B" /><Vitrine x={540} y={1360} z={1.4}><Metronome s={s} z={0.95} /></Vitrine></Plan2>
      <Plan2 a={eur} b={vole} entree="frappe" chocs={[[eur + 0.12, 22]]} de={{ z: 1.6, y: 860 }} vers={{ z: 1.72, y: 850 }} dessus={<Frappe txt="300 000 €" a={eur + 0.04} y={420} taille={250} c={S6.laiton} />}><Salon s={s} mur="#4A2F6B" /><Vitrine x={540} y={1360} z={1.4}><Metronome s={s} z={0.95} /></Vitrine></Plan2>
      <Plan2 a={vole} b={coup} de={{ z: 1 }} vers={{ z: 1.05 }} chocs={[[vole + 0.05, 18]]}><Piece s={s} lampe={0.05} vol={false} /></Plan2>
      <Plan2 a={coup} b={u("h1")} entree="frappe" chocs={[[coup + 0.05, 28]]} de={{ z: 1.12, x: 600 }} vers={{ z: 1.2, x: 620 }}><Piece s={s} lampe={0.3} /></Plan2>
      <Plan2 a={u("h1")} b={m("h1", "Rattrapez")} entree="frappe" de={{ z: 1 }} vers={{ z: 1.08 }}><Piece s={s}><Hector s={s} x={790} y={1640} z={1.25} moue="colere" parle={Ho} regard={{ x: -0.9, y: 0 }} mg={[-290, -560]} gg="index" rg={184} /></Piece></Plan2>
      <Plan2 a={m("h1", "Rattrapez")} b={u("i2")} entree="droite" chocs={[[d("h1") + 0.9, 20]]} de={{ z: 1.02 }} vers={{ z: 1.14 }}><Salon s={s} mur="#7A2236" /><Hector s={s} x={540} y={2130} z={1.95} moue="colere" parle={Ho} mg={[-240, -640]} md={[240, -640]} gg="paume" gd="paume" /></Plan2>
      <Plan2 a={u("i2")} b={loin} entree="haut" de={{ z: 1.1, y: 1060 }} vers={{ z: 1.45, y: 800 }} courbe={E.douce}><Parc combien={prog(s, u("i2") + 0.1, loin - 0.5)} /></Plan2>
      <Plan2 a={loin} b={u("g1")} entree="gauche" de={{ z: 1 }} vers={{ z: 1.06 }}><Salon s={s} /><Ines s={s} x={540} y={1980} z={1.75} moue="blase" parle={I} md={[225, -600]} gd="paume" rd={-50} /></Plan2>
      <Plan2 a={u("g1")} b={ecoute} entree="droite" de={{ z: 1 }} vers={{ z: 1.05 }}><Salon s={s} /><Ines s={s} x={250} y={1480} z={0.98} moue="choc" regard={{ x: 0.7, y: -0.2 }} md={[190, -520]} rd={-80} objetD={<Sonnerie s={s} />} /><Gabriel s={s} x={730} y={1860} z={1.5} moue="malin" parle={G} regard={{ x: 0.5, y: 0 }} /></Plan2>
      <Plan2 a={ecoute} b={reg} de={{ z: 1.12, x: 600 }} vers={{ z: 1.2, x: 620 }}><Salon s={s} /><Ines s={s} x={250} y={1480} z={0.98} moue="blase" regard={{ x: 0.7, y: -0.2 }} md={[190, -520]} rd={-80} objetD={<Sonnerie s={s} />} /><Gabriel s={s} x={730} y={1860} z={1.5} moue="malin" parle={G} mg={[-120, -470]} gg="index" rg={-100} /></Plan2>
      <Plan2 a={reg} b={u("d1")} entree="frappe" chocs={[[reg + 0.1, 24]]} de={{ z: 1.05 }} vers={{ z: 1.16 }}><Salon s={s} mur="#3A2459" /><Gabriel s={s} x={540} y={2330} z={2.3} moue="soupcon" parle={G} /></Plan2>

      <Plan2 a={u("d1")} b={u("d2")} entree="gauche" de={{ z: 1.05, x: 440 }} vers={{ z: 1.12, x: 430 }}><Piece s={s}><Detail s={s} a={d("d1") + 0.1} n={1} txt="ouverte" x={250} y={330} cx={350} cy={800} r={250} /></Piece></Plan2>
      <Plan2 a={u("d2")} b={u("d3")} entree="droite" de={{ z: 1.15, x: 740 }} vers={{ z: 1.24, x: 760 }}><Piece s={s}><Detail s={s} a={d("d2") + 0.1} n={2} txt="brisée" x={700} y={700} cx={850} cy={1080} r={200} /></Piece></Plan2>
      <Plan2 a={u("d3")} b={u("d4")} entree="gauche" de={{ z: 1.15, x: 500 }} vers={{ z: 1.24, x: 510 }}><Piece s={s}><Detail s={s} a={d("d3") + 0.1} n={3} txt="arraché" x={300} y={360} cx={690} cy={760} r={210} /></Piece></Plan2>
      <Plan2 a={u("d4")} b={u("d5")} entree="bas" de={{ z: 1, y: 960 }} vers={{ z: 1.08, y: 980 }}><Facade s={s} combien={prog(s, d("d4") + 0.1, f("d4") - 0.3)} /><Detail s={s} a={d("d4") + 0.15} n={4} txt="des pas" x={140} y={1010} cx={540} cy={1230} r={130} /></Plan2>
      <Plan2 a={u("d5")} b={u("toi")} entree="haut" de={{ z: 1.02, y: 960 }} vers={{ z: 1.16, y: 900 }}><Parc /><Detail s={s} a={d("d5") + 0.15} n={5} txt="le portail" x={180} y={430} cx={540} cy={690} r={180} /></Plan2>
      <Plan2 a={u("toi")} b={six} entree="frappe" de={{ z: 1 }} vers={{ z: 1.06 }}><Salon s={s} /><Gabriel s={s} x={540} y={2200} z={1.85} moue="sourire" parle={G} md={[250, -640]} gd="paume" rd={-80} />{[1, 2, 3, 4, 5].map((n) => <g key={n} transform={`translate(${n * 150 + 90} 270) scale(${pop(s, u("toi") + 0.1 + n * 0.1, 0.3)})`}><circle r={58} fill={S6.laiton} stroke={S6.encre} strokeWidth={12} /><text y={28} textAnchor="middle" fontFamily="Anton" fontSize={76} fill={S6.encre}>{n}</text></g>)}</Plan2>
      <Plan2 a={six} b={t0} entree="droite" de={{ z: 1.02 }} vers={{ z: 1 }}><Piece s={s} /></Plan2>
      <Plan2 a={t0} b={t1} de={{ z: 1 }} vers={{ z: 1.03 }} dessus={<CinqSecondes t={s - t0} indice="où a-t-il posé le pied ?" y={1335} />}><Piece s={s} /></Plan2>

      <Plan2 a={t1} b={dix} entree="frappe" eclair chocs={[[t1 + 0.1, 26]]} de={{ z: 1.7, x: 380, y: 1040 }} vers={{ z: 1.9, x: 370, y: 1060 }}><Piece s={s}><Detail s={s} a={d("r1") + 0.15} n={6} txt="le rebord" x={190} y={890} cx={350} cy={1125} r={130} /></Piece></Plan2>
      <Plan2 a={dix} b={u("r2")} entree="frappe" de={{ z: 1.02 }} vers={{ z: 1.1 }}><Rebord /><Regle p={pop(s, dix + 0.1, 0.4)} /></Plan2>
      <Plan2 a={u("r2")} b={marque} entree="gauche" de={{ z: 1 }} vers={{ z: 1.05 }}><Rebord creux={borne(prog(s, m("r2", "passer") + 0.1, m("r2", "passer") + 0.3))} /><g opacity={0.9} transform={`translate(560 ${entre(s, u("r2") + 0.2, m("r2", "passer") + 0.25, 380, 935, E.entree)})`}><path d="M-86 -900 H76 L70 -150 Q180 -120 214 -60 V0 H-100 Z" fill="#2B2550" stroke={S6.creme} strokeWidth={10} strokeDasharray="34 24" /></g></Plan2>
      <Plan2 a={marque} b={u("i3")} entree="frappe" chocs={[[mot("r2", "marque"), 18]]} de={{ z: 1.02 }} vers={{ z: 1.12 }} dessus={<Frappe txt="INTACTE" a={mot("r2", "marque") - 0.05} y={560} taille={260} c={S6.orange} />}><Rebord /></Plan2>
      <Plan2 a={u("i3")} b={u("h2")} entree="droite" de={{ z: 1 }} vers={{ z: 1.06 }}><Piece s={s}><Ines s={s} x={790} y={1760} z={1.4} moue="choc" parle={I} regard={{ x: -0.9, y: 0.1 }} /></Piece></Plan2>
      {/* les pas : une mise en scène, et elle se voit */}
      <Plan2 a={u("h2")} b={seuls} entree="frappe" chocs={[[d("h2") + 0.1, 22]]} de={{ z: 1.02 }} vers={{ z: 1.1 }}><Salon s={s} mur="#7A2236" /><Hector s={s} x={540} y={2060} z={1.85} moue="colere" parle={Ho} mg={[-240, -640]} md={[240, -640]} gg="paume" gd="paume" /></Plan2>
      <Plan2 a={seuls} b={u("g2")} entree="bas" de={{ z: 1, y: 960 }} vers={{ z: 1.1, y: 1060 }} dessus={<Frappe txt="ET LES PAS ?" a={seuls + 0.1} y={420} taille={220} c={S6.laiton} />}><Facade s={s} combien={prog(s, seuls, u("g2") - 0.5)} /></Plan2>
      <Plan2 a={u("g2")} b={fab} entree="droite" de={{ z: 1 }} vers={{ z: 1.06 }}><Salon s={s} mur="#3A2459" /><Gabriel s={s} x={540} y={2130} z={1.95} moue="malin" parle={G} md={[230, -640]} gd="index" rd={-80} /></Plan2>
      <Plan2 a={fab} b={fuite} entree="frappe" chocs={[[mot("g2", "exprès"), 30]]} de={{ z: 1 }} vers={{ z: 1.1 }} dessus={<Frappe txt="FAITS EXPRÈS" a={mot("g2", "exprès") - 0.05} y={420} taille={210} c={S6.orange} />}><Pose s={s} t={mot("g2", "exprès")} /></Plan2>
      <Plan2 a={fuite} b={u("g3")} entree="haut" de={{ z: 1.05, y: 940 }} vers={{ z: 1.16, y: 860 }} dessus={<Frappe txt="FAUSSE PISTE" a={mot("g2", "croire")} y={1120} taille={200} rot={-7} c="#fff" fond={S6.bordeaux} />}><Parc /></Plan2>
      <Plan2 a={u("g3")} b={u("i5")} entree="gauche" de={{ z: 1 }} vers={{ z: 1.12, x: 580 }}><Entree s={s} a={u("g3") + 0.3} b={m("g3", "bien") + 0.2} /></Plan2>
      <Plan2 a={u("i5")} b={u("g4")} entree="droite" de={{ z: 1 }} vers={{ z: 1.06 }}><Piece s={s}><Ines s={s} x={790} y={1760} z={1.4} moue="soupcon" parle={I} regard={{ x: -0.9, y: 0.1 }} mg={[-280, -560]} gg="index" rg={184} /></Piece></Plan2>
      <Plan2 a={u("g4")} b={u("i4")} entree="frappe" de={{ z: 1 }} vers={{ z: 1.1 }}><Salon s={s} mur="#3A2459" /><Gabriel s={s} x={540} y={2130} z={1.95} moue="malin" parle={G} clin={s > f("g4") - 0.5} /></Plan2>
      <Plan2 a={u("i4")} b={m("i4", "Gabriel")} entree="gauche" de={{ z: 1 }} vers={{ z: 1.06 }}><Salon s={s} sol={1360} /><LesSix s={s} vers={0.3} /><Suspects s={s} a={m("i4", "six")} y={330} /></Plan2>
      <Plan2 a={m("i4", "Gabriel")} b={u("f1")} entree="droite" de={{ z: 1 }} vers={{ z: 1.05 }}><Salon s={s} /><Ines s={s} x={540} y={2080} z={1.9} moue="soupcon" parle={I} /></Plan2>
      <Plan2 a={u("f1")} b={m("f1", "en")} entree="frappe" de={{ z: 1 }} vers={{ z: 1.08 }}><Salon s={s} lampe={0.7} mur="#3A2459" /><Gabriel s={s} x={540} y={2130} z={1.95} moue="soupcon" parle={G} regard={{ x: -0.8, y: 0 }} /></Plan2>
      <Plan2 a={m("f1", "en")} b={fin} entree="gauche" de={{ z: 1.02, y: 940 }} vers={{ z: 1.3, y: 860 }} courbe={E.douce}><Salon s={s} sol={1360} lampe={entre(s, cam, fin, 0.8, 0.35)} mur="#3A2459" /><LesSix s={s} vers={s < cam ? 0.7 : 0} /></Plan2>
      <Plan2 a={fin} b={duree + 1} entree="frappe" chocs={[[fin + 0.08, 24]]} de={{ z: 0.95 }} vers={{ z: 1.03 }} dessus={<><Frappe txt="À SUIVRE" a={fin + 0.05} y={430} taille={230} c={S6.encre} fond={S6.laiton} /><Frappe txt="SIX PERSONNES JURENT." a={fin + 0.35} y={1300} taille={130} rot={-2} c={S6.encre} fond={S6.creme} /><Frappe txt="L'UNE D'ELLES MENT." a={fin + 0.7} y={1470} taille={150} rot={2} c="#fff" fond={S6.bordeaux} /></>}><Facade s={s} /></Plan2>

      <Karaoke roles={ROLES} y={1420} taille={112} tais={[[faux, u("rappel")], [fin, duree + 1]]} />
    </>
  );
};

/** Une chaussure marque la neige, vue de côté : la trace est fabriquée. */
const Pose: React.FC<{ s: number; t: number }> = ({ s, t }) => {
  const h = s < t ? 300 * (1 - E.entree(prog(s, t - 0.45, t))) : 260 * E.sortie(prog(s, t + 0.35, t + 0.8)), k = prog(s, t - 0.05, t + 0.06), r = 540;
  return (
    <g><rect x={-300} y={-300} width={1700} height={2600} fill="#3C52A0" /><path d="M-300 900 Q300 850 700 890 T1400 870 V1400 H-300 Z" fill="#8FA5DC" />
      <rect x={-300} y={1130} width={1700} height={1300} fill="#B9C6EA" /><path d={`M-300 1130 H120 M960 1130 H1400`} stroke="#fff" strokeWidth={2} />
      <path d={`M-300 1120 H${r - 260} Q${r - 220} 1120 ${r - 214} ${1120 + 110 * k} H${r + 214} Q${r + 220} 1120 ${r + 260} 1120 H1400 V2300 H-300 Z`} fill={S6.neige} />
      <g transform={`translate(${r} ${1230 - h - (1 - k) * 110})`}><path d="M-200 -1700 H20 L30 -190 Q190 -170 214 -70 V-34 H-214 V-190 Z" fill="#2B2550" /><path d="M-214 -36 H214 V0 H-214 Z" fill={S6.encre} /><path d="M30 -190 Q190 -170 214 -70 V-34 H20 Z" fill="#17101F" /></g>
      {k > 0 && s < t + 0.5 && [-1, 1].map((c) => [0, 1, 2].map((i) => { const q = prog(s, t, t + 0.5); return <circle key={`${c}${i}`} cx={r + c * (240 + (60 + i * 50) * q)} cy={1110 - (120 + i * 60) * q + 200 * q * q} r={16 - i * 3} fill="#fff" />; }))}</g>
  );
};
/** Une silhouette sans visage rentre par une porte et la referme. */
const Entree: React.FC<{ s: number; a: number; b: number }> = ({ s, a, b }) => {
  const p = E.douce(prog(s, a, b)), o = 1 - E.douce(prog(s, b, b + 0.4)), x = 540 + 330 * p, y = 1470 + 70 * p, z = 0.86 + 0.24 * p, pas = Math.sin(s * 11) * 26 * (p < 1 ? 1 : 0);
  return (
    <g><Salon s={s} /><rect x={270} y={560} width={540} height={870} fill="#D9CFE6" /><rect x={306} y={596} width={468} height={834} fill="#16224E" /><path d="M306 1180 Q520 1130 774 1190 V1430 H306 Z" fill="#8FA5DC" />{Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={330 + ((i * 97) % 420)} cy={640 + ((i * 131) % 420)} r={4} fill="#fff" />)}
      <path d={`M306 596 L${306 + 468 * (1 - o * 0.86)} ${596 - 46 * o} V${1430 + 60 * o} L306 1430 Z`} fill={S6.bois} stroke={S6.encre} strokeWidth={8} /><circle cx={306 + 468 * (1 - o * 0.86) - 34 * (1 - o * 0.6)} cy={1030} r={17} fill={S6.laiton} />
      <g transform={`translate(${x} ${y}) scale(${z})`} fill={S6.encre}><path d={`M-46 -330 L${-60 + pas} 0 H${-6 + pas} L0 -300 L${10 - pas} 0 H${66 - pas} L50 -330 Z`} /><path d="M-130 -300 Q-150 -640 0 -650 Q150 -640 130 -300 Z" /><circle cy={-740} r={96} /></g></g>
  );
};

/** Le rebord en gros plan. `creux` : la marque qu'un pied y laisserait, de 0 à 1. */
const Rebord: React.FC<{ creux?: number }> = ({ creux = 0 }) => (
  <g><rect x={-300} y={-300} width={1700} height={2600} fill="#16224E" /><path d="M-300 640 Q200 560 640 640 T1400 610 V1000 H-300 Z" fill="#8FA5DC" />{[0, 1, 2, 3, 4].map((i) => <Empreinte key={i} x={540 + (i % 2 ? 1 : -1) * (30 - i * 5)} y={860 - i * 56} z={0.42 - i * 0.07} />)}
    <rect x={-300} y={952} width={1700} height={150} fill="#B9C6EA" /><rect x={-300} y={1100} width={1700} height={90} fill="#EFE8F6" /><rect x={-300} y={1190} width={1700} height={1200} fill="#4A2F6B" /><rect x={-300} y={1190} width={1700} height={26} fill="#000" opacity={0.25} />
    <path d={`M-300 1104 V930 Q60 912 ${440 - 20 * creux} 930 Q${470} ${930 + 130 * creux} 560 ${930 + 130 * creux} T${690 + 20 * creux} 930 Q900 916 1400 934 V1104 Z`} fill="#fff" /><path d="M-300 1100 H1400" stroke="#B9C6EA" strokeWidth={12} /></g>
);
const Regle: React.FC<{ p: number }> = ({ p }) => <g transform={`translate(840 1100) scale(1 ${borne(p, 0, 1.15)})`}><rect x={-46} y={-330} width={92} height={330} rx={10} fill={S6.laiton} />{Array.from({ length: 19 }).map((_, i) => <path key={i} d={`M-46 ${-17 * i - 8} H${i % 5 ? -20 : 4}`} stroke={S6.encre} strokeWidth={6} />)}<path d="M-60 -170 H-150" stroke={S6.orange} strokeWidth={14} strokeLinecap="round" /><g transform="translate(-300 -170)"><rect x={-130} y={-62} width={280} height={112} rx={56} fill={S6.encre} /><text x={10} y={22} textAnchor="middle" fontFamily="Anton" fontSize={76} fill={S6.orange}>10 cm</text></g></g>;
