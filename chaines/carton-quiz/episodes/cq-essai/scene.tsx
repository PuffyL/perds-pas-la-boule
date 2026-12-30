import React from "react";
import { E, Karaoke, Plan2, prog, useTemps } from "../../../../src/commun";
import { Banc, Carton, Chrono, Come, Escalier, Lison, Marco, Plateau, Question, ROLES, Regie, Silhouette } from "../../kit";

/* Le banc d'essai de la chaîne : chaque personnage et chaque décor une fois. Il ne se publie pas. */
export default () => {
  const { s, d, f, parle, duree } = useTemps(), q = d("q") - 0.06, t0 = d("t"), r = d("l1") - 0.05;
  return (
    <>
      <Plan2 a={0} b={d("l0") - 0.06} de={{ z: 1.02 }} vers={{ z: 1.1 }} chocs={[[0.05, 18]]}><Plateau s={s} /><Marco s={s} x={500} y={1560} z={1.2} moue="malin" parle={parle("marco")} md={[250, -560]} rd={-70} objetD={<Carton />} /></Plan2>
      <Plan2 a={d("l0") - 0.06} b={q} entree="gauche" de={{ z: 1 }} vers={{ z: 1.08 }}><Plateau s={s} tour={0.3} /><Banc x={800} y={1500} z={0.9} s={s} /><Lison s={s} x={360} y={1580} z={1.15} moue="blase" parle={parle("lison")} regard={{ x: 0.7, y: 0 }} /></Plan2>
      <Plan2 a={q} b={r} entree="frappe" de={{ z: 1 }} vers={{ z: 1.05 }} dessus={<Question s={s} etage={1} q="Combien de joueurs dans une équipe de rugby à quinze ?" choix={["Treize", "Quinze", "Vingt-trois"]} bonne={1} t={[q, q + 0.6, q + 0.9, q + 1.2]} revele={r - 0.4} choisie={[1, r - 0.9]} />}><Plateau s={s} tour={1 - prog(s, t0, r)} /><Silhouette x={250} y={1640} s={s} /><Silhouette x={830} y={1640} s={s + 0.4} pose="leve" /><Chrono t={(s - t0) * 1.9} y={1400} /></Plan2>
      <Plan2 a={r} b={d("c0") - 0.06} entree="frappe" eclair de={{ z: 1.0, y: 1000 }} vers={{ z: 1.12, y: 940 }}><Plateau s={s} sol={1500} /><Escalier s={s} marche={2} y={1560} z={1.02} /><Lison s={s} x={540} y={1470} z={0.52} moue="sourire" parle={parle("lison")} /></Plan2>
      <Plan2 a={d("c0") - 0.06} b={d("r0") - 0.06} entree="droite" de={{ z: 1 }} vers={{ z: 1.1 }}><Plateau s={s} teinte="#3A2A9A" /><Come s={s} x={540} y={2150} z={2} moue="soupcon" parle={parle("come")} regard={{ x: -0.6, y: 0 }} md={[60, -430]} gd="index" rd={-80} /></Plan2>
      <Plan2 a={d("r0") - 0.06} b={duree + 1} entree="bas" de={{ z: 1 }} vers={{ z: 1.08 }}><Regie s={s} /></Plan2>
      <Karaoke roles={ROLES} y={1500} tais={[[q, r]]} />
    </>
  );
};
