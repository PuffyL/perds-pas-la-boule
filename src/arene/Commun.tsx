import React from "react";
import { E, L, alea, borne, entre, prog } from "../kit";
import { A, Brume, FondArene, Trappe } from "./base";
import { Rangee } from "./Gens";
import { GrandeBoule, Vitesse } from "./Mise";

/* Ce qui revient à chaque épisode de « Erreur de livraison ». */

export const ROLES = { boule: A.or, norbert: "#FF9A3C", hadrien: A.froid, odette: "#FF8FC0", professeure: "#B7A2FF" };

/** L'arène et la rangée de silhouettes : le fond des plans en pied. */
export const Fond: React.FC<{ s: number; graine?: number; regard?: number; teinte?: string; rang?: boolean; de?: number }> = ({ s, graine = 2, regard = 0, teinte, rang = true, de = 1 }) => (
  <g><FondArene s={s} teinte={teinte} />{rang && <><Rangee y={1250} s={s} z={1.05} graine={graine} regard={regard} de={de} /><Brume y={1250} /></>}</g>
);
/** Un fond uni qui éclate derrière un visage ou un objet. */
export const Eclate: React.FC<{ s: number; c: string; l?: string; y?: number; o?: number }> = ({ s, c, l = "#fff", y = 820, o = 0.4 }) => <g><FondArene s={s} teinte={c} gradins={false} cy={42} /><Vitesse s={s} y={y} c={l} o={o} /></g>;

/** L'ardoise d'un candidat. `barre` de 0 à 1 raye la réponse. */
export const Ardoise: React.FC<{ x: number; y: number; txt: string; rot?: number; w?: number; c?: string; barre?: number; z?: number }> = ({ x, y, txt, rot = 0, w = 420, c = "#fff", barre = 0, z = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`}><rect x={-w / 2} y={-110} width={w} height={220} rx={18} fill="#1D2B2A" stroke={A.encre} strokeWidth={12} /><rect x={-w / 2 + 12} y={-98} width={w - 24} height={196} rx={10} fill="none" stroke="#C99A5B" strokeWidth={14} /><text textAnchor="middle" y={txt.length > 3 ? 32 : 74} fontFamily="Anton" fontSize={txt.length > 3 ? Math.min(100, (w - 60) / (txt.length * 0.47)) : 200} fill={c}>{txt}</text>{barre > 0 && <path d={`M${-w * 0.42} 20 L${-w * 0.42 + w * 0.84 * barre} ${-24}`} stroke={A.rouge} strokeWidth={20} strokeLinecap="round" />}</g>
);

/** Ceux qui sont déjà tombés, et ceux qui tombent ce soir. `dehors` : combien sont tombés avant, `combien` : ce soir. La vague part à `t`. */
export const chute = (s: number, t: number, dehors: number, combien: number) => {
  // les 39 premiers sont ceux de l'épisode 1 ; ensuite, ceux qui cachent Norbert (84 et 94, juste devant lui) partent les premiers
  const T = Array.from({ length: 98 }, (_, i) => i).filter((i) => i !== 52).sort((a, b) => alea(21, a) - alea(21, b)), reste = T.slice(39), O = [...T.slice(0, 39), ...reste.filter((i) => i === 84 || i === 94), ...reste.filter((i) => i !== 84 && i !== 94)], avant = new Set([52, ...O.slice(0, dehors - 1)]), ce = new Set(O.slice(dehors - 1, dehors - 1 + combien));
  return (i: number) => (avant.has(i) ? 1 : ce.has(i) ? prog(s, t + (i % 10) * 0.07 + alea(22, i) * 0.12, t + 0.62 + (i % 10) * 0.07 + alea(22, i) * 0.12) : 0);
};

/** Le chiffre du compte à rebours et l'appel à répondre. `s` : secondes écoulées depuis le début, de 0 à 5. */
export const CinqSecondes: React.FC<{ s: number; indice: string }> = ({ s, indice }) => {
  if (s < 0 || s >= 5.05) return null;
  const n = Math.max(1, 5 - Math.floor(s)), k = s % 1, z = 1 + 0.6 * Math.pow(1 - borne(k / 0.2), 3), c = n <= 2 ? A.rouge : A.or, i = s >= 3 && s < 4;
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><g transform="translate(540 1500)"><circle r={132} fill={A.encre} /><circle r={112} fill="none" stroke="#2B2566" strokeWidth={20} /><circle r={112} fill="none" stroke={c} strokeWidth={20} strokeDasharray={`${703.7 * (1 - borne(s / 5))} 800`} transform="rotate(-90)" strokeLinecap="round" /><text textAnchor="middle" y={62} fontFamily="Anton" fontSize={170} fill={c} transform={`scale(${z})`}>{n}</text></g></svg>
      <div style={{ position: "absolute", left: 0, width: L, top: 1312, textAlign: "center", fontFamily: "Anton", fontSize: i ? 74 : 62, color: i ? A.vert : "#fff", textTransform: "uppercase", WebkitTextStroke: `12px ${A.encre}`, paintOrder: "stroke fill" }}>{i ? `Indice : ${indice}` : "Mets pause si tu veux"}</div>
    </>
  );
};

/** Vu du plafond : les trous, et la trappe du spectateur. `trous` : part de trappes ouvertes. */
export const Plafond: React.FC<{ s: number; trous?: number; graine?: number }> = ({ s, trous = 0.5, graine = 31 }) => (
  <g><rect x={-900} y={-900} width={3000} height={4000} fill="#120E33" />
    {Array.from({ length: 45 }).map((_, i) => { const cx = 540 + ((i % 5) - 2) * 330, cy = 960 + (Math.floor(i / 5) - 4) * 330, toi = i === 22, trou = !toi && alea(graine, i) < trous, c = toi ? A.or : trou ? A.rouge : A.vert; return (
      <g key={i} transform={`translate(${cx} ${cy})`}><circle r={152} fill={c} opacity={0.14} /><circle r={134} fill={A.encre} />{trou ? <><circle r={118} fill="#000" /><circle r={118} fill={A.rouge} opacity={0.2} /><circle r={70} fill="#000" /></> : <><circle r={118} fill="#2B2566" /><path d="M0 -118 V118" stroke={A.encre} strokeWidth={9} /></>}<circle r={126} fill="none" stroke={c} strokeWidth={toi ? 16 : 10} opacity={toi && Math.floor(s * 9) % 2 ? 0.4 : 1} />{toi && <text textAnchor="middle" y={38} fontFamily="Anton" fontSize={104} fill="#fff" stroke={A.encre} strokeWidth={16} paintOrder="stroke">TOI ?</text>}</g>); })}</g>
);

/** « Et toi ? » : la Boule te regarde, ta trappe s'entrouvre. */
export const EtToi: React.FC<{ s: number; a: number; parle: number }> = ({ s, a, parle }) => (
  <g><Fond s={s} rang={false} teinte="#6A1E5A" /><GrandeBoule s={s} y={860} r={350 + 40 * E.vive(prog(s, a, a + 0.4))} tete="malin" parle={parle} regard={{ x: 0, y: 0.15 }} chaine={false} balance={0.4} couleur={A.or} /><Trappe x={540} y={1690} r={420} s={s} couleur={A.rouge} ouverte={0.05 + 0.04 * Math.sin(s * 26)} e={0.36} /></g>
);

/** Le noir, deux yeux, et le rendez-vous. */
export const ASuivre: React.FC<{ s: number; a: number; ligne: string }> = ({ s, a, ligne }) => {
  if (s < a) return null;
  const f = (t: number, taille: number, txt: string, y: number, c: string) => { const z = entre(s, t, t + 0.12, 2.2, 1, E.vive); return <div style={{ position: "absolute", left: 0, width: L, top: y, textAlign: "center", fontFamily: "Anton", textTransform: "uppercase", fontSize: taille, lineHeight: 1.05, color: c, opacity: borne((s - t) * 18), transform: `scale(${z}) rotate(-3deg)`, WebkitTextStroke: `${taille * 0.17}px ${A.encre}`, paintOrder: "stroke fill" }}>{txt}</div>; };
  return (
    <><svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>{[-1, 1].map((k) => <g key={k} transform={`translate(${540 + k * 118} 640) scale(1 ${s % 1.3 > 1.2 ? 0.08 : 1})`}><ellipse rx={78} ry={98} fill="#fff" /><circle cy={14} r={40} fill={A.encre} /><circle cx={14} cy={-4} r={13} fill="#fff" /></g>)}</svg>
      {f(a + 0.04, 230, "À suivre", 846, A.or)}{f(a + 0.3, Math.min(92, 960 / (ligne.length * 0.47)), ligne, 1080, "#fff")}</>
  );
};
