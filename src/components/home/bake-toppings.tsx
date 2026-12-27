'use client';

import { motion, type MotionValue, useTransform } from 'framer-motion';
import { useId } from 'react';

/*
 * The "Top" stage of the bake story, drawn as vector art (no generated images):
 *   0.26 – 0.32  chocolate chunks drop in
 *   0.32 – 0.38  Biscoff biscuits drop in
 *   0.38 – 0.43  crunchy nuts drop in
 *   0.43 – 0.50  a Nutella dollop lands and swirls out
 * (Red Velvet uses the same timeline: white chocolate, Oreo, cheesecake swirl.)
 * Everything melts away while baking (0.60 – 0.72), revealing the real photo.
 */

type Piece = { left: number; top: number; size: number; rotate: number };

// Positions are % of the cookie box (top-left corner of each piece).
const CHUNKS: Piece[] = [
  { left: 20, top: 26, size: 14, rotate: -15 },
  { left: 60, top: 18, size: 12, rotate: 30 },
  { left: 68, top: 54, size: 14, rotate: 80 },
  { left: 16, top: 54, size: 12, rotate: 200 },
  { left: 46, top: 70, size: 12, rotate: 140 },
];

const BISCOFF: Piece[] = [
  { left: 34, top: 12, size: 22, rotate: -18 },
  { left: 56, top: 36, size: 24, rotate: 24 },
  { left: 18, top: 38, size: 20, rotate: 150 },
];

const NUTS: Piece[] = [
  { left: 44, top: 30, size: 11, rotate: 40 },
  { left: 72, top: 30, size: 10, rotate: -30 },
  { left: 30, top: 62, size: 11, rotate: 110 },
  { left: 60, top: 64, size: 10, rotate: 200 },
  { left: 26, top: 20, size: 9, rotate: 70 },
];

const MELT: [number, number] = [0.6, 0.72];

// Archimedean spiral for the Nutella swirl (viewBox 0 0 100 100).
const SWIRL_PATH = (() => {
  const points: string[] = [];
  const turns = 2.6;
  const steps = 90;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = t * turns * Math.PI * 2;
    const r = 3 + t * 27;
    points.push(`${(50 + Math.cos(angle) * r).toFixed(2)} ${(50 + Math.sin(angle) * r).toFixed(2)}`);
  }
  return `M ${points.join(' L ')}`;
})();

const CHUNK_TONES = {
  dark: ['#3b1c12', '#7a4430', '#2a130b'],
  white: ['#efe3cf', '#fffaf0', '#d9c8ad'],
} as const;

export function ChocolateChunk({ tone = 'dark' }: { tone?: keyof typeof CHUNK_TONES }) {
  const [base, top, side] = CHUNK_TONES[tone];
  return (
    <svg viewBox="0 0 40 40" className="size-full drop-shadow-[0_3px_2px_rgb(0_0_0/0.35)]">
      <polygon points="5,14 20,5 35,12 33,30 18,36 5,28" fill={base} />
      <polygon points="5,14 20,5 35,12 20,19" fill={top} />
      <polygon points="20,19 35,12 33,30 18,36" fill={side} />
      <path d="M10 13.5 L20 8" stroke="rgb(255 255 255 / 0.45)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function BiscoffBiscuit() {
  // Caramel biscuit with a scalloped edge and embossed centre.
  const scallops = Array.from({ length: 9 }, (_, i) => 6 + i * 3.5);
  return (
    <svg viewBox="0 0 40 40" className="size-full drop-shadow-[0_3px_2px_rgb(90_45_20/0.35)]">
      <g>
        {scallops.map((x) => (
          <circle key={`t${x}`} cx={x} cy="10" r="1.9" fill="#c4813f" />
        ))}
        {scallops.map((x) => (
          <circle key={`b${x}`} cx={x} cy="30" r="1.9" fill="#b97636" />
        ))}
        <rect x="4" y="10" width="32" height="20" rx="2.5" fill="#c98a46" />
        <rect x="7.5" y="13" width="25" height="14" rx="1.5" fill="none" stroke="#a9692e" strokeWidth="1" />
        <path d="M12 20 H28" stroke="#a9692e" strokeWidth="1.6" strokeLinecap="round" />
        {[10, 15, 25, 30].map((x) => (
          <circle key={`d${x}`} cx={x} cy="16.5" r="0.8" fill="#a9692e" />
        ))}
        {[10, 15, 25, 30].map((x) => (
          <circle key={`e${x}`} cx={x} cy="23.5" r="0.8" fill="#a9692e" />
        ))}
        <path d="M6 11.5 H30" stroke="rgb(255 255 255 / 0.35)" strokeWidth="1" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function NutellaDollop() {
  return (
    <svg viewBox="0 0 40 40" className="size-full drop-shadow-[0_3px_2px_rgb(0_0_0/0.3)]">
      <path
        d="M8 30 C 4 24, 10 18, 15 19 C 14 12, 22 8, 26 13 C 31 11, 36 18, 32 23 C 36 27, 32 33, 26 32 C 21 36, 12 35, 8 30 Z"
        fill="var(--color-nutella)"
      />
      <path d="M20 12 C 23 8, 27 9, 26 13" fill="#7a3f26" />
      <ellipse cx="16" cy="22" rx="3.5" ry="1.8" fill="rgb(255 255 255 / 0.45)" />
    </svg>
  );
}

export function NutPiece() {
  // Almond: teardrop with grain lines and a highlight.
  return (
    <svg viewBox="0 0 40 40" className="size-full drop-shadow-[0_3px_2px_rgb(60_30_10/0.35)]">
      <path d="M20 4 C 29 10, 31 24, 26 32 C 23 37, 17 37, 14 32 C 9 24, 11 10, 20 4 Z" fill="#a8703d" />
      <path d="M20 4 C 25 12, 26 24, 23 33" stroke="#86542a" strokeWidth="1" fill="none" />
      <path d="M17 12 C 15 18, 15 25, 17 31" stroke="#86542a" strokeWidth="1" fill="none" />
      <path d="M16.5 9 C 14.5 13, 14 17, 14.5 21" stroke="rgb(255 255 255 / 0.4)" strokeWidth="1.4" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function OreoPiece() {
  // Chocolate sandwich cookie seen from above, with a peek of the cream layer.
  const dots = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2;
    return [20 + Math.cos(a) * 8.5, 20 + Math.sin(a) * 8.5];
  });
  return (
    <svg viewBox="0 0 40 40" className="size-full drop-shadow-[0_3px_2px_rgb(0_0_0/0.4)]">
      <circle cx="21" cy="22" r="15" fill="#f6efe2" />
      <circle cx="20" cy="20" r="15" fill="#241614" />
      <circle cx="20" cy="20" r="12" fill="none" stroke="#3b2622" strokeWidth="1.4" />
      {dots.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="1.3" fill="#3b2622" />
      ))}
      <circle cx="20" cy="20" r="3.5" fill="#3b2622" />
      <path d="M10 12 C 13 8, 18 6.5, 22 6.5" stroke="rgb(255 255 255 / 0.25)" strokeWidth="1.4" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function FallingPiece({
  piece,
  start,
  progress,
  children,
}: {
  piece: Piece;
  start: number;
  progress: MotionValue<number>;
  children: React.ReactNode;
}) {
  const end = start + 0.045;
  const y = useTransform(progress, [start, end], [-160, 0]);
  const rotate = useTransform(progress, [start, end], [piece.rotate - 120, piece.rotate]);
  const scale = useTransform(progress, [end - 0.008, end, end + 0.008], [1, 1.15, 1]); // little bounce on landing
  const opacity = useTransform(progress, [start, start + 0.02, MELT[0], MELT[1]], [0, 1, 1, 0]);

  return (
    <motion.div
      style={{
        left: `${piece.left}%`,
        top: `${piece.top}%`,
        width: `${piece.size}%`,
        y,
        rotate,
        scale,
        opacity,
      }}
      className="absolute aspect-square"
    >
      {children}
    </motion.div>
  );
}

const SWIRL_COLOURS = {
  nutella: { from: '#7a3f26', to: 'var(--color-nutella)', gloss: 'rgb(255 255 255 / 0.4)' },
  cream: { from: '#fffdf7', to: '#efe0c6', gloss: 'rgb(255 255 255 / 0.9)' },
} as const;

function Swirl({ progress, colour }: { progress: MotionValue<number>; colour: keyof typeof SWIRL_COLOURS }) {
  const c = SWIRL_COLOURS[colour];
  const gradientId = useId();
  const dollop = useTransform(progress, [0.43, 0.45], [0, 1]);
  const swirl = useTransform(progress, [0.44, 0.5], [0, 1]);
  const opacity = useTransform(progress, [0.43, 0.435, MELT[0], MELT[1]], [0, 1, 1, 0]);

  return (
    <motion.svg style={{ opacity }} viewBox="0 0 100 100" className="absolute inset-0 size-full">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c.from} />
          <stop offset="100%" stopColor={c.to} />
        </linearGradient>
      </defs>
      <motion.path
        d={SWIRL_PATH}
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="5.5"
        strokeLinecap="round"
        style={{ pathLength: swirl }}
        className="drop-shadow-[0_2px_1.5px_rgb(0_0_0/0.3)]"
      />
      {/* Glossy highlight riding on the swirl */}
      <motion.path
        d={SWIRL_PATH}
        fill="none"
        stroke={c.gloss}
        strokeWidth="1.4"
        strokeLinecap="round"
        style={{ pathLength: swirl, translateX: -0.8, translateY: -0.8 }}
      />
      <motion.g style={{ scale: dollop, transformOrigin: '50px 50px' }}>
        <circle cx="50" cy="50" r="7" fill={`url(#${gradientId})`} />
        <ellipse cx="47.5" cy="47.5" rx="2.6" ry="1.6" fill="rgb(255 255 255 / 0.5)" />
      </motion.g>
    </motion.svg>
  );
}

// ─── Recipes ───────────────────────────────────────────────────────────────

type PieceKind = 'chunk' | 'white-chunk' | 'biscoff' | 'nut' | 'oreo';

export type BakeRecipe = {
  /** Cookie slug from the menu that this recipe bakes. */
  slug: string;
  label: string;
  toppingsText: string;
  /** Raw-dough look, eased to the real photo while baking. */
  dough: { sepia: number; saturate: number; brightness: number; contrast: number };
  groups: { kind: PieceKind; pieces: Piece[]; start: number; stagger: number }[];
  swirl: keyof typeof SWIRL_COLOURS;
  callouts: { label: string; dot: string; cls: string; start: number }[];
};

export const BAKE_RECIPES: BakeRecipe[] = [
  {
    slug: 'biscoff-bliss',
    label: 'Biscoff Bliss',
    toppingsText: 'Chocolate chunks, Biscoff biscuits, crunchy nuts and a swirl of Nutella go in.',
    dough: { sepia: 1, saturate: 0.95, brightness: 1.45, contrast: 0.75 },
    groups: [
      { kind: 'chunk', pieces: CHUNKS, start: 0.26, stagger: 0.011 },
      { kind: 'biscoff', pieces: BISCOFF, start: 0.32, stagger: 0.014 },
      { kind: 'nut', pieces: NUTS, start: 0.38, stagger: 0.009 },
    ],
    swirl: 'nutella',
    callouts: [
      { label: 'Chocolate chunks', dot: 'bg-chip', cls: 'top-[4%] -left-[6%]', start: 0.27 },
      { label: 'Biscoff biscuits', dot: 'bg-[#c98a46]', cls: 'top-[26%] right-[6%] xl:-right-[8%]', start: 0.33 },
      { label: 'Crunchy nuts', dot: 'bg-[#a8703d]', cls: 'bottom-[22%] -left-[6%]', start: 0.39 },
      { label: 'Nutella swirl', dot: 'bg-nutella', cls: 'bottom-[4%] right-[2%]', start: 0.44 },
    ],
  },
  {
    slug: 'red-velvet-crush',
    label: 'Red Velvet Crush',
    toppingsText: 'White chocolate, Oreo pieces and a creamy cheesecake-style swirl go in.',
    dough: { sepia: 0.25, saturate: 0.7, brightness: 1.35, contrast: 0.8 },
    groups: [
      { kind: 'white-chunk', pieces: CHUNKS, start: 0.26, stagger: 0.011 },
      { kind: 'oreo', pieces: BISCOFF.map((p) => ({ ...p, size: p.size - 3 })), start: 0.33, stagger: 0.016 },
      { kind: 'white-chunk', pieces: NUTS.map((p) => ({ ...p, size: p.size + 1 })), start: 0.38, stagger: 0.009 },
    ],
    swirl: 'cream',
    callouts: [
      { label: 'White chocolate', dot: 'bg-[#efe3cf]', cls: 'top-[4%] -left-[6%]', start: 0.27 },
      { label: 'Oreo pieces', dot: 'bg-[#241614]', cls: 'top-[26%] right-[6%] xl:-right-[8%]', start: 0.34 },
      { label: 'Cheesecake swirl', dot: 'bg-[#efe0c6]', cls: 'bottom-[4%] right-[2%]', start: 0.44 },
    ],
  },
];

function PieceArt({ kind }: { kind: PieceKind }) {
  switch (kind) {
    case 'chunk':
      return <ChocolateChunk />;
    case 'white-chunk':
      return <ChocolateChunk tone="white" />;
    case 'biscoff':
      return <BiscoffBiscuit />;
    case 'nut':
      return <NutPiece />;
    case 'oreo':
      return <OreoPiece />;
  }
}

/** Toppings drawn over the dough. Render inside the scaled cookie box. */
export function BakeToppings({ progress, recipe }: { progress: MotionValue<number>; recipe: BakeRecipe }) {
  return (
    <>
      {recipe.groups.map((group, g) =>
        group.pieces.map((piece, i) => (
          <FallingPiece
            key={`${recipe.slug}-${g}-${i}`}
            piece={piece}
            start={group.start + i * group.stagger}
            progress={progress}
          >
            <PieceArt kind={group.kind} />
          </FallingPiece>
        )),
      )}
      <Swirl key={recipe.slug} progress={progress} colour={recipe.swirl} />
    </>
  );
}

type CalloutData = BakeRecipe['callouts'][number];

function Callout({ callout, progress }: { callout: CalloutData; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [callout.start, callout.start + 0.02, 0.54, 0.6], [0, 1, 1, 0]);
  const scale = useTransform(progress, [callout.start, callout.start + 0.025], [0.6, 1]);

  return (
    <motion.span
      style={{ opacity, scale }}
      className={`absolute z-10 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[0.7rem] font-bold whitespace-nowrap shadow-[0_6px_16px_rgb(110_55_42/0.2)] sm:px-3.5 sm:py-1.5 sm:text-sm ${callout.cls}`}
    >
      <span className={`size-2.5 rounded-full ring-1 ring-choc/15 ${callout.dot}`} />
      {callout.label}
    </motion.span>
  );
}

/** Labels naming each topping as it lands. Render in the scene (not the scaled box). */
export function ToppingCallouts({ progress, recipe }: { progress: MotionValue<number>; recipe: BakeRecipe }) {
  return (
    <>
      {recipe.callouts.map((c) => (
        <Callout key={`${recipe.slug}-${c.label}`} callout={c} progress={progress} />
      ))}
    </>
  );
}
