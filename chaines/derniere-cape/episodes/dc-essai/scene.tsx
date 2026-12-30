import React from "react";
import { E, Karaoke, Plan2, prog, useTemps } from "../../../../src/commun";
import { Compteur, Emporte, Etiquette, Fer, Groupe, HEROS, Heros, LaCape, MadamePli, Pressing, QuiEnvoyer, ROLES, Telephone } from "../../kit";

/* Le banc d'essai de la chaîne : chaque personnage et chaque décor une fois. Il ne se publie pas. */
export default () => {
  const { s, d, parle, duree } = useTemps(), t0 = d("t"), tous = d("v0") - 0.06;
  return (
    <>
      <Plan2 a={0} b={d("e0") - 0.06} de={{ z: 1 }} vers={{ z: 1.08 }}><Pressing s={s} /><MadamePli s={s} x={540} y={1640} z={1.25} moue="blase" parle={parle("pli")} md={[230, -600]} gd="index" rd={-70} /></Plan2>
      <Plan2 a={d("e0") - 0.06} b={d("t0") - 0.06} entree="bas" de={{ z: 1 }} vers={{ z: 1.08 }} dessus={<Etiquette s={s} a={d("e0") + 0.1} n={1} pouvoir="Il vole" />}><Pressing s={s} machines={false} /><Heros n={1} s={s} x={540} y={1560 + Math.sin(s * 3) * 20} z={1.1} moue="rire" parle={parle("eclat")} mg={[-190, -300]} md={[200, -880]} /></Plan2>
      <Plan2 a={d("t0") - 0.06} b={d("p1") - 0.06} entree="frappe" de={{ z: 1 }} vers={{ z: 1.1 }}><Pressing s={s} /><LaCape x={800} y={1500} z={1.1} s={s} marque={1} fume={1} /><Fer x={800} y={1500} z={0.9} chaud={1 - prog(s, d("t0"), d("p1") - 0.3)} /><Heros n={24} s={s} x={360} y={1620} z={1.2} moue="peur" parle={parle("tiede")} md={[300, -330]} gd="paume" rd={0} /></Plan2>
      <Plan2 a={d("p1") - 0.06} b={d("b0") - 0.06} entree="droite" de={{ z: 1 }} vers={{ z: 1.04 }}><Pressing s={s} machines={false} /><Groupe s={s} y={640} combien={23} /><QuiEnvoyer s={s} t={(s - t0) * 1.9} choix={[1, 13, 24]} /></Plan2>
      <Plan2 a={d("b0") - 0.06} b={tous} entree="frappe" de={{ z: 1 }} vers={{ z: 1.05 }}><Pressing s={s} /><Telephone x={880} y={1500} s={s} sonne /><Emporte x={440} y={1600} p={prog(s, d("p2"), tous)}><Heros n={13} s={s} x={0} y={0} z={1.05} moue={s > d("p2") ? "choc" : "neutre"} parle={parle("bocal")} /></Emporte><Compteur s={s} a={d("b0")} valeurs={[[0, 24], [d("p2") + 0.3, 23]]} y={420} /></Plan2>
      <Plan2 a={tous} b={duree + 1} entree="haut" de={{ z: 1 }} vers={{ z: 1.02 }}><Pressing s={s} machines={false} />{Object.keys(HEROS).map(Number).map((n, i) => <Heros key={n} n={n} s={s} x={125 + (i % 6) * 166} y={(n === 19 ? -14 : 0) + 640 + Math.floor(i / 6) * 320} z={0.36} moue={n === 9 ? "peur" : "sourire"} parle={n === 19 ? parle("trois-centimetres") : 0} />)}</Plan2>
      <Karaoke roles={ROLES} y={1700} />
    </>
  );
};
