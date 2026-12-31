import React from "react";
import { E, Karaoke, Plan2, prog, useTemps } from "../../../../src/commun";
import { Billets, Caisse, Choix, Coffre, Complice, Hall, Kerbrat, Megaphone, Montel, PhotoHall, PlanFeutre, ROLES, RideauFer, Solange, VISAGES, VueCarton } from "../../kit";

/* Le banc d'essai de la chaîne : chaque personnage et chaque décor une fois. Il ne se publie pas. */
const TOUS = Object.keys(VISAGES) as (keyof typeof VISAGES)[];
export default () => {
  const { s, d, parle, mot, duree } = useTemps(), t0 = d("t");
  return (
    <>
      <Plan2 a={0} b={d("m1") - 0.06} de={{ z: 1 }} vers={{ z: 1.08 }} dessus={<VueCarton s={s} point large={E.entree(prog(s, 1.2, 1.9))} />}><Hall s={s} chariot={200 + s * 40} /><Complice qui="maud" s={s} x={540} y={1900} z={1.6} parle={parle("maud")} regard={{ x: 0, y: 0.2 }} md={[60, -480]} gd="index" rd={-88} /></Plan2>
      <Plan2 a={d("m1") - 0.06} b={d("s0") - 0.06} entree="frappe" de={{ z: 1 }} vers={{ z: 1.05 }} dessus={<PlanFeutre s={s} t={[mot("m1", "entre") - 0.1, mot("m1", "pose") - 0.1, mot("m1", "sort") - 0.1]} gestes={["On entre", "On pose", "On sort"]} faits={1} rate={2} />}><Hall s={s} enseigne={false} /><PhotoHall x={540} y={980} boules={[1, 2, 3, 4, 5, 6]} badge="ESSAI" /></Plan2>
      <Plan2 a={d("s0") - 0.06} b={d("f0") - 0.06} entree="gauche" de={{ z: 1 }} vers={{ z: 1.1 }}><Hall s={s} /><Complice qui="sacha" visage s={s} x={540} y={1900} z={1.6} moue="peur" parle={parle("sacha")} /></Plan2>
      <Plan2 a={d("f0") - 0.06} b={t0} entree="frappe" de={{ z: 1 }} vers={{ z: 1.1 }} chocs={[[d("f0") + 0.2, 26]]}><Hall s={s} /><Complice qui="firmin" visage s={s} x={540} y={1650} z={1.2} moue="sourire" parle={parle("firmin")} mg={[-150, -400]} md={[150, -400]} objetG={<g />} /><Caisse x={530} y={1240} z={1.1} txt="600 000" /></Plan2>
      <Plan2 a={t0} b={d("k0") - 0.06} entree="bas" de={{ z: 1 }} vers={{ z: 1.06 }} dessus={<Choix t={(s - t0) * 1.9} a="OUVRIR" b="ATTENDRE" />}><Hall s={s} enseigne={false} /><Coffre s={s} y={800} z={0.95} trappe={prog(s, t0, t0 + 1)} ecran="DÉPÔT NON PRÉVU" alerte /></Plan2>
      <Plan2 a={d("k0") - 0.06} b={d("n0") - 0.06} entree="droite" de={{ z: 1 }} vers={{ z: 1.08 }}><Hall s={s} alarme={1} enseigne={false} /><RideauFer ferme={E.rebond(prog(s, d("k0"), d("k0") + 0.7))} /><Kerbrat s={s} x={480} y={1640} z={1.2} moue="blase" parle={parle("kerbrat")} md={[190, -600]} objetD={Megaphone} /></Plan2>
      <Plan2 a={d("n0") - 0.06} b={d("z0") - 0.06} entree="haut" de={{ z: 1 }} vers={{ z: 1.05 }}><Hall s={s} /><Billets s={s} />{TOUS.map((q, i) => <Complice key={q} qui={q} visage={Math.floor(s * 1.2) % 2 === i % 2} s={s} x={150 + (i % 4) * 258} y={1290 + Math.floor(i / 4) * 420} z={0.62} parle={parle(q)} moue="sourire" />)}</Plan2>
      <Plan2 a={d("z0") - 0.06} b={duree + 1} entree="gauche" de={{ z: 1 }} vers={{ z: 1.06 }}><Hall s={s} chariot={880} /><Solange s={s} x={330} y={1600} z={1.15} moue="sourire" parle={parle("solange")} /><Montel s={s} x={770} y={1600} z={1.15} moue="malin" parle={parle("montel")} /></Plan2>
      <Karaoke roles={ROLES} y={1500} />
    </>
  );
};
