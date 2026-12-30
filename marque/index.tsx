import React from "react";
import { AbsoluteFill, Composition, continueRender, delayRender, registerRoot, staticFile } from "remotion";
import { Boule, C } from "../src/kit";

/* Photo de profil et bannière. `node marque/dessiner.mjs` refait les deux images. */
const attente = delayRender("polices");
const police = new FontFace("Bowlby", `url(${staticFile("polices/bowlby-one.woff2")}) format("woff2")`, { weight: "400" });
police.load().then((f) => { document.fonts.add(f); continueRender(attente); });

const Feutre: React.FC<{ w: number; h: number; hx?: number }> = ({ w, h, hx = 50 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 80% at ${hx}% 45%, ${C.feutre3} 0%, ${C.feutre} 78%)` }}>
    <svg width={w} height={h} style={{ position: "absolute", opacity: 0.1 }}>
      <defs><pattern id="trame" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><circle cx="3" cy="3" r="1.7" fill={C.creme} /></pattern></defs>
      <rect width={w} height={h} fill="url(#trame)" />
    </svg>
  </AbsoluteFill>
);

/** Le cadran de l'épisode 1, réduit à l'essentiel : un trait de trop. */
const Traits: React.FC<{ x: number; y: number; r: number; k?: number }> = ({ x, y, r, k = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: 24 }).map((_, i) => i > 0 && <rect key={i} x={-13 * k} y={-r - 34 * k} width={26 * k} height={68 * k} rx={13 * k} fill={C.creme} opacity={0.9} transform={`rotate(${i * 15})`} />)}
    <rect x={-20 * k} y={-r - 62 * k} width={40 * k} height={112 * k} rx={20 * k} fill={C.corail} />
  </g>
);

const Profil: React.FC = () => (
  <AbsoluteFill><Feutre w={1080} h={1080} />
    <svg width={1080} height={1080} style={{ position: "absolute" }}>
      <Traits x={540} y={548} r={392} />
      <Boule x={540} y={548} r={312} couleur={C.jaune} peau="lisse" humeur="malin" regard={{ x: 0.55, y: -0.35 }} s={1} />
    </svg>
  </AbsoluteFill>
);

const Banniere: React.FC = () => {
  // YouTube n'affiche partout que la zone centrale de 1546 x 423 : le titre en occupe 1416
  const t = 108, w = t * 0.79, e = t * 0.42, mots = [..."PERDS PAS LA BOULE"];
  const total = mots.reduce((n, c) => n + (c === " " ? e : w), 0);
  let x = 1280 - total / 2;
  return (
    <AbsoluteFill><Feutre w={2560} h={1440} />
      <svg width={2560} height={1440} style={{ position: "absolute" }}>
        {mots.map((c, i) => {
          const l = c === " " ? e : w, cx = x + l / 2; x += l;
          if (c === " ") return null;
          if (c === "O") return <Boule key={i} x={cx} y={698 - t * 0.362} r={t * 0.4} couleur={C.jaune} peau="lisse" humeur="clin" regard={{ x: 0, y: 0 }} s={1} />;
          return <text key={i} x={cx} y={698} textAnchor="middle" fontFamily="Bowlby" fontSize={t} fill={C.creme}>{c}</text>;
        })}
        <text x={1280} y={814} textAnchor="middle" fontFamily="Bowlby" fontSize={62} fill={C.jaune}>UNE ÉNIGME, CINQ SECONDES</text>
      </svg>
    </AbsoluteFill>
  );
};

registerRoot(() => (
  <>
    <Composition id="profil" component={Profil} width={1080} height={1080} fps={30} durationInFrames={1} />
    <Composition id="banniere" component={Banniere} width={2560} height={1440} fps={30} durationInFrames={1} />
  </>
));
