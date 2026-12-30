import React from "react";
import { Boule, Humeur, Peau } from "./Boule";
import { C, E, L, borne, cles, entre, pop, prog, secousse, useTemps } from "./base";

/**
 * Le logo : « PERDS PAS LA B●ULE ». La boule roule et vient se loger à la place du O.
 * a : arrivée du texte. boule : arrivée de la boule.
 */
export const Logo: React.FC<{ a: number; boule?: number; y?: number; taille?: number; numero?: number; couleur?: string; humeur?: Humeur; peau?: Peau; rot?: number; /** Seconde où la boule s'échappe du logo (gag de fin, qui boucle avec le début). */ fuite?: number }> = ({ a, fuite = 1e9, boule = a + 0.35, y = 1000, taille = 124, numero = 1, couleur = C.jaune, humeur = "clin", peau = "lisse", rot = 0 }) => {
  const { s } = useTemps();
  if (s < a) return null;
  const r = taille * 0.44, l1 = [..."PERDS PAS"], l2 = [..."LA BOULE"];
  const lw = taille * 0.79, esp = taille * 0.42, larg = (t: string[]) => t.reduce((n, c) => n + (c === " " ? esp : lw), 0);
  const ligne = (t: string[], dy: number, base: number) => {
    let x = L / 2 - larg(t) / 2;
    return t.map((c, i) => {
      const w = c === " " ? esp : lw, cx = x + w / 2; x += w;
      const p = pop(s, a + 0.025 * (i + base), 0.4);
      if (c === " " || (c === "O" && base > 0)) return null;
      return <text key={i} x={cx} y={y + dy} textAnchor="middle" fontFamily="Bowlby" fontSize={taille} fill={C.creme} opacity={borne(p * 3)} transform={`translate(0 ${(1 - p) * 90})`}>{c}</text>;
    });
  };
  const xO = L / 2 - larg(l2) / 2 + lw * 3.5 + esp, yO = y + taille * 1.06 - taille * 0.365;
  const bx = entre(s, boule - 0.5, boule, -220, xO, E.sortie), saut = Math.sin(prog(s, boule - 0.5, boule) * Math.PI) * 210;
  const fu = prog(s, fuite, fuite + 0.42), acc = s > fuite - 0.16 && fu === 0 ? 0.2 : 0;
  const k = secousse(s, boule, 7, 0.3), e = acc + cles(s, [[boule - 0.02, 0], [boule + 0.05, 0.16], [boule + 0.24, 0]]);
  return (
    <g>
      {ligne(l1, 0, 0)}{ligne(l2, taille * 1.06, 9)}
      {s > boule - 0.5 && fu < 1 && <Boule x={bx + k.x} y={yO - saut + k.y - E.entree(fu) * 1500 * 1.1} r={r} rot={(bx - xO) * 0.9 + rot} peau={peau} couleur={couleur} numero={numero} humeur={s > fuite - 0.16 ? "rire" : s > boule + 0.25 ? humeur : "oh"} regard={{ x: s > boule ? 0 : 1, y: 0 }} ecrase={e} s={s} />}
    </g>
  );
};

/**
 * Compte à rebours. La boule rebondit sur le chiffre à chaque battement d'une seconde.
 * chiffres : ce qui s'affiche à chaque battement, par défaut [5,4,3,2,1].
 */
export const Rebours: React.FC<{ a: number; chiffres?: (number | string)[]; points?: number; y?: number; accent?: string; numero?: number; peau?: Peau; humeur?: (i: number) => Humeur; regard?: (i: number) => { x: number; y: number }; question?: string }> = ({
  a, chiffres = [5, 4, 3, 2, 1], points = 5, y = 900, accent = C.jaune, numero = 1, peau = "lisse", humeur = () => "neutre", regard = () => ({ x: 0, y: 0.5 }),
}) => {
  const { s } = useTemps();
  const t = s - a, i = Math.floor(t);
  if (t < -0.3 || t > chiffres.length) return null;
  const ph = t - Math.floor(t), n = borne(i, 0, chiffres.length - 1);
  // la boule se pose, regarde, puis saute juste avant le battement suivant
  const v = borne((ph - 0.46) / 0.54), h = 4 * v * (1 - v) * 140, r = 108, haut = y - 292;
  const choc = Math.max(0, 1 - ph / 0.24) * (i >= 0 ? 1 : 0), elan = v > 0 ? 0 : borne((ph - 0.36) / 0.1);
  return (
    <g>
      <g transform={`translate(${L / 2} ${y + 250}) scale(${1 + 0.13 * choc} ${1 - 0.15 * choc}) translate(${-L / 2} ${-(y + 250)})`}>
        <text x={L / 2} y={y + 250} textAnchor="middle" fontFamily="Bowlby" fontSize={700} fill={C.creme}>{chiffres[n]}</text>
      </g>
      <Boule x={L / 2} y={(t < 0 ? haut - 600 * (-t / 0.3) : haut - h) - r + 12 + choc * 60} r={r} rot={(i + v) * 180} peau={peau} couleur={accent} numero={numero} humeur={humeur(n)} regard={regard(n)} ecrase={0.24 * choc + 0.12 * elan - (v > 0 ? 0.09 * Math.abs(1 - 2 * v) : 0)} s={s} />
      {Array.from({ length: points }).map((_, k) => {
        const plein = i >= k, p = plein ? pop(s, a + k, 0.35) : 0;
        return (<g key={k} transform={`translate(${L / 2 + (k - (points - 1) / 2) * 84} ${y + 360})`}><circle r={25} fill="none" stroke={C.creme} strokeOpacity={0.4} strokeWidth={8} /><circle r={25 * p} fill={accent} /></g>);
      })}
    </g>
  );
};
