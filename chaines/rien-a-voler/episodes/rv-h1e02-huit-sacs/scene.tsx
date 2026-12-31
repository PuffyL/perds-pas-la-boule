import React from "react";

import { E, Frappe, Karaoke, Plan2, prog, useTemps } from "../../../../src/commun";
import { Complice, Hall, Kerbrat, Megaphone, R9, ROLES } from "../../kit";
import { Banque, Carton9, Compteur, Dedans, Liasse, Nuit, Panneau, Rang, Ruban, Sac, Table, TOUS, type Nom } from "../../kit/banque";

const SACS: Record<Nom, string> = { firmin: "#A2543A", berenice: "#C99A2E", sacha: "#2F8F83", octave: "#6A5AA8", nadege: "#3E6FA8", basile: "#B5586B", victor: "#6D7478", maud: "#C2532B" };
const Chips = ({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) => <g transform={`translate(${x} ${y}) rotate(${rot})`}><path d="M-70 -110 H70 L62 0 L70 110 H-70 L-62 0 Z" fill="#F0412E" /><circle r={42} fill={R9.or} /><text y={13} textAnchor="middle" fontFamily="Bowlby" fontSize={32} fill={R9.encre}>CHIPS</text></g>;
const Tournevis = ({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) => <g transform={`translate(${x} ${y}) rotate(${rot})`}><rect x={-9} y={-150} width={18} height={130} fill="#C4D3D8" /><rect x={-24} y={-30} width={48} height={130} rx={18} fill={R9.rouge} /></g>;
const Pomme = ({ x, y }: { x: number; y: number }) => <g transform={`translate(${x} ${y})`}><circle r={58} fill="#7DBB4B" /><path d="M0 -50 Q4 -84 22 -92" stroke="#5A3817" strokeWidth={10} fill="none" /></g>;
const Calculette = ({ x, y }: { x: number; y: number }) => <g transform={`translate(${x} ${y}) rotate(-8)`}><rect x={-90} y={-130} width={180} height={250} rx={18} fill="#2B2F3A" /><rect x={-68} y={-108} width={136} height={56} rx={6} fill="#B9D9B0" />{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-68 + (i % 3) * 48} y={-34 + Math.floor(i / 3) * 44} width={38} height={34} rx={6} fill={i === 8 ? R9.ruban : "#E8E8EC"} />)}</g>;

const Poulet = ({ y }: { y: number }) => <g transform={`translate(0 ${y})`}><path d="M-130 40 Q-140 -90 0 -96 Q140 -90 130 40 Z" fill="#D98A3D" /><path d="M-60 -60 Q0 -84 50 -62" stroke="#F3C27C" strokeWidth={16} strokeLinecap="round" fill="none" />{[-1, 1].map((k) => <g key={k} transform={`translate(${k * 118} -40) rotate(${k * 38})`}><rect x={-13} y={-120} width={26} height={80} rx={12} fill="#FFF3DF" /><ellipse cy={-20} rx={40} ry={58} fill="#C67628" /></g>)}</g>;

/* Une seule information par plan. */
export default () => {
  const { s, d, f, parle, duree } = useTemps();
  const a = (id: string) => d(id) - 0.08, toi = { x: 0, y: 0.15 }, lent = { z: 1 }, pres = { z: 1.07 }, T = d("tombe"), F = f("g2") + 0.5, choix = d("choix");
  const reste = Math.max(0, 600 - 300 * prog(s, f("k1"), F));
  /** Quelqu'un derrière la table, son sac ouvert devant lui. */
  const fouille = (qui: Nom, id: string, fin: string, dedans: React.ReactNode, nom: string, ouvreA = d(id)) => <Plan2 a={a(id)} b={a(fin)} de={lent} vers={pres} dessus={<Panneau txt={nom} c={R9.creme} y={330} />}><Hall s={s} enseigne={false} /><Complice qui={qui} s={s} x={540} y={1690} z={1.15} parle={parle(qui)} regard={s > d(id) + 0.7 ? toi : { x: 0, y: 0.9 }} mg={[-250, -330]} md={[250, -330]} /><Table y={1290} /><Sac x={540} y={1310} z={1.05} c={SACS[qui]} ouvre={E.douce(prog(s, ouvreA, ouvreA + 0.3))}><g transform={`translate(0 ${-150 * E.sortie(prog(s, ouvreA + 0.15, ouvreA + 0.5))})`}>{dedans}</g></Sac></Plan2>;
  return (
    <>
      {/* 1. Où on en est */}
      <Plan2 a={0} b={a("a2")} de={lent} vers={{ z: 1.1, y: 1000 }} dessus={<Panneau txt="CENT MILLIONS" c={R9.or} y={300} />}><Banque z={1.05} />{(["firmin", "maud"] as Nom[]).map((q, i) => <Complice key={q} qui={q} s={s} x={330 + i * 420} y={2010} z={0.92} parle={parle(q)} regard={{ x: 0, y: 0 }} />)}</Plan2>
      <Plan2 a={a("a2")} b={a("a3")} de={lent} vers={{ z: 1.12 }} dessus={<Panneau txt="VIDE" c={R9.rouge} y={300} />}><Dedans argent={false} /></Plan2>
      <Plan2 a={a("a3")} b={a("s1")} de={{ z: 1.04 }} vers={lent} dessus={<Panneau txt="LE VOLEUR EST ICI" c={R9.rouge} y={320} />}><Hall s={s} enseigne={false} /><Rang s={s} parle={parle} regard={(_, i) => ({ x: Math.sin(s * 3 + i * 2.1), y: 0 })} /></Plan2>
      <Plan2 a={a("s1")} b={a("n1")} de={lent} vers={pres}><Hall s={s} enseigne={false} /><Complice qui="sacha" s={s} x={540} y={1850} z={1.28} parle={parle("sacha")} regard={toi} mg={[-220, -780]} md={[220, -780]} gg="paume" gd="paume" /></Plan2>
      <Plan2 a={a("n1")} b={a("b1")} de={lent} vers={pres}><Hall s={s} enseigne={false} /><Complice qui="nadege" s={s} x={540} y={1850} z={1.28} parle={parle("nadege")} regard={{ x: -0.8, y: 0 }} md={[200, -640]} gd="index" rd={-160} /></Plan2>
      {/* 2. Le plan */}
      <Plan2 a={a("b1")} b={a("b2")} de={lent} vers={pres} dessus={<Panneau txt="LE PLAN" c={R9.ruban} />}><Hall s={s} enseigne={false} /><Complice qui="maud" s={s} x={540} y={1890} z={1.28} parle={parle("maud")} regard={toi} md={[200, -660]} gd="paume" rd={-70} /></Plan2>
      <Plan2 a={a("b2")} b={a("b3")} de={lent} vers={{ z: 1.05 }} dessus={<Panneau txt="8 SACS" c={R9.creme} />}><Hall s={s} enseigne={false} />{[930, 1230].map((y) => <g key={y}><rect x={-300} y={y} width={1700} height={34} fill="#B5793F" /><rect x={-300} y={y + 34} width={1700} height={16} fill="#6E431E" /></g>)}{TOUS.map((q, i) => <Sac key={q} x={165 + (i % 4) * 250} y={930 + (i > 3 ? 300 : 0) - 90 * Math.max(0, 1 - Math.abs(prog(s, d("b2") + i * 0.13, d("b2") + i * 0.13 + 0.3) * 2 - 1))} z={0.46} c={SACS[q]} />)}</Plan2>
      <Plan2 a={a("b3")} b={a("k1")} de={lent} vers={pres} dessus={<Panneau txt="ARGENT = VOLEUR" c={R9.or} />}><Hall s={s} enseigne={false} /><Sac x={540} y={1240} z={1.7} ouvre={1} c="#6D7478">{[-110, 0, 110].map((x, i) => <Liasse key={x} x={x} y={-225 - (i % 2) * 50 + Math.sin(s * 3 + i) * 6} rot={x / 8} />)}</Sac></Plan2>
      <Plan2 a={a("k1")} b={a("c1")} de={lent} vers={pres} dessus={<Panneau txt="LA POLICE, DEHORS" c="#9DB4FF" />}><Nuit s={s} /><Kerbrat s={s} x={430} y={1800} z={1.2} moue="blase" parle={parle("kerbrat")} regard={{ x: 0.5, y: -0.2 }} md={[190, -640]} objetD={Megaphone} /></Plan2>
      {/* 3. Les sacs */}
      {fouille("sacha", "c1", "c3", <><Chips x={-80} y={-130} rot={-12} /><Chips x={80} y={-120} rot={10} /></>, "LE SAC DE SACHA", d("c2") - 0.1)}
      {fouille("octave", "c3", "c5", <><Tournevis x={-90} y={-140} rot={-14} /><Tournevis x={-10} y={-150} rot={6} /><Pomme x={100} y={-150} /></>, "LE SAC D'OCTAVE", d("c4") - 0.1)}
      {fouille("nadege", "c5", "c7", <Calculette x={0} y={-120} />, "LE SAC DE NADÈGE", d("c6") - 0.1)}
      {fouille("basile", "c7", "d1", <Poulet y={-100} />, "LE SAC DE BASILE", d("c7"))}
      {/* 4. À toi */}
      <Plan2 a={a("d1")} b={a("e1")} de={lent} vers={{ z: 1.06 }} dessus={<Panneau txt="QUI A PEUR ?" c={R9.or} y={320} />}><Hall s={s} enseigne={false} /><Rang s={s} parle={parle} bouge={(q) => q === "firmin" && s > f("d1") ? Math.sin(s * 46) * 9 : 0} regard={(q) => q === "victor" ? { x: -0.9, y: -0.5 } : toi} /></Plan2>
      <Plan2 a={a("e1")} b={a("e2")} de={lent} vers={pres}><Hall s={s} enseigne={false} /><Complice qui="maud" s={s} x={300} y={1880} z={1.12} parle={parle("maud")} regard={{ x: 0.9, y: 0 }} /><Complice qui="firmin" s={s} x={800 + Math.sin(s * 46) * 7} y={1880} z={1.02} regard={{ x: -0.6, y: 0.4 }} /></Plan2>
      <Plan2 a={a("e2")} b={a("e3")} de={lent} vers={pres}><Hall s={s} enseigne={false} /><Complice qui="firmin" s={s} x={540 + Math.sin(s * 46) * 5} y={1690} z={1.12} parle={parle("firmin")} regard={toi} mg={[-190, -450]} md={[190, -450]} /><Table y={1290} /><Sac x={540} y={1310} z={1.05} c={SACS.firmin} /></Plan2>
      <Plan2 a={a("e3")} b={T} de={lent} vers={pres}><Hall s={s} enseigne={false} /><Complice qui="maud" s={s} x={540} y={1890} z={1.28} parle={parle("maud")} regard={{ x: 0.3, y: 0.7 }} /></Plan2>
      <Plan2 a={T} b={a("s2")} de={{ z: 1.02 }} vers={{ z: 1.12, y: 1000 }}><Hall s={s} enseigne={false} /><Table y={1290} /><Sac x={540} y={1300 - 380 * E.douce(prog(s, T + 0.1, T + 0.6))} z={1.15} rot={-172 * E.douce(prog(s, T + 0.1, T + 0.7))} c={SACS.firmin} ouvre={0.6} />{Array.from({ length: 11 }).map((_, i) => { const p = prog(s, T + 0.55 + i * 0.07, T + 0.95 + i * 0.07), X = 540 + ((i * 197) % 560) - 280; return p <= 0 ? null : <Liasse key={i} x={540 + (X - 540) * p} y={1000 + (250 + (i % 3) * 32) * E.rebond(p)} rot={((i * 53) % 50 - 25) * p} z={1.05} />; })}</Plan2>
      <Plan2 a={a("s2")} b={a("n2")} de={lent} vers={pres} dessus={<Panneau txt="L'ARGENT !" c={R9.or} />}><Hall s={s} enseigne={false} />{(["octave", "sacha", "basile"] as Nom[]).map((q, i) => <Complice key={q} qui={q} s={s} x={150 + i * 390} y={1820} z={i === 1 ? 1.12 : 0.92} parle={parle(q)} regard={{ x: i === 1 ? 0 : i ? -0.4 : 0.4, y: 0.9 }} mg={i === 1 ? [-220, -780] : undefined} md={i === 1 ? [220, -780] : undefined} gg="paume" gd="paume" />)}</Plan2>
      <Plan2 a={a("n2")} b={a("f2")} de={lent} vers={pres} dessus={<Panneau txt="BANQUE COMÈTE" c={R9.creme} />}><Hall s={s} enseigne={false} /><Complice qui="nadege" s={s} x={540} y={1890} z={1.28} parle={parle("nadege")} regard={{ x: 0.7, y: 0.3 }} md={[190, -560]} /><Liasse x={775} y={1160} z={1.5} rot={-8} /></Plan2>
      <Plan2 a={a("f2")} b={a("g1")} de={lent} vers={pres}><Hall s={s} enseigne={false} /><Complice qui="firmin" s={s} x={540} y={1860} z={1.28} parle={parle("firmin")} regard={toi} mg={[-230, -470]} md={[230, -470]} gg="paume" gd="paume" rg={180} rd={0} /></Plan2>
      {/* 5. Coupable ? */}
      <Plan2 a={a("g1")} b={a("g2")} de={lent} vers={pres}><Hall s={s} enseigne={false} /><Complice qui="maud" s={s} x={300} y={1880} z={1.12} parle={parle("maud")} regard={{ x: 0.9, y: 0 }} /><Complice qui="firmin" s={s} x={800} y={1880} z={1.02} regard={{ x: -0.9, y: 0.1 }} /></Plan2>
      <Plan2 a={a("g2")} b={F} de={lent} vers={{ z: 1.14 }}><Hall s={s} enseigne={false} /><Complice qui="maud" s={s} x={540} y={1890} z={1.28} parle={parle("maud")} regard={toi} tete={-5} /></Plan2>
      <Plan2 a={F} b={duree + 1} de={lent} vers={pres} dessus={<><Frappe txt="FIRMIN : COUPABLE ?" a={F + 0.05} y={400} taille={170} c={R9.or} rot={0} /><Ruban s={s} a={F + 0.8} txt="À SUIVRE" y={1400} taille={110} /></>}><rect x={-300} y={-300} width={1700} height={2600} fill={R9.nuit} /><Carton9 s={s} /></Plan2>
      <Compteur s={s} a={f("k1") + 0.1} b={F} txt={`LA POLICE ENTRE DANS ${Math.floor(reste / 60)}:${String(Math.floor(reste % 60)).padStart(2, "0")}`} rouge={reste < 420} />
      <Karaoke roles={ROLES} y={1400} taille={104} yParLigne={{ a1: 1590, b2: 1400, a3: 1370, d1: 1370 }} max={24} tais={[[choix, choix + 0.3], [F, duree + 1]]} />
    </>
  );
};
