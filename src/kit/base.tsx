import React, { createContext, useContext } from "react";
import { useCurrentFrame } from "remotion";

/* ---------- Format et zone sûre ---------- */
export const L = 1080;
export const H = 1920;
export const FPS = 30;
/** Rien d'essentiel hors de cette zone : l'interface de TikTok et d'Instagram couvre le reste. */
export const SUR = { haut: 220, bas: 1440, gauche: 70, droite: 940 };

/* ---------- Couleurs ---------- */
export const C = {
  encre: "#081714",
  nuit: "#0B211D",
  feutre: "#0F2D27",
  feutre2: "#16403A",
  feutre3: "#21574E",
  creme: "#FFF3DC",
  jaune: "#FFC83D",
  corail: "#FF5B3E",
  ciel: "#74C7F5",
  menthe: "#4CD3A2",
  lilas: "#C5A8FF",
  bois: "#B8753F",
};
export type Couleur = string;

/* ---------- Mouvement ---------- */
export const borne = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const prog = (s: number, a: number, b: number) => borne((s - a) / (b - a));
export const melange = (a: number, b: number, p: number) => a + (b - a) * p;
export type Courbe = (x: number) => number;
export const E: Record<
  "lin" | "entree" | "sortie" | "douce" | "vive" | "depasse" | "recul" | "rebond" | "elastique",
  Courbe
> = {
  lin: (x) => x,
  entree: (x) => x * x * x,
  sortie: (x) => 1 - Math.pow(1 - x, 3),
  douce: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
  vive: (x) => (x === 1 ? 1 : 1 - Math.pow(2, -10 * x)),
  depasse: (x) => 1 + 2.7 * Math.pow(x - 1, 3) + 1.7 * Math.pow(x - 1, 2),
  recul: (x) => 2.7 * x * x * x - 1.7 * x * x,
  rebond: (x) => {
    const n = 7.5625, d = 2.75;
    if (x < 1 / d) return n * x * x;
    if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75;
    if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375;
    return n * (x -= 2.625 / d) * x + 0.984375;
  },
  elastique: (x) =>
    x === 0 || x === 1 ? x : Math.pow(2, -9 * x) * Math.sin((x * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1,
};
/** Va de `de` à `vers` entre les secondes a et b. */
export const entre = (s: number, a: number, b: number, de: number, vers: number, e: Courbe = E.douce) =>
  melange(de, vers, e(prog(s, a, b)));
/** Apparition à ressort : 0 avant `a`, dépasse un peu, se pose à 1. */
export const pop = (s: number, a: number, duree = 0.5) => {
  if (s <= a) return 0;
  const x = (s - a) / duree;
  return 1 - Math.exp(-6.2 * x) * Math.cos(9.5 * x);
};
/** Images clés : [[seconde, valeur, courbe pour y arriver], ...] */
export const cles = (s: number, k: [number, number, Courbe?][]) => {
  if (s <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++)
    if (s <= k[i][0]) return entre(s, k[i - 1][0], k[i][0], k[i - 1][1], k[i][1], k[i][2] ?? E.douce);
  return k[k.length - 1][1];
};
/** Hasard reproductible entre 0 et 1. */
export const alea = (graine: number, i = 0) => {
  const x = Math.sin(graine * 127.1 + i * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
/** Secousse amortie, à ajouter à une position. */
export const secousse = (s: number, a: number, force = 14, duree = 0.45) => {
  if (s < a || s > a + duree) return { x: 0, y: 0 };
  const x = (s - a) / duree, k = force * Math.pow(1 - x, 2);
  return { x: Math.sin(x * 48) * k, y: Math.cos(x * 41) * k };
};

/* ---------- Temps calé sur la voix ---------- */
export type Timing = {
  id: string;
  duree: number;
  lignes: Record<string, { d: number; f: number; qui?: string }>;
  /** Volume de la voix, image par image, de 0 à 1. */
  niveau?: number[];
  mots: { l: string; txt: string; d: number; f: number }[];
};
export type Episode = {
  id: string;
  numero: number;
  titre: string;
  surtitre?: string[];
  accent?: string;
  lignes: { id: string; dit?: string; silence?: number; soustitre?: boolean }[];
  [k: string]: unknown;
};
const TempsCtx = createContext<{ timing: Timing; episode: Episode } | null>(null);
export const TempsProvider: React.FC<{ timing: Timing; episode: Episode; children: React.ReactNode }> = ({
  timing, episode, children,
}) => <TempsCtx.Provider value={{ timing, episode }}>{children}</TempsCtx.Provider>;

const nu = (t: string) =>
  t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");

export const useTemps = () => {
  const ctx = useContext(TempsCtx);
  if (!ctx) throw new Error("useTemps doit être utilisé dans un épisode");
  const s = useCurrentFrame() / FPS;
  const { timing, episode } = ctx;
  const ligne = (id: string) => {
    const l = timing.lignes[id];
    if (!l) throw new Error(`Ligne inconnue : ${id}`);
    return l;
  };
  return {
    s,
    episode,
    timing,
    duree: timing.duree,
    /** Ouverture de la bouche (0 à 1) d'un rôle : parle("hugo"). Vaut 0 quand il se tait. */
    parle: (qui = "boule") => {
      const l = Object.values(timing.lignes).find((x) => s >= x.d - 0.02 && s < x.f + 0.04);
      return l && (l.qui ?? "boule") === qui ? timing.niveau?.[Math.round(s * FPS)] ?? 0 : 0;
    },
    /** Début de la ligne `id`, en secondes. */
    d: (id: string) => ligne(id).d,
    /** Fin de la ligne `id`, en secondes. */
    f: (id: string) => ligne(id).f,
    /** Début d'un mot précis dans une ligne : mot("cri", "minuit"). `rang` : 2 pour sa deuxième apparition. */
    mot: (id: string, mot: string, rang = 1) => {
      const m = timing.mots.filter((x) => x.l === id && nu(x.txt).includes(nu(mot)))[rang - 1];
      if (!m) throw new Error(`Mot « ${mot} » introuvable dans la ligne ${id}`);
      return m.d;
    },
  };
};
