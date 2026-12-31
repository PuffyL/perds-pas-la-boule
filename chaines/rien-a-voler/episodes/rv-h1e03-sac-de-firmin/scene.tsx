import React from "react";

import { E, Frappe, Karaoke, Plan2, prog, useTemps } from "../../../../src/commun";
import { Carton, Complice, Hall, R9, ROLES } from "../../kit";
import { Deux, Liasse, Panneau, Rang, Ruban, Sac, Table, TOUS, Un, type Nom } from "../../kit/banque";

const Lampe = ({ y = 1700 }) => <ellipse cx={540} cy={y} rx={620} ry={220} fill="#fff" opacity={0.05} />;
/** Des yeux dans le noir. */
const Yeux = ({ x, y, z = 1, s, rx = 0, ry = 0, i = 0 }: { x: number; y: number; z?: number; s: number; rx?: number; ry?: number; i?: number }) => <g transform={`translate(${x} ${y}) scale(${z})`}><rect x={-140} y={-120} width={280} height={280} fill="#0C1830" />{[-62, 62].map((k) => <g key={k} transform={`translate(${k} 0)`}><circle r={30} fill={R9.creme} /><circle cx={rx * 12} cy={ry * 12} r={14} fill="#05080B" /></g>)}</g>;
const Noir = () => <rect x={-900} y={-900} width={2900} height={3800} fill="#13233F" />;
/** L'étiquette d'une liasse, en très gros. */
const Etiquette = ({ s }: { s: number }) => <g transform={`translate(540 880) rotate(${-4 + Math.sin(s * 1.5)})`}><rect x={-440} y={-240} width={880} height={480} rx={36} fill="#6FAE80" /><rect x={-440} y={-240} width={880} height={400} rx={36} fill="#A9D8B4" /><rect x={-270} y={-240} width={540} height={480} fill={R9.creme} /><text y={-120} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={52} fill={R9.encre}>SORTI DU COFFRE</text><text y={92} textAnchor="middle" fontFamily="Bowlby" fontSize={164} fill={R9.rouge}>18:00</text><text y={190} textAnchor="middle" fontFamily="Rubik" fontWeight={800} fontSize={44} fill={R9.encre}>BANQUE COMÈTE</text></g>;
/** La photo de 18 h : qui est dans le camion ? */
const Photo = ({ s, cible = 0 }: { s: number; cible?: number }) => <g transform="translate(540 900) rotate(-1.5)"><rect x={-480} y={-470} width={960} height={960} rx={14} fill="#FFFDF6" /><rect x={-440} y={-430} width={880} height={780} fill="#36525C" /><rect x={-440} y={-430} width={880} height={70} fill="#24383F" /><rect x={-440} y={250} width={880} height={100} fill="#24383F" />
  {(["berenice", "sacha", "octave", "nadege", "firmin", "basile", "maud"] as Nom[]).map((q, i) => <g key={q} transform={`translate(${i < 4 ? -320 + i * 212 : -214 + (i - 4) * 214} ${i < 4 ? -210 : 90}) scale(.6)`}><path d="M-150 340 Q-150 130 0 130 Q150 130 150 340 Z" fill={R9.combi} /><Carton qui={q} s={s} regard={{ x: 0, y: 0 }} /></g>)}
  <text x={0} y={440} textAnchor="middle" fontFamily="Bowlby" fontSize={62} fill={R9.encre}>CAMION, 18:00</text>
  {cible > 0 && <circle cx={-214} cy={84} r={142} fill="none" stroke={R9.or} strokeWidth={18} pathLength={1} strokeDasharray={`${cible} 1`} />}</g>;

export default () => {
  const { s, d, f, parle, duree } = useTemps();
  const a = (id: string) => d(id) - 0.08, toi = { x: 0, y: 0.15 }, lent = { z: 1 }, pres = { z: 1.07 }, T = d("noir") + 0.15, F = f("e3") + 0.45, X = d("x1");
  const tas = <>{[-150, 0, 150].map((x, i) => <Liasse key={x} x={540 + x} y={1250 - (i === 1 ? 70 : 0)} z={1.15} rot={x / 20} />)}</>;
  return (
    <>
      <Plan2 a={0} b={a("s1")} de={lent} vers={pres} dessus={<Panneau txt="LE SAC DE FIRMIN" c={R9.or} y={330} />}><Hall s={s} enseigne={false} /><Complice qui="firmin" s={s} x={540 + Math.sin(s * 40) * 4} y={1690} z={1.12} regard={{ x: 0, y: 0.9 }} mg={[-230, -330]} md={[230, -330]} /><Table y={1290} /><Sac x={540} y={1310} z={1.05} c="#A2543A" ouvre={1}>{[-110, 0, 110].map((x, i) => <Liasse key={x} x={x} y={-235 - (i % 2) * 40} rot={x / 8} />)}</Sac></Plan2>
      <Un qui="sacha" s={s} a={a("s1")} b={a("f1")} parle={parle("sacha")} titre="COUPABLE !" c={R9.rouge} md={[210, -640]} gd="index" rd={-30} />
      <Un qui="firmin" s={s} a={a("f1")} b={a("b1")} parle={parle("firmin")} mg={[-230, -470]} md={[230, -470]} gg="paume" gd="paume" rg={180} rd={0} />
      <Un qui="maud" s={s} a={a("b1")} b={a("n1")} parle={parle("maud")} titre="IL FAUT UNE PREUVE" />
      <Plan2 a={a("n1")} b={a("s2")} de={lent} vers={pres} dessus={s > d("n2") - 0.05 ? <Panneau txt="10 000 €" c={R9.or} /> : undefined}><Hall s={s} enseigne={false} /><Complice qui="nadege" s={s} x={540} y={1690} z={1.15} parle={parle("nadege")} regard={{ x: Math.sin(s * 9) * 0.6, y: 0.9 }} mg={[-200, -330]} md={[200, -330]} /><Table y={1290} />{tas}</Plan2>
      <Un qui="sacha" s={s} a={a("s2")} b={a("n3")} parle={parle("sacha")} gg="paume" gd="paume" mg={[-230, -480]} md={[230, -480]} rg={180} rd={0} />
      <Plan2 a={a("n3")} b={a("c1")} de={lent} vers={pres} dessus={<Panneau txt="100 MILLIONS VOLÉS" c={R9.rouge} />}><rect x={-300} y={-300} width={1700} height={2600} fill={R9.nuit} /><rect x={340} y={580} width={400} height={690} rx={20} fill="#000" opacity={0.35} />{Array.from({ length: 14 }).map((_, i) => <rect key={i} x={356} y={1214 - i * 47} width={368} height={40} rx={5} fill="none" stroke="#5E8A6B" strokeWidth={5} strokeDasharray="16 12" />)}<rect x={356} y={1214} width={368} height={40} rx={5} fill={R9.or} /><path d="M880 1234 H770 M800 1206 L768 1234 L800 1262" stroke={R9.or} strokeWidth={14} fill="none" strokeLinecap="round" /></Plan2>
      <Un qui="maud" s={s} a={a("c1")} b={d("c1") + 1.15} parle={parle("maud")}><Liasse x={800} y={1180} z={1.7} rot={-8} /></Un>
      <Plan2 a={d("c1") + 1.15} b={a("c2")} de={lent} vers={{ z: 1.08 }}><rect x={-300} y={-300} width={1700} height={2600} fill={R9.petrole} /><Etiquette s={s} /></Plan2>
      <Plan2 a={a("c2")} b={a("o1")} de={lent} vers={{ z: 1.03 }} dessus={<Panneau txt="OÙ EST FIRMIN ?" c={R9.or} y={300} />}><rect x={-300} y={-300} width={1700} height={2600} fill={R9.petrole} /><Photo s={s} /></Plan2>
      <Un qui="octave" s={s} a={a("o1")} b={a("o2")} parle={parle("octave")} md={[190, -690]} gd="index" rd={-90} titre="OCTAVE SAIT !" c="#C9B8FF" />
      <Plan2 a={a("o2")} b={a("d1")} de={lent} vers={{ z: 1.05 }} dessus={<Panneau txt="FIRMIN ÉTAIT LÀ" c={R9.or} y={300} />}><rect x={-300} y={-300} width={1700} height={2600} fill={R9.petrole} /><Photo s={s} cible={E.douce(prog(s, d("o2") + 0.2, d("o2") + 0.8))} /></Plan2>
      <Un qui="firmin" s={s} a={a("d1")} b={a("d2")} parle={parle("firmin")} titre="INNOCENT" c="#7FE0A8" mg={[-230, s > d("f2") - 0.05 ? -760 : -470]} md={[230, s > d("f2") - 0.05 ? -760 : -470]} gg="paume" gd="paume" />
      <Un qui="maud" s={s} a={a("d2")} b={a("s3")} parle={parle("maud")} titre="C'EST UN PIÈGE" c={R9.rouge} />
      <Deux s={s} a={a("s3")} b={T} g="sacha" d="firmin" parle={parle} />
      {/* Le noir : sept paires d'yeux */}
      <Plan2 a={T} b={a("e1")} de={lent} vers={pres} dessus={<Panneau txt="QUI A ÉTEINT ?" c={R9.or} />}><Noir />{TOUS.filter((q) => q !== "victor").map((q, i) => <Yeux key={q} s={s} i={i} x={(i < 4 ? 165 + i * 250 : 290 + (i - 4) * 250) + (q === "firmin" && s > d("f4") ? Math.sin(s * 44) * 7 : 0)} y={i < 4 ? 760 : 1050} z={q === "firmin" ? 0.95 : 0.75} rx={Math.sin(s * 3 + i)} />)}</Plan2>
      <Plan2 a={a("e1")} b={X - 0.55} de={lent} vers={pres}><Noir /><g opacity={0.42}><Complice qui="maud" s={s} x={540} y={1890} z={1.28} parle={parle("maud")} regard={{ x: 0.9, y: 0 }} /></g></Plan2>
      <Plan2 a={X - 0.55} b={a("e2")} de={lent} vers={{ z: 1.1 }} dessus={<Panneau txt="QUI PARLE ?" c={R9.or} />}><Noir /><Lampe /><circle cx={540} cy={930} r={430} fill="#8FC7FF" opacity={0.08 + 0.02 * Math.sin(s * 9)} /><circle cx={540} cy={930} r={270} fill="#8FC7FF" opacity={0.1} /><g transform="translate(540 940) rotate(8)"><rect x={-95} y={-190} width={190} height={370} rx={30} fill="#1B2630" /><rect x={-78} y={-168} width={156} height={312} rx={16} fill="#CFE8FF" /><text y={-40} textAnchor="middle" fontFamily="Bowlby" fontSize={20} fill="#1B2630">MONSIEUR</text>{[0, 1, 2].map((i) => <circle key={i} r={10} cx={-34 + i * 34} cy={40} fill="#1B2630" opacity={Math.floor(s * 4) % 3 === i ? 1 : 0.3} />)}</g><path d="M700 1500 L650 1130" stroke="#0E2A33" strokeWidth={130} strokeLinecap="round" /><circle cx={640} cy={1100} r={62} fill="#26343A" /></Plan2>
      <Un qui="maud" s={s} a={a("e2")} b={F} parle={parle("maud")} titre={s > d("e3") ? "UN COMPLICE ?" : undefined} c={R9.rouge}><rect x={-900} y={-900} width={2900} height={3800} fill="#04090C" opacity={0.45} /></Un>
      <Plan2 a={F} b={duree + 1} de={lent} vers={pres} dessus={<><Frappe txt="QUI EST MONSIEUR ?" a={F + 0.05} y={440} taille={170} c={R9.or} rot={0} /><Ruban s={s} a={F + 0.8} txt="À SUIVRE" y={1400} taille={110} /></>}><Noir />{TOUS.filter((q) => q !== "victor").map((q, i) => <Yeux key={q} s={s} i={i} x={i < 4 ? 165 + i * 250 : 290 + (i - 4) * 250} y={i < 4 ? 820 : 1080} z={0.75} rx={Math.sin(s * 2 + i)} />)}</Plan2>
      <Karaoke roles={ROLES} y={1400} taille={104} yParLigne={{ c2: 1560, o2: 1560, a1: 1440 }} max={24} tais={[[d("choix"), d("choix") + 0.3], [F, duree + 1]]} />
    </>
  );
};
