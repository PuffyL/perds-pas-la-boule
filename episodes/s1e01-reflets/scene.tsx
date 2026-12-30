import React from "react";
import {
  Boule, C, Coche, E, Etiquette, Fond, GrosTexte, L, POSES, Perso, Plan, Rayons, Scene, SousTitres, Surtitre,
  alea, borne, cles, entre, melange, pop, prog, secousse, useTemps,
} from "../../src/kit";
import {
  Bandeau, Bigoudis, Boutique, COULEURS, Cadran, Carton, Ciel, Contour, Decor, DemiBarbe, Explosion, Flaque, HUGO, Horloger, Immeuble, Jauge, Lampadaire,
  Lune, Moumoute, Palmiers, Pluie, RougePartout, SOL, Sol, Tour, V, Voiture,
} from "../../src/serie";

/* ---------- La place, le soir : quatre passants très mal coiffés ---------- */
const Passants: React.FC<{ s: number; bond?: number }> = ({ s, bond = 1e9 }) => {
  const r = (i: number) => { const t = s - bond - i * 0.09, k = t > 0 && t < 1.2 ? Math.exp(-t * 4.6) * Math.sin(t * 24) : 0; return `scale(${1 - 0.1 * k} ${1 + 0.34 * k})`; };
  const p = (x: number, dy: number, h: number, props: Partial<React.ComponentProps<typeof Perso>>) => (
    <Perso x={x} y={1128 + dy} h={h} s={s + x} ombre={false} penche={Math.sin(s * 2.1 + x) * 1.7} {...props} />
  );
  return (
    <Contour e={7}>
      {p(186, 0, 588, { tenue: { manteau: "#3E86B8", echarpe: C.creme, bonnet: null, coiffure: "chauve" }, derriere: <g transform={r(0)}><Explosion c="#5A321E" g={3} r={150} /></g>, mine: "content", regard: { x: 0.7, y: 0 } })}
      {p(566, -4, 610, { tenue: { peau: "#C98C62", manteau: "#8E6BC4", echarpe: C.jaune, bonnet: null, coiffure: "long", cheveux: "#2C1A14" }, tete: <><g transform={r(1)}><Bigoudis /></g><RougePartout /></>, mine: "fier", regard: { x: -0.5, y: 0 } })}
      {p(766, 8, 566, { tenue: { manteau: "#D8A13A", echarpe: C.corail, bonnet: null, coiffure: "chauve" }, tete: <g transform={r(2)}><Moumoute s={s} /></g>, mine: "neutre", regard: { x: -0.8, y: 0.1 } })}
      {p(952, -2 - Math.abs(Math.sin(s * 5.2)) * 26, 520, { tenue: { peau: "#F6C7A0", manteau: "#3FA98A", echarpe: C.creme, bonnet: null, coiffure: "chauve", lunettes: true }, tete: <g transform={r(3)}><Palmiers s={s} c="#C4512D" /></g>, mine: "content", regard: { x: -0.5, y: 0 } })}
    </Contour>
  );
};
const AXE = 1128, ECRAS = 0.28, LUNE: [number, number] = [860, 512];
/** Ce qui se reflète dans la flaque de la place. */
const Envers: React.FC<{ s: number; gens?: boolean }> = ({ s, gens = true }) => (
  <g transform={`translate(0 ${AXE}) scale(1 ${-ECRAS}) translate(0 ${-AXE})`}><Decor s={s} reflets={1} simple tour={384} zTour={0.86} lune={LUNE} />{gens && <Passants s={s} />}</g>
);
const Place: React.FC<{ s: number; reflets?: number; gens?: boolean; boule?: Partial<React.ComponentProps<typeof Boule>>; ronds?: number; sansBoule?: boolean; bond?: number }> = ({ s, reflets = 0, gens = true, boule = {}, ronds = 1, sansBoule, bond }) => (
  <g>
    <Decor s={s} reflets={reflets} tour={384} zTour={0.86} lune={LUNE} /><Sol />
    <Lampadaire x={296} y={SOL + 40} h={300} z={0.9} /><Lampadaire x={668} y={SOL + 36} h={300} z={0.86} />
    <Flaque x={604} y={1262} z={0.98} s={s} reflets={reflets} ronds={ronds}><Envers s={s} gens={gens} /></Flaque>
    {gens && <Passants s={s} bond={bond} />}
    {!sansBoule && <><ellipse cx={boule.x ?? 158} cy={(boule.y ?? 1266) + (boule.r ?? 102) + 2} rx={(boule.r ?? 102) * 0.95} ry={15} fill={C.encre} opacity={0.45} />
      <Contour e={7}><Boule x={158} y={1266} r={102} peau="lisse" couleur={C.jaune} s={s} eclat={reflets} humeur="malin" regard={{ x: 0.6, y: -0.6 }} {...boule} /></Contour></>}
  </g>
);

/* ---------- La salle de bains de Hugo : il se rase devant un miroir qui ne montre rien ---------- */
const Hugo: React.FC<Partial<React.ComponentProps<typeof Perso>> & { x: number; y: number; barbe?: boolean; sens?: 1 | -1 }> = ({ barbe = true, sens = 1, ...p }) => (
  <Perso ombre={false} {...p} tenue={{ ...HUGO, ...p.tenue }} tete={barbe ? <DemiBarbe sens={sens} /> : p.tete} />
);
const Rasoir = <g transform="rotate(-24)"><rect x={-11} y={-128} width={22} height={150} rx={11} fill={C.menthe} /><rect x={-42} y={-156} width={84} height={34} rx={9} fill={C.creme} /><rect x={-38} y={-164} width={76} height={11} rx={4} fill="#9DB2B8" /></g>;
const SalleDeBain: React.FC<{ s: number; reflets?: number; parle?: number; cri?: number }> = ({ s, reflets = 0, parle = 0, cri = 0 }) => {
  const k = cri > 0 ? { x: Math.sin(s * 62) * 7 * cri, y: 0 } : { x: 0, y: 0 };
  const bras = cri > 0.2 ? POSES.mainsTete : { g: { epaule: 12, coude: 8 }, d: { epaule: 34 + Math.sin(s * 5) * 3, coude: 160 + Math.sin(s * 5) * 5 } };
  const mine = cri > 0.2 ? "hurle" : "content";
  return (
    <g>
      <rect x={-200} y={-200} width={1500} height={2400} fill="#1F645C" />
      <defs><pattern id="carreaux" width="120" height="120" patternUnits="userSpaceOnUse"><path d="M0 0 H120 M0 0 V120" stroke="#2F7D72" strokeWidth="6" /></pattern></defs>
      <rect x={-200} y={-200} width={1500} height={2400} fill="url(#carreaux)" />
      <rect x={-200} y={1330} width={1500} height={900} fill="#174B47" /><rect x={-200} y={1318} width={1500} height={24} fill="#3E9585" />
      {/* miroir */}
      <g transform="translate(286 848)">
        <rect x={-226} y={-330} width={452} height={660} rx={70} fill={C.encre} /><rect x={-216} y={-320} width={432} height={640} rx={62} fill="#D9A93A" /><rect x={-190} y={-294} width={380} height={588} rx={44} fill={C.encre} />
        <clipPath id="glace"><rect x={-182} y={-286} width={364} height={572} rx={38} /></clipPath>
        <g clipPath="url(#glace)">
          <rect x={-190} y={-300} width={380} height={600} fill="#2B6C67" />
          {reflets > 0 && (<g opacity={reflets}>
            <rect x={-190} y={-300} width={380} height={600} fill="#8FD0C4" /><rect x={-190} y={-300} width={380} height={600} fill="url(#carreaux)" opacity={0.5} />
            <g transform={`translate(${k.x} 0) scale(-1 1)`}><Hugo x={0} y={900} h={1060} s={s} mine={mine} pose={bras} parle={cri > 0.2 ? 0 : parle} regard={{ x: -0.9, y: 0 }} sens={1} /></g>
            <path d="M-150 250 L-10 -270 M-96 270 L56 -280" stroke="#fff" strokeWidth={26} opacity={0.4} strokeLinecap="round" /><path d="M-40 280 L104 -240" stroke="#fff" strokeWidth={10} opacity={0.4} strokeLinecap="round" />
          </g>)}
        </g>
        {[-210, -70, 70, 210].map((y) => [-1, 1].map((c) => <circle key={`${y}${c}`} cx={c * 204} cy={y} r={15} fill="#FFF1B8" />))}
      </g>
      {/* lavabo */}
      <path d="M60 1236 H512 Q506 1390 286 1396 Q66 1390 60 1236 Z" fill={C.creme} stroke={C.encre} strokeWidth={8} /><rect x={36} y={1212} width={500} height={38} rx={19} fill="#fff" stroke={C.encre} strokeWidth={8} /><path d="M286 1212 v-54 q0 -26 34 -26 v26" fill="none" stroke="#9DB2B8" strokeWidth={24} strokeLinecap="round" />
      <Contour e={8}><g transform={`translate(${k.x} ${k.y})`}><Hugo x={752} y={1985} h={1400} s={s} mine={mine} pose={bras} parle={cri > 0.2 ? 0 : parle} regard={{ x: cri > 0.2 || parle < 0.07 ? -0.9 : 0, y: 0 }} tient={cri > 0.2 ? undefined : Rasoir} penche={cri > 0.2 ? 0 : -2} /></g></Contour>
    </g>
  );
};

/* ---------- Le lampadaire et ses voitures ---------- */
const Conducteur: React.FC<{ parle: number }> = ({ parle }) => (
  <g transform="translate(0 -4)"><circle r={38} fill="#F0B58A" stroke={C.encre} strokeWidth={6} /><path d="M-40 -6 Q-42 -48 0 -50 Q42 -48 40 -6 Q18 -26 -40 -6 Z" fill="#2C1A14" /><circle cx={-13} cy={-1} r={5} fill={C.encre} /><circle cx={13} cy={-1} r={5} fill={C.encre} /><path d="M-22 -14 l14 -4 M22 -14 l-14 -4" stroke={C.encre} strokeWidth={5} strokeLinecap="round" />
    <ellipse cy={17} rx={10} ry={3 + 11 * parle} fill={C.encre} /></g>
);
const Crash: React.FC<{ s: number; boum?: number; parle?: number }> = ({ s, boum = 1e9, parle = 0 }) => {
  const t = s - boum, choc = t >= 0 ? Math.exp(-t * 7) * Math.sin(t * 46) : 0;
  const x = t < 0 ? entre(s, boum - 1.15, boum, 1420, 742, E.entree) : 742 + 26 * E.sortie(borne(t / 0.3));
  const tas: [number, number, number, 1 | -1, string, number][] = [[268, 1138, 0, 1, C.ciel, 1], [330, 986, -11, 1, C.lilas, 0.96], [196, 962, 13, 1, "#E9DDBF", 0.92], [300, 838, 9, -1, C.menthe, 0.9], [372, 720, -17, 1, "#F48BA8", 0.8]];
  return (
    <g>
      <Ciel />
      <Immeuble x={-60} w={230} h={520} c={V.loin} g={2} toit="cheminee" /><Immeuble x={200} w={200} h={380} c={V.loin} g={4} toit="pointe" /><Immeuble x={690} w={210} h={300} c={V.mur[2]} g={9} rez /><Immeuble x={912} w={230} h={470} c={V.mur[0]} g={6} toit="cheminee" />
      <Boutique x={708} w={176} nom="GARAGE" couleur={C.corail} /><Sol />
      <Lampadaire x={540} y={1132} h={560} z={1.12} plie={-46 + choc * 60} allume={Math.sin(s * 37) * Math.sin(s * 13) > -0.25 ? 1 : 0.15} />
      <Contour e={6}>
        {tas.map(([a, b, r, d, c, z], i) => <Voiture key={i} x={a - choc * (14 + i * 9)} y={b - Math.abs(choc) * (6 + i * 9)} rot={r + choc * (3 + i * 2)} sens={d} couleur={c} z={z * 1.04} froisse={1} />)}
        <g transform={`translate(${512 + choc * 50} ${560 - Math.abs(choc) * 26}) rotate(${-21 + Math.sin(s * 2.4) * 5 + choc * 14})`}><Voiture x={0} y={0} z={0.62} couleur={C.jaune} froisse={0.6} /></g>
        <Voiture x={x} y={1138} sens={-1} couleur={C.corail} z={1.1} froisse={t >= 0 ? 1 : 0} recule roule={(1420 - x) * -1.3} conducteur={<Conducteur parle={parle} />} />
      </Contour>
      {t >= 0 && t < 0.5 && Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * 6.28, r0 = 40 + 260 * E.sortie(borne(t / 0.4)); return <path key={i} d={`M${548 + Math.cos(a) * r0 * 0.7} ${1050 + Math.sin(a) * r0 * 0.7} L${548 + Math.cos(a) * r0} ${1050 + Math.sin(a) * r0}`} stroke={i % 2 ? C.jaune : C.creme} strokeWidth={13} strokeLinecap="round" opacity={1 - t / 0.5} />; })}
      {t >= 0 && [0, 1, 2].map((i) => <circle key={i} cx={640 + i * 40} cy={990 - ((s * 90 + i * 60) % 190)} r={20 + ((s * 26 + i * 12) % 36)} fill={C.creme} opacity={0.22} />)}
    </g>
  );
};

/* ---------- Objets ---------- */
const Parapluie: React.FC<{ c?: string }> = ({ c = C.jaune }) => (
  <g transform="rotate(-23)"><path d="M0 34 V-300" stroke={C.bois} strokeWidth={14} strokeLinecap="round" /><path d="M0 34 q0 30 -26 30 q-20 0 -20 -18" fill="none" stroke={C.bois} strokeWidth={14} strokeLinecap="round" />
    <path d="M-236 -262 Q-216 -452 0 -462 Q216 -452 236 -262 Q197 -296 158 -262 Q118 -296 79 -262 Q40 -296 0 -262 Q-40 -296 -79 -262 Q-118 -296 -158 -262 Q-197 -296 -236 -262 Z" fill={c} /><path d="M0 -462 Q-86 -400 -79 -262 Q-40 -296 0 -262 Q40 -296 79 -262 Q86 -400 0 -462 Z" fill={C.encre} opacity={0.16} /><path d="M0 -462 V-486" stroke={C.bois} strokeWidth={12} strokeLinecap="round" /></g>
);
/** La seconde de trop : un petit trait corail qui file. */
const Seconde: React.FC<{ x: number; y: number; rot?: number; z?: number }> = ({ x, y, rot = 0, z = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`}><rect x={-34} y={-86} width={68} height={172} rx={34} fill={C.corail} opacity={0.22} /><rect x={-19} y={-68} width={38} height={136} rx={19} fill={C.corail} stroke={C.encre} strokeWidth={8} /></g>
);
const Peigne: React.FC = () => (
  <g><rect x={-190} y={-66} width={380} height={62} rx={28} fill={C.ciel} />{Array.from({ length: 13 }).map((_, i) => <rect key={i} x={-176 + i * 28} y={-20} width={15} height={i === 0 || i === 12 ? 96 : 84} rx={7} fill={C.ciel} />)}<rect x={-170} y={-54} width={340} height={12} rx={6} fill={C.encre} opacity={0.14} /></g>
);
const MiroirMain: React.FC = () => (
  <g><rect x={-24} y={118} width={48} height={190} rx={24} fill="#D9A93A" /><circle r={150} fill="#D9A93A" /><circle r={120} fill="#2B6C67" /></g>
);

/** Une vignette du compte à rebours : un morceau de scène dans un cadre. */
const Vignette: React.FC<{ p: number; rot: number; vue: string; children: React.ReactNode }> = ({ p, rot, vue, children }) => (
  <g transform={`translate(${L / 2} 800) rotate(${rot + (1 - p) * 14}) scale(${0.72 + 0.28 * p})`}>
    <rect x={-366} y={-306} width={732} height={612} rx={44} fill={C.creme} /><svg x={-342} y={-282} width={684} height={564} viewBox={vue} preserveAspectRatio="xMidYMid slice">{children}</svg>
  </g>
);

/* ---------- Dans la flaque : ce que voit la boule quand elle se penche ---------- */
const Eau: React.FC<{ s: number; children: React.ReactNode }> = ({ s, children }) => (
  <g>
    <defs>
      <filter id="onde" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency={`0.005 ${(0.021 + 0.0016 * Math.sin(s * 1.3)).toFixed(5)}`} numOctaves={1} seed={6} result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale={26} xChannelSelector="R" yChannelSelector="G" /></filter>
    </defs>
    <g filter="url(#onde)">{children}<rect x={-300} y={-300} width={1700} height={2600} fill="#0C3A42" opacity={0.2} />
      {[0, 1, 2].map((i) => { const p = (s * 0.42 + i / 3) % 1; return <ellipse key={i} cx={540} cy={1330} rx={760 * p} ry={330 * p} fill="none" stroke="#BDEBE6" strokeWidth={12 * (1 - p)} opacity={0.42 * (1 - p)} />; })}
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={90 + alea(3, i) * 700 + Math.sin(s * 1.1 + i * 2) * 40} y={520 + i * 158} width={190 - i * 18} height={9} rx={4.5} fill="#fff" opacity={0.2} />)}
    </g>
    <g opacity={0}><Sol y={5000} /></g>
    {/* le bord de la flaque, tout autour */}
    <path fillRule="evenodd" d="M-300 -300 H1400 V2300 H-300 Z M540 196 C820 176 1046 300 1052 640 C1060 900 1064 1180 1000 1390 C930 1590 760 1640 540 1634 C300 1640 120 1590 66 1390 C10 1180 14 900 28 640 C40 300 270 180 540 196 Z" fill="#123B37" />
    <path fillRule="evenodd" d="M-300 -300 H1400 V2300 H-300 Z M540 196 C820 176 1046 300 1052 640 C1060 900 1064 1180 1000 1390 C930 1590 760 1640 540 1634 C300 1640 120 1590 66 1390 C10 1180 14 900 28 640 C40 300 270 180 540 196 Z" fill="url(#paves)" />
    <path d="M540 196 C820 176 1046 300 1052 640 C1060 900 1064 1180 1000 1390 C930 1590 760 1640 540 1634 C300 1640 120 1590 66 1390 C10 1180 14 900 28 640 C40 300 270 180 540 196 Z" fill="none" stroke={V.bord} strokeWidth={16} />
  </g>
);

/* ---------- Épisode ---------- */
export default function Reflets() {
  const T = useTemps(), { s } = T, voix = T.parle("boule");
  const r1 = T.d("regle1") - 0.22, r2 = T.d("regle2") - 0.14, moi = T.d("moi") - 0.06, r3 = T.d("regle3") - 0.12, j = T.d("jauge") - 0.14;
  const i1 = T.d("indice1") - 0.14, i2 = T.d("indice2") - 0.14, i3 = T.d("indice3") - 0.14, pi = T.d("piste") - 0.16, top = T.d("top") - 0.1, cr = T.d("rebours"), rep = T.d("reponse");
  const h3 = T.d("h3") - 0.12, pr = T.d("preuve") - 0.12, s1 = T.d("suite1") - 0.16, eau = T.mot("suite1", "regardée") - 0.05, s2 = T.d("suite2"), s3 = T.d("suite3") - 0.1, s4 = T.d("suite4") - 0.1, vx = T.f("voix") + 0.3;
  const trop = T.mot("regle1", "seconde"), emporte = T.mot("regle2", "emporte"), oublie = T.mot("regle2", "oublie"), nom = T.mot("regle3", "nom"), revient = T.mot("regle3", "revient");
  const soix = T.mot("jauge", "60"), arrete = T.mot("jauge", "arrête"), boum = T.mot("indice2", "lampadaire") + 0.12, flaque = T.d("flaque");

  return (
    <>
      {/* 1. La ville mal coiffée. La flaque est déjà vide. */}
      <Plan a={0} b={r1} sortie="haut" duree={0.3}>
        <Scene camera={{ x: 540 + entre(s, 0, r1, 0, 10, E.lin), y: 960 + entre(s, 0, r1, 0, 22, E.lin), z: entre(s, 0, r1, 1.0, 1.06, E.lin) }}>
          <Place s={s} bond={T.mot("accroche", "mal")} boule={{ parle: voix, humeur: s < T.d("question") ? "malin" : "neutre", regard: s < 0.9 ? { x: 0.7, y: -0.6 } : { x: 0.1, y: 0 } }} />
        </Scene>
        <Etiquette txt="ÉPISODE 1" a={T.f("accroche") + 0.12} y={1424} taille={70} rot={-2} />
      </Plan>

      {/* 2. La Grande Horloge lâche une seconde de trop */}
      <Plan a={r1} b={r2} entree="bas" sortie="coupe" duree={0.3}>
        {(() => {
          const sec = s < trop - 0.62 ? 58 : s < trop - 0.02 ? 59 : 60, k = secousse(s, trop, 24, 0.5), part = T.f("regle1") - 0.34, q = E.entree(prog(s, part, r2 + 0.02));
          return (<Scene camera={{ x: 540 + k.x, y: 960 + k.y, z: 1 + 0.03 * prog(s, r1, r2) }}>
            <Ciel /><rect x={-200} y={-200} width={1500} height={2400} fill={V.cielHaut} opacity={0.25} /><Rayons y={880} couleur="#15484C" vitesse={6} />
            <path d="M-10 520 L540 150 L1090 520 Z" fill="#B5432F" /><path d="M540 150 L1090 520 L700 520 Z" fill={C.encre} opacity={0.18} />
            <rect x={66} y={512} width={948} height={1500} fill={V.pierre} /><rect x={890} y={512} width={124} height={1500} fill={C.encre} opacity={0.12} />
            <rect x={26} y={494} width={1028} height={44} rx={12} fill={V.pierre2} /><rect x={26} y={1262} width={1028} height={48} rx={14} fill={V.pierre2} />
            {[[110, 600, 90], [860, 640, 110], [120, 1130, 110], [850, 1160, 90], [130, 1400, 120], [820, 1480, 130], [300, 1560, 110], [600, 1390, 100]].map(([x, y, w], i) => <rect key={i} x={x} y={y} width={w} height={34} rx={10} fill={V.pierre2} opacity={0.55} />)}
            <Cadran x={540} y={900} r={300} h={11} m={59} sec={sec + (s < trop ? 0 : 0.3 * Math.sin((s - trop) * 60) * Math.exp(-(s - trop) * 9))} />
            {s >= trop && <Seconde x={540 + q * 210} y={900 - 344 + q * 1500 - 26 * Math.exp(-(s - trop) * 6)} rot={q * 190 + Math.sin(s * 30) * 6 * (1 - q)} z={pop(s, trop, 0.35) * (1 + 0.35 * q)} />}
          </Scene>);
        })()}
        <Etiquette txt="+ 1 SECONDE" a={trop + 0.08} x={792} y={596} taille={60} fond={C.corail} couleur={C.creme} rot={7} />
      </Plan>

      {/* 3. Elle emporte une chose, et personne ne s'en rend compte */}
      <Plan a={r2} b={moi} entree="coupe">
        {(() => {
          const a = r2, pris = emporte + 0.42, tour = prog(s, a + 0.12, pris), an = tour * 9, sx = 640 + Math.cos(an) * (330 - 250 * tour), sy = 740 + Math.sin(an) * (240 - 190 * tour) - (1 - prog(s, a, a + 0.3)) * 700;
          const g = E.entree(prog(s, pris - 0.1, pris + 0.16)), fuite = E.entree(prog(s, pris + 0.12, pris + 0.6)), mouille = prog(s, pris + 0.2, oublie);
          return (<Scene camera={{ x: 540, y: 960, z: 1 + 0.04 * prog(s, a, moi) }}>
            <Decor s={s} tour={250} lune={null} couvert /><Sol /><Lampadaire x={948} y={SOL + 60} h={420} z={1.1} />
            <Contour e={7}>
              <Hugo x={460} y={1650} h={830} s={s} barbe={false} mine={s < pris ? "neutre" : "content"} pose={{ g: { epaule: 12, coude: 8 }, d: { epaule: 62, coude: 96 } }} regard={{ x: s > oublie ? 0 : 0.1, y: s > pris && s < pris + 0.3 ? -1 : 0 }}
                tient={g < 1 ? <g transform={`rotate(${g * 200}) scale(${1 - g})`}><Parapluie /></g> : undefined} />
            </Contour>
            {s > pris && s < oublie + 0.3 && <g transform="translate(800 1054) scale(1.339)" opacity={0.85 * (1 - prog(s, oublie - 0.1, oublie + 0.25))}><g transform="rotate(-23)"><path d="M-236 -262 Q-216 -452 0 -462 Q216 -452 236 -262 Q0 -300 -236 -262 Z M0 -262 V34" fill="none" stroke={C.creme} strokeWidth={8} strokeDasharray="20 20" strokeLinecap="round" /></g></g>}
            <Pluie s={s} n={110} />
            {mouille > 0 && [0, 1, 2, 3, 4].map((i) => { const p = (s * 1.7 + i * 0.2) % 1; return <circle key={i} cx={376 + i * 42} cy={800 - 60 * Math.sin(p * 3.14)} r={9 * (1 - p)} fill="#BFE9EF" />; })}
            {s < pris + 0.62 && <Seconde x={melange(sx, 1200, fuite)} y={melange(sy, 160, fuite)} rot={an * 57 + 90} z={0.9} />}
          </Scene>);
        })()}
      </Plan>

      {/* 4. Sauf la boule */}
      <Plan a={moi} b={r3} entree="coupe">
        <Fond couleur={V.cielHaut} halo={V.cielMilieu} />
        <Scene camera={{ x: 540, y: 960, z: entre(s, moi, moi + 0.16, 1.35, 1, E.vive) + 0.05 * prog(s, moi, r3) }}>
          <Rayons y={900} couleur="#12414A" vitesse={16} />
          <Contour e={10}><Boule x={540} y={890} r={330} peau="lisse" couleur={C.jaune} s={1} eclat={0} humeur="malin" parle={voix} regard={{ x: 0, y: 0 }} ecrase={cles(s, [[moi, 0.16], [moi + 0.2, -0.03], [moi + 0.36, 0]])} /></Contour>
          <Pluie s={s} n={60} />
        </Scene>
      </Plan>

      {/* 5. Dire son nom, et la chose revient */}
      <Plan a={r3} b={j} entree="coupe" sortie="gauche" duree={0.28}>
        <Scene>
          <Decor s={s} tour={330} lune={null} couvert /><Sol />
          <Contour e={7}>
            <Hugo x={690} y={1640} h={800} s={s} barbe={false} mine={s > revient ? "surpris" : "content"} pose={{ g: { epaule: 12, coude: 8 }, d: { epaule: 62, coude: 96 } }} regard={{ x: s > revient ? 0.6 : 0, y: s > revient ? -1 : 0 }}
              tient={s > revient ? <g transform={`scale(${pop(s, revient, 0.45)})`}><Parapluie /></g> : undefined} />
            <Boule x={236} y={1250 - Math.abs(Math.sin(prog(s, nom, nom + 0.4) * Math.PI)) * 60} r={158} peau="lisse" couleur={C.jaune} s={s} eclat={0} parle={voix} humeur={s > revient ? "sourire" : "neutre"} regard={{ x: s > nom ? 0.9 : 0, y: s > nom ? -0.4 : 0 }} />
          </Contour>
          <Pluie s={s} n={90} />
          {s > nom && (<g transform={`translate(336 ${s > revient ? 700 : 760}) scale(${pop(s, nom, 0.4) * (1 - E.entree(prog(s, revient, revient + 0.16)))})`}><path d="M-268 -92 h536 a48 48 0 0 1 48 48 v88 a48 48 0 0 1 -48 48 h-360 l-70 96 l6 -96 h-112 a48 48 0 0 1 -48 -48 v-88 a48 48 0 0 1 48 -48 Z" fill={C.creme} stroke={C.encre} strokeWidth={9} /><text textAnchor="middle" y={28} fontFamily="Bowlby" fontSize={72} fill={C.encre}>PARAPLUIE !</text></g>)}
          {s > revient && s < revient + 0.5 && Array.from({ length: 10 }).map((_, i) => { const a = (i / 10) * 6.28, r = 150 + 240 * E.sortie(prog(s, revient, revient + 0.4)); return <circle key={i} cx={860 + Math.cos(a) * r} cy={720 + Math.sin(a) * r} r={13 * (1 - prog(s, revient, revient + 0.5))} fill={C.jaune} />; })}
        </Scene>
      </Plan>

      {/* 6. La jauge : 28 sur 60 */}
      <Plan a={j} b={i1} entree="droite" sortie="coupe" duree={0.28}>
        {(() => {
          const stop = s >= arrete, n = s < soix - 0.1 ? entre(s, j + 0.15, T.mot("jauge", "28") + 0.2, 0, 28, E.sortie) : s < arrete + 0.62 ? entre(s, soix - 0.1, arrete - 0.02, 28, 60, E.entree) : 28;
          const f = E.douce(prog(s, i1 - 0.4, i1 - 0.02)), k = secousse(s, arrete, 22, 0.35);
          return (<div style={{ position: "absolute", inset: 0, filter: stop && s < arrete + 0.6 ? "grayscale(1) contrast(1.1)" : undefined }}>
            <Fond couleur={V.cielHaut} halo={V.cielMilieu} hy={45} />
            <Scene camera={{ x: 540 + k.x, y: 960 + k.y }}>
              <Rayons y={870} couleur="#12414A" vitesse={stop && s < arrete + 0.6 ? 0 : 14} />
            </Scene>
            <div style={{ position: "absolute", inset: 0, zIndex: 5 }}><Scene><Jauge x={melange(540, 174, f)} y={melange(870, 345, f)} r={melange(290, 66, f)} n={Math.floor(n)} /></Scene></div>
            <GrosTexte txt={"SECONDES\nDE TROP"} a={j + 0.3} b={soix - 0.12} y={1330} taille={96} />
            <GrosTexte txt="TOUT S'ARRÊTE" a={arrete - 0.04} b={arrete + 0.42} y={1330} taille={118} couleur={C.corail} />
          </div>);
        })()}
      </Plan>

      {/* 7. Premier indice : Hugo */}
      <Plan a={i1} b={i2} entree="coupe" sortie="gauche" duree={0.3}>
        <Scene camera={{ x: entre(s, i1, i2, 526, 552, E.lin), y: 960, z: entre(s, i1, i2, 1.0, 1.04, E.lin) }}><SalleDeBain s={s} parle={T.parle("hugo")} /></Scene>
        <Etiquette txt="INDICE 1" a={i1 + 0.1} x={210} y={498} taille={54} rot={-5} />
      </Plan>

      {/* 8. Deuxième indice : le lampadaire */}
      <Plan a={i2} b={i3} entree="droite" sortie="haut" duree={0.3}>
        {(() => {
          const k = secousse(s, boum, 34, 0.5), g = E.douce(prog(s, T.d("h2") - 0.24, T.d("h2") + 0.06));
          return <Scene camera={{ x: melange(540, 772, g) + k.x, y: melange(960, 1024, g) + k.y, z: melange(1, 2.15, g) }}><Crash s={s} boum={boum} parle={T.parle("passant")} /></Scene>;
        })()}
        <Etiquette txt="INDICE 2" a={i2 + 0.14} x={210} y={498} taille={54} rot={-5} b={T.d("h2") - 0.2} />
        <GrosTexte txt="× 12" a={T.mot("indice2", "douze")} b={T.d("h2") - 0.3} x={776} y={590} taille={168} couleur={C.jaune} rot={5} />
      </Plan>

      {/* 9. Troisième indice : la lune, puis la flaque */}
      <Plan a={i3} b={pi} entree="bas" sortie="gauche" duree={0.3}>
        {(() => {
          const g = E.douce(prog(s, flaque - 0.22, flaque + 0.42)), q = prog(s, flaque + 0.4, pi), cx = 640 + Math.sin(q * 7) * 200, cy = 1262 + Math.cos(q * 5.2) * 26;
          return (<Scene camera={{ x: melange(806, 566, g), y: melange(566, 1160, g), z: melange(2.05, 1.46, g) }}>
            <Place s={s} gens={false} ronds={0.7} boule={{ regard: g > 0.5 ? { x: 0.95, y: 0.5 } : { x: 0.6, y: -0.9 }, humeur: g > 0.5 ? "oh" : "neutre", parle: voix, x: 306, y: 1150, r: 96 }} />
            {q > 0 && <g opacity={borne(q * 6)}><circle cx={cx} cy={cy} r={64} fill="none" stroke={C.creme} strokeWidth={9} strokeDasharray="22 16" transform={`rotate(${s * 60} ${cx} ${cy})`} /><text x={cx} y={cy + 24} textAnchor="middle" fontFamily="Bowlby" fontSize={70} fill={C.creme}>?</text></g>}
          </Scene>);
        })()}
        <Etiquette txt="INDICE 3" a={i3 + 0.14} x={210} y={498} taille={54} rot={-5} />
      </Plan>

      {/* 10. Les fausses pistes */}
      <Plan a={pi} b={top} entree="droite" sortie="coupe" duree={0.3}>
        <Fond couleur="#123B40" halo="#1F6460" hy={46} />
        {(() => {
          const m = T.mot("piste", "miroirs") - 0.14, l1 = T.mot("piste", "là"), l2 = T.timing.mots.filter((x) => x.l === "piste" && /là/.test(x.txt))[1].d;
          return (<Scene>
            <rect x={-20} y={1140} width={1120} height={900} fill="#0E2E33" /><rect x={-20} y={1122} width={1120} height={28} fill="#2A6A62" />
            <Contour e={8}><g transform={`translate(${entre(s, m - 0.1, m + 0.2, 540, 262, E.douce)} ${800 + 300 * (1 - pop(s, pi + 0.16, 0.45))}) rotate(-12) scale(${entre(s, m - 0.1, m + 0.2, 1.7, 1.02, E.douce)})`}><Peigne /></g></Contour>
            {s > m && <Contour e={8}><g transform={`translate(748 ${800 + 420 * (1 - pop(s, m, 0.45))}) rotate(9) scale(1.3)`}><MiroirMain /></g></Contour>}
            <Coche a={l1 + 0.05} x={entre(s, m - 0.1, m + 0.2, 820, 420, E.douce)} y={640} r={74} /><Coche a={l2 + 0.05} x={918} y={650} r={74} />
          </Scene>);
        })()}
      </Plan>

      {/* 11. Cinq secondes : les indices repassent */}
      <Plan a={top} b={rep} entree="coupe">
        <Fond couleur={V.cielHaut} halo="#17505A" hy={42} />
        {s < cr ? (
          <Scene camera={{ x: 540, y: 960, z: entre(s, top, top + 0.2, 1.25, 1, E.vive) }}><Rayons y={880} couleur="#12414A" vitesse={20} /><Contour e={10}><Boule x={540} y={890} r={280} peau="lisse" couleur={C.jaune} s={1} eclat={0} humeur="neutre" parle={voix} regard={{ x: Math.sin((s - top) * 3) * 0.6, y: 0 }} /></Contour></Scene>
        ) : (() => {
          const i = Math.min(4, Math.floor(s - cr)), ph = s - cr - i, p = pop(ph, 0, 0.32), rot = [-3, 2.5, -2, 3, -2.5][i];
          const vue = [
            <Place key="a" s={s} />, <SalleDeBain key="b" s={s} />, <Crash key="c" s={s} boum={0} />,
            <Place key="d" s={s} gens={false} boule={{ regard: { x: 0.95, y: 0.5 }, humeur: "oh", x: 306, y: 1150, r: 96 }} />, <Place key="e" s={1} gens={false} boule={{ regard: { x: 0, y: 0 }, humeur: "malin", x: 320, y: 1216, r: 168 }} />,
          ][i];
          const cadre = ["40 500 1000 824", "0 500 1080 890", "0 420 1080 890", "200 960 820 676", "10 944 640 528"][i];
          return (<Scene>
            <Rayons y={800} couleur="#12414A" vitesse={24} />
            <Vignette p={p} rot={rot} vue={cadre}>{vue}</Vignette>
            <g transform={`translate(540 1272) scale(${1 + 0.22 * Math.max(0, 1 - ph / 0.2)})`}><circle r={128} fill={C.encre} stroke={C.creme} strokeWidth={9} /><circle r={104} fill="none" stroke={C.jaune} strokeWidth={17} strokeLinecap="round" strokeDasharray={`${(1 - ph) * 653} 700`} transform="rotate(-90)" /><text y={56} textAnchor="middle" fontFamily="Bowlby" fontSize={150} fill={C.creme}>{5 - i}</text></g>
          </Scene>);
        })()}
      </Plan>

      {/* 12. Les reflets reviennent, de gauche à droite */}
      <Plan a={rep} b={h3} entree="coupe" sortie="zoom" duree={0.26}>
        {(() => {
          const v = E.sortie(prog(s, rep + 0.12, rep + 0.95)), k = secousse(s, rep + 0.1, 16, 0.5), x = -300 + 1700 * prog(s, rep + 0.02, rep + 0.75);
          return (<Scene camera={{ x: entre(s, rep, h3, 540, 530, E.sortie) + k.x, y: 985 + k.y, z: entre(s, rep, h3, 1.02, 1.09, E.sortie) }}>
            <Place s={s} reflets={v} ronds={1} boule={{ humeur: "rire", regard: { x: 0.2, y: 0 }, parle: voix, ecrase: cles(s, [[rep, 0], [rep + 0.16, -0.14], [rep + 0.36, 0.08], [rep + 0.5, 0]]) }} />
            <g fill="#fff" opacity={1 - prog(s, rep + 0.5, rep + 0.8)}><path d={`M${x} -100 h210 l-560 2100 h-210 Z`} opacity={0.12} /><path d={`M${x + 60} -100 h90 l-560 2100 h-90 Z`} opacity={0.2} /></g>
            {Array.from({ length: 18 }).map((_, i) => { const a = rep + 0.3 + alea(5, i) * 1.3, p = prog(s, a, a + 0.5), X = 90 + alea(6, i) * 860, Y = 620 + alea(7, i) * 700, r = 30 * Math.sin(p * Math.PI); return p > 0 && p < 1 ? <path key={i} d={`M${X} ${Y - r} L${X + r * 0.22} ${Y - r * 0.22} L${X + r} ${Y} L${X + r * 0.22} ${Y + r * 0.22} L${X} ${Y + r} L${X - r * 0.22} ${Y + r * 0.22} L${X - r} ${Y} L${X - r * 0.22} ${Y - r * 0.22} Z`} fill="#fff" /> : null; })}
          </Scene>);
        })()}
      </Plan>

      {/* 13. Hugo se voit */}
      <Plan a={h3} b={pr} entree="coupe" sortie="coupe">
        {(() => { const c = T.d("h3"), k = secousse(s, c, 26, 0.7); return <Scene camera={{ x: 524 + k.x, y: 950 + k.y, z: entre(s, c - 0.02, c + 0.12, 1, 1.06, E.vive) }}><SalleDeBain s={s} reflets={1} cri={s > c - 0.02 ? 1 : 0} parle={T.parle("hugo")} /></Scene>; })()}
      </Plan>

      {/* 14. La preuve : la toute première image */}
      <Plan a={pr} b={s1} entree="zoom" sortie="coupe" duree={0.24}>
        <Fond couleur="#123B40" halo="#1F6460" hy={44} />
        {(() => {
          const b = T.d("brille") - 0.1, g = E.douce(prog(s, b, b + 0.4)), vide = T.mot("preuve", "flaque"), tr = (a: number) => entre(s, a, a + 0.4, 1, 0, E.sortie);
          return (<Scene>
            <g transform="translate(540 884) rotate(-2.5)">
              <rect x={-430} y={-402} width={860} height={838} rx={40} fill={C.creme} />
              <svg x={-402} y={-374} width={804} height={710} viewBox={`${melange(20, -122, g)} ${melange(484, 1022, g)} ${melange(1040, 560, g)} ${melange(918, 494, g)}`} preserveAspectRatio="xMidYMid slice"><Place s={0.02} boule={{ humeur: "malin" }} />
                {s < b + 0.1 && <ellipse cx={604} cy={1262} rx={404} ry={134} fill="none" stroke={C.corail} strokeWidth={20} pathLength={1} strokeDasharray={1} strokeDashoffset={tr(vide)} strokeLinecap="round" />}
                {s > b + 0.2 && <circle cx={115} cy={1203} r={46} fill="none" stroke={C.corail} strokeWidth={11} pathLength={1} strokeDasharray={1} strokeDashoffset={tr(b + 0.3)} strokeLinecap="round" />}
              </svg>
              <text x={0} y={402} textAnchor="middle" fontFamily="Bowlby" fontSize={44} fill={C.encre}>IMAGE N° 1</text>
            </g>
          </Scene>);
        })()}
      </Plan>

      {/* 15. Elle se penche */}
      <Plan a={s1} b={eau} entree="coupe" sortie="coupe">
        {(() => {
          const EAU = 1010, g = E.douce(prog(s, T.mot("suite1", "Alors") - 0.1, eau)), boule = <Boule x={430 + 20 * g} y={880 + 10 * g} r={134} peau="lisse" couleur={C.jaune} s={s} parle={voix} humeur="sourire" regard={{ x: 0.1 - 0.1 * g, y: -0.2 + 1.15 * g }} />;
          return (<Scene camera={{ x: melange(540, 480, g), y: melange(980, 1000, g), z: melange(1.03, 1.34, g) }}>
            <Decor s={s} reflets={1} tour={770} lune={[250, 600]} /><rect x={-300} y={SOL} width={1700} height={400} fill={V.sol} />
            <path d={`M-300 ${EAU + 14} Q-40 ${EAU - 12} 200 ${EAU + 14} T700 ${EAU + 10} T1400 ${EAU + 14} V2400 H-300 Z`} fill={V.bord} /><clipPath id="eau"><path d={`M-300 ${EAU + 26} Q-40 ${EAU} 200 ${EAU + 26} T700 ${EAU + 22} T1400 ${EAU + 26} V2400 H-300 Z`} /></clipPath>
            <g clipPath="url(#eau)">
              <rect x={-300} y={EAU - 40} width={1700} height={1600} fill={V.eau} />
              <g transform={`translate(0 ${EAU + 14}) scale(1 -1) translate(0 ${-EAU - 6})`} opacity={0.8}><Decor s={s} reflets={1} tour={770} lune={[250, 600]} /></g>
              <rect x={-300} y={EAU - 40} width={1700} height={1600} fill={V.eau} opacity={0.32} />
              <g transform={`translate(0 ${EAU + 14}) scale(1 -1) translate(0 ${-EAU - 8})`}><Contour e={7}>{boule}</Contour></g>
              {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={60 + alea(3, i) * 760 + Math.sin(s * 1.2 + i * 2) * 40} y={EAU + 74 + i * 84} width={150 - i * 10} height={7} rx={3.5} fill="#fff" opacity={0.24} />)}
            </g>
            <Contour e={7}>{boule}</Contour>
          </Scene>);
        })()}
      </Plan>

      {/* 16. Dans l'eau : elle, la lune… et quelqu'un */}
      <Plan a={eau} b={s3} entree="coupe" sortie="coupe">
        {(() => {
          const la = s2 + 0.1, v = E.sortie(prog(s, la, la + 0.75)), peur = prog(s, T.mot("suite2", "quelqu"), T.mot("suite2", "quelqu") + 0.3);
          return (<Scene camera={{ x: 540, y: 960, z: 1.0 + 0.07 * prog(s, eau, s3) }}>
            <Eau s={s}>
              <Ciel /><rect x={-300} y={900} width={1700} height={1400} fill={V.cielBas} /><Lune x={264} y={452} r={92} />
              <g transform="translate(70 640) scale(1.0)"><Tour x={860} y={760} s={s} z={1.15} /></g>
              {v > 0 && <g opacity={v}><Contour e={9} couleur="#0B0817"><Horloger x={664 - 20 * v} y={1990 - 60 * v} h={1540} s={s} ombre={0.72} heure={[10, 10]} regard={-0.6} /></Contour></g>}
              <Contour e={10}><Boule x={404} y={1140 + Math.sin(s * 1.7) * 8} r={236} peau="lisse" couleur={C.jaune} s={s} parle={voix} humeur={peur > 0.5 ? "oh" : s < la ? "sourire" : "neutre"} regard={{ x: peur * 0.75, y: s < la ? 0 : -0.55 * peur }} ecrase={-0.05 * peur} /></Contour>
            </Eau>
          </Scene>);
        })()}
      </Plan>

      {/* 17. Elle se retourne : personne */}
      <Plan a={s3} b={s4} entree="coupe" sortie="coupe">
        {(() => {
          const q = T.mot("suite3", "Personne"), z = entre(s, s3, s4, 1.12, 1.2, E.lin);
          return (<Scene camera={{ x: 540 + Math.sin(prog(s, s3 + 0.2, s4) * 6.28) * 46, y: 900, z }}>
            <Decor s={s} reflets={1} tour={560} lune={[850, 512]} /><Sol />
            <Lampadaire x={250} y={SOL + 40} h={300} z={0.95} allume={s > q && s < q + 0.5 ? (Math.floor(s * 16) % 2 ? 0.1 : 1) : 1} /><Lampadaire x={866} y={SOL + 40} h={300} z={0.95} />
            <g transform={`translate(${entre(s, s3, s4 + 0.3, 1100, 60, E.lin)} ${1140 + Math.sin(s * 7) * 46}) rotate(${s * 260})`}><path d="M-26 0 Q0 -26 28 0 Q0 26 -26 0 Z" fill="#C8752E" /></g>
            <ellipse cx={540} cy={1236} rx={180} ry={24} fill={C.encre} opacity={0.5} /><Contour e={9}><Boule x={540} y={1062} r={172} peau="lisse" couleur={C.jaune} s={s} visage={false} rot={0} /></Contour>
          </Scene>);
        })()}
      </Plan>

      {/* 18. Dans l'eau, il est toujours là */}
      <Plan a={s4} b={vx} entree="coupe" sortie="coupe">
        {(() => {
          const c = T.d("voix"), pres = E.douce(prog(s, s4, T.f("suite4") + 0.3)), tic = s < c - 0.05 ? [10, 10] : [11, 59], k = secousse(s, c, 14, 0.4);
          return (<Scene camera={{ x: 540 + k.x, y: 960 + k.y, z: 1 + 0.06 * prog(s, s4, vx) }}>
            <Eau s={s}>
              <Ciel /><rect x={-300} y={900} width={1700} height={1400} fill={V.cielBas} /><Lune x={196} y={420} r={86} />
              <Contour e={11} couleur="#0B0817"><Horloger x={540} y={melange(2360, 3010, pres)} h={melange(1900, 2620, pres)} s={s} ombre={0.62} heure={tic as [number, number]} regard={0} parle={T.parle("horloger")} /></Contour>
            </Eau>
          </Scene>);
        })()}
      </Plan>

      {/* 19. Vingt-neuf */}
      <Plan a={vx} b={T.duree + 1} entree="coupe">
        <Fond couleur="#050E13" halo={V.cielHaut} hy={44} />
        {(() => {
          const c = vx + 0.3, k = secousse(s, c, 26, 0.6), m = E.douce(prog(s, c + 0.45, c + 0.85));
          return (<Scene camera={{ x: 540 + k.x, y: 960 + k.y }}>
            <Jauge x={540} y={melange(840, 640, m)} r={melange(290, 190, m)} n={s >= c ? 29 : 28} fond="#0A1A20" />
            {s < c + 0.08 && <Seconde x={540} y={entre(s, vx, c, -140, 490, E.entree)} z={1.1} />}
          </Scene>);
        })()}
        <div style={{ position: "absolute", inset: 0, transform: "translateY(960px)" }}><Carton a={vx + 0.95} prochain="ÉPISODE 2 : DEMAIN" /></div>
      </Plan>

      <Surtitre lignes={["QU'EST-CE QUI", "A DISPARU ?"]} a={-1} b={r1 + 0.02} y={214} taille={118} />
      <Bandeau a={r1 + 0.16} b={s1 - 0.12} question={["QU'EST-CE QUI", "A DISPARU ?"]} reponse={rep + 0.02} mot="LES REFLETS" compteur={s < i1 - 0.04 ? "?" : 28} crans={s < i1 - 0.04 ? 0 : 28} episode={1} />
      {(s < cr - 0.02 || s > cr + 0.5) && <SousTitres y={1400} couleurs={COULEURS} masquer={["question", "jauge", "reponse"]} yParLigne={{ accroche: 1412, moi: 1330, indice1: 1330, h1: 1330, indice2: 1330, h2: 1390, indice3: 1330, piste: 1290, top: 1300, h3: 1330, suite1: 1400, suite2: 1418, suite3: 1426, suite4: 1418, voix: 1418 }} />}
    </>
  );
}
