import React from "react";
import { AbsoluteFill, Audio, Composition, continueRender, delayRender, staticFile } from "remotion";
import { C, Episode, FPS, H, L, SUR, TempsProvider, Timing } from "./kit";

/* Chaque dossier episodes/<id>/ contenant scene.tsx et episode.json devient une vidéo. */
const scenes = require.context("../episodes", true, /scene\.tsx$/);
const fiches = require.context("../episodes", true, /episode\.json$/);

const attente = delayRender("polices");
const police = (nom: string, fichier: string, poids: string) => new FontFace(nom, `url(${staticFile(`polices/${fichier}`)}) format("woff2")`, { weight: poids });
Promise.all([police("Anton", "anton.woff2", "400"), police("Bowlby", "bowlby-one.woff2", "400"), police("Rubik", "rubik-800.woff2", "800"), police("Rubik", "rubik-600.woff2", "600")].map((f) => f.load()))
  .then((l) => { l.forEach((f) => document.fonts.add(f)); continueRender(attente); });

type Props = { id: string; timing: Timing | null; zones: boolean; son: boolean };

const Zones: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div style={{ position: "absolute", left: SUR.gauche, top: SUR.haut, width: SUR.droite - SUR.gauche, height: SUR.bas - SUR.haut, border: "4px dashed #ff00d4" }} />
  </AbsoluteFill>
);

const Video: React.FC<Props> = ({ id, timing, zones, son }) => {
  const S = scenes(`./${id}/scene.tsx`).default as React.FC;
  const ep = fiches(`./${id}/episode.json`) as Episode;
  if (!timing) return null;
  return (
    <AbsoluteFill style={{ background: C.feutre, overflow: "hidden" }}>
      <TempsProvider timing={timing} episode={ep}><S /></TempsProvider>
      {son && <Audio src={staticFile(`episodes/${id}/mix.wav`)} />}
      {zones && <Zones />}
    </AbsoluteFill>
  );
};

export const Racine: React.FC = () => (
  <>
    {scenes.keys().map((k: string) => {
      const id = k.split("/")[1];
      return (
        <Composition key={id} id={id} component={Video} width={L} height={H} fps={FPS} durationInFrames={900}
          defaultProps={{ id, timing: null, zones: false, son: true } as Props}
          calculateMetadata={async ({ props }) => {
            const timing = (await (await fetch(staticFile(`episodes/${id}/timing.json`))).json()) as Timing;
            return { durationInFrames: Math.round(timing.duree * FPS), props: { ...props, timing } };
          }} />
      );
    })}
  </>
);
