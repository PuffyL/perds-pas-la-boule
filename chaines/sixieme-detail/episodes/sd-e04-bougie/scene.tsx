import React from "react";
import { Frappe, Karaoke, alea, prog, ton, useTemps } from "../../../../src/commun";
import { CinqSecondes, Detail, Hector, Mathilde, Metronome, ROLES, S6, Salon, Suspects, Vitrine } from "../../kit";
import { CinqDonnes, Fin, Gros, LesSix, Montage, Plan } from "../../kit/plans";

/** Une bougie, pied en (0, 0). `h` : sa hauteur, `coule` : la cire fondue de 0 à 1. */
const Bougie: React.FC<{ x: number; y: number; h: number; z?: number; coule?: number; noir?: number; feu?: boolean; pied?: boolean; s?: number }> = ({ x, y, h, z = 1, coule = 0, noir = 0, feu, pied = true, s = 0 }) => <g transform={`translate(${x} ${y}) scale(${z})`}>
  {feu && <circle cy={-h - 60} r={230} fill="#FFB347" opacity={0.2 + 0.03 * Math.sin(s * 9)} />}<path d={`M0 ${-h} V${-h - 32}`} stroke={noir ? "#2A1A16" : "#E9DDC6"} strokeWidth={8} strokeLinecap="round" />{feu && <path d={`M-20 ${-h - 34} Q-26 ${-h - 80} ${Math.sin(s * 8) * 6} ${-h - 124} Q26 ${-h - 80} 20 ${-h - 34} Z`} fill="#FFC55A" />}
  <rect x={-30} y={-h} width={60} height={h} rx={9} fill="#FBF3E0" /><rect x={4} y={-h} width={26} height={h} rx={9} fill="#000" opacity={0.1} />{coule > 0 && <path d={`M-34 ${-h + 4} Q-40 ${-h + 90 * coule} -26 ${-h + 100 * coule} Q-16 ${-h + 96 * coule} -14 ${-h + 40} Q0 ${-h + 24} 10 ${-h + 60 * coule} Q22 ${-h + 130 * coule} 34 ${-h + 70 * coule} L34 ${-h + 4} Z`} fill="#FFFBEF" />}
  {pied && <g><path d="M-74 6 Q-70 -26 -36 -26 H36 Q70 -26 74 6 Z" fill={S6.laiton} /><rect x={-84} y={0} width={168} height={18} rx={9} fill={ton(S6.laiton, 0.8)} /><path d="M74 -6 q50 -30 34 14 q-14 20 -36 6" stroke={ton(S6.laiton, 0.8)} strokeWidth={10} fill="none" /></g>}</g>;
/** La bibliothèque : le fauteuil, le bureau, la bougie, et deux bougies neuves dans leur boîte. */
const Biblio: React.FC<{ s: number; feu?: boolean; vide?: boolean; elle?: number }> = ({ s, feu, vide, elle }) => (
  <g><Salon s={s} mur="#2E3E5C" sol={1130} lampe={feu ? 0.35 : 0.85} />{[0, 1, 2].map((r) => <g key={r}><rect x={-100} y={250 + r * 200} width={1280} height={184} fill="#231A2C" />{Array.from({ length: 24 }).map((_, i) => { const h = 110 + 56 * alea(60 + r, i); return <rect key={i} x={-90 + i * 53} y={434 + r * 200 - h} width={46} height={h} rx={4} fill={["#7A2236", "#2C4E7C", "#3F6B52", "#8A6A3A", "#5B3A7C"][Math.floor(alea(70 + r, i) * 5)]} />; })}<rect x={-100} y={434 + r * 200} width={1280} height={20} fill={S6.bois} /></g>)}
    <g transform="translate(235 1260)"><path d="M-190 0 V-250 Q-180 -520 0 -530 Q180 -520 190 -250 V0 Z" fill="#8C5A34" /><path d="M-120 -170 Q-120 -450 0 -460 Q120 -450 120 -170 Z" fill="#A56E42" /><path d="M-70 -200 Q-60 -390 0 -396 Q60 -390 70 -200 Z" fill="#7A4C2B" /><ellipse cy={-160} rx={126} ry={44} fill="#A56E42" /><ellipse cy={-156} rx={84} ry={24} fill="#7A4C2B" /><rect x={-206} y={-270} width={76} height={270} rx={34} fill="#6E4425" /><rect x={130} y={-270} width={76} height={270} rx={34} fill="#6E4425" />{!elle && <path d="M-216 -276 Q-168 -312 -120 -276 L-112 -60 L-140 -84 L-160 -50 L-184 -84 L-210 -56 Z" fill="#E8C9A0" stroke="#C7995F" strokeWidth={8} />}</g>
    {elle !== undefined && <Mathilde s={s} x={905} y={1600} z={1} moue="neutre" regard={{ x: 0.1, y: 1 }} parle={elle} sur={{}} />}
    <rect x={400} y={1040} width={760} height={46} rx={10} fill={ton(S6.bois, 1.35)} /><rect x={440} y={1086} width={680} height={elle === undefined ? 400 : 620} fill={ton(S6.bois, 1.05)} /><rect x={490} y={1130} width={260} height={120} rx={10} fill="#000" opacity={0.16} />
    <g transform="translate(792 1040)"><path d="M-92 -8 L-24 -14" stroke="#C99B62" strokeWidth={10} strokeLinecap="round" /><circle cx={-20} cy={-15} r={10} fill="#1B1216" /></g>
    <Bougie s={s} x={660} y={1026} h={232} noir={0.6} feu={feu} />
    <g transform="translate(925 1040)"><path d="M54 -8 L116 -34 L124 -4 L70 2 Z" fill="#fff" /><path d="M88 -18 L112 -26" stroke="#1D7A52" strokeWidth={8} strokeLinecap="round" /><path d="M-96 -12 Q-48 -44 0 -14 Q48 -44 96 -12 V2 H-96 Z" fill="#F7F0DE" /><path d="M0 -14 V2 M-80 -18 Q-46 -34 -12 -16 M12 -16 Q46 -34 80 -18" stroke="#B7A98A" strokeWidth={4} fill="none" /><path d="M-100 2 H100" stroke="#7A2236" strokeWidth={10} strokeLinecap="round" /></g>
    {!vide && <g transform="translate(-528 0)"><Bougie x={1002} y={1036} h={238} pied={false} /><Bougie x={1056} y={1036} h={238} pied={false} /><rect x={958} y={914} width={140} height={128} rx={6} fill="#C24B4B" /><text x={1028} y={994} textAnchor="middle" fontFamily="Anton" fontSize={40} fill="#fff">BOUGIES</text></g>}
  </g>
);
/** Deux bougies et une règle : ce que devient une bougie en une heure. */
const Mesure: React.FC<{ s: number; t: number; ici?: boolean }> = ({ s, t, ici }) => { const h = ici ? 556 : 560 - 150 * prog(s, t, t + 1.3); return <g><Salon s={s} mur="#2E3E5C" sol={1160} /><rect x={-300} y={1130} width={1700} height={60} fill={ton(S6.bois, 1.4)} /><Bougie x={330} y={1130} h={560} s={s} /><Bougie x={690} y={1130} h={h} coule={ici ? 0 : prog(s, t, t + 1)} noir={1} feu={!ici} s={s} /><path d="M250 570 H930" stroke={S6.orange} strokeWidth={8} strokeDasharray="26 16" /><text x={330} y={1300} textAnchor="middle" fontFamily="Anton" fontSize={84} fill="#fff">NEUVE</text><text x={690} y={1300} textAnchor="middle" fontFamily="Anton" fontSize={84} fill={S6.laiton}>{ici ? "LA SIENNE" : "APRÈS 1 H"}</text>{!ici && s > t + 0.9 && <g transform="translate(820 650)"><path d="M0 -76 V60 M-24 -46 L0 -78 L24 -46 M-24 30 L0 62 L24 30" stroke={S6.orange} strokeWidth={14} fill="none" strokeLinecap="round" /><text x={36} y={14} fontFamily="Anton" fontSize={84} fill={S6.orange}>2 cm</text></g>}</g>; };
const Volets: React.FC<{ s: number; p: number }> = ({ s, p }) => <g><Salon s={s} mur="#3A2459" lampe={1 - 0.6 * p} /><rect x={240} y={330} width={600} height={760} fill="#D9CFE6" /><rect x={274} y={364} width={532} height={692} fill="#16224E" /><circle cx={690} cy={500} r={56} fill={S6.creme} /><path d="M274 900 Q500 850 806 910 V1056 H274 Z" fill="#8FA5DC" />{[-1, 1].map((k) => <g key={k} transform={`translate(${540 + k * 300} 330) scale(${0.12 + 0.88 * p} 1)`}><rect x={k < 0 ? 0 : -300} width={300} height={760} fill="#4E6B57" stroke={S6.encre} strokeWidth={10} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${k < 0 ? 30 : -270} ${70 + i * 78} h240`} stroke="#2F4637" strokeWidth={16} />)}</g>)}</g>;
const Noir: React.FC = () => <rect x={-900} y={-900} width={2900} height={3800} fill="#0B0820" opacity={0.62} />;

export default () => {
  const { s, d, f, parle, mot, duree } = useTemps(), u = (l: string) => d(l) - 0.06, m = (l: string, x: string, n = 1) => mot(l, x, n) - 0.08;
  const t0 = d("rebours"), t1 = u("r1"), fin = f("r11") + 0.12, b = <Biblio s={s} />, G = { s, parle };
  const det = (n: number, txt: string, cx: number, cy: number, r: number, z: number, x = 150, y = 290): Plan => [n === 1 ? m("d1", "Un") : u(`d${n}`), <g>{b}<Detail s={s} a={d(`d${n}`) + (n === 1 ? 0.75 : 0.2)} n={n} txt={txt} x={x} y={y} cx={cx} cy={cy} r={r} /></g>, { de: { z: 1.02 }, vers: { z, x: 540 + (cx - 540) * 0.25, y: 960 + (cy - 960) * 0.2 } }];
  const plans: Plan[] = [
    [0, <g><Biblio s={s} feu vide elle={0} /></g>, { de: { z: 1.1, x: 610, y: 900 }, vers: { z: 1.2, x: 650, y: 880 } }],
    [m("accroche", "Sa"), b, { entree: "frappe", de: { z: 1.6, x: 680, y: 880 }, vers: { z: 1.8, x: 670, y: 880 }, dessus: <Frappe txt="SA BOUGIE DIT NON" a={mot("accroche", "bougie")} y={330} taille={180} c={S6.laiton} /> }],
    [u("rappel"), <g><Salon s={s} sol={1360} /><LesSix s={s} /><Noir /></g>, { entree: "coupe" }],
    [m("rappel", "métronome"), <g><Salon s={s} mur="#4A2F6B" /><Vitrine x={540} y={1330} z={1.7} brisee={s > m("rappel", "disparu")}>{s <= m("rappel", "disparu") && <Metronome s={s} z={0.95} />}</Vitrine></g>, { chocs: [[m("rappel", "disparu"), 26]] }],
    [m("rappel", "Chacun"), <g><Salon s={s} sol={1360} /><LesSix s={s} vers={0.4} /><Suspects s={s} a={m("rappel", "Chacun") + 0.05} y={290} /></g>],
    [u("a1"), <Gros {...G} qui="mathilde" moue="neutre" mur="#2E3E5C" />],
    [m("a1", "lu"), <Biblio s={s} feu vide elle={parle("mathilde")} />, { entree: "bas", de: { z: 1.1, x: 620, y: 900 }, vers: { z: 1.25, x: 670, y: 870 } }],
    [m("a1", "Une"), <Gros {...G} qui="mathilde" moue="blase" mur="#2E3E5C" geste="paume" />],
    [u("a2"), b, { entree: "droite" }],
    [m("a2", "Ça"), <Gros {...G} qui="ines" moue="sourire" />],
    [u("d1"), <Gros {...G} qui="gabriel" moue="malin" geste="index" />],
    det(1, "livre ouvert", 925, 1020, 115, 1.12), det(2, "fauteuil creusé", 235, 960, 200, 1.12), det(3, "son châle", 68, 1090, 120, 1.05), det(4, "allumette brûlée", 740, 1028, 70, 1.3, 200, 400), det(5, "aucune autre lampe", 540, 560, 250, 0.98),
    [u("toi"), <CinqDonnes s={s} a={u("toi")} parle={parle} />],
    [m("toi", "Le"), b, { entree: "droite", de: { z: 1.04 }, vers: { z: 1 } }],
    [t0, b, { entree: "coupe", de: { z: 1 }, vers: { z: 1.04, y: 940 }, dessus: <CinqSecondes t={s - t0} indice="une heure, ça laisse des traces" y={1330} /> }],
    [t1, <g>{b}<Detail s={s} a={d("r1") + 0.15} n={6} txt="presque neuve" x={480} y={600} cx={660} cy={890} r={170} /></g>, { entree: "frappe", eclair: true, chocs: [[t1 + 0.1, 26]], de: { z: 1.4, x: 700, y: 900 }, vers: { z: 1.5, x: 700, y: 900 } }],
    [u("r2"), <Mesure s={s} t={d("r2") + 0.3} />, { entree: "gauche" }],
    [m("r2", "deux"), <Mesure s={s} t={d("r2") + 0.3} />, { entree: "coupe", de: { z: 1.3, x: 700, y: 820 }, vers: { z: 1.4, x: 710, y: 810 } }],
    [u("r3"), <Mesure s={s} t={0} ici />, { entree: "droite" }],
    [m("r3", "Elle"), b, { de: { z: 1.9, x: 680, y: 850 }, vers: { z: 2.1, x: 670, y: 840 }, dessus: <Frappe txt="QUELQUES MINUTES" a={m("r3", "quelques")} y={330} taille={170} c={S6.laiton} /> }],
    [u("r4"), <Gros {...G} qui="ines" moue="soupcon" />],
    [u("r5"), <Gros {...G} qui="gabriel" moue="sourire" clin />],
    [u("r6"), <Gros {...G} qui="mathilde" moue="peur" mur="#2E3E5C" />],
    [u("r7"), <Gros {...G} qui="ines" moue="soupcon" geste="paume" />],
    [u("r8"), <Gros {...G} qui="mathilde" moue="colere" mur="#2E3E5C" geste="index" />],
    [m("r8", "mon"), <g><Salon s={s} mur="#7A2236" lampe={0.6} /><Hector s={s} x={540 + Math.sin(s * 36) * 4} y={2020} z={1.7} moue="peur" regard={{ x: Math.sin(s * 5), y: 0 }} /></g>],
    [u("r9"), <Gros {...G} qui="ines" moue="choc" />],
    [u("r10"), <g><Salon s={s} mur="#7A2236" lampe={0.5} /><Hector s={s} x={540} y={2000} z={1.6} moue="choc" regard={{ x: 0, y: 0.9 }} /><g transform="rotate(6 540 1250)"><rect x={380} y={1040} width={320} height={260} fill="#FBF8F0" stroke="#D9D2C2" strokeWidth={6} /></g></g>, { entree: "bas" }],
    [m("r10", "il", 2), <Volets s={s} p={prog(s, m("r10", "fermé"), m("r10", "fermé") + 0.5)} />, { chocs: [[m("r10", "fermé") + 0.5, 26]] }],
    [u("r11"), <Gros {...G} qui="gabriel" moue="soupcon" />],
    [m("r11", "ne"), <g><Salon s={s} mur="#4A2F6B" /><Vitrine x={540} y={1330} z={1.7}><Metronome s={s} z={0.95} /></Vitrine></g>],
    [m("r11", "Il"), b, { entree: "frappe", de: { z: 2.2, x: 960, y: 980 }, vers: { z: 3.1, x: 1010, y: 1000 } }],
  ];
  return <><Montage plans={plans} fin={fin} /><Fin s={s} a={fin} b={duree + 1} l1="LA TEMPÊTE A COUPÉ LE COURANT." l2="LA PHOTO DIT NON." /><Karaoke roles={ROLES} y={1420} taille={112} tais={[[mot("accroche", "bougie") - 0.1, u("rappel")], [m("r3", "quelques"), u("r4")], [fin, duree + 1]]} /></>;
};
