import React from "react";
import { alea, borne, melange } from "../kit";
import { A, Relief } from "./base";

/* Les marionnettes de l'arène. Trait épais, grosses têtes, bras articulés. Les pieds sont à (0,0), y négatif vers le haut. */

export type Moue = "neutre" | "sourire" | "malin" | "peur" | "choc" | "soupcon" | "blase" | "colere";
export type Geste = "poing" | "index" | "paume" | "pouce";
type P = [number, number];
export type Pose = {
  x?: number; y?: number; z?: number; s: number;
  /** Ouverture de la bouche, de 0 à 1. */
  parle?: number; moue?: Moue; regard?: { x: number; y: number };
  /** Où vont les mains (à gauche et à droite de l'image). */
  mg?: P; md?: P; gg?: Geste; gd?: Geste; rg?: number; rd?: number;
  tete?: number; penche?: number; ecrase?: number; lum?: string; force?: number; miroir?: boolean;
};
const T = 10; // épaisseur du trait
const useId = () => "g" + React.useId().replace(/[^a-zA-Z0-9]/g, "");

/* ---------- morceaux ---------- */
const Oeil: React.FC<{ x: number; y: number; rx: number; ry: number; regard: { x: number; y: number }; haut?: number; bas?: number; peau: string; pupille?: number; iris?: string; s: number; trait?: number }> = ({ x, y, rx, ry, regard, haut = 0, bas = 0, peau, pupille = 13, iris, s, trait = T * 0.85 }) => {
  const id = useId(), cl = s % 3.7 > 3.58 ? 1 : haut;
  return (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id={id}><ellipse rx={rx} ry={ry} /></clipPath>
      <ellipse rx={rx} ry={ry} fill="#fff" />
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${borne(regard.x, -1, 1) * rx * 0.48} ${borne(regard.y, -1, 1) * ry * 0.46})`}>{iris && <circle r={pupille * 1.75} fill={iris} />}<circle r={pupille} fill={A.encre} /><circle cx={pupille * 0.38} cy={-pupille * 0.42} r={pupille * 0.36} fill="#fff" /></g>
        {cl > 0 && <rect x={-rx - 6} y={-ry - 8} width={2 * rx + 12} height={8 + 2 * ry * cl} fill={peau} stroke={A.encre} strokeWidth={trait} />}
        {bas > 0 && <rect x={-rx - 6} y={ry - 2 * ry * bas} width={2 * rx + 12} height={2 * ry * bas + 8} fill={peau} stroke={A.encre} strokeWidth={trait} />}
      </g>
      <ellipse rx={rx} ry={ry} fill="none" stroke={cl >= 1 ? "none" : A.encre} strokeWidth={trait} />
      {cl >= 1 && <><ellipse rx={rx} ry={ry} fill={peau} /><path d={`M${-rx * 0.95} ${ry * 0.05} Q0 ${ry * 0.85} ${rx * 0.95} ${ry * 0.05}`} stroke={A.encre} strokeWidth={T} fill="none" strokeLinecap="round" /></>}
    </g>
  );
};

const Main: React.FC<{ x: number; y: number; rot: number; geste: Geste; peau: string; sens?: 1 | -1; k?: number }> = ({ x, y, rot, geste, peau, sens = 1, k = 1 }) => {
  const d = (w: number, chemin: string, cle: string) => <React.Fragment key={cle}><path d={chemin} stroke={A.encre} strokeWidth={w + 2 * T} strokeLinecap="round" fill="none" /></React.Fragment>;
  const e = (w: number, chemin: string, cle: string) => <path key={cle} d={chemin} stroke={peau} strokeWidth={w} strokeLinecap="round" fill="none" />;
  const doigts: [number, string][] = geste === "index" ? [[25, "M14 -10 L86 -14"], [25, "M4 -26 L22 -52"]]
    : geste === "paume" ? [[23, "M16 -20 L70 -38"], [23, "M20 -5 L80 -10"], [23, "M20 10 L74 18"], [21, "M12 22 L54 42"], [24, "M-4 -26 L18 -66"]]
      : geste === "pouce" ? [[27, "M2 -20 L-4 -70"]] : [[24, "M8 -22 L34 -34"]];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k} ${k * sens})`}>
      {doigts.map(([w, c], i) => d(w, c, "a" + i))}<circle cx={10} r={36 + T} fill={A.encre} />
      {doigts.map(([w, c], i) => e(w, c, "b" + i))}<circle cx={10} r={36} fill={peau} />
      {geste === "poing" && <path d="M34 -16 Q22 -8 34 -2 M36 2 Q24 9 34 16" stroke={A.encre} strokeWidth={5} fill="none" strokeLinecap="round" />}
      {geste === "index" && <path d="M36 4 Q22 8 34 20" stroke={A.encre} strokeWidth={5} fill="none" strokeLinecap="round" />}
    </g>
  );
};

/** Bras à deux os : l'épaule et la main sont imposées, le coude se place tout seul, vers l'extérieur (ou vers le bas quand on porte quelque chose). */
const Bras: React.FC<{ e: P; m: P; l?: [number, number]; w?: number; c: string; ombre?: string; peau: string; geste?: Geste; coude?: "dehors" | "bas"; rot?: number; manchette?: string; mainSens?: 1 | -1; bande?: string }> = ({ e, m, l = [150, 150], w = 62, c, peau, geste = "poing", coude = "dehors", rot, manchette, mainSens = 1, bande }) => {
  let dx = m[0] - e[0], dy = m[1] - e[1], D = Math.hypot(dx, dy); const max = l[0] + l[1] - 2;
  if (D > max) { dx *= max / D; dy *= max / D; D = max; } if (D < 20) D = 20;
  const a = Math.atan2(dy, dx), k = Math.acos(borne((l[0] ** 2 + D ** 2 - l[1] ** 2) / (2 * l[0] * D), -1, 1));
  const sol = [1, -1].map((q) => [e[0] + Math.cos(a + q * k) * l[0], e[1] + Math.sin(a + q * k) * l[0]]), note = (c: number[]) => (coude === "bas" ? c[1] : c[0] * Math.sign(e[0] || 1)), [cx, cy] = note(sol[0]) >= note(sol[1]) ? sol[0] : sol[1], mx = e[0] + dx, my = e[1] + dy;
  const av = Math.atan2(my - cy, mx - cx), px = mx - Math.cos(av) * 38, py = my - Math.sin(av) * 38, d = `M${e[0]} ${e[1]} Q${cx} ${cy} ${melange(cx, px, 0.5)} ${melange(cy, py, 0.5)} T${px} ${py}`;
  const dd = `M${e[0]} ${e[1]} L${cx} ${cy} L${px} ${py}`;
  return (
    <g>
      <Main x={mx} y={my} rot={rot ?? (av * 180) / Math.PI} geste={geste} peau={peau} sens={mainSens} />
      <path d={dd} stroke={A.encre} strokeWidth={w + 2 * T} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={dd} stroke={c} strokeWidth={w} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      {bande && <path d={`M${melange(cx, px, 0.42)} ${melange(cy, py, 0.42)} L${melange(cx, px, 0.62)} ${melange(cy, py, 0.62)}`} stroke={bande} strokeWidth={w} fill="none" />}
      {manchette && <path d={`M${px - Math.cos(av) * 4} ${py - Math.sin(av) * 4} L${px + Math.cos(av) * 14} ${py + Math.sin(av) * 14}`} stroke={A.encre} strokeWidth={w + 2 * T} />}
      {manchette && <path d={`M${px} ${py} L${px + Math.cos(av) * 10} ${py + Math.sin(av) * 10}`} stroke={manchette} strokeWidth={w + 2} />}
      <path d={d} stroke="none" fill="none" />
    </g>
  );
};

/** La boîte à pizza. Le ticket de caisse est collé devant : on peut y lire le nom de la commande. */
export const BoitePizza: React.FC<{ x: number; y: number; z?: number; rot?: number; s?: number; ouverte?: number; fume?: boolean; nom?: string }> = ({ x, y, z = 1, rot = 0, s = 0, fume = true, nom = "NORBERT" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${z})`} strokeLinejoin="round">
    {fume && [-60, 0, 60].map((k, i) => <path key={k} d={`M${k} -92 q 22 -26 0 -52 q -22 -26 0 -52`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.3 + 0.25 * Math.sin(s * 3 + i * 2)} transform={`translate(${6 * Math.sin(s * 2 + i)} ${-((s * 26 + i * 12) % 26)})`} />)}
    <path d="M-170 0 L170 0 L132 -72 L-132 -72 Z" fill="#FFF3DC" stroke={A.encre} strokeWidth={T} />
    <g transform="translate(0 -36) scale(1 0.34)"><circle r={78} fill={A.rouge} /><path d="M0 48 L-40 -34 Q0 -58 40 -34 Z" fill={A.or} stroke="#FFF3DC" strokeWidth={8} /><circle cx={-10} cy={-16} r={9} fill={A.rouge} /><circle cx={12} cy={2} r={9} fill={A.rouge} /></g>
    <rect x={-170} y={0} width={340} height={56} fill="#EBD6B0" stroke={A.encre} strokeWidth={T} />
    <text x={-60} y={43} textAnchor="middle" fontFamily="Anton" fontSize={42} fill={A.rouge} letterSpacing="3">PIZZA</text>
    <g transform="translate(92 26) rotate(3)"><rect x={-52} y={-30} width={104} height={70} fill="#fff" stroke={A.encre} strokeWidth={5} /><text textAnchor="middle" y={-8} fontFamily="Rubik" fontWeight={800} fontSize={13} fill="#777">COMMANDE</text><text textAnchor="middle" y={14} fontFamily="Rubik" fontWeight={800} fontSize={19} fill={A.encre}>{nom}</text><path d="M-38 26 H38" stroke="#999" strokeWidth={5} strokeDasharray="4 4" /></g>
  </g>
);

/* ---------- Norbert, livreur ---------- */
const PN = "#EBA878", PNo = "#C97F52", ORANGE = "#FF8A1F", VESTE = "#D9342B", MARINE = "#24346B";
export const Norbert: React.FC<Pose & { boite?: boolean; pancarte?: boolean; sueur?: number; casque?: number; roulette?: boolean; /** Où va le coude droit quand il n'a pas la boîte : « bas » pour réfléchir ou hausser les épaules. */ coude?: "bas" | "dehors" }> = ({
  x = 540, y = 1500, z = 1, s, parle = 0, moue = "blase", regard = { x: 0, y: 0 }, mg = [-250, -262], md = [306, -396], gg = "poing", gd = "poing", rg, rd, tete = 0, penche = 0, ecrase = 0, lum = A.froid, force = 0.9, boite = true, pancarte = true, sueur = 0, casque = 0, roulette = false, coude = "dehors", miroir,
}) => {
  const id = useId(), souffle = Math.sin(s * 2.6) * 0.012 + parle * 0.01, bal = Math.sin(s * 3.1) * 12 + tete * 1.5;
  const haut = { neutre: 0.12, sourire: 0.1, malin: 0.36, peur: 0, choc: 0, soupcon: 0.42, blase: 0.4, colere: 0.3 }[moue], bas = { neutre: 0, sourire: 0.2, malin: 0.22, peur: 0, choc: 0, soupcon: 0.26, blase: 0.06, colere: 0.12 }[moue];
  const gros = moue === "choc" ? 1.22 : moue === "peur" ? 1.12 : 1, so = { neutre: [0, 0], sourire: [-8, -8], malin: [-4, 10], peur: [-20, -18], choc: [-34, -6], soupcon: [2, 12], blase: [2, -5], colere: [8, 20] }[moue];
  const manche = <T extends object>(p: T) => p;
  return (
    <g transform={`translate(${x} ${y}) scale(${miroir ? -z : z} ${z}) rotate(${penche}) scale(${1 + ecrase} ${1 - ecrase})`}>
      <Relief lum={lum} force={force} bord={8} ombre={0.32}>
        {/* jambes, chaussettes, claquettes */}
        {[-1, 1].map((k) => (
          <g key={k}>
            <path d={`M${k * 78} -230 L${k * 92} -62`} stroke={A.encre} strokeWidth={128} strokeLinecap="round" /><path d={`M${k * 78} -230 L${k * 92} -62`} stroke="#3B3F63" strokeWidth={108} strokeLinecap="round" />
            <path d={`M${k * 112} -230 L${k * 126} -60`} stroke="#F2F0FF" strokeWidth={9} /><path d={`M${k * 94} -230 L${k * 108} -60`} stroke="#F2F0FF" strokeWidth={9} />
            <path d={`M${k * 40} -14 Q${k * 40} -72 ${k * 104} -72 Q${k * 176} -70 ${k * 182} -14 Z`} fill="#F6F4FF" stroke={A.encre} strokeWidth={T} /><path d={`M${k * 52} -58 H${k * 150}`} stroke={VESTE} strokeWidth={7} />
            <path d={`M${k * 60} -14 Q${k * 74} -62 ${k * 120} -62 Q${k * 164} -58 ${k * 172} -14 Z`} fill="#2F7BD9" stroke={A.encre} strokeWidth={T} /><rect x={k > 0 ? 28 : -194} y={-18} width={166} height={24} rx={12} fill="#1F55A8" stroke={A.encre} strokeWidth={T} />
          </g>
        ))}
        <g transform={`translate(0 -300) scale(${1 + souffle} ${1 + souffle * 0.6}) translate(0 300)`}>
          {/* ventre, marinière trop courte */}
          <path d="M-120 -590 C-196 -560 -244 -420 -240 -312 C-236 -206 -156 -158 0 -156 C156 -158 236 -206 240 -312 C244 -420 196 -560 120 -590 Z" fill={PN} stroke={A.encre} strokeWidth={T} />
          <path d="M-8 -196 q8 12 16 0" stroke={A.encre} strokeWidth={7} fill="none" strokeLinecap="round" />
          <clipPath id={id}><path d="M-120 -590 C-196 -560 -244 -420 -240 -312 C-239 -286 -234 -262 -222 -242 Q0 -190 222 -242 C234 -262 239 -286 240 -312 C244 -420 196 -560 120 -590 Z" /></clipPath>
          <g clipPath={`url(#${id})`}><rect x={-260} y={-620} width={520} height={460} fill="#FFF6E6" />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M-260 ${-590 + i * 46} Q0 ${-526 + i * 50} 260 ${-590 + i * 46}`} stroke={MARINE} strokeWidth={17} fill="none" />)}</g>
          <path d="M-222 -242 Q0 -190 222 -242" stroke={A.encre} strokeWidth={T} fill="none" />
          {/* blouson ouvert */}
          {[-1, 1].map((k) => (
            <g key={k} transform={`scale(${k} 1)`}>
              <path d="M58 -604 L128 -594 C214 -562 262 -424 256 -312 C254 -262 244 -226 226 -196 L142 -190 C164 -300 150 -440 58 -604 Z" fill={VESTE} stroke={A.encre} strokeWidth={T} strokeLinejoin="round" />
              <path d="M161 -372 L257 -386 M163 -334 L258 -344" stroke="#FFE27A" strokeWidth={17} /><path d="M150 -470 L228 -500 M160 -262 L246 -264" stroke="#A81F1B" strokeWidth={7} />
              <path d="M58 -604 L128 -594 L112 -540 L74 -566 Z" fill="#F2564C" stroke={A.encre} strokeWidth={T * 0.8} strokeLinejoin="round" />
            </g>
          ))}
          {/* la pancarte découpée dans un carton à pizza */}
          {pancarte && <g transform={`rotate(${Math.sin(s * 2.3) * 2.4} 0 -590)`}><path d="M-74 -590 L-58 -452 M74 -590 L58 -452" stroke={A.encre} strokeWidth={6} /><g transform="translate(0 -398) rotate(-5)"><path d="M-88 -58 L84 -62 L92 56 L-84 60 L-94 6 Z" fill="#D9A968" stroke={A.encre} strokeWidth={T} strokeLinejoin="round" /><text textAnchor="middle" y={43} fontFamily="Anton" fontSize={104} fill={A.encre} letterSpacing="2">100</text></g></g>}
        </g>
        {/* tête */}
        <g transform={`translate(0 -590) rotate(${tete + parle * 2.5 * Math.sin(s * 17)}) translate(0 590)`}>
          <path d="M-136 -760 C-150 -664 -150 -612 -96 -578 C-52 -552 52 -552 96 -578 C150 -612 150 -664 136 -760 C126 -830 -126 -830 -136 -760 Z" fill={PN} stroke={A.encre} strokeWidth={T} />
          <path d="M-60 -566 Q0 -544 60 -566" stroke={PNo} strokeWidth={8} fill="none" strokeLinecap="round" />
          <ellipse cx={-96} cy={-654} rx={27} ry={18} fill="#E9705A" opacity={0.55} /><ellipse cx={96} cy={-654} rx={27} ry={18} fill="#E9705A" opacity={0.55} />
          {/* bouche, sous la moustache */}
          <g transform="translate(0 -596)">{parle > 0.06 || moue === "choc" || moue === "peur"
            ? <><ellipse rx={32 + 12 * parle} ry={9 + 26 * Math.max(parle, moue === "choc" ? 0.85 : moue === "peur" ? 0.4 : 0)} cy={6} fill="#4A0F16" stroke={A.encre} strokeWidth={T * 0.8} /><ellipse cy={12 + 16 * parle} rx={20} ry={4 + 9 * parle} fill="#E9705A" /></>
            : <path d={moue === "sourire" || moue === "malin" ? "M-32 -2 Q0 22 36 -6" : "M-26 6 Q0 0 26 6"} stroke={A.encre} strokeWidth={T * 0.9} fill="none" strokeLinecap="round" />}</g>
          <Oeil x={-52} y={-722} rx={36 * gros} ry={38 * gros} regard={regard} haut={haut} bas={bas} peau={PNo} pupille={moue === "choc" || moue === "peur" ? 10 : 14} s={s} />
          <Oeil x={52} y={-722} rx={36 * gros} ry={38 * gros} regard={regard} haut={Math.max(0, haut - (moue === "malin" ? 0.18 : 0))} bas={bas} peau={PNo} pupille={moue === "choc" || moue === "peur" ? 10 : 14} s={s} />
          {[-1, 1].map((k) => <g key={k} transform={`translate(${k * 54} ${-776 + so[0]}) scale(${k} 1) rotate(${so[1]})`}><path d="M-34 10 C-22 -16 22 -18 48 8 C20 2 -8 4 -34 10 Z" fill="#3A2015" stroke={A.encre} strokeWidth={7} strokeLinejoin="round" /></g>)}
          {/* moustache et nez */}
          <g transform={`translate(0 ${-7 * parle})`}><path d="M0 -652 C-34 -672 -100 -660 -126 -616 C-138 -598 -160 -598 -172 -612 C-168 -570 -106 -560 -66 -580 C-38 -592 -16 -606 0 -618 C16 -606 38 -592 66 -580 C106 -560 168 -570 172 -612 C160 -598 138 -598 126 -616 C100 -660 34 -672 0 -652 Z" fill="#4A2A1A" stroke={A.encre} strokeWidth={T} strokeLinejoin="round" /><path d="M-30 -640 Q-70 -640 -98 -610 M30 -640 Q70 -640 98 -610 M-34 -620 Q-60 -612 -80 -592 M34 -620 Q60 -612 80 -592" stroke="#7A4B2E" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
          <ellipse cy={-672} rx={41} ry={36} fill="#E08A63" stroke={A.encre} strokeWidth={T} /><ellipse cx={-13} cy={-684} rx={12} ry={8} fill="#fff" opacity={0.5} />
          {/* casque de scooter, lunettes relevées, jugulaire qui pend */}
          <g transform={`translate(0 ${-casque}) rotate(${casque * 0.06} 0 -800)`}>
            <path d={`M-150 -640 q -16 52 ${bal} 104`} stroke={A.encre} strokeWidth={16} fill="none" strokeLinecap="round" /><rect x={-162 + bal} y={-546} width={26} height={30} rx={5} fill="#DDE3F0" stroke={A.encre} strokeWidth={6} />
            <path d="M-168 -660 C-190 -836 -128 -960 0 -960 C128 -960 190 -836 168 -660 C166 -620 134 -620 130 -660 C128 -720 122 -770 98 -792 C60 -820 -60 -820 -98 -792 C-122 -770 -128 -720 -130 -660 C-134 -620 -166 -620 -168 -660 Z" fill={ORANGE} stroke={A.encre} strokeWidth={T} strokeLinejoin="round" />
            <path d="M-30 -958 C-34 -910 -38 -860 -40 -812 H40 C38 -860 34 -910 30 -958 Z" fill="#FFF3DC" /><path d="M-128 -888 Q-108 -930 -66 -942" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.75} />
            <path d="M-176 -806 Q0 -890 176 -806" stroke={A.encre} strokeWidth={40} fill="none" /><path d="M-176 -806 Q0 -890 176 -806" stroke="#5B6478" strokeWidth={22} fill="none" />
            {[-1, 1].map((k) => <g key={k} transform={`translate(${k * 52} -862)`}><circle r={47} fill="#5B6478" stroke={A.encre} strokeWidth={T} /><circle r={33} fill="#19D3C5" stroke={A.encre} strokeWidth={7} /><path d="M-18 6 L8 -20 M-6 16 L20 -10" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.8} /></g>)}
          </g>
          {sueur > 0 && [0, 1, 2].map((i) => { const t = (s * 0.9 + i * 0.37) % 1; return <path key={i} d="M0 -16 q14 20 0 28 q-14 -8 0 -28" transform={`translate(${[-150, 156, -128][i]} ${-770 + t * 120}) scale(${1.15 * sueur})`} fill="#8FE3FF" stroke={A.encre} strokeWidth={5} opacity={1 - t * t} />; })}
        </g>
        {/* bras */}
        <Bras {...manche({ e: [-196, -520] as P, m: mg, c: VESTE, peau: PN, geste: gg, rot: rg, bande: "#FFE27A", manchette: "#A81F1B", mainSens: -1 as const, l: [158, 158] as [number, number], w: 70 })} />
        {boite && <BoitePizza x={md[0] + 14} y={md[1] - 104} s={s} rot={-3 + Math.sin(s * 2.3) * 1.6} />}
        <Bras {...manche({ e: [196, -520] as P, m: md, c: VESTE, peau: PN, geste: boite ? ("paume" as Geste) : gd, coude: (boite ? "bas" : coude) as "bas" | "dehors", rot: boite ? -90 : rd, bande: "#FFE27A", manchette: "#A81F1B", l: (boite ? [128, 150] : [158, 158]) as [number, number], w: 70 })} />
        {roulette && <g transform={`translate(${md[0]} ${md[1]}) rotate(${(rd ?? -60) + 90})`}><Roulette s={s} /></g>}
      </Relief>
    </g>
  );
};
/** La roulette à pizza, tenue par le manche (la lame vers le haut). */
export const Roulette: React.FC<{ s: number; z?: number }> = ({ s, z = 1 }) => (
  <g transform={`scale(${z})`}><rect x={-15} y={-70} width={30} height={112} rx={14} fill="#2B2566" stroke={A.encre} strokeWidth={T} /><path d="M0 -70 V-128" stroke={A.encre} strokeWidth={26} /><path d="M0 -70 V-128" stroke="#AEB9D6" strokeWidth={10} />
    <g transform={`translate(0 -158) rotate(${s * 320})`}><circle r={66} fill="#E8EEFA" stroke={A.encre} strokeWidth={T} /><circle r={50} fill="none" stroke="#AEB9D6" strokeWidth={6} strokeDasharray="60 40" /><circle r={11} fill={A.encre} /></g></g>
);

/* ---------- Hadrien, génie n° 1 ---------- */
export const Hadrien: React.FC<Pose & { reflet?: number; /** false : on lui a pris ses lunettes. */ lunettes?: boolean }> = ({ x = 540, y = 1500, z = 1, s, parle = 0, moue = "malin", regard = { x: 0, y: 0 }, mg = [-150, -330], md = [150, -330], gg = "poing", gd = "poing", rg, rd, tete = 0, penche = 0, ecrase = 0, lum = A.froid, force = 0.95, reflet = 0.25, lunettes = true, miroir }) => {
  const peau = "#F4CDAE", po = "#D29E7C", cos = "#262B4A", so = { neutre: [0, 6], sourire: [-4, 0], malin: [-2, 12], peur: [-16, -14], choc: [-26, -6], soupcon: [6, 14], blase: [0, 2], colere: [8, 22] }[moue], haut = { neutre: 0.3, sourire: 0.3, malin: 0.42, peur: 0.04, choc: 0, soupcon: 0.46, blase: 0.5, colere: 0.34 }[moue];
  return (
    <g transform={`translate(${x} ${y}) scale(${miroir ? -z : z} ${z}) rotate(${penche}) scale(${1 + ecrase} ${1 - ecrase})`}>
      <Relief lum={lum} force={force} bord={8} ombre={0.35}>
        {[-1, 1].map((k) => <g key={k}><path d={`M${k * 44} -300 L${k * 52} -50`} stroke={A.encre} strokeWidth={86} strokeLinecap="round" /><path d={`M${k * 44} -300 L${k * 52} -50`} stroke="#1B1F38" strokeWidth={66} strokeLinecap="round" /><path d={`M${k * 12} -4 Q${k * 12} -52 ${k * 58} -52 Q${k * 128} -46 ${k * 134} -4 Z`} fill="#11142A" stroke={A.encre} strokeWidth={T} /></g>)}
        <Bras e={[-120, -640]} m={mg} c={cos} peau={peau} geste={gg} rot={rg} manchette="#fff" mainSens={-1} w={56} l={[165, 165]} />
        <path d="M-78 -712 C-150 -696 -166 -640 -158 -560 L-168 -190 Q0 -150 168 -190 L158 -560 C166 -640 150 -696 78 -712 Z" fill={cos} stroke={A.encre} strokeWidth={T} strokeLinejoin="round" />
        <path d="M-58 -716 L0 -560 L58 -716 Z" fill="#fff" stroke={A.encre} strokeWidth={T} strokeLinejoin="round" /><path d="M-15 -700 L15 -700 L22 -590 L0 -556 L-22 -590 Z" fill={A.or} stroke={A.encre} strokeWidth={7} strokeLinejoin="round" />
        <path d="M-78 -714 L-114 -610 L-70 -590 L0 -440 L70 -590 L114 -610 L78 -714 L0 -552 Z" fill="#39406B" stroke={A.encre} strokeWidth={T} strokeLinejoin="round" /><path d="M0 -440 V-176" stroke={A.encre} strokeWidth={7} /><circle cy={-380} r={9} fill={A.or} stroke={A.encre} strokeWidth={5} /><circle cy={-310} r={9} fill={A.or} stroke={A.encre} strokeWidth={5} />
        <g transform="translate(-92 -508)"><circle r={42} fill={A.or} stroke={A.encre} strokeWidth={T} /><circle r={31} fill="none" stroke="#C58A12" strokeWidth={5} /><text textAnchor="middle" y={22} fontFamily="Anton" fontSize={58} fill={A.encre}>1</text></g>
        <g transform={`translate(0 -716) rotate(${tete + parle * 2 * Math.sin(s * 15)}) translate(0 716)`}>
          <path d="M-36 -760 V-700 Q0 -676 36 -700 V-760 Z" fill={po} stroke={A.encre} strokeWidth={T} />
          <path d="M-108 -930 C-116 -850 -96 -790 -44 -748 Q0 -722 44 -748 C96 -790 116 -850 108 -930 C104 -1010 -104 -1010 -108 -930 Z" fill={peau} stroke={A.encre} strokeWidth={T} />
          <path d="M-110 -880 q-30 -8 -24 24 q6 26 30 20 M110 -880 q30 -8 24 24 q-6 26 -30 20" fill={peau} stroke={A.encre} strokeWidth={T} />
          {/* cheveux : une vague gominée qui part en pointe */}
          <path d="M-116 -872 C-140 -940 -134 -1010 -84 -1040 C-96 -1062 -84 -1082 -62 -1086 C-20 -1124 70 -1120 116 -1078 C146 -1090 178 -1084 200 -1104 C196 -1052 166 -1024 138 -1010 C140 -960 134 -910 116 -872 C110 -900 106 -926 94 -944 C60 -956 40 -972 28 -992 C4 -962 -44 -940 -90 -946 C-104 -926 -110 -900 -116 -872 Z" fill="#F4DC8C" stroke={A.encre} strokeWidth={T} strokeLinejoin="round" /><path d="M-66 -1010 C-36 -1062 40 -1078 96 -1046 M-84 -984 C-58 -978 -28 -992 -8 -1014 M56 -1012 C84 -1000 108 -1006 128 -1020" stroke="#C48F2C" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M-52 -1066 C-10 -1092 40 -1092 74 -1078" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
          <Oeil trait={5} x={-46} y={-880} rx={33} ry={29} regard={regard} haut={haut} bas={moue === "malin" || moue === "soupcon" ? 0.2 : 0} peau={po} pupille={12} iris="#59D8FF" s={s + 1.4} /><Oeil trait={5} x={46} y={-880} rx={33} ry={29} regard={regard} haut={haut} bas={moue === "malin" || moue === "soupcon" ? 0.2 : 0} peau={po} pupille={12} iris="#59D8FF" s={s + 1.4} />
          {lunettes && <>{[-1, 1].map((k) => <g key={k}><circle cx={k * 46} cy={-880} r={42} fill="#BFF3FF" opacity={reflet} /><circle cx={k * 46} cy={-880} r={45} fill="none" stroke={A.encre} strokeWidth={17} /><circle cx={k * 46} cy={-880} r={46} fill="none" stroke={A.or} strokeWidth={8} /><path d={`M${k * 44 - 24} -870 L${k * 44 + 4} -906`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.85} /></g>)}<path d="M-6 -884 H6" stroke={A.encre} strokeWidth={12} /></>}
          {[-1, 1].map((k) => <path key={k} d="M-28 6 Q2 -12 34 2" transform={`translate(${k * 46} ${-938 + so[0]}) scale(${k} 1) rotate(${so[1]})`} stroke="#A9842F" strokeWidth={13} fill="none" strokeLinecap="round" />)}
          <path d="M-4 -868 L-20 -822 Q-4 -808 12 -818" stroke={A.encre} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <g transform="translate(0 -784)">{parle > 0.06 || moue === "choc" ? <><ellipse rx={24 + 10 * parle} ry={6 + 20 * Math.max(parle, moue === "choc" ? 0.9 : 0)} fill="#4A0F16" stroke={A.encre} strokeWidth={8} /><rect x={-16} y={-5 - 14 * parle} width={32} height={8} rx={3} fill="#fff" /></> : <path d={moue === "malin" || moue === "sourire" ? "M-28 4 Q6 16 34 -10" : "M-22 2 H22"} stroke={A.encre} strokeWidth={9} fill="none" strokeLinecap="round" />}</g>
        </g>
        <Bras e={[120, -640]} m={md} c={cos} peau={peau} geste={gd} rot={rd} manchette="#fff" w={56} l={[165, 165]} />
      </Relief>
    </g>
  );
};

/* ---------- Odette, 81 ans, n° 37 ---------- */
export const Odette: React.FC<Pose & { tricot?: number }> = ({ x = 540, y = 1500, z = 1, s, parle = 0, moue = "malin", regard = { x: 0, y: 0 }, mg = [-52, -262], md = [52, -262], gg = "poing", gd = "poing", rg, rd, tete = 0, penche = 0, ecrase = 0, lum = A.froid, force = 0.9, tricot = 1, miroir }) => {
  const peau = "#F6CDA8", po = "#D9A078", haut = { neutre: 0.2, sourire: 0.24, malin: 0.4, peur: 0, choc: 0, soupcon: 0.46, blase: 0.5, colere: 0.3 }[moue], k = Math.sin(s * 11) * 9 * tricot;
  return (
    <g transform={`translate(${x} ${y}) scale(${miroir ? -z : z} ${z}) rotate(${penche}) scale(${1 + ecrase} ${1 - ecrase})`}>
      <Relief lum={lum} force={force} bord={8} ombre={0.32}>
        {[-1, 1].map((c) => <g key={c}><path d={`M${c * 46} -130 V-40`} stroke={A.encre} strokeWidth={66} /><path d={`M${c * 46} -130 V-30`} stroke="#E9B88F" strokeWidth={46} /><path d={`M${c * 8} -4 Q${c * 8} -58 ${c * 52} -58 Q${c * 112} -52 ${c * 118} -4 Z`} fill="#F28AB2" stroke={A.encre} strokeWidth={T} /><circle cx={c * 62} cy={-50} r={13} fill="#fff" stroke={A.encre} strokeWidth={6} /></g>)}
        <path d="M-72 -430 C-150 -410 -170 -300 -178 -110 Q0 -72 178 -110 C170 -300 150 -410 72 -430 Z" fill="#8E6BE0" stroke={A.encre} strokeWidth={T} strokeLinejoin="round" />
        <path d="M0 -430 V-92" stroke={A.encre} strokeWidth={7} />{[-360, -290, -220, -150].map((c) => <circle key={c} cx={14} cy={c} r={9} fill={A.or} stroke={A.encre} strokeWidth={5} />)}
        <g transform="translate(-86 -340)"><rect x={-42} y={-30} width={84} height={60} rx={12} fill="#DDE6F5" stroke={A.encre} strokeWidth={8} /><text textAnchor="middle" y={21} fontFamily="Anton" fontSize={52} fill={A.encre}>37</text></g>
        <g transform={`translate(0 -430) rotate(${tete + parle * 2 * Math.sin(s * 16)}) translate(0 430)`}>
          <circle cy={-712} r={66} fill="#F0EEF8" stroke={A.encre} strokeWidth={T} /><path d="M-96 -770 L70 -660 M96 -770 L-70 -660" stroke={A.encre} strokeWidth={20} strokeLinecap="round" /><path d="M-96 -770 L70 -660 M96 -770 L-70 -660" stroke="#C9A15A" strokeWidth={9} strokeLinecap="round" /><circle cy={-712} r={44} fill="none" stroke="#C9C4DC" strokeWidth={7} strokeDasharray="70 26" />
          <path d="M-138 -560 C-146 -474 -92 -420 0 -418 C92 -420 146 -474 138 -560 C130 -676 -130 -676 -138 -560 Z" fill={peau} stroke={A.encre} strokeWidth={T} />
          <path d="M-146 -540 C-156 -650 -96 -704 0 -704 C96 -704 156 -650 146 -540 C122 -604 78 -634 0 -634 C-78 -634 -122 -604 -146 -540 Z" fill="#F0EEF8" stroke={A.encre} strokeWidth={T} strokeLinejoin="round" />
          <ellipse cx={-94} cy={-478} rx={24} ry={16} fill="#EF7D86" opacity={0.6} /><ellipse cx={94} cy={-478} rx={24} ry={16} fill="#EF7D86" opacity={0.6} />
          <Oeil trait={6} x={-56} y={-540} rx={38} ry={38} regard={regard} haut={haut} bas={moue === "malin" ? 0.18 : 0} peau={po} pupille={13} s={s + 0.7} /><Oeil trait={6} x={56} y={-540} rx={38} ry={38} regard={regard} haut={Math.max(0, haut - (moue === "malin" ? 0.2 : 0))} bas={moue === "malin" ? 0.18 : 0} peau={po} pupille={13} s={s + 0.7} />
          {[-1, 1].map((c) => <g key={c}><circle cx={c * 56} cy={-540} r={54} fill="none" stroke={A.encre} strokeWidth={21} /><circle cx={c * 56} cy={-540} r={55} fill="none" stroke="#FF6FA5" strokeWidth={10} /></g>)}
          <ellipse cy={-500} rx={17} ry={13} fill="#EFB08C" stroke={A.encre} strokeWidth={7} />
          <g transform="translate(0 -458)">{parle > 0.06 || moue === "choc" ? <ellipse rx={20 + 8 * parle} ry={5 + 17 * Math.max(parle, moue === "choc" ? 0.9 : 0)} fill="#4A0F16" stroke={A.encre} strokeWidth={8} /> : <path d="M-22 0 Q4 14 28 -6" stroke={A.encre} strokeWidth={8} fill="none" strokeLinecap="round" />}</g>
        </g>
        {tricot > 0 && <g><path d="M-60 -250 C-80 -150 -40 -90 -70 0 L64 0 C40 -90 80 -150 60 -250 Z" fill="#FF6FA5" stroke={A.encre} strokeWidth={T} strokeLinejoin="round" /><path d="M-66 -200 H66 M-62 -150 H60 M-54 -100 H52 M-58 -50 H56" stroke="#fff" strokeWidth={14} opacity={0.75} /></g>}
        <Bras e={[-122, -372]} m={[mg[0], mg[1] + k]} c="#A585EE" peau={peau} geste={gg} rot={rg} mainSens={-1} w={54} l={[96, 96]} /><Bras e={[122, -372]} m={[md[0], md[1] - k]} c="#A585EE" peau={peau} geste={gd} rot={rd} w={54} l={[96, 96]} />
        {tricot > 0 && <><path d={`M${-52} ${-262 + k} L${70} ${-350 + k}`} stroke={A.encre} strokeWidth={18} strokeLinecap="round" /><path d={`M${-52} ${-262 + k} L${70} ${-350 + k}`} stroke="#C9A15A" strokeWidth={8} strokeLinecap="round" /><path d={`M${52} ${-262 - k} L${-70} ${-350 - k}`} stroke={A.encre} strokeWidth={18} strokeLinecap="round" /><path d={`M${52} ${-262 - k} L${-70} ${-350 - k}`} stroke="#C9A15A" strokeWidth={8} strokeLinecap="round" /></>}
      </Relief>
    </g>
  );
};

/* ---------- La professeure, n° 52 : celle qui discute ---------- */
/** `vol` : le chapeau reste en l'air quand elle tombe (0 = posé sur la tête). */
export const Professeure: React.FC<Pose & { chapeau?: boolean; numero?: string }> = ({ x = 540, y = 1500, z = 1, s, parle = 0, moue = "colere", regard = { x: 0, y: 0 }, mg = [-170, -330], md = [210, -800], gg = "poing", gd = "index", rg, rd = -84, tete = 0, penche = 0, ecrase = 0, lum = A.froid, force = 0.9, chapeau = true, numero = "52", miroir }) => {
  const peau = "#A9694A", po = "#7F4A33", choc = moue === "choc" || moue === "peur";
  return (
    <g transform={`translate(${x} ${y}) scale(${miroir ? -z : z} ${z}) rotate(${penche}) scale(${1 + ecrase} ${1 - ecrase})`}>
      <Relief lum={lum} force={force} bord={8} ombre={0.35}>
        {[-1, 1].map((k) => <path key={k} d={`M${k * 8} -4 Q${k * 8} -56 ${k * 56} -56 Q${k * 118} -50 ${k * 124} -4 Z`} fill="#11142A" stroke={A.encre} strokeWidth={T} />)}
        <Bras e={[-120, -570]} m={mg} c="#3C2C8C" peau={peau} geste={gg} rot={rg} mainSens={-1} w={78} l={[150, 150]} />
        <path d="M-80 -636 C-160 -616 -166 -520 -214 -44 Q0 -6 214 -44 C166 -520 160 -616 80 -636 Z" fill="#3C2C8C" stroke={A.encre} strokeWidth={T} strokeLinejoin="round" /><path d="M-62 -638 C-70 -420 -56 -260 -66 -30 H66 C56 -260 70 -420 62 -638 L0 -560 Z" fill="#5B45C4" stroke={A.encre} strokeWidth={7} strokeLinejoin="round" />
        <path d="M-70 -640 C-96 -480 -90 -320 -98 -230 L-46 -230 C-40 -320 -36 -470 -24 -590 Z M70 -640 C96 -480 90 -320 98 -230 L46 -230 C40 -320 36 -470 24 -590 Z" fill={A.or} stroke={A.encre} strokeWidth={T} strokeLinejoin="round" />
        <g transform="translate(0 -440)"><rect x={-44} y={-32} width={88} height={64} rx={12} fill="#DDE6F5" stroke={A.encre} strokeWidth={8} /><text textAnchor="middle" y={22} fontFamily="Anton" fontSize={54} fill={A.encre}>{numero}</text></g>
        <g transform={`translate(0 -640) rotate(${tete + parle * 3 * Math.sin(s * 18)}) translate(0 640)`}>
          <path d="M-128 -720 C-170 -760 -160 -880 -96 -902 C-40 -930 60 -930 104 -896 C164 -866 168 -760 128 -718 Z" fill="#241630" stroke={A.encre} strokeWidth={T} />
          <path d="M-112 -790 C-120 -700 -86 -636 0 -632 C86 -636 120 -700 112 -790 C106 -880 -106 -880 -112 -790 Z" fill={peau} stroke={A.encre} strokeWidth={T} />
          <Oeil x={-46} y={-776} rx={31 * (choc ? 1.25 : 1)} ry={32 * (choc ? 1.3 : 1)} regard={regard} haut={choc ? 0 : 0.3} peau={po} pupille={choc ? 9 : 13} s={s + 2} /><Oeil x={46} y={-776} rx={31 * (choc ? 1.25 : 1)} ry={32 * (choc ? 1.3 : 1)} regard={regard} haut={choc ? 0 : 0.3} peau={po} pupille={choc ? 9 : 13} s={s + 2} />
          {[-1, 1].map((k) => <path key={k} d="M-28 4 Q2 -12 34 4" transform={`translate(${k * 48} ${choc ? -842 : -818}) scale(${k} 1) rotate(${choc ? -10 : 20})`} stroke="#241630" strokeWidth={14} fill="none" strokeLinecap="round" />)}
          <path d="M-4 -756 Q-22 -724 0 -720 Q14 -718 18 -726" stroke={A.encre} strokeWidth={8} fill="none" strokeLinecap="round" />
          <g transform="translate(0 -684)">{parle > 0.05 || choc ? <><ellipse rx={27 + 10 * parle} ry={7 + 24 * Math.max(parle, choc ? 1 : 0)} fill="#4A0F16" stroke={A.encre} strokeWidth={8} /><ellipse cy={14} rx={15} ry={6} fill="#E9705A" /></> : <path d="M-22 6 Q0 -6 22 6" stroke={A.encre} strokeWidth={9} fill="none" strokeLinecap="round" />}</g>
          {chapeau && <Mortier />}
        </g>
        <Bras e={[120, -570]} m={md} c="#3C2C8C" peau={peau} geste={gd} rot={rd} w={78} l={[150, 150]} />
      </Relief>
    </g>
  );
};
/** Le chapeau carré des diplômés, posé sur une tête centrée en (0,-776). */
export const Mortier: React.FC<{ bal?: number }> = ({ bal = 0 }) => (
  <g strokeLinejoin="round"><path d="M-104 -862 Q0 -826 104 -862 L98 -930 Q0 -900 -98 -930 Z" fill="#1B1F38" stroke={A.encre} strokeWidth={T} /><path d="M0 -1000 L186 -938 L0 -880 L-186 -938 Z" fill="#2B2F55" stroke={A.encre} strokeWidth={T} /><path d={`M0 -940 L132 -914 q${8 + bal} 40 ${bal} 74`} stroke={A.or} strokeWidth={8} fill="none" /><rect x={118 + bal} y={-846} width={26} height={44} rx={6} fill={A.or} stroke={A.encre} strokeWidth={6} /></g>
);

/* ---------- Les autres génies, à contre-jour, derrière ---------- */
/** Une rangée de silhouettes. `regard` : où vont leurs yeux (-1 gauche, 1 droite) ; `yeux` : 0 éteints, 1 allumés. */
export const Rangee: React.FC<{ y: number; n?: number; z?: number; graine?: number; s: number; yeux?: number; regard?: number; dx?: number; lum?: string; fond?: string; de?: number; saute?: number; /** Le rang d'un génie dont les yeux passent au rouge. */ rouge?: number; /** Dernier numéro dessiné. */ fin?: number }> = ({ y, n = 7, z = 1, graine = 2, s, yeux = 1, regard = 0, dx = 0, lum = A.froid, fond = "#1A1640", de = 1, saute = 0, rouge = -1, fin = 1e9 }) => {
  const pas = 1240 / n;
  return (
    <g transform={`translate(${dx} 0)`}>
      <Relief lum={lum} force={0.75} bord={7} ombre={0.2}>
        {Array.from({ length: n + 2 }).map((_, i) => {
          if (de + i > fin) return null;
          const g = alea(graine, i), h = (430 + 120 * alea(graine + 1, i)) * z, X = -80 + i * pas + (g - 0.5) * 30 - (n > 8 ? 60 : 0), r = 62 * z, b = Math.sin(s * 1.7 + i * 2) * 1.6 - saute * 40 * Math.abs(Math.sin(i * 3)), t = Math.floor(alea(graine + 2, i) * 6), c = [fond, "#211B52", "#15123A"][i % 3];
          return (
            <g key={i} transform={`translate(${X} ${y + b})`}>
              <path d={`M${-104 * z} 0 C${-110 * z} ${-h * 0.42} ${-88 * z} ${-h * 0.56} ${-30 * z} ${-h * 0.62} H${30 * z} C${88 * z} ${-h * 0.56} ${110 * z} ${-h * 0.42} ${104 * z} 0 Z`} fill={c} />
              <ellipse cy={-h * 0.62 - r * 0.86} rx={r} ry={r * 1.14} fill={c} />
              {t === 0 && <circle cy={-h * 0.62 - r * 2.1} r={r * 0.52} fill={c} />}{t === 1 && <path d={`M${-r * 1.2} ${-h * 0.62 - r * 0.5} Q${-r * 1.5} ${-h * 0.62 - r * 2.6} 0 ${-h * 0.62 - r * 2.3} Q${r * 1.5} ${-h * 0.62 - r * 2.6} ${r * 1.2} ${-h * 0.62 - r * 0.5} Z`} fill={c} />}
              {t === 2 && <path d={`M${-r * 1.7} ${-h * 0.62 - r * 2.0} L0 ${-h * 0.62 - r * 2.5} L${r * 1.7} ${-h * 0.62 - r * 2.0} L0 ${-h * 0.62 - r * 1.5} Z`} fill={c} />}{t === 3 && Array.from({ length: 7 }).map((_, j) => <path key={j} d={`M0 0 L${-r * 0.2} ${-r * 0.8} L${r * 0.26} ${-r * 0.74} Z`} transform={`translate(${(j - 3) * r * 0.3} ${-h * 0.62 - r * 1.6}) rotate(${(j - 3) * 22})`} fill={c} />)}
              {t === 4 && <path d={`M${-r * 1.05} ${-h * 0.62 - r * 1.1} Q${-r} ${-h * 0.62 - r * 2.5} ${r * 0.1} ${-h * 0.62 - r * 2.3} Q${r * 1.2} ${-h * 0.62 - r * 2.2} ${r * 1.02} ${-h * 0.62 - r * 1.1} Z`} fill={c} />}
              {yeux > 0 && [-1, 1].map((k) => <ellipse key={k} cx={k * r * 0.36 + regard * r * 0.3} cy={-h * 0.62 - r * 0.95} rx={r * 0.17} ry={r * 0.2 * (((s + i * 0.9) % 3.3) > 3.2 ? 0.1 : 1)} fill={i === rouge ? A.rouge : "#EAFBFF"} opacity={i === rouge ? 1 : yeux} />)}
              <g transform={`translate(0 ${-h * 0.36})`} opacity={0.9}><rect x={-34 * z} y={-22 * z} width={68 * z} height={42 * z} rx={7} fill="#0C0A1E" stroke={lum} strokeWidth={3} /><text textAnchor="middle" y={14 * z} fontFamily="Anton" fontSize={36 * z} fill={lum}>{de + i}</text></g>
            </g>
          );
        })}
      </Relief>
    </g>
  );
};

/* ---------- Le numéro 12 : casque sur les yeux, un laser dans les mains ---------- */
/** `brule` de 0 à 1 : la figure couverte de suie. */
export const Numero12: React.FC<Pose & { brule?: number }> = ({ x = 540, y = 1500, z = 1, s, parle = 0, moue = "sourire", tete = 0, penche = 0, lum = A.froid, force = 0.95, brule = 0, miroir }) => {
  const noir = brule > 0.5, peau = noir ? "#3A3036" : "#F0B58A", sweat = noir ? "#24322E" : "#2FA878";
  return (
    <g transform={`translate(${x} ${y}) scale(${miroir ? -z : z} ${z}) rotate(${penche})`}>
      <Relief lum={lum} force={force} bord={8} ombre={0.35}>
        {[-1, 1].map((k) => <g key={k}><path d={`M${k * 56} -220 L${k * 62} -60`} stroke={A.encre} strokeWidth={104} strokeLinecap="round" /><path d={`M${k * 56} -220 L${k * 62} -60`} stroke="#34406E" strokeWidth={84} strokeLinecap="round" /><path d={`M${k * 14} -6 Q${k * 14} -66 ${k * 70} -66 Q${k * 142} -60 ${k * 148} -6 Z`} fill="#F6F4FF" stroke={A.encre} strokeWidth={T} /></g>)}
        <path d="M-92 -560 C-170 -536 -196 -420 -190 -210 Q0 -170 190 -210 C196 -420 170 -536 92 -560 Z" fill={sweat} stroke={A.encre} strokeWidth={T} strokeLinejoin="round" /><path d="M-96 -232 Q0 -330 96 -232 L84 -206 Q0 -190 -84 -206 Z" fill={noir ? "#1B2622" : "#238562"} stroke={A.encre} strokeWidth={7} />
        <g transform="translate(0 -412)"><rect x={-52} y={-38} width={104} height={76} rx={12} fill="#DDE6F5" stroke={A.encre} strokeWidth={8} /><text textAnchor="middle" y={26} fontFamily="Anton" fontSize={64} fill={A.encre}>12</text></g>
        <g transform={`translate(0 -560) rotate(${tete + parle * 2 * Math.sin(s * 15)}) translate(0 560)`}>
          <path d="M-122 -690 C-132 -600 -100 -540 0 -536 C100 -540 132 -600 122 -690 C114 -790 -114 -790 -122 -690 Z" fill={peau} stroke={A.encre} strokeWidth={T} />
          <path d={noir ? "M-130 -716 L-176 -800 L-110 -790 L-122 -880 L-50 -812 L-14 -912 L30 -816 L98 -890 L102 -796 L172 -812 L130 -716 Q0 -790 -130 -716 Z" : "M-132 -700 C-176 -830 -92 -884 -60 -850 C-40 -906 40 -906 58 -852 C100 -890 176 -820 132 -700 Q0 -776 -132 -700 Z"} fill="#C4512D" stroke={A.encre} strokeWidth={T} strokeLinejoin="round" />
          <path d="M-140 -716 H140" stroke={A.encre} strokeWidth={40} /><path d="M-140 -716 H140" stroke="#2B2F55" strokeWidth={20} />
          <rect x={-104} y={-764} width={208} height={106} rx={30} fill="#1B1F38" stroke={A.encre} strokeWidth={T} /><rect x={-86} y={-746} width={172} height={70} rx={18} fill={noir ? "#33304A" : A.froid} />{noir ? <><path d="M-50 -742 L-14 -706 L-34 -690 L4 -678 M40 -744 L24 -712 L62 -690" stroke={A.encre} strokeWidth={8} fill="none" /></> : <path d={`M${-62 + ((s * 90) % 90)} -738 L${-86 + ((s * 90) % 90)} -684`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.8} />}
          <g transform="translate(0 -600)">{moue === "choc" || parle > 0.06 ? <ellipse rx={26} ry={10 + 18 * Math.max(parle, moue === "choc" ? 0.7 : 0)} fill="#4A0F16" stroke={A.encre} strokeWidth={8} /> : <path d="M-38 -8 Q0 30 40 -12" stroke={A.encre} strokeWidth={9} fill="none" strokeLinecap="round" />}</g>
        </g>
        {/* le laser */}
        <g transform="translate(120 -330)"><path d="M-120 -30 H60 L92 -14 H176 V26 H92 L60 40 H-20 L-40 110 H-92 L-78 40 H-120 Z" fill="#E8EEFA" stroke={A.encre} strokeWidth={T} strokeLinejoin="round" /><rect x={-60} y={-66} width={96} height={38} rx={12} fill={A.rouge} stroke={A.encre} strokeWidth={8} /><path d="M100 -14 V26 M126 -14 V26 M152 -14 V26" stroke={A.rouge} strokeWidth={10} /></g>
        <Bras e={[-150, -480]} m={[52, -280]} c={sweat} peau={peau} coude="bas" w={64} l={[140, 140]} /><Bras e={[150, -480]} m={[176, -290]} c={sweat} peau={peau} w={64} l={[120, 120]} />
      </Relief>
    </g>
  );
};

/* ---------- Le numéro 27 : botaniste, elle parle aux plantes, et au reste ---------- */
export const Numero27: React.FC<Pose> = ({ x = 540, y = 1500, z = 1, s, parle = 0, moue = "sourire", tete = 0, penche = 0, lum = A.froid, force = 0.95, mg = [-170, -470], md = [170, -470], miroir }) => {
  const peau = "#F4BE98", chemise = "#FFF1D6", salopette = "#3E9B5F", natte = "#B4502A", b = Math.sin(s * 4) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${miroir ? -z : z} ${z}) rotate(${penche})`}>
      <Relief lum={lum} force={force} bord={8} ombre={0.32}>
        <path d="M-96 -548 C-196 -510 -214 -300 -220 -40 Q0 14 220 -40 C214 -300 196 -510 96 -548 Z" fill={chemise} stroke={A.encre} strokeWidth={T} strokeLinejoin="round" />
        <path d="M-128 -400 H128 C166 -300 190 -170 200 -38 Q0 10 -200 -38 C-190 -170 -166 -300 -128 -400 Z" fill={salopette} stroke={A.encre} strokeWidth={T} strokeLinejoin="round" /><path d="M-100 -396 L-78 -536 M100 -396 L78 -536" stroke={A.encre} strokeWidth={50} strokeLinecap="round" /><path d="M-100 -396 L-78 -536 M100 -396 L78 -536" stroke={salopette} strokeWidth={28} strokeLinecap="round" />{[-100, 100].map((k) => <circle key={k} cx={k} cy={-384} r={14} fill={A.or} stroke={A.encre} strokeWidth={7} />)}
        <g transform="translate(0 -300)"><rect x={-54} y={-38} width={108} height={76} rx={12} fill="#DDE6F5" stroke={A.encre} strokeWidth={8} /><text textAnchor="middle" y={26} fontFamily="Anton" fontSize={62} fill={A.encre}>27</text></g>
        <g transform={`translate(0 -556) rotate(${tete + parle * 2 * Math.sin(s * 12)}) translate(0 556)`}>
          {[-1, 1].map((k) => <g key={k} transform={`rotate(${k * b * 0.5} ${k * 112} -650)`}>{[0, 1, 2].map((i) => <ellipse key={i} cx={k * (128 + i * 5)} cy={-630 + i * 50} rx={34 - i * 5} ry={34 - i * 3} fill={natte} stroke={A.encre} strokeWidth={9} />)}<rect x={k * 141 - 20} y={-506} width={40} height={16} rx={6} fill={A.or} stroke={A.encre} strokeWidth={6} /></g>)}
          <path d="M-116 -716 C-128 -606 -90 -548 0 -544 C90 -548 128 -606 116 -716 C108 -830 -108 -830 -116 -716 Z" fill={peau} stroke={A.encre} strokeWidth={T} /><path d="M-116 -724 C-96 -760 -40 -742 0 -768 C40 -742 96 -760 116 -724 C112 -830 -112 -830 -116 -724 Z" fill={natte} stroke={A.encre} strokeWidth={9} strokeLinejoin="round" />
          <ellipse cy={-774} rx={206} ry={36} fill="#F6CF6B" stroke={A.encre} strokeWidth={T} /><path d="M-108 -780 C-108 -900 108 -900 108 -780 Q0 -752 -108 -780 Z" fill="#F6CF6B" stroke={A.encre} strokeWidth={T} strokeLinejoin="round" /><path d="M-108 -800 Q0 -770 108 -800" stroke="#C4472F" strokeWidth={24} fill="none" />
          <g transform={`translate(40 -868) rotate(${b * 1.6})`}><path d="M0 0 C2 -30 -4 -50 0 -78" stroke="#2F7D48" strokeWidth={11} fill="none" strokeLinecap="round" /><path d="M0 -46 C-52 -52 -58 -92 -52 -100 C-18 -98 2 -80 0 -46 Z M0 -64 C46 -66 58 -100 52 -114 C18 -110 -2 -96 0 -64 Z" fill="#63D27E" stroke={A.encre} strokeWidth={8} strokeLinejoin="round" /></g>
          {[-1, 1].map((k) => <g key={k}><path d={`M${k * 48 - 27} -676 Q${k * 48} -704 ${k * 48 + 27} -676`} stroke={A.encre} strokeWidth={10} fill="none" strokeLinecap="round" />{[0, 1, 2].map((i) => <circle key={i} cx={k * (58 + i * 15)} cy={-638 + (i % 2) * 13} r={5} fill="#C97B52" />)}</g>)}
          <ellipse cy={-650} rx={16} ry={13} fill="#E09A70" stroke={A.encre} strokeWidth={8} />
          <g transform="translate(0 -604)">{parle > 0.06 ? <ellipse rx={24} ry={7 + 19 * parle} fill="#4A0F16" stroke={A.encre} strokeWidth={8} /> : <path d={moue === "choc" ? "M-20 8 Q0 -10 20 8" : "M-32 -6 Q0 20 32 -6"} stroke={A.encre} strokeWidth={9} fill="none" strokeLinecap="round" />}</g>
        </g>
        <Bras e={[-150, -466]} m={mg} c={chemise} peau={peau} geste="paume" w={60} l={[130, 130]} rot={-120} mainSens={-1} /><Bras e={[150, -466]} m={md} c={chemise} peau={peau} geste="paume" w={60} l={[130, 130]} rot={-60} />
      </Relief>
    </g>
  );
};

/* ---------- Le numéro 8 : gros savant, toujours soif. `boit` : de 0 à 1, le verre se vide ---------- */
export const Numero8: React.FC<Pose & { boit?: number; verre?: React.ReactNode }> = ({ x = 540, y = 1500, z = 1, s, parle = 0, moue = "neutre", tete = 0, penche = 0, lum = A.froid, force = 0.95, mg = [-120, -440], md = [150, -640], miroir, boit = 0, verre }) => {
  const peau = "#F0B08C", blouse = "#EEF2FA", ferme = boit > 0.02;
  return (
    <g transform={`translate(${x} ${y}) scale(${miroir ? -z : z} ${z}) rotate(${penche})`}>
      <Relief lum={lum} force={force} bord={8} ombre={0.32}>
        <path d="M-120 -548 C-260 -500 -300 -300 -286 -60 Q0 16 286 -60 C300 -300 260 -500 120 -548 Z" fill={blouse} stroke={A.encre} strokeWidth={T} strokeLinejoin="round" /><path d="M-60 -552 L0 -380 L60 -552 Z" fill="#59C3A6" stroke={A.encre} strokeWidth={9} strokeLinejoin="round" /><path d="M0 -384 V-20" stroke="#B7C1D6" strokeWidth={9} />{[-300, -200, -100].map((k) => <circle key={k} cx={26} cy={k} r={11} fill="#8E9AB6" />)}
        <g transform="translate(-140 -300)"><rect x={-46} y={-38} width={92} height={76} rx={12} fill="#DDE6F5" stroke={A.encre} strokeWidth={8} /><text textAnchor="middle" y={26} fontFamily="Anton" fontSize={64} fill={A.encre}>8</text></g>
        <g transform={`translate(0 -556) rotate(${tete}) translate(0 556)`}>
          {[-1, 1].map((k) => <path key={k} d={`M${k * 118} -760 C${k * 210} -800 ${k * 216} -700 ${k * 176} -668 C${k * 214} -640 ${k * 176} -596 ${k * 126} -612 Z`} fill="#C9CEDC" stroke={A.encre} strokeWidth={11} strokeLinejoin="round" />)}
          <path d="M-138 -706 C-150 -594 -104 -536 0 -532 C104 -536 150 -594 138 -706 C132 -848 -132 -848 -138 -706 Z" fill={peau} stroke={A.encre} strokeWidth={T} /><ellipse cx={-46} cy={-792} rx={32} ry={14} fill="#fff" opacity={0.4} transform="rotate(-22 -46 -792)" />
          {[-1, 1].map((k) => ferme ? <path key={k} d={`M${k * 56 - 28} -694 Q${k * 56} -716 ${k * 56 + 28} -694`} stroke={A.encre} strokeWidth={10} fill="none" strokeLinecap="round" /> : <g key={k}><circle cx={k * 56} cy={-696} r={34} fill="#fff" stroke={A.encre} strokeWidth={9} /><circle cx={k * 56 + 6} cy={-692} r={13} fill={A.encre} /></g>)}
          {[-1, 1].map((k) => <path key={k} d={`M${k * 56 - 34} ${-750 + (moue === "choc" ? -14 : 0)} L${k * 56 + 34} ${-750 + (moue === "choc" ? -14 : 0)}`} stroke="#A9AFC2" strokeWidth={17} strokeLinecap="round" />)}
          <ellipse cx={-88} cy={-640} rx={24} ry={15} fill="#F0705A" opacity={0.4} /><ellipse cx={88} cy={-640} rx={24} ry={15} fill="#F0705A" opacity={0.4} /><ellipse cy={-656} rx={30} ry={24} fill="#E58F6E" stroke={A.encre} strokeWidth={9} />
          <g transform="translate(0 -588)">{ferme || parle > 0.06 ? <ellipse rx={30} ry={16 + 10 * parle} fill="#4A0F16" stroke={A.encre} strokeWidth={9} /> : <path d={moue === "choc" ? "M-24 8 Q0 -14 24 8" : "M-28 0 Q0 18 28 0"} stroke={A.encre} strokeWidth={10} fill="none" strokeLinecap="round" />}</g>
        </g>
        <Bras e={[-196, -460]} m={mg} c={blouse} peau={peau} w={74} l={[140, 140]} mainSens={-1} />
        {verre}<Bras e={[204, -462]} m={md} c={blouse} peau={peau} w={74} l={[150, 150]} />
      </Relief>
    </g>
  );
};

/* ---------- Un génie de passage, à composer ---------- */
/** Le candidat du gag, sans rien dessiner : on choisit son numéro, sa peau, ses cheveux et sa tenue. Mêmes réglages que les autres personnages (mains, regard, moue). */
export const Candidat: React.FC<Pose & {
  n: number | string; peau?: string; habit?: string; pantalon?: string; chev?: string; carrure?: number; barbe?: boolean; lunettes?: boolean; sueur?: number;
  cheveux?: "chauve" | "brosse" | "carre" | "chignon" | "boucles" | "casque" | "bandeau"; tenue?: "pull" | "gilet" | "debardeur" | "blouse"; pas?: number;
}> = ({ x = 540, y = 1500, z = 1, s, parle = 0, moue = "neutre", regard = { x: 0, y: 0 }, mg = [-180, -330], md = [180, -330], gg = "poing", gd = "poing", rg, rd, tete = 0, penche = 0, lum = A.froid, force = 0.95, miroir,
  n, peau = "#E2A47C", habit = "#4467C4", pantalon = "#2B2F4A", chev = "#3A2418", carrure = 1, barbe = false, lunettes = false, sueur = 0, cheveux = "brosse", tenue = "pull", pas = 0 }) => {
  const k = carrure, manche = tenue === "debardeur" ? peau : tenue === "gilet" ? "#4467C4" : tenue === "blouse" ? "#EEF2FA" : habit, corps = tenue === "gilet" ? "#4467C4" : tenue === "blouse" ? "#EEF2FA" : tenue === "debardeur" ? peau : habit, ep = 150 * k;
  const tronc = `M${-88 * k} -546 C${-210 * k} -516 ${-216 * k} -330 ${-176 * k} -170 Q0 -136 ${176 * k} -170 C${216 * k} -330 ${210 * k} -516 ${88 * k} -546 Z`, sourcil = moue === "colere" || moue === "soupcon" ? 16 : moue === "peur" || moue === "choc" ? -14 : 0, leve = moue === "choc" || moue === "peur" ? -12 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${miroir ? -z : z} ${z}) rotate(${penche})`}>
      <Relief lum={lum} force={force} bord={8} ombre={0.33}>
        {[-1, 1].map((c) => { const dx = Math.sin(pas + (c > 0 ? Math.PI : 0)) * 34, m = Math.max(0, Math.cos(pas + (c > 0 ? Math.PI : 0))) * 22 * (pas ? 1 : 0); return <g key={c}><path d={`M${c * 78 * k} -210 L${c * 82 * k + dx} ${-44 - m}`} stroke={A.encre} strokeWidth={104} strokeLinecap="round" /><path d={`M${c * 78 * k} -210 L${c * 82 * k + dx} ${-44 - m}`} stroke={pantalon} strokeWidth={84} strokeLinecap="round" /><path d={`M${c * 82 * k + dx - 62} ${-m} Q${c * 82 * k + dx - 58} ${-52 - m} ${c * 82 * k + dx} ${-50 - m} Q${c * 82 * k + dx + 58} ${-52 - m} ${c * 82 * k + dx + 62} ${-m} Z`} fill="#E9E6F5" stroke={A.encre} strokeWidth={T} strokeLinejoin="round" /></g>; })}
        <path d={tronc} fill={corps} stroke={A.encre} strokeWidth={T} strokeLinejoin="round" />
        {tenue === "debardeur" && <path d={`M${-92 * k} -536 C${-86 * k} -430 ${-170 * k} -420 ${-182 * k} -372 C${-190 * k} -290 ${-184 * k} -230 ${-174 * k} -174 Q0 -140 ${174 * k} -174 C${184 * k} -230 ${190 * k} -290 ${182 * k} -372 C${170 * k} -420 ${86 * k} -430 ${92 * k} -536 Q0 -440 ${-92 * k} -536 Z`} fill={habit} stroke={A.encre} strokeWidth={T} strokeLinejoin="round" />}
        {tenue === "gilet" && <><path d={`M${-84 * k} -544 C${-206 * k} -514 ${-212 * k} -330 ${-174 * k} -172 Q${-90 * k} -152 ${-34 * k} -150 L${-34 * k} -520 Z M${84 * k} -544 C${206 * k} -514 ${212 * k} -330 ${174 * k} -172 Q${90 * k} -152 ${34 * k} -150 L${34 * k} -520 Z`} fill={habit} stroke={A.encre} strokeWidth={T} strokeLinejoin="round" /><path d={`M${-192 * k} -260 L${-36 * k} -246 M${192 * k} -260 L${36 * k} -246`} stroke="#F4F7FF" strokeWidth={30} /></>}
        {tenue === "blouse" && <><path d="M-50 -548 L0 -400 L50 -548 Z" fill={habit} stroke={A.encre} strokeWidth={9} strokeLinejoin="round" /><path d="M0 -404 V-150" stroke="#B7C1D6" strokeWidth={9} /></>}
        <g transform={`translate(${tenue === "gilet" ? 104 * k : 0} -330)`}><rect x={-52} y={-38} width={104} height={76} rx={12} fill="#DDE6F5" stroke={A.encre} strokeWidth={8} /><text textAnchor="middle" y={26} fontFamily="Anton" fontSize={62} fill={A.encre}>{n}</text></g>
        <g transform={`translate(0 -550) rotate(${tete}) translate(0 550)`}>
          {cheveux === "carre" && <path d="M-134 -700 C-150 -560 -130 -530 -92 -540 L92 -540 C130 -530 150 -560 134 -700 Z" fill={chev} stroke={A.encre} strokeWidth={T} />}{cheveux === "chignon" && <circle cy={-856} r={52} fill={chev} stroke={A.encre} strokeWidth={T} />}
          {cheveux === "boucles" && [-130, -96, -40, 24, 84, 128].map((c, i) => <circle key={i} cx={c} cy={[-690, -776, -826, -832, -786, -700][i]} r={62} fill={chev} stroke={A.encre} strokeWidth={T} />)}
          <path d="M-118 -704 C-130 -598 -92 -536 0 -532 C92 -536 130 -598 118 -704 C112 -828 -112 -828 -118 -704 Z" fill={peau} stroke={A.encre} strokeWidth={T} />
          {(cheveux === "chauve" || cheveux === "bandeau") && <ellipse cx={-40} cy={-776} rx={28} ry={13} fill="#fff" opacity={0.38} transform="rotate(-22 -40 -776)" />}{cheveux === "bandeau" && <><path d="M-121 -736 Q0 -778 121 -736 L117 -704 Q0 -746 -117 -704 Z" fill={A.rouge} stroke={A.encre} strokeWidth={9} strokeLinejoin="round" /></>}
          {(cheveux === "carre" || cheveux === "chignon" || cheveux === "boucles") && <path d="M-119 -700 C-96 -766 -30 -742 20 -772 C60 -742 100 -752 119 -700 C116 -834 -116 -834 -119 -700 Z" fill={chev} stroke={A.encre} strokeWidth={9} strokeLinejoin="round" />}
          {cheveux === "brosse" && <path d="M-122 -712 C-126 -770 -116 -806 -96 -826 L-70 -872 L-44 -836 L-14 -886 L16 -838 L50 -878 L72 -830 C112 -806 126 -770 122 -712 C96 -764 -96 -764 -122 -712 Z" fill={chev} stroke={A.encre} strokeWidth={9} strokeLinejoin="round" />}
          {cheveux === "casque" && <><path d="M-128 -742 C-128 -888 128 -888 128 -742 Z" fill="#FFC83D" stroke={A.encre} strokeWidth={T} strokeLinejoin="round" /><path d="M-26 -850 Q0 -872 26 -850 L26 -746 H-26 Z" fill="#FFDF80" stroke={A.encre} strokeWidth={8} /><path d="M-156 -744 H156" stroke={A.encre} strokeWidth={36} strokeLinecap="round" /><path d="M-156 -744 H156" stroke="#FFC83D" strokeWidth={18} strokeLinecap="round" /></>}
          <Oeil x={-46} y={-680 + leve * 0.3} rx={30} ry={33} regard={regard} peau={peau} haut={moue === "blase" ? 0.42 : moue === "soupcon" || moue === "malin" ? 0.26 : 0} s={s + Number(n) * 0.37} /><Oeil x={46} y={-680 + leve * 0.3} rx={30} ry={33} regard={regard} peau={peau} haut={moue === "blase" ? 0.42 : moue === "soupcon" || moue === "malin" ? 0.26 : 0} s={s + Number(n) * 0.37} />
          {lunettes && <><circle cx={-46} cy={-680} r={44} fill="none" stroke={A.encre} strokeWidth={9} /><circle cx={46} cy={-680} r={44} fill="none" stroke={A.encre} strokeWidth={9} /></>}
          {[-1, 1].map((c) => <path key={c} d={`M${c * 78} ${-738 + leve - sourcil * 0.6} L${c * 18} ${-738 + leve + sourcil}`} stroke={cheveux === "chauve" || cheveux === "bandeau" || cheveux === "casque" ? "#3A2418" : chev} strokeWidth={15} strokeLinecap="round" />)}
          {barbe && <path d="M-114 -640 C-118 -560 -84 -500 0 -492 C84 -500 118 -560 114 -640 C70 -606 40 -640 0 -626 C-40 -640 -70 -606 -114 -640 Z" fill={chev} stroke={A.encre} strokeWidth={9} strokeLinejoin="round" />}
          <ellipse cy={-640} rx={20} ry={15} fill={melangePeau(peau)} stroke={A.encre} strokeWidth={8} />
          <g transform="translate(0 -588)">{parle > 0.06 || moue === "choc" || moue === "peur" ? <ellipse rx={24} ry={Math.max(moue === "choc" ? 22 : moue === "peur" ? 13 : 0, 6 + 20 * parle)} fill="#4A0F16" stroke={A.encre} strokeWidth={8} /> : moue === "colere" ? <g><rect x={-38} y={-14} width={76} height={28} rx={9} fill="#fff" stroke={A.encre} strokeWidth={8} /><path d="M-19 -13 V13 M0 -13 V13 M19 -13 V13" stroke={A.encre} strokeWidth={5} /></g> : <path d={moue === "sourire" || moue === "malin" ? "M-34 -8 Q0 22 34 -8" : moue === "blase" || moue === "soupcon" ? "M-26 6 H26" : "M-26 0 Q0 12 26 0"} stroke={A.encre} strokeWidth={9} fill="none" strokeLinecap="round" />}</g>
          {sueur > 0 && [0, 1, 2].map((i) => { const u = (s * 1.4 + i * 0.33) % 1; return <path key={i} d={`M${[-150, 150, -132][i]} ${-770 + i * 40 + u * 120} q -13 24 0 34 q 13 -10 0 -34 Z`} fill="#8FDBFF" stroke={A.encre} strokeWidth={5} opacity={sueur * (1 - u)} />; })}
        </g>
        <Bras e={[-ep, -458]} m={mg} c={manche} peau={peau} geste={gg} rot={rg} w={62 * Math.min(1.35, k)} l={[150, 150]} mainSens={-1} /><Bras e={[ep, -458]} m={md} c={manche} peau={peau} geste={gd} rot={rd} w={62 * Math.min(1.35, k)} l={[150, 150]} />
      </Relief>
    </g>
  );
};
/** Le nez, un ton plus soutenu que la peau. */
const melangePeau = (c: string) => { const n = parseInt(c.slice(1), 16), f = (v: number, m: number) => Math.max(0, Math.min(255, Math.round(v * m))); return `rgb(${f(n >> 16, 0.93)},${f((n >> 8) & 255, 0.8)},${f(n & 255, 0.74)})`; };
