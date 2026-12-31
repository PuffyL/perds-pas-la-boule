import React from "react";
import { Frappe, Karaoke, alea, ton, useTemps } from "../../../../src/commun";
import { Basile, CinqSecondes, Detail, Ines, Lettre, ROLES, S6, Salon, Suspects } from "../../kit";
import { CinqDonnes, Fin, Gros, LesSix, Montage, Plan, VideVitrine } from "../../kit/plans";

const Etoiles: React.FC<{ y0: number; h: number }> = ({ y0, h }) => <>{Array.from({ length: 46 }).map((_, i) => <circle key={i} cx={-60 + alea(81, i) * 1200} cy={y0 + alea(82, i) * h} r={2 + 3 * alea(83, i)} fill="#fff" opacity={0.75} />)}</>;
/** Le village, au loin : `on` allumé ou éteint. */
const Village: React.FC<{ x: number; y: number; z?: number; on?: boolean }> = ({ x, y, z = 1, on = true }) => <g transform={`translate(${x} ${y}) scale(${z})`}><path d="M-330 40 Q-160 -30 0 6 T330 20 V90 H-330 Z" fill="#7F96D2" />{[-270, -196, -118, -44, 118, 196, 268].map((v, i) => { const h = 46 + 26 * alea(91, i); return <g key={i}><rect x={v - 32} y={20 - h} width={64} height={h} fill="#26315F" /><path d={`M${v - 42} ${22 - h} L${v} ${-16 - h} L${v + 42} ${22 - h} Z`} fill={S6.neige} />{[-15, 15].map((k) => <rect key={k} x={v + k - 10} y={32 - h} width={20} height={24} fill={on ? "#FFD15C" : "#151C40"} />)}{on && <circle cx={v} cy={42 - h} r={52} fill="#FFC55A" opacity={0.17} />}</g>; })}<g><rect x={12} y={-96} width={56} height={120} fill="#26315F" /><path d="M2 -94 L40 -190 L78 -94 Z" fill={S6.neige} /><rect x={30} y={-70} width={20} height={34} fill={on ? "#FFD15C" : "#151C40"} />{on && <circle cx={40} cy={-54} r={60} fill="#FFC55A" opacity={0.17} />}</g></g>;
/** La photo de Loup : la cuisine dans le noir, la fenêtre, et ce qu'on voit derrière. */
const Photo: React.FC<{ s: number }> = ({ s }) => (
  <g><rect x={-900} y={-900} width={2900} height={3800} fill="#2B2140" /><g transform="rotate(-1.2 540 780)"><rect x={36} y={216} width={1008} height={1200} rx={10} fill="#FBF8F0" /><clipPath id="s6ph"><rect x={66} y={246} width={948} height={1060} /></clipPath>
    <g clipPath="url(#s6ph)"><rect x={66} y={246} width={948} height={1060} fill="#0E1024" />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${118 + i * 6} ${470 + i * 150})`} opacity={0.5}><circle cx={0} cy={40} r={38 - i * 5} fill="#1C2140" /><path d="M0 0 V-60" stroke="#1C2140" strokeWidth={12} /></g>)}
      <rect x={220} y={300} width={690} height={640} fill="#1B2044" /><rect x={246} y={326} width={638} height={588} fill="#16224E" /><clipPath id="s6fe"><rect x={246} y={326} width={638} height={588} /></clipPath><g clipPath="url(#s6fe)"><Etoiles y0={330} h={230} /><circle cx={330} cy={410} r={34} fill={S6.creme} /><path d="M246 720 Q520 670 884 726 V914 H246 Z" fill="#B9C8F0" /><Village x={530} y={690} z={0.86} /><path d="M246 800 Q560 760 884 812 V914 H246 Z" fill="#DCE6FF" />
        <g opacity={0.42}><Basile s={2.2} x={760} y={1270} z={0.62} moue="triste" regard={{ x: -0.6, y: 0.2 }} /></g></g><path d="M565 326 V914 M246 640 H884" stroke="#1B2044" strokeWidth={16} />
      <rect x={66} y={1060} width={948} height={260} fill="#2A2234" /><path d="M420 1066 L1010 1000 V1290 H300 Z" fill="#FFE7A8" opacity={0.42} /><ellipse cx={690} cy={1130} rx={250} ry={50} fill="#FFE7A8" opacity={0.5} /><g transform="translate(330 1076) rotate(8)"><rect x={-120} y={-26} width={150} height={52} rx={14} fill={S6.bordeaux} /><path d="M30 -30 L86 -44 V44 L30 30 Z" fill={ton(S6.bordeaux, 1.4)} /><rect x={82} y={-44} width={14} height={88} rx={6} fill="#FFF3CB" /></g><g transform="translate(700 1080)"><path d="M-56 -34 H56 L44 46 H-44 Z" fill="#E9E4F2" /><path d="M56 -20 q44 12 -4 46" stroke="#E9E4F2" strokeWidth={12} fill="none" /></g></g>
    <g transform="translate(860 1362)"><text textAnchor="middle" fontFamily="Anton" fontSize={64} y={14} fill={S6.bordeaux}>21:30</text></g><text x={90} y={1374} fontFamily="Rubik" fontWeight={700} fontSize={40} fill="#6B6478">cuisine</text></g></g>
);
/** La ligne électrique : le village et le manoir, sur le même fil. */
const Ligne: React.FC<{ s: number; village: boolean; manoir: boolean; eclair?: number }> = ({ s, village, manoir, eclair }) => <g><rect x={-900} y={-900} width={2900} height={3800} fill="#141E4A" /><Etoiles y0={100} h={420} /><path d="M-900 940 Q200 880 640 950 T2000 930 V2900 H-900 Z" fill="#DCE6FF" /><path d="M-900 1180 Q300 1130 800 1200 T2000 1170 V2900 H-900 Z" fill={S6.neige} />
  <Village x={250} y={890} z={0.95} on={village} /><g transform="translate(850 1180)"><rect x={-180} y={-330} width={360} height={330} fill="#4A4478" /><path d="M-216 -324 L-120 -460 H120 L216 -324 Z" fill="#2B2550" /><path d="M-216 -320 L-126 -458 H126 L216 -320 Q0 -356 -216 -320 Z" fill={S6.neige} />{[-110, 0, 110].map((x) => [-270, -140].map((y) => <rect key={`${x}${y}`} x={x - 30} y={y} width={60} height={82} fill={manoir ? "#FFD15C" : "#17142E"} />))}</g>
  {[[300, 700], [620, 640], [950, 600]].map(([x, y]) => <g key={x}><path d={`M${x} ${y} V${y + 340} M${x - 60} ${y + 26} H${x + 60}`} stroke="#120F22" strokeWidth={16} strokeLinecap="round" /></g>)}<path d="M-200 730 Q60 800 300 726 Q460 760 620 666 Q790 700 950 626 Q1100 660 1300 600" stroke="#120F22" strokeWidth={8} fill="none" />{(village || manoir) && [0, 1, 2].map((i) => <circle key={i} cx={(s * 420 + i * 300) % 950} cy={720 - ((s * 420 + i * 300) % 950) * 0.09} r={13} fill="#FFD15C" />)}
  {eclair !== undefined && s > eclair && s < eclair + 0.35 && <path d="M700 -100 L560 330 L660 340 L520 700 L780 260 L670 250 L800 -100 Z" fill="#FFF3B0" />}</g>;
/** La cave : le tableau électrique, manette baissée, et la lettre par terre. */
const Cave: React.FC<{ s: number; baisse?: number; lettre?: boolean }> = ({ s, baisse = 1, lettre }) => <g><rect x={-900} y={-900} width={2900} height={3800} fill="#3B3550" />{Array.from({ length: 60 }).map((_, i) => <rect key={i} x={-120 + (i % 6) * 230 + (Math.floor(i / 6) % 2) * 115} y={-100 + Math.floor(i / 6) * 130} width={210} height={112} rx={16} fill="#000" opacity={0.1 + 0.08 * alea(95, i)} />)}<rect x={-900} y={1180} width={2900} height={1600} fill="#28233A" /><circle cx={540} cy={690} r={520} fill="#FFE7A8" opacity={0.17} />
  <rect x={330} y={370} width={420} height={600} rx={20} fill="#A9B1C4" /><rect x={362} y={402} width={356} height={536} rx={12} fill="#D5DAE6" />{[0, 1, 2, 3].map((i) => <rect key={i} x={392 + i * 78} y={800} width={58} height={96} rx={8} fill="#5A6380" />)}<rect x={470} y={450} width={140} height={290} rx={16} fill="#5A6380" /><rect x={496} y={476 + 134 * baisse} width={88} height={104} rx={12} fill={S6.bordeaux} /><text x={650} y={530} fontFamily="Anton" fontSize={50} fill="#1D7A52">ON</text><text x={650} y={690} fontFamily="Anton" fontSize={50} fill={S6.bordeaux}>OFF</text>
  {lettre && <Froissee s={s} x={250} y={1240} z={0.42} />}</g>;
/** La lettre froissée : un seul chiffre, à l'encre verte. */
const Froissee: React.FC<{ s: number; x: number; y: number; z?: number }> = ({ x, y, z = 1 }) => <g transform={`translate(${x} ${y}) scale(${z})`}><Lettre x={0} y={0} z={1} rot={-7} /><g transform="rotate(-7)" stroke="#CFC7B6" strokeWidth={6} fill="none"><path d="M-190 -130 L-60 -170 L40 -250 M-60 -170 L-20 -60 L-190 40 M-20 -60 L190 -120 M60 180 L190 90 M60 180 L-40 250 M60 180 L-190 150" /></g><path d="M-196 -230 l60 -34 l70 22 l90 -20 l110 14" transform="rotate(-7)" stroke="#CFC7B6" strokeWidth={10} fill="none" /></g>;

export default () => {
  const { s, d, f, parle, mot, duree } = useTemps(), u = (l: string) => d(l) - 0.06, m = (l: string, x: string, n = 1) => mot(l, x, n) - 0.08;
  const t0 = d("rebours"), t1 = u("r1"), fin = f("r10") + 0.12, p = <Photo s={s} />, G = { s, parle }, CUI = "#2F5A5E";
  const det = (n: number, txt: string, cx: number, cy: number, r: number, z: number, x = 150, y = 275): Plan => [n === 1 ? m("d1", "Un") : u(`d${n}`), <g>{p}<Detail s={s} a={d(`d${n}`) + (n === 1 ? 0.95 : 0.2)} n={n} txt={txt} x={x} y={y} cx={cx} cy={cy} r={r} /></g>, { de: { z: 1 }, vers: { z, x: 540 + (cx - 540) * 0.2, y: 960 + (cy - 960) * 0.18 } }];
  const plans: Plan[] = [
    [0, <Ligne s={s} village={false} manoir={false} eclair={0.25} />, { chocs: [[0.3, 34]], de: { z: 1.05 }, vers: { z: 1.12, y: 900 } }],
    [m("accroche", "Cette"), p, { entree: "frappe", de: { z: 0.95 }, vers: { z: 1.02 }, dessus: <Frappe txt="PROUVE QUE NON" a={mot("accroche", "prouve")} y={1350} taille={190} c={S6.laiton} /> }],
    [u("rappel"), <VideVitrine s={s} />],
    [m("rappel", "une"), <g><Salon s={s} lampe={0.05} sol={1360} /><g opacity={0.45}><LesSix s={s} /></g></g>, { entree: "coupe" }],
    [m("rappel", "six"), <g><Salon s={s} sol={1360} /><LesSix s={s} vers={Math.sin(s * 3)} /><Suspects s={s} a={m("rappel", "six") + 0.05} y={290} /></g>],
    [u("a1"), <Gros {...G} qui="basile" moue="blase" mur={CUI} />],
    [m("a1", "Le"), <Ligne s={s} village manoir />, { entree: "droite", de: { z: 1 }, vers: { z: 1.08 } }],
    [u("a2"), <Gros {...G} qui="loup" moue="peur" mur={CUI} />],
    [m("a2", "Depuis"), <Gros {...G} qui="loup" moue="sourire" mur={CUI} geste="paume" />],
    [u("a3"), <Gros {...G} qui="ines" moue="soupcon" mur={CUI} />],
    [m("a3", "On"), p, { entree: "bas", de: { z: 1.02 }, vers: { z: 1.08 } }],
    [u("d1"), <Gros {...G} qui="gabriel" moue="malin" geste="index" mur={CUI} />],
    det(1, "21 h 30", 866, 1350, 105, 1.1, 150, 275), det(2, "cuisine dans le noir", 150, 620, 170, 1.06), det(3, "lampe de poche", 330, 1085, 150, 1.12), det(4, "le reflet de Basile", 765, 750, 150, 1.12), det(5, "plus de neige", 500, 450, 150, 1.06),
    [u("toi"), <CinqDonnes s={s} a={u("toi")} parle={parle} />],
    [m("toi", "Le"), p, { entree: "droite", de: { z: 1.03 }, vers: { z: 1 } }],
    [t0, p, { entree: "coupe", de: { z: 1 }, vers: { z: 1.05, y: 900 }, dessus: <CinqSecondes t={s - t0} indice="regarde plus loin que la vitre" y={1470} /> }],
    [t1, <g>{p}<Detail s={s} a={d("r1") + 0.15} n={6} txt="village allumé" x={330} y={400} cx={530} cy={670} r={235} /></g>, { entree: "frappe", eclair: true, chocs: [[t1 + 0.1, 26]], de: { z: 1.35, x: 540, y: 760 }, vers: { z: 1.5, x: 540, y: 740 } }],
    [m("r1", "Toutes"), p, { de: { z: 2, x: 470, y: 700 }, vers: { z: 2.1, x: 600, y: 700 } }],
    [u("r2"), <Ligne s={s} village={false} manoir={false} />, { entree: "gauche" }],
    [m("r2", "Il"), <Ligne s={s} village={false} manoir={false} />, { entree: "coupe", de: { z: 1.6, x: 330, y: 840 }, vers: { z: 1.75, x: 320, y: 840 } }],
    [u("r3"), <Ligne s={s} village manoir={false} />, { entree: "droite", de: { z: 1.25, x: 640 }, vers: { z: 1.4, x: 740, y: 1000 } }],
    [u("r4"), <Gros {...G} qui="gabriel" moue="blase" mur={CUI} geste="deux" />],
    [u("r5"), <Cave s={s} baisse={Math.min(1, Math.max(0, (s - m("r5", "baissé")) / 0.12))} />, { entree: "bas", chocs: [[m("r5", "baissé") + 0.12, 28]] }],
    [m("r5", "essuyé"), <Gros {...G} qui="ines" moue="soupcon" mur="#3B3550" />],
    [u("r6"), <Gros {...G} qui="gabriel" moue="malin" mur="#3B3550" geste="index" />],
    [u("r7"), <Cave s={s} lettre />, { de: { z: 1.1, y: 1000 }, vers: { z: 1.3, x: 440, y: 1080 } }],
    [m("r7", "Une"), <g><rect x={-900} y={-900} width={2900} height={3800} fill="#28233A" /><Froissee s={s} x={540} y={800} z={1.7} /></g>, { entree: "frappe", chocs: [[m("r7", "Une") + 0.1, 24]] }],
    [u("r8"), <Gros {...G} qui="basile" moue="peur" mur="#3B3550" />],
    [u("r9"), <g><rect x={-900} y={-900} width={2900} height={3800} fill="#28233A" /><Froissee s={s} x={540} y={760} z={2} /></g>, { entree: "haut", de: { z: 1.05 }, vers: { z: 1.3, y: 840 } }],
    [m("r9", "Rien"), <Gros {...G} qui="ines" moue="neutre" mur="#3B3550" regard={{ x: 0, y: 0.7 }} />],
    [u("r10"), <g><rect x={-900} y={-900} width={2900} height={3800} fill="#3B3550" /><Ines s={s} x={540} y={2050} z={1.75} moue="triste" regard={{ x: 0, y: 1 }} mg={[-130, -500]} md={[130, -500]} /><Froissee s={s} x={540} y={1170} z={0.6} /></g>, { de: { z: 1 }, vers: { z: 1.35, y: 760 } }],
  ];
  return <><Montage plans={plans} fin={fin} /><Fin s={s} a={fin} b={duree + 1} l1="SIX VOITURES. UNE SEULE" l2="A DÉMARRÉ." /><Karaoke roles={ROLES} y={1420} taille={112} tais={[[mot("accroche", "prouve") - 0.1, u("rappel")], [fin, duree + 1]]} /></>;
};
