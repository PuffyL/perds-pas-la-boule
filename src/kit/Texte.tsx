import React from "react";
import { C, E, FPS, L, SUR, alea, borne, entre, pop, prog, secousse, useTemps } from "./base";

/** Largeur approximative d'un texte (en unités de taille de police), pour ajuster sans mesurer. */
const LARG: Record<string, number> = { " ": 0.3, I: 0.42, i: 0.36, l: 0.36, "1": 0.55, ".": 0.32, ",": 0.32, "'": 0.28, "’": 0.28, "!": 0.38, ":": 0.34, J: 0.6, t: 0.5, f: 0.48, r: 0.55, M: 1.02, W: 1.16, m: 1.02, w: 0.98, "«": 0.62, "»": 0.62, "+": 0.7 };
export const largeur = (t: string, k = 1) =>
  [...t].reduce((a, c) => a + (LARG[c] ?? (c === c.toUpperCase() && /[A-ZÀ-Ý]/.test(c) ? 0.8 : 0.66)), 0) * k;
/** Taille de police maximale pour qu'une ligne tienne dans `max` pixels. */
export const tailleQuiTient = (lignes: string[], max: number, voulue: number) =>
  Math.min(voulue, ...lignes.map((l) => max / Math.max(0.1, largeur(l))));

/* ---------- Sous-titres karaoké ---------- */
const OUTILS = new Set(["de", "du", "des", "le", "la", "les", "un", "une", "et", "à", "a", "au", "aux", "en", "il", "elle", "on", "ou", "y", "ce", "sa", "son", "ses", "ta", "ton", "tes", "que", "qui", "si", "se", "ne", "par", "pour", "dans", "sur", "est", "c'est"]);
export type Groupe = { mots: { txt: string; d: number; f: number }[]; d: number; f: number };
export const grouper = (mots: { l: string; txt: string; d: number; f: number }[], maxLettres: number): Groupe[] => {
  const g: Groupe[] = [];
  let c: Groupe | null = null, ligne = "";
  for (const m of mots) {
    const long = c ? c.mots.reduce((a, w) => a + w.txt.length + 1, 0) + m.txt.length : 0;
    const coupe = c && /[.!?:…,;]$/.test(c.mots[c.mots.length - 1].txt) && (long > maxLettres * 0.6 || /[.!?…:]$/.test(c.mots[c.mots.length - 1].txt));
    if (!c || m.l !== ligne || long > maxLettres || coupe) {
      c = { mots: [], d: m.d, f: m.f };
      g.push(c);
      ligne = m.l;
    }
    c.mots.push(m);
    c.f = m.f;
  }
  // un petit mot (« de », « une »...) ne reste pas seul en fin de ligne : il passe à la suivante
  const ligneDe = new Map(mots.map((m) => [m, m.l]));
  for (let i = 0; i < g.length - 1; i++)
    while (g[i].mots.length > 1 && OUTILS.has(g[i].mots[g[i].mots.length - 1].txt.toLowerCase()) && ligneDe.get(g[i].mots[0] as never) === ligneDe.get(g[i + 1].mots[0] as never)) {
      const m = g[i].mots.pop()!;
      g[i + 1].mots.unshift(m);
      g[i + 1].d = m.d;
      g[i].f = m.d;
    }
  return g;
};

/** Sous-titres synchronisés mot à mot, dans la bande centrale de l'image. */
export const SousTitres: React.FC<{ y?: number; taille?: number; accent?: string; maxLettres?: number; masquer?: string[]; yParLigne?: Record<string, number>; /** Couleur du mot actif selon le rôle : { hugo: C.corail }. */ couleurs?: Record<string, string> }> = ({
  y = 1262, taille = 82, accent = C.jaune, maxLettres = 21, masquer = [], yParLigne = {}, couleurs = {},
}) => {
  const { s, timing } = useTemps();
  const groupes = React.useMemo(() => grouper(timing.mots.filter((m) => !masquer.includes(m.l)), maxLettres), [timing, maxLettres, masquer.join()]);
  const i = groupes.findIndex((g, k) => s >= g.d - 0.05 && s < Math.min(g.f + 0.35, groupes[k + 1] ? groupes[k + 1].d - 0.05 : 1e9));
  if (i < 0) return null;
  const g = groupes[i];
  const l = timing.mots.find((m) => m.d === g.d)?.l ?? "";
  const vif = couleurs[timing.lignes[l]?.qui ?? "boule"] ?? accent;
  const e = pop(s, g.d - 0.06, 0.28);
  const lettres = g.mots.reduce((a, m) => a + m.txt.length + 1.4, 0);
  const t = Math.min(taille, 905 / (lettres * 0.565));
  return (
    <div style={{ position: "absolute", left: 40, width: L - 80, top: yParLigne[l] ?? y, transform: `translateY(-50%) scale(${0.9 + 0.1 * e})`, textAlign: "center", whiteSpace: "nowrap", lineHeight: 1.14, fontFamily: "Rubik", fontWeight: 800, fontSize: t }}>
      {g.mots.map((m, k) => {
        const actif = s >= m.d - 0.03 && (k === g.mots.length - 1 || s < g.mots[k + 1].d - 0.03);
        const passe = s >= m.d - 0.03;
        const z = actif ? 1 + 0.07 * (1 - prog(s, m.d, m.d + 0.18)) : 1;
        return (
          <span key={k} style={{ display: "inline-block", margin: `0 ${t * 0.13}px`, transform: `scale(${z})`, color: actif ? vif : passe ? C.creme : "#D9CFB8", WebkitTextStroke: `${t * 0.2}px ${C.encre}`, paintOrder: "stroke fill" }}>
            {m.txt}
          </span>
        );
      })}
    </div>
  );
};

/* ---------- Surtitre ---------- */
/** Le titre du haut, visible au moins 5 s. Les lettres tombent une à une. */
export const Surtitre: React.FC<{ lignes: string[]; a?: number; b?: number; y?: number; accent?: string; taille?: number }> = ({ lignes, a = 0, b = 5.2, y = 250, accent = C.jaune, taille = 104 }) => {
  const { s } = useTemps();
  if (s > b + 0.5) return null;
  const t = tailleQuiTient(lignes, SUR.droite - SUR.gauche + 60, taille);
  const sort = E.entree(prog(s, b, b + 0.4));
  let n = 0;
  return (
    <div style={{ position: "absolute", left: 0, width: L, top: y - sort * 520, textAlign: "center", fontFamily: "Bowlby", fontSize: t, lineHeight: 1.05, letterSpacing: "-0.01em", WebkitTextStroke: `${t * 0.14}px ${C.encre}`, paintOrder: "stroke fill" }}>
      {lignes.map((l, i) => (
        <div key={i} style={{ color: i === lignes.length - 1 ? accent : C.creme, whiteSpace: "pre" }}>
          {[...l].map((c, k) => {
            const p = a < 0 ? 1 : pop(s, a + 0.02 * n++, 0.4);
            return <span key={k} style={{ display: "inline-block", width: c === " " ? t * 0.24 : undefined, transform: `translateY(${(1 - p) * -90}px) rotate(${(1 - p) * (alea(k, i) - 0.5) * 40}deg)`, opacity: borne(p * 3) }}>{c}</span>;
          })}
        </div>
      ))}
    </div>
  );
};

/* ---------- Grand texte cinétique ---------- */
type GT = { txt: string; a: number; b?: number; x?: number; y: number; taille?: number; couleur?: string; rot?: number; style?: "claque" | "lettres" | "monte" | "machine"; max?: number; contour?: string | null };
/** Texte qui claque à l'écran. Apparaît à la seconde `a`, disparaît à `b`. */
export const GrosTexte: React.FC<GT> = ({ txt, a, b = 1e9, x = L / 2, y, taille = 150, couleur = C.creme, rot = 0, style = "claque", max = 900, contour = C.encre }) => {
  const { s } = useTemps();
  if (s < a || s > b + 0.25) return null;
  const t = tailleQuiTient(txt.split("\n"), max, taille);
  const out = E.entree(prog(s, b, b + 0.22));
  const sec = secousse(s, a + 0.08, style === "claque" ? 10 : 0, 0.3);
  const z = style === "claque" ? entre(s, a, a + 0.14, 2.1, 1, E.vive) : 1;
  return (
    <div style={{ position: "absolute", left: x + sec.x, top: y + sec.y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${z * (1 - out * 0.4)})`, opacity: (style === "claque" ? borne((s - a) * 14) : 1) * (1 - out), fontFamily: "Bowlby", fontSize: t, lineHeight: 0.98, color: couleur, textAlign: "center", whiteSpace: "pre", WebkitTextStroke: contour ? `${t * 0.13}px ${contour}` : undefined, paintOrder: "stroke fill" }}>
      {txt.split("\n").map((l, i) => (
        <div key={i}>
          {style === "claque" ? l : [...l].map((c, k) => {
            const at = a + 0.028 * (k + i * 6);
            const p = style === "machine" ? (s >= at ? 1 : 0) : pop(s, at, 0.42);
            const danse = style === "lettres" ? Math.sin((s - at) * 9 + k * 0.7) * 7 * borne((s - at) * 2) : 0;
            return <span key={k} style={{ display: "inline-block", width: c === " " ? t * 0.26 : undefined, opacity: borne(p * 3), transform: `translateY(${(1 - p) * 110 + danse}px) rotate(${(1 - p) * 18}deg)` }}>{c}</span>;
          })}
        </div>
      ))}
    </div>
  );
};

/** Étiquette pleine (« INDICE 1 », « + 1 S »). */
export const Etiquette: React.FC<{ txt: string; a: number; b?: number; x?: number; y: number; fond?: string; couleur?: string; taille?: number; rot?: number }> = ({ txt, a, b = 1e9, x = L / 2, y, fond = C.jaune, couleur = C.encre, taille = 58, rot = -3 }) => {
  const { s } = useTemps();
  if (s < a || s > b + 0.2) return null;
  const p = pop(s, a, 0.38), out = prog(s, b, b + 0.18);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${p * (1 - out)})`, background: fond, color: couleur, fontFamily: "Bowlby", fontSize: taille, lineHeight: 1, padding: `${taille * 0.36}px ${taille * 0.5}px ${taille * 0.3}px`, borderRadius: taille * 0.28, whiteSpace: "nowrap" }}>{txt}</div>
  );
};

/** Tampon qui s'écrase de travers (« RATÉ », « COUPABLE »). */
export const Tampon: React.FC<{ txt: string; a: number; b?: number; x?: number; y: number; couleur?: string; taille?: number; rot?: number }> = ({ txt, a, b = 1e9, x = L / 2, y, couleur = C.corail, taille = 150, rot = -9 }) => {
  const { s } = useTemps();
  if (s < a || s > b + 0.2) return null;
  const z = entre(s, a, a + 0.12, 2.6, 1, E.vive), out = prog(s, b, b + 0.18), k = secousse(s, a + 0.1, 12, 0.35);
  return (
    <div style={{ position: "absolute", left: x + k.x, top: y + k.y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${z * (1 - out)})`, opacity: borne((s - a) * 16), color: couleur, background: C.creme, border: `${taille * 0.09}px solid ${couleur}`, borderRadius: taille * 0.2, padding: `${taille * 0.3}px ${taille * 0.3}px ${taille * 0.14}px`, fontFamily: "Bowlby", fontSize: taille, lineHeight: 1, whiteSpace: "nowrap" }}>{txt}</div>
  );
};

/* ---------- Bulle de commentaire (appel à l'action) ---------- */
export const BulleCommentaire: React.FC<{ txt: string; a: number; x?: number; y: number; taille?: number; accent?: string; echelle?: number }> = ({ txt, a, x = L / 2, y, taille = 200, accent = C.jaune, echelle = 1 }) => {
  const { s } = useTemps();
  if (s < a) return null;
  const p = pop(s, a, 0.45), n = Math.floor(borne((s - a - 0.22) / 0.07, 0, txt.length));
  const curseur = Math.floor(s * 2.6) % 2 === 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${p * echelle}) rotate(${(1 - p) * -14}deg)` }}>
      <div style={{ position: "relative", background: C.creme, color: C.encre, borderRadius: 70, padding: "34px 64px 44px", fontFamily: "Bowlby", fontSize: taille, lineHeight: 1, whiteSpace: "nowrap", minWidth: taille * 1.2, textAlign: "center" }}>
        {txt.slice(0, n)}<span style={{ display: "inline-block", width: taille * 0.07, height: taille * 0.72, marginLeft: 12, background: curseur ? accent : "transparent", verticalAlign: "-0.04em" }} />
        <svg width="120" height="80" style={{ position: "absolute", left: 90, bottom: -58 }}><path d="M0 0 L100 0 L14 74 Z" fill={C.creme} /></svg>
      </div>
    </div>
  );
};

export const image = (s: number) => Math.round(s * FPS);
