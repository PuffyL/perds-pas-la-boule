import React from "react";
import { E, Karaoke, Plan2, prog, useTemps } from "../../../../src/commun";
import { Basile, Canne, CinqSecondes, Delmas, Detail, Diapason, Fenetre, Gabriel, Hector, Ines, Irene, Loup, Mathilde, Metronome, ROLES, Salon, Suspects, Vitrine } from "../../kit";

/* Le banc d'essai de la chaîne : chaque personnage et chaque décor une fois. Il ne se publie pas. */
export default () => {
  const { s, d, parle, mot, duree } = useTemps(), t0 = d("t");
  return (
    <>
      <Plan2 a={0} b={d("i0") - 0.06} de={{ z: 1 }} vers={{ z: 1.1 }}><Salon s={s} /><Gabriel s={s} x={520} y={2080} z={1.9} moue="malin" clin={s > 1.2} parle={parle("gabriel")} md={[170, -560]} rd={-80} objetD={<Diapason z={0.8} />} /></Plan2>
      <Plan2 a={d("i0") - 0.06} b={d("h0") - 0.06} entree="gauche" de={{ z: 1 }} vers={{ z: 1.06 }}><Salon s={s} mur="#4A2F6B" /><Fenetre x={320} y={1130} z={1.05} s={s} ouverte={0.8} rideau="arrache" /><Vitrine x={820} y={1480} z={1.1} brisee /><Detail s={s} a={mot("i0", "ouverte") - 0.1} n={1} txt="ouverte" x={140} y={1260} cx={320} cy={780} r={230} /><Detail s={s} a={mot("i0", "brisée") - 0.1} n={2} txt="brisée" x={700} y={1580} cx={820} cy={1080} r={190} /></Plan2>
      <Plan2 a={d("h0") - 0.06} b={d("d0") - 0.06} entree="frappe" de={{ z: 1 }} vers={{ z: 1.1 }} chocs={[[d("h0") + 0.1, 20]]}><Salon s={s} mur="#7A2236" /><Hector s={s} x={300} y={1600} z={1.15} moue="colere" parle={parle("hector")} md={[230, -620]} gd="index" rd={-40} /><Ines s={s} x={800} y={1600} z={1.15} moue="blase" regard={{ x: -0.8, y: 0 }} /></Plan2>
      <Plan2 a={d("d0") - 0.06} b={t0} entree="droite" de={{ z: 1 }} vers={{ z: 1.08 }}><Salon s={s} /><Delmas s={s} x={560} y={1600} z={1.2} moue="sourire" parle={parle("delmas")} md={[210, -320]} rd={90} objetD={<Canne />} mg={[-240, -520]} gg="paume" rg={-140} /></Plan2>
      <Plan2 a={t0} b={d("m0") - 0.06} entree="frappe" de={{ z: 1 }} vers={{ z: 1.15 }} dessus={<CinqSecondes t={(s - t0) * 1.9} indice="regarde le rebord" />}><Salon s={s} lampe={0.6} /><Fenetre x={540} y={1130} z={1.3} s={s} tombe /></Plan2>
      <Plan2 a={d("m0") - 0.06} b={duree + 1} entree="frappe" de={{ z: 1 }} vers={{ z: 1.06 }}><Salon s={s} /><Vitrine x={540} y={1440} z={0.8}><Metronome s={s} /></Vitrine><Mathilde s={s} x={150} y={1620} z={0.98} moue="soupcon" parle={parle("mathilde")} /><Basile s={s} x={400} y={1660} z={0.98} moue="triste" parle={parle("basile")} /><Irene s={s} x={680} y={1660} z={0.98} moue="blase" parle={parle("irene")} /><Loup s={s} x={930} y={1620} z={0.98} moue="peur" parle={parle("loup")} /><Suspects s={s} a={d("m0")} partis={2} /></Plan2>
      <Karaoke roles={ROLES} y={1500} />
    </>
  );
};
