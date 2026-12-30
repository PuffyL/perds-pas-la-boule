import React from "react";
import { C, E, L, borne, entre, pop, prog, tailleQuiTient, useTemps } from "../kit";

/* L'habillage commun à tous les épisodes : la jauge des secondes de trop et la question, en haut de l'image. */

/** 60 crans. `n` allumés. `mot` remplace le nombre au centre. */
export const Jauge: React.FC<{ x: number; y: number; r: number; n: number; couleur?: string; txt?: string; fond?: string; s?: number }> = ({ x, y, r, n, couleur = C.corail, txt, fond = C.encre }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r * 1.18} fill={fond} /><circle r={r * 1.18} fill="none" stroke={C.creme} strokeWidth={r * 0.06} />
    {Array.from({ length: 60 }).map((_, i) => <rect key={i} x={-r * 0.032} y={-r * 1.04} width={r * 0.064} height={r * (i % 5 === 0 ? 0.24 : 0.17)} rx={r * 0.03} fill={i < n ? couleur : "#2C4F49"} transform={`rotate(${(i / 60) * 360 + 3})`} />)}
    <text textAnchor="middle" y={r * 0.27} fontFamily="Bowlby" fontSize={r * 0.78} fill={C.creme}>{txt ?? Math.round(n)}</text>
  </g>
);

/**
 * Le bandeau du haut, de la première à la dernière énigme. `a` : son arrivée, `reponse` : la seconde où la réponse remplace la question.
 */
export const Bandeau: React.FC<{ a: number; b?: number; question: [string, string]; reponse?: number; mot?: string; compteur: number | string; crans?: number; episode: number; accent?: string }> = ({ a, b = 1e9, question, reponse = 1e9, mot = "", compteur, crans, episode, accent = C.corail }) => {
  const { s } = useTemps();
  if (s < a || s > b + 0.3) return null;
  const p = pop(s, a, 0.45), out = E.entree(prog(s, b, b + 0.28)), trouve = s >= reponse, z = trouve ? 1 + 0.12 * (1 - prog(s, reponse, reponse + 0.3)) : 1;
  const w = 870, h = 178, tq = tailleQuiTient(question, 640, 74), tm = tailleQuiTient([mot], 640, 104);
  return (
    <div style={{ position: "absolute", left: (L - w) / 2 - 35, top: 208 - (1 - p) * 420 - out * 460, width: w, transform: `scale(${z})` }}>
      <div style={{ fontFamily: "Rubik", fontWeight: 800, fontSize: 31, letterSpacing: "0.09em", color: C.creme, textAlign: "center", marginBottom: 10, WebkitTextStroke: `7px ${C.encre}`, paintOrder: "stroke fill" }}>LA SECONDE DE TROP · ÉPISODE {episode}</div>
      <div style={{ position: "relative", height: h, borderRadius: 46, background: trouve ? C.jaune : C.encre, border: `8px solid ${trouve ? C.encre : C.creme}` }}>
        <svg width={w} height={h} style={{ position: "absolute", left: -8, top: -8, overflow: "visible" }}><Jauge x={104} y={h / 2 + 1} r={66} n={typeof compteur === "number" ? crans ?? compteur : crans ?? 0} txt={String(compteur)} couleur={accent} /></svg>
        <div style={{ position: "absolute", left: 186, right: 14, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center", fontFamily: "Bowlby", lineHeight: 1.02, whiteSpace: "nowrap", color: trouve ? C.encre : C.creme, fontSize: trouve ? tm : tq }}>
          {trouve ? <div>{mot}</div> : question.map((l, i) => <div key={i} style={{ color: i === 1 ? C.jaune : C.creme }}>{l}</div>)}
        </div>
      </div>
    </div>
  );
};

/** Le carton de fin : le titre de la série et le rendez-vous. */
export const Carton: React.FC<{ a: number; prochain: string; accent?: string }> = ({ a, prochain, accent = C.jaune }) => {
  const { s } = useTemps();
  if (s < a) return null;
  const l = (txt: string, t: number, taille: number, couleur: string, dy: number) => (
    <div style={{ position: "absolute", left: 0, width: L, top: dy, textAlign: "center", fontFamily: "Bowlby", fontSize: taille, lineHeight: 1, color: couleur, opacity: borne((s - t) * 7), transform: `scale(${entre(s, t, t + 0.25, 1.25, 1, E.sortie)})`, WebkitTextStroke: `${taille * 0.12}px ${C.encre}`, paintOrder: "stroke fill" }}>{txt}</div>
  );
  return <>{l("LA SECONDE", a, 128, C.creme, 0)}{l("DE TROP", a + 0.12, 128, accent, 136)}{l(prochain, a + 0.5, 62, C.creme, 306)}</>;
};
