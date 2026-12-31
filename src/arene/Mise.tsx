import React from "react";
import { AbsoluteFill } from "remotion";
import { Courbe, E, H, L, borne, entre, grouper, melange, pop, prog, secousse, tailleQuiTient, useTemps } from "../kit";
import { A, Relief } from "./base";

/* La mise en scène : plans courts, caméra qui bouge, textes qui frappent. */

export type Cam = { x?: number; y?: number; z?: number; rot?: number };
type Entree = "coupe" | "frappe" | "gauche" | "droite" | "haut" | "bas";
/**
 * Un plan du montage, de `a` à `b`. La caméra va de `de` à `vers` ; `chocs` : les secondes où l'image tremble.
 * Entrées : « frappe » (zoom sec), « gauche/droite/haut/bas » (panoramique filé). `eclair` : flash blanc à l'entrée.
 */
export const Plan2: React.FC<{ a: number; b: number; de?: Cam; vers?: Cam; courbe?: Courbe; entree?: Entree; chocs?: (number | [number, number])[]; eclair?: boolean; dessus?: React.ReactNode; children: React.ReactNode }> = ({ a, b, de = {}, vers, courbe = E.sortie, entree = "coupe", chocs = [], eclair = false, dessus, children }) => {
  const { s } = useTemps();
  if (s < a - 0.001 || s >= b - 0.001) return null;
  const v = vers ?? de, p = courbe(prog(s, a, b)), m = (k: keyof Cam, d: number) => melange(de[k] ?? d, v[k] ?? de[k] ?? d, p);
  let x = m("x", L / 2) + Math.sin(s * 1.7) * 3, y = m("y", H / 2) + Math.cos(s * 1.3) * 3, z = m("z", 1), rot = m("rot", 0) + Math.sin(s * 1.1) * 0.25, dx = 0, dy = 0, flou = 0;
  if (entree === "frappe") { z *= 1 + 0.32 * Math.pow(1 - prog(s, a, a + 0.2), 3); }
  if (["gauche", "droite", "haut", "bas"].includes(entree)) { const q = Math.pow(1 - prog(s, a, a + 0.2), 3), k = entree === "gauche" || entree === "haut" ? -1 : 1; if (entree === "gauche" || entree === "droite") dx = k * q * 1150; else dy = k * q * 1900; flou = q * 46; }
  for (const c of chocs) { const [t, f] = Array.isArray(c) ? c : [c, 26], q = secousse(s, t, f, 0.42); x += q.x / z; y += q.y / z; }
  const horiz = entree === "gauche" || entree === "droite", id = `fl${Math.round(a * 100)}`, fl = Math.round(flou);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: A.nuit }}>
      <svg viewBox={`0 0 ${L} ${H}`} width={L} height={H} style={{ position: "absolute", inset: 0 }}>
        {fl > 1 && <defs><filter id={id} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={horiz ? `${fl} 0` : `0 ${fl}`} /></filter></defs>}
        <g filter={fl > 1 ? `url(#${id})` : undefined}><g transform={`translate(${L / 2 + dx} ${H / 2 + dy}) rotate(${rot}) scale(${z}) translate(${-x} ${-y})`}>{children}</g></g>
      </svg>
      {dessus}
      {eclair && s < a + 0.14 && <AbsoluteFill style={{ background: "#fff", opacity: 0.85 * (1 - prog(s, a, a + 0.14)) }} />}
    </AbsoluteFill>
  );
};

/** Assombrit les bords : l'œil va au centre. */
export const Vignettage: React.FC<{ o?: number }> = ({ o = 1 }) => <AbsoluteFill style={{ opacity: o, background: "radial-gradient(ellipse 78% 62% at 50% 46%, rgba(6,5,20,0) 45%, rgba(6,5,20,.72) 100%)" }} />;

/** Lignes de vitesse, derrière un personnage. */
export const Vitesse: React.FC<{ x?: number; y?: number; s: number; c?: string; o?: number; n?: number; r?: number }> = ({ x = L / 2, y = 900, s, c = "#fff", o = 0.5, n = 44, r = 460 }) => {
  const k = Math.floor(s * 15);
  return <g transform={`translate(${x} ${y})`} opacity={o}>{Array.from({ length: n }).map((_, i) => { const h = Math.abs(Math.sin((i * 12.9 + k * 7.7) * 43.7)), a = (i / n) * 360 + h * 5, r0 = r * (0.86 + 0.6 * h); return <path key={i} d={`M0 ${-r0} L${-5 - 13 * h} -1900 L${5 + 13 * h} -1900 Z`} transform={`rotate(${a})`} fill={c} />; })}</g>;
};

/* ---------- La Boule : elle est suspendue au-dessus de l'arène, c'est elle qui joue avec eux ---------- */
export type TeteBoule = "malin" | "rire" | "chut" | "surprise" | "ennui";
export const GrandeBoule: React.FC<{ x?: number; y?: number; r?: number; s: number; parle?: number; tete?: TeteBoule; regard?: { x: number; y: number }; /** Ampoules allumées autour, de 0 à 1. */ ampoules?: number; couleur?: string; chaine?: boolean; balance?: number; clin?: number }> = ({ x = 540, y = 560, r = 215, s, parle = 0, tete = "malin", regard = { x: 0, y: 0.2 }, ampoules = 1, couleur = A.or, chaine = true, balance = 1, clin = 0 }) => {
  const N = 30, rot = Math.sin(s * 1.4) * 2.2 * balance, rx = borne(regard.x, -1, 1), ry = borne(regard.y, -1, 1), cligne = s % 3.9 > 3.8;
  const oeil = (k: -1 | 1) => {
    const haut = cligne || (clin > 0.5 && k === 1) ? 1 : tete === "surprise" ? 0 : tete === "ennui" ? 0.5 : tete === "rire" ? 0.26 : 0.3, bas = tete === "rire" ? 0.34 : 0, id = `gb${k}${Math.round(x)}${Math.round(r)}`, w = r * 0.235, h = r * (tete === "surprise" ? 0.3 : 0.25);
    return (
      <g transform={`translate(${k * r * 0.33 + rx * r * 0.09} ${-r * 0.13 + ry * r * 0.06})`}>
        <clipPath id={id}><ellipse rx={w} ry={h} /></clipPath><ellipse rx={w} ry={h} fill="#fff" />
        <g clipPath={`url(#${id})`}><circle cx={rx * w * 0.45} cy={ry * h * 0.42 + h * 0.1} r={r * 0.115} fill={A.encre} /><circle cx={rx * w * 0.45 + r * 0.04} cy={ry * h * 0.42 + h * 0.1 - r * 0.045} r={r * 0.036} fill="#fff" />
          {haut > 0 && <path d={`M${-w * 1.2} ${-h * 1.3} H${w * 1.2} V${-h + 2 * h * haut + (haut < 1 ? k * h * -0.3 : 0)} L${-w * 1.2} ${-h + 2 * h * haut + (haut < 1 ? k * h * 0.3 : 0)} Z`} fill="#E89A1B" stroke={A.encre} strokeWidth={r * 0.045} />}
          {bas > 0 && <rect x={-w * 1.2} y={h - 2 * h * bas} width={w * 2.4} height={h} fill="#F4AE2B" stroke={A.encre} strokeWidth={r * 0.04} />}</g>
        {haut < 1 ? <ellipse rx={w} ry={h} fill="none" stroke={A.encre} strokeWidth={r * 0.05} /> : <><ellipse rx={w * 1.02} ry={h * 1.02} fill="#F4AE2B" /><path d={`M${-w * 0.95} ${h * 0.1} Q0 ${h * 0.95} ${w * 0.95} ${h * 0.1}`} stroke={A.encre} strokeWidth={r * 0.075} fill="none" strokeLinecap="round" /></>}
      </g>);
  };
  const o = borne(parle), by = r * 0.4;
  return (
    <g transform={`rotate(${rot} ${x} ${y - 900})`}>
      {chaine && [-0.72, 0, 0.72].map((k) => <g key={k}><path d={`M${x + k * r} ${y - r * Math.sqrt(1 - k * k * 0.8)} L${x + k * r * 1.7} ${y - 1100}`} stroke={A.encre} strokeWidth={r * 0.1} /><path d={`M${x + k * r} ${y - r * Math.sqrt(1 - k * k * 0.8)} L${x + k * r * 1.7} ${y - 1100}`} stroke="#5B6488" strokeWidth={r * 0.045} strokeDasharray={`${r * 0.1} ${r * 0.05}`} /></g>)}
      <g transform={`translate(${x} ${y})`}>
        <circle r={r * 2.1} fill={couleur} opacity={0.07} /><circle r={r * 1.62} fill={couleur} opacity={0.09} />
        <circle r={r * 1.3} fill="none" stroke={A.encre} strokeWidth={r * 0.27} /><circle r={r * 1.3} fill="none" stroke="#2A2560" strokeWidth={r * 0.18} />
        {Array.from({ length: N }).map((_, i) => { const a = (i / N) * Math.PI * 2 - Math.PI / 2, on = i / N < ampoules, vif = on && (Math.floor(s * 8) + i) % 3 !== 0; return <g key={i} transform={`translate(${Math.cos(a) * r * 1.3} ${Math.sin(a) * r * 1.3})`}>{vif && <circle r={r * 0.09} fill={couleur} opacity={0.35} />}<circle r={r * 0.05} fill={on ? (vif ? "#FFF6D0" : couleur) : "#120F30"} /></g>; })}
        <Relief bord={12} force={0.85} ombre={0.34}>
          <defs><radialGradient id="peauBoule" cx="36%" cy="28%" r="80%"><stop offset="0" stopColor="#FFF0A8" /><stop offset="0.3" stopColor="#FFD04A" /><stop offset="0.72" stopColor="#F7A81E" /><stop offset="1" stopColor="#C9650F" /></radialGradient></defs>
          <circle r={r} fill="url(#peauBoule)" stroke={A.encre} strokeWidth={r * 0.05} /><ellipse cx={-r * 0.44} cy={-r * 0.6} rx={r * 0.25} ry={r * 0.12} transform={`rotate(-38 ${-r * 0.44} ${-r * 0.6})`} fill="#fff" opacity={0.8} /><circle cx={-r * 0.74} cy={-r * 0.22} r={r * 0.045} fill="#fff" opacity={0.7} />
          {oeil(-1)}{oeil(1)}
          {[-1, 1].map((k) => <path key={k} d={`M${-r * 0.24} ${r * 0.05} Q0 ${-r * 0.1} ${r * 0.24} ${-r * 0.02}`} transform={`translate(${k * r * 0.34 + rx * r * 0.09} ${-r * (tete === "surprise" ? 0.58 : 0.46) + ry * r * 0.05}) scale(${k} 1) rotate(${tete === "surprise" ? -8 : tete === "rire" ? 4 : 17})`} stroke={A.encre} strokeWidth={r * 0.095} fill="none" strokeLinecap="round" />)}
          <g transform={`translate(${rx * r * 0.08} ${by})`}>
            {tete === "chut" && o < 0.05 ? <ellipse rx={r * 0.07} ry={r * 0.075} fill={A.encre} />
              : o > 0.05 || tete === "rire" ? (() => { const w = r * (0.34 - 0.06 * o), h = r * (0.1 + 0.3 * Math.max(o, tete === "rire" ? 0.55 : 0)); return <g><path d={`M${-w} ${-r * 0.07} Q0 ${r * 0.03} ${w} ${-r * 0.09} Q${w * 0.86} ${h} 0 ${h} Q${-w * 0.86} ${h} ${-w} ${-r * 0.07} Z`} fill="#4A0F16" stroke={A.encre} strokeWidth={r * 0.05} strokeLinejoin="round" /><path d={`M${-w * 0.84} ${-r * 0.03} Q0 ${r * 0.05} ${w * 0.84} ${-r * 0.05} L${w * 0.74} ${r * 0.05} Q0 ${r * 0.12} ${-w * 0.74} ${r * 0.06} Z`} fill="#fff" />{h > r * 0.2 && <ellipse cy={h * 0.8} rx={w * 0.44} ry={h * 0.22} fill="#FF6A5E" />}</g>; })()
                : <path d={`M${-r * 0.3} ${-r * 0.02} Q${r * 0.06} ${r * 0.2} ${r * 0.34} ${-r * 0.12}`} stroke={A.encre} strokeWidth={r * 0.075} fill="none" strokeLinecap="round" />}
          </g>
        </Relief>
      </g>
    </g>
  );
};

/* ---------- Textes ---------- */
const ombreTexte = (t: number, c: string = A.encre) => ({ WebkitTextStroke: `${t * 0.17}px ${c}`, paintOrder: "stroke fill" as const, filter: `drop-shadow(0 ${t * 0.07}px 0 ${c})` });

/** Sous-titres : deux à quatre mots, capitales étroites, le mot dit s'allume. `roles` : couleur par personnage, `forts` : mots qui claquent dans leur couleur. */
export const Karaoke: React.FC<{ y?: number; taille?: number; roles?: Record<string, string>; forts?: Record<string, string>; masquer?: string[]; yParLigne?: Record<string, number>; max?: number; /** Intervalles où l'on n'affiche rien (un grand texte dit déjà le mot). */ tais?: [number, number][] }> = ({ y = 1236, taille = 124, roles = {}, forts = {}, masquer = [], yParLigne = {}, max = 17, tais = [] }) => {
  const { s, timing } = useTemps();
  const G = React.useMemo(() => grouper(timing.mots.filter((m) => !masquer.includes(m.l)), max), [timing, max, masquer.join()]);
  const i = G.findIndex((g, k) => s >= g.d - 0.06 && s < Math.min(g.f + 0.3, G[k + 1] ? G[k + 1].d - 0.06 : 1e9));
  if (i < 0 || tais.some(([u, v]) => s >= u && s < v)) return null;
  const g = G[i], l = timing.mots.find((m) => m.d === g.d)?.l ?? "", vif = roles[timing.lignes[l]?.qui ?? "boule"] ?? A.or, e = pop(s, g.d - 0.07, 0.24), n = g.mots.reduce((a, m) => a + m.txt.length + 1.05, 0), t = Math.min(taille, 930 / (n * 0.475));
  const nu = (x: string) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
  return (
    <div style={{ position: "absolute", left: 0, width: L, top: yParLigne[l] ?? y, transform: `translateY(-50%) scale(${0.78 + 0.22 * e}) rotate(${(i % 2 ? 1 : -1) * 0.8}deg)`, textAlign: "center", whiteSpace: "nowrap", lineHeight: 1.12, fontFamily: "Anton", fontSize: t, textTransform: "uppercase", letterSpacing: "0.012em" }}>
      {g.mots.map((m, k) => {
        const passe = s >= m.d - 0.05, actif = passe && (k === g.mots.length - 1 || s < g.mots[k + 1].d - 0.05), fort = forts[nu(m.txt)], z = actif ? 1 + 0.16 * Math.min(1, 4 / m.txt.length) * Math.pow(1 - prog(s, m.d - 0.05, m.d + 0.16), 2) : 1; // un mot long grossit moins, sinon il mange l'espace
        return <span key={k} style={{ display: "inline-block", margin: `0 ${t * 0.16}px`, transform: `scale(${z})`, color: fort && passe ? fort : actif ? vif : "#fff", ...ombreTexte(t) }}>{m.txt}</span>;
      })}
    </div>
  );
};

/** Un texte qui frappe l'écran, en capitales étroites. */
export const Frappe: React.FC<{ txt: string; a: number; b?: number; x?: number; y: number; taille?: number; c?: string; rot?: number; max?: number; fond?: string }> = ({ txt, a, b = 1e9, x = L / 2, y, taille = 200, c = "#fff", rot = -3, max = 960, fond }) => {
  const { s } = useTemps();
  if (s < a || s > b + 0.12) return null;
  const t = Math.min(taille, ...txt.split("\n").map((l) => max / (l.length * 0.47))), z = entre(s, a, a + 0.12, 2.4, 1, E.vive), k = secousse(s, a + 0.09, 14, 0.3), out = prog(s, b, b + 0.12);
  return (
    <div style={{ position: "absolute", left: x + k.x, top: y + k.y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${z * (1 + out * 0.3)})`, opacity: borne((s - a) * 18) * (1 - out), fontFamily: "Anton", fontSize: t, lineHeight: 1.06, textAlign: "center", whiteSpace: "pre", color: c, textTransform: "uppercase", ...(fond ? { background: fond, padding: `${t * 0.08}px ${t * 0.22}px`, border: `${t * 0.06}px solid ${A.encre}` } : ombreTexte(t)) }}>{txt}</div>
  );
};

/** L'écran suspendu : l'énigme, toujours en haut. `lignes` : [texte, couleur, seconde d'apparition]. */
export const Ecran: React.FC<{ a: number; b?: number; titre: string; lignes: [string, string, number][]; reste?: number | string; y?: number; alerte?: boolean; couleur?: string }> = ({ a, b = 1e9, titre, lignes, reste, y = 214, alerte = false, couleur = A.or }) => {
  const { s } = useTemps();
  if (s < a || s > b + 0.25) return null;
  const p = pop(s, a, 0.42), out = E.entree(prog(s, b, b + 0.22)), w = 930, c = alerte ? A.rouge : couleur;
  return (
    <div style={{ position: "absolute", left: (L - w) / 2, top: y - (1 - p) * 520 - out * 620, width: w }}>
      {[0.16, 0.84].map((k) => <div key={k} style={{ position: "absolute", left: w * k, top: -700, width: 14, height: 706, background: "#3A3670", border: `5px solid ${A.encre}` }} />)}
      <div style={{ position: "relative", background: "#0F0C26", border: `9px solid ${A.encre}`, borderRadius: 26, boxShadow: `0 0 0 6px ${c}, 0 0 60px ${c}66`, overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: c, color: A.encre, fontFamily: "Anton", fontSize: 46, lineHeight: 1, padding: "11px 26px 12px", letterSpacing: "0.03em", textTransform: "uppercase" }}><span>{titre}</span>{reste !== undefined && <span style={{ background: A.encre, color: "#fff", borderRadius: 10, padding: "5px 16px 6px" }}>reste <span style={{ color: A.or }}>{reste}</span></span>}</div>
        <div style={{ padding: "14px 20px 20px", textAlign: "center", fontFamily: "Anton", textTransform: "uppercase", lineHeight: 1.12, whiteSpace: "nowrap" }}>
          {lignes.map(([txt, col, t], i) => { const q = pop(s, t, 0.3); return <div key={i} style={{ fontSize: Math.min(98, 850 / (txt.length * 0.47)), color: col, opacity: borne((s - t) * 12), transform: `scale(${1.35 - 0.35 * Math.min(q, 1.08)})` }}>{txt}</div>; })}
        </div>
      </div>
    </div>
  );
};

/** Le grand compteur : RESTE 100, puis il tombe. `valeurs` : [[seconde, nombre], ...]. */
export const Compteur: React.FC<{ a: number; b?: number; valeurs: [number, number][]; y?: number; z?: number }> = ({ a, b = 1e9, valeurs, y = 330, z = 1 }) => {
  const { s } = useTemps();
  if (s < a || s > b + 0.2) return null;
  const k = valeurs.filter(([t]) => s >= t).length - 1, [t0, n] = valeurs[Math.max(0, k)], tombe = k > 0, p = pop(s, a, 0.34), out = prog(s, b, b + 0.18), q = tombe ? 1 + 0.35 * Math.pow(1 - prog(s, t0, t0 + 0.24), 2) : 1, c = tombe && s < t0 + 0.55 ? A.rouge : A.or;
  return (
    <div style={{ position: "absolute", left: L / 2, top: y, transform: `translate(-50%,-50%) scale(${p * z * (1 - out)})`, display: "flex", alignItems: "center", gap: 26, background: "#0F0C26", border: `9px solid ${A.encre}`, boxShadow: `0 0 0 6px ${c}, 0 0 60px ${c}77`, borderRadius: 26, padding: "8px 36px 14px", fontFamily: "Anton", textTransform: "uppercase", whiteSpace: "nowrap", lineHeight: 1.1 }}>
      <span style={{ fontSize: 74, color: "#fff" }}>reste</span><span style={{ fontSize: 150, color: c, display: "inline-block", transform: `scale(${q})`, minWidth: 190, textAlign: "center" }}>{n}</span>
    </div>
  );
};

/** La fiche d'un personnage, à sa première apparition. */
export const Fiche: React.FC<{ a: number; b?: number; nom: string; role: string; x?: number; y: number; c?: string; rot?: number; taille?: number }> = ({ a, b = 1e9, nom, role, x = L / 2, y, c = A.rouge, rot = -4, taille = 170 }) => {
  const { s } = useTemps();
  if (s < a || s > b + 0.2) return null;
  const p = pop(s, a, 0.36), q = pop(s, a + 0.16, 0.36), out = prog(s, b, b + 0.16);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) translateX(${-out * 1200}px)`, textAlign: "center", fontFamily: "Anton", textTransform: "uppercase", whiteSpace: "nowrap", lineHeight: 1.08 }}>
      <div style={{ fontSize: taille, color: "#fff", transform: `translateX(${(1 - p) * -900}px)`, ...ombreTexte(taille) }}>{nom}</div>
      <div style={{ display: "inline-block", marginTop: -taille * 0.06, fontSize: taille * 0.42, background: c, color: "#fff", border: `8px solid ${A.encre}`, padding: "2px 28px 8px", transform: `translateX(${(1 - q) * 900}px)` }}>{role}</div>
    </div>
  );
};
export { tailleQuiTient };
