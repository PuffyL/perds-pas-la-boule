import React from "react";
import { Boule, C, Coche, E, Etiquette, Fond, GrosTexte, L, Perso, Plan, Rayons, Scene, borne, entre, melange, pop, prog, secousse, useTemps } from "../kit";
import { DemiBarbe, HUGO } from "./Gens";
import { Carton, Jauge } from "./Panneau";
import { Cadran, Ciel, Contour, V } from "./Ville";

/* Les passages qui reviennent à chaque épisode. Tout est calé sur les instants qu'on leur donne. */

/** Hugo, toujours habillé pareil. `barbe` : à moitié rasé (épisode 1). */
export const Hugo: React.FC<Partial<React.ComponentProps<typeof Perso>> & { x: number; y: number; barbe?: boolean; sens?: 1 | -1 }> = ({ barbe = false, sens = 1, ...p }) => (
  <Perso ombre={false} {...p} tenue={{ ...HUGO, ...p.tenue }} tete={barbe ? <DemiBarbe sens={sens} /> : p.tete} />
);

/** La seconde de trop : un petit trait corail qui file. */
export const Seconde: React.FC<{ x: number; y: number; rot?: number; z?: number }> = ({ x, y, rot = 0, z = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`}><rect x={-34} y={-86} width={68} height={172} rx={34} fill={C.corail} opacity={0.22} /><rect x={-19} y={-68} width={38} height={136} rx={19} fill={C.corail} stroke={C.encre} strokeWidth={8} /></g>
);

/** Une bulle de parole. (x, y) = son centre ; la pointe part en bas à gauche, ou à droite avec `pointe={1}`. */
export const Bulle: React.FC<{ x: number; y: number; txt: string; a: number; b?: number; taille?: number; couleur?: string; fond?: string; pointe?: 1 | -1 }> = ({ x, y, txt, a, b = 1e9, taille = 72, couleur = C.encre, fond = C.creme, pointe = -1 }) => {
  const { s } = useTemps();
  if (s < a || s > b + 0.2) return null;
  const l = txt.split("\n"), w = Math.max(...l.map((t) => t.length)) * taille * 0.4 + 60, h = (l.length * taille * 1.04) / 2 + 36;
  return (
    <g transform={`translate(${x} ${y}) scale(${pop(s, a, 0.4) * (1 - E.entree(prog(s, b, b + 0.16)))})`}>
      <path d={`M${-w + 48} ${-h} H${w - 48} a48 48 0 0 1 48 48 V${h - 48} a48 48 0 0 1 -48 48 H${pointe < 0 ? -w * 0.4 : w * 0.72} L${pointe * w * 0.62} ${h + 84} L${pointe < 0 ? -w * 0.72 : w * 0.4} ${h} H${-w + 48} a48 48 0 0 1 -48 -48 V${-h + 48} a48 48 0 0 1 48 -48 Z`} fill={fond} stroke={C.encre} strokeWidth={9} strokeLinejoin="round" />
      {l.map((t, i) => <text key={i} textAnchor="middle" y={(i - (l.length - 1) / 2) * taille * 1.04 + taille * 0.36} fontFamily="Bowlby" fontSize={taille} fill={couleur}>{t}</text>)}
    </g>
  );
};

/**
 * La règle, en version courte (épisodes 2 et suivants).
 * a : début. prise : la seconde emporte la chose. oubli : tout le monde oublie. nom : la boule va le dire. retour : elle revient. b : fin.
 */
export const Regle: React.FC<{ a: number; prise: number; oubli: number; nom: number; retour: number; b: number }> = ({ a, prise, oubli, nom, retour, b }) => {
  const T = useTemps(), { s } = T;
  const chose = (o: number, plein: boolean) => (<g opacity={o}><rect x={-130} y={-130} width={260} height={260} rx={58} fill={plein ? C.jaune : "none"} stroke={plein ? C.encre : C.creme} strokeWidth={11} strokeDasharray={plein ? undefined : "26 24"} strokeLinecap="round" /><text textAnchor="middle" y={66} fontFamily="Bowlby" fontSize={190} fill={plein ? C.encre : C.creme}>?</text></g>);
  return (
    <>
      <Plan a={a} b={nom} entree="bas" sortie="coupe" duree={0.28}>
        {(() => {
          const q = E.entree(prog(s, prise - 0.5, prise)), f = E.entree(prog(s, prise + 0.1, prise + 0.55)), k = secousse(s, prise, 18, 0.4), v = prog(s, oubli, oubli + 0.7);
          return (<Scene camera={{ x: 540 + k.x, y: 960 + k.y, z: 1 + 0.03 * prog(s, a, nom) }}>
            <Ciel etoiles={0} /><Rayons y={820} couleur="#15484C" vitesse={6} />
            <Cadran x={540} y={820} r={262} h={11} m={59} sec={s < prise - 0.5 ? 59 : 60} />
            {s > prise - 0.02 && s < prise + 0.6 ? null : null}
            <g transform={`translate(540 ${820}) scale(${s < prise ? pop(s, a + 0.1, 0.4) : 1})`}>{s < prise + 0.06 ? chose(1, true) : chose(0.95 * (1 - v), false)}</g>
            {s > prise - 0.55 && s < prise + 0.6 && <Seconde x={f > 0 ? 540 + f * 640 : 540 - (1 - q) * 520} y={f > 0 ? 820 - f * 700 : 820 - 700 * (1 - q)} rot={f > 0 ? 40 : -36} z={1.15} />}
            {f > 0 && f < 1 && <g transform={`translate(${540 + f * 640} ${820 - f * 700}) scale(${0.5 * (1 - f)})`}>{chose(1, true)}</g>}
          </Scene>);
        })()}
      </Plan>
      <Plan a={nom} b={b} entree="coupe" sortie="gauche" duree={0.28}>
        <Fond couleur={V.cielHaut} halo={V.cielMilieu} />
        <Scene camera={{ x: 540, y: 960, z: entre(s, nom, nom + 0.16, 1.2, 1, E.vive) }}>
          <Rayons y={900} couleur="#12414A" vitesse={16} />
          <Contour e={9}><Boule x={330} y={1060 - Math.abs(Math.sin(prog(s, retour, retour + 0.45) * Math.PI)) * 70} r={220} peau="lisse" couleur={C.jaune} s={s} parle={T.parle("boule")} humeur={s > retour ? "sourire" : "malin"} regard={{ x: 0.55, y: -0.45 }} /></Contour>
          <Bulle x={650} y={640} txt="…  !" a={nom + 0.1} b={retour - 0.05} taille={110} />
          {s >= retour && <g transform={`translate(740 720) scale(${pop(s, retour, 0.45)}) rotate(${Math.sin(s * 5) * 4})`}>{chose(1, true)}</g>}
        </Scene>
      </Plan>
    </>
  );
};

/** La jauge en grand : elle monte à `n`, puis montre ce qui arrive à 60, puis va se ranger dans le bandeau. */
export const GrandeJauge: React.FC<{ a: number; b: number; n: number; soixante: number; arrete: number }> = ({ a, b, n, soixante, arrete }) => {
  const { s } = useTemps(), stop = s >= arrete && s < arrete + 0.6;
  const v = s < soixante - 0.1 ? entre(s, a + 0.1, a + 0.75, 0, n, E.sortie) : s < arrete + 0.62 ? entre(s, soixante - 0.1, arrete - 0.02, n, 60, E.entree) : n;
  const f = E.douce(prog(s, b - 0.4, b - 0.02)), k = secousse(s, arrete, 22, 0.35);
  return (
    <Plan a={a} b={b} entree="droite" sortie="coupe" duree={0.28}>
      <div style={{ position: "absolute", inset: 0, filter: stop ? "grayscale(1) contrast(1.1)" : undefined }}>
        <Fond couleur={V.cielHaut} halo={V.cielMilieu} hy={45} />
        <Scene camera={{ x: 540 + k.x, y: 960 + k.y }}><Rayons y={870} couleur="#12414A" vitesse={stop ? 0 : 14} /></Scene>
        <Scene><Jauge x={melange(540, 174, f)} y={melange(870, 345, f)} r={melange(290, 66, f)} n={Math.floor(v)} /></Scene>
        <GrosTexte txt={"SECONDES\nDE TROP"} a={a + 0.2} b={soixante - 0.12} y={1330} taille={96} />
        <GrosTexte txt="TOUT S'ARRÊTE" a={arrete - 0.04} b={arrete + 0.42} y={1330} taille={118} couleur={C.corail} />
      </div>
    </Plan>
  );
};

/** L'étiquette « INDICE 1 », toujours au même endroit. */
export const Indice: React.FC<{ n: number; a: number; b?: number }> = ({ n, a, b }) => <Etiquette txt={`INDICE ${n}`} a={a} b={b} x={210} y={498} taille={54} rot={-5} />;

/** Les fausses pistes : deux objets qui sont toujours là. Dessins centrés en 0,0, environ 400 de large. */
export const FaussesPistes: React.FC<{ a: number; b: number; gauche: React.ReactNode; droite: React.ReactNode; deux: number; la1: number; la2: number }> = ({ a, b, gauche, droite, deux, la1, la2 }) => {
  const { s } = useTemps(), m = deux - 0.14;
  return (
    <Plan a={a} b={b} entree="droite" sortie="coupe" duree={0.3}>
      <Fond couleur="#123B40" halo="#1F6460" hy={46} />
      <Scene>
        <rect x={-20} y={1140} width={1120} height={900} fill="#0E2E33" /><rect x={-20} y={1122} width={1120} height={28} fill="#2A6A62" />
        <Contour e={8}><g transform={`translate(${entre(s, m - 0.1, m + 0.2, 540, 270, E.douce)} ${830 + 300 * (1 - pop(s, a + 0.16, 0.45))}) scale(${entre(s, m - 0.1, m + 0.2, 1.5, 0.98, E.douce)})`}>{gauche}</g></Contour>
        {s > m && <Contour e={8}><g transform={`translate(770 ${830 + 420 * (1 - pop(s, m, 0.45))})`}>{droite}</g></Contour>}
        <Coche a={la1 + 0.05} x={entre(s, m - 0.1, m + 0.2, 840, 430, E.douce)} y={620} r={74} /><Coche a={la2 + 0.05} x={926} y={620} r={74} />
      </Scene>
    </Plan>
  );
};

/** Un cadre photo où l'on voit un morceau de scène. `vue` = la fenêtre "x y largeur hauteur" dans la scène. */
export const Vignette: React.FC<{ p: number; rot: number; vue: string; children: React.ReactNode }> = ({ p, rot, vue, children }) => (
  <g transform={`translate(${L / 2} 800) rotate(${rot + (1 - p) * 14}) scale(${0.72 + 0.28 * p})`}>
    <rect x={-366} y={-306} width={732} height={612} rx={44} fill={C.creme} /><svg x={-342} y={-282} width={684} height={564} viewBox={vue} preserveAspectRatio="xMidYMid slice">{children}</svg>
  </g>
);

/** « Tu as cinq secondes » : la boule pose la question, puis les cinq vues repassent, une par seconde. a : la phrase. cr : le début du compte. b : la réponse. */
export const CinqSecondes: React.FC<{ a: number; cr: number; b: number; vues: { vue: string; image: React.ReactNode }[]; chiffres?: (string | number)[]; boule?: Partial<React.ComponentProps<typeof Boule>> }> = ({ a, cr, b, vues, chiffres = [5, 4, 3, 2, 1], boule = {} }) => {
  const T = useTemps(), { s } = T, i = borne(Math.floor(s - cr), 0, 4), ph = s - cr - i;
  return (
    <Plan a={a} b={b} entree="coupe">
      <Fond couleur={V.cielHaut} halo="#17505A" hy={42} />
      {s < cr ? (
        <Scene camera={{ x: 540, y: 960, z: entre(s, a, a + 0.2, 1.25, 1, E.vive) }}><Rayons y={880} couleur="#12414A" vitesse={20} /><Contour e={10}><Boule x={540} y={890} r={280} peau="lisse" couleur={C.jaune} s={1} humeur="neutre" parle={T.parle("boule")} regard={{ x: Math.sin((s - a) * 3) * 0.6, y: 0 }} {...boule} /></Contour></Scene>
      ) : (
        <Scene>
          <Rayons y={800} couleur="#12414A" vitesse={24} />
          <Vignette p={pop(ph, 0, 0.32)} rot={[-3, 2.5, -2, 3, -2.5][i]} vue={vues[i].vue}>{vues[i].image}</Vignette>
          <g transform={`translate(540 1272) scale(${1 + 0.22 * Math.max(0, 1 - ph / 0.2)})`}><circle r={128} fill={C.encre} stroke={C.creme} strokeWidth={9} /><circle r={104} fill="none" stroke={C.jaune} strokeWidth={17} strokeLinecap="round" strokeDasharray={`${Math.max(0, 1 - ph) * 653} 700`} transform="rotate(-90)" /><text y={56} textAnchor="middle" fontFamily="Bowlby" fontSize={150} fill={C.creme}>{chiffres[i]}</text></g>
        </Scene>
      )}
    </Plan>
  );
};

/** La preuve : la première image de l'épisode dans un cadre, un cercle corail qui se trace, et un zoom facultatif. */
export const Preuve: React.FC<{ a: number; b: number; vue: [number, number, number, number]; vers?: [number, number, number, number]; quand?: number; cercles: { a: number; b?: number; x: number; y: number; rx: number; ry: number; e?: number }[]; children: React.ReactNode }> = ({ a, b, vue, vers = vue, quand = 1e9, cercles, children }) => {
  const { s } = useTemps(), g = E.douce(prog(s, quand, quand + 0.4));
  return (
    <Plan a={a} b={b} entree="zoom" sortie="coupe" duree={0.24}>
      <Fond couleur="#123B40" halo="#1F6460" hy={44} />
      <Scene><g transform="translate(540 884) rotate(-2.5)">
        <rect x={-430} y={-402} width={860} height={838} rx={40} fill={C.creme} />
        <svg x={-402} y={-374} width={804} height={710} viewBox={vue.map((v, i) => melange(v, vers[i], g)).join(" ")} preserveAspectRatio="xMidYMid slice">{children}
          {cercles.map((c, i) => s > c.a && s < (c.b ?? 1e9) ? <ellipse key={i} cx={c.x} cy={c.y} rx={c.rx} ry={c.ry} fill="none" stroke={C.corail} strokeWidth={c.e ?? 20} pathLength={1} strokeDasharray={1} strokeDashoffset={entre(s, c.a, c.a + 0.4, 1, 0, E.sortie)} strokeLinecap="round" /> : null)}
        </svg>
        <text x={0} y={402} textAnchor="middle" fontFamily="Bowlby" fontSize={44} fill={C.encre}>IMAGE N° 1</text>
      </g></Scene>
    </Plan>
  );
};

/** La fin : une seconde de plus tombe dans la jauge, puis le titre et le rendez-vous. À mettre 3 s avant la fin au moins. */
export const Fin: React.FC<{ a: number; n: number; prochain: string }> = ({ a, n, prochain }) => {
  const T = useTemps(), { s } = T, c = a + 0.3, k = secousse(s, c, 26, 0.6), m = E.douce(prog(s, c + 0.45, c + 0.85));
  return (
    <Plan a={a} b={T.duree + 1} entree="coupe">
      <Fond couleur="#050E13" halo={V.cielHaut} hy={44} />
      <Scene camera={{ x: 540 + k.x, y: 960 + k.y }}>
        <Jauge x={540} y={melange(840, 640, m)} r={melange(290, 190, m)} n={s >= c ? n : n - 1} fond="#0A1A20" />
        {s < c + 0.08 && <Seconde x={540} y={entre(s, a, c, -140, 490, E.entree)} z={1.1} />}
      </Scene>
      <div style={{ position: "absolute", inset: 0, transform: "translateY(960px)" }}><Carton a={a + 0.95} prochain={prochain} /></div>
    </Plan>
  );
};
