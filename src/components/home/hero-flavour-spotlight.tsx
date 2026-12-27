'use client';

import {
  animate,
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { COOKIES, FEATURED_COOKIE, FLAVOUR_ACCENTS } from '@/libs/constant';
import { formatPrice, whatsappOrderUrl } from '@/libs/helper';
import { EASE_OUT, SPRING_SOFT } from '@/libs/motion';

const FLAVOURS = [FEATURED_COOKIE, ...COOKIES];
const AUTO_ADVANCE_MS = 3800;
const FALLBACK_ACCENT = FLAVOUR_ACCENTS['nutella-strawberry'];

// Cookie thickness: stacked slices between the two faces make a visible edge.
const THICKNESS = 16; // px
const EDGE_LAYERS = 10;
const EDGE_Z = Array.from(
  { length: EDGE_LAYERS },
  (_, i) => -THICKNESS / 2 + ((i + 1) * THICKNESS) / (EDGE_LAYERS + 1),
);

const FLIP_SPRING = { type: 'spring', stiffness: 70, damping: 13, mass: 1 } as const;
const BEADS = [
  'top-[-5px] left-1/2 bg-choc',
  'bottom-[-5px] left-1/2 bg-pink',
  'top-1/2 left-[-5px] bg-teal',
  'top-1/2 right-[-5px] bg-butter',
];

type Cookie = (typeof FLAVOURS)[number];

function CookieFace({ cookie, back = false, priority = false }: { cookie: Cookie; back?: boolean; priority?: boolean }) {
  return (
    <div
      className="absolute inset-0 [backface-visibility:hidden]"
      style={{ transform: `${back ? 'rotateY(180deg) ' : ''}translateZ(${THICKNESS / 2}px)` }}
    >
      <Image
        src={cookie.image.src}
        width={cookie.image.width}
        height={cookie.image.height}
        alt=""
        sizes="(max-width: 768px) 55vw, 330px"
        preload={priority}
        fetchPriority={priority ? 'high' : 'auto'}
        className="size-full object-contain drop-shadow-[0_18px_18px_rgb(110_55_42/0.28)]"
      />
    </div>
  );
}

/**
 * Header flavour spotlight. A thick 3D cookie floats over a little stand,
 * spins slowly, sways, follows the cursor and flips like a coin to the next
 * flavour (auto, or on click/thumbnail). A tilted ring orbits through it.
 */
export function HeroFlavourSpotlight() {
  const reduceMotion = useReducedMotion();

  // Two faces of the coin; a flip loads the next flavour onto the hidden face.
  const [faces, setFaces] = useState<[number, number]>([0, 1]);
  const [visibleSlot, setVisibleSlot] = useState<0 | 1>(0);
  const active = faces[visibleSlot];
  const cookie = FLAVOURS[active];
  const accent = FLAVOUR_ACCENTS[cookie.slug] ?? FALLBACK_ACCENT;

  const pausedRef = useRef(false);
  const flipCount = useRef(0);
  const timer = useMotionValue(0); // 0 → 1 until the next flavour

  // ── Motion values ────────────────────────────────────────────────────
  const rotation = useMotionValue(0); // flip (rotateY of the coin)
  const spin = useMotionValue(0); // slow in-plane spin
  const ringSpin = useMotionValue(0);
  const bob = useMotionValue(0);
  const lift = useMotionValue(0);
  const sway = useMotionValue(0);
  const coinY = useTransform(() => bob.get() + lift.get());
  const shadowScale = useTransform(coinY, [-60, 0], [0.62, 1]);
  const shadowOpacity = useTransform(coinY, [-60, 0], [0.35, 0.75]);

  // Cursor tilt + idle sway of the whole scene.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const tiltX = useSpring(useTransform(py, [-0.5, 0.5], [16, -16]), SPRING_SOFT);
  const tiltY = useSpring(useTransform(px, [-0.5, 0.5], [-20, 20]), SPRING_SOFT);
  const sceneRotateY = useTransform(() => tiltY.get() + sway.get());

  // Light sheen that follows the cursor; hidden while the coin is edge-on.
  const sheenX = useTransform(px, [-0.5, 0.5], ['22%', '78%']);
  const sheenY = useTransform(py, [-0.5, 0.5], ['18%', '72%']);
  const sheen = useMotionTemplate`radial-gradient(circle at ${sheenX} ${sheenY}, rgb(255 255 255 / 0.55), transparent 55%)`;
  const sheenOpacity = useTransform(rotation, (r) => 1 - Math.min(1, Math.abs(Math.sin((r * Math.PI) / 180)) * 3));

  useEffect(() => {
    if (reduceMotion) return;
    const controls = [
      animate(spin, [0, 360], { duration: 36, repeat: Infinity, ease: 'linear' }),
      animate(ringSpin, [0, 360], { duration: 14, repeat: Infinity, ease: 'linear' }),
      animate(bob, [0, -14, 0], { duration: 5, repeat: Infinity, ease: 'easeInOut' }),
      animate(sway, [-9, 9, -9], { duration: 9, repeat: Infinity, ease: 'easeInOut' }),
    ];
    return () => controls.forEach((c) => c.stop());
  }, [reduceMotion, spin, ringSpin, bob, sway]);

  const flipTo = (index: number) => {
    timer.set(0);
    if (index === active) return;
    const hidden: 0 | 1 = visibleSlot === 0 ? 1 : 0;
    setFaces((prev) => {
      const next: [number, number] = [prev[0], prev[1]];
      next[hidden] = index;
      return next;
    });
    setVisibleSlot(hidden);
    flipCount.current += 1;
    const target = flipCount.current * 180;
    if (reduceMotion) {
      rotation.set(target);
    } else {
      animate(rotation, target, FLIP_SPRING);
      animate(lift, [0, -46, 0], { duration: 0.9, ease: EASE_OUT, times: [0, 0.4, 1] });
    }
  };

  // Keep the latest flipTo / active for the frame loop.
  const flipRef = useRef(flipTo);
  const activeRef = useRef(active);
  useEffect(() => {
    flipRef.current = flipTo;
    activeRef.current = active;
  });

  useAnimationFrame((_, delta) => {
    if (reduceMotion || pausedRef.current || document.hidden) return;
    const next = timer.get() + delta / AUTO_ADVANCE_MS;
    if (next >= 1) flipRef.current((activeRef.current + 1) % FLAVOURS.length);
    else timer.set(next);
  });

  const onStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const resetTilt = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div
      onPointerEnter={() => (pausedRef.current = true)}
      onPointerLeave={() => (pausedRef.current = false)}
      onFocus={() => (pausedRef.current = true)}
      onBlur={() => (pausedRef.current = false)}
      className="mx-auto w-full max-w-[500px] md:w-[90%]"
    >
      {/* ── 3D stage ──────────────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        onPointerMove={onStageMove}
        onPointerLeave={resetTilt}
        className="relative mx-auto aspect-square w-[58%] [perspective:1100px] sm:w-[75%] md:w-full"
      >
        {/* Colour glow per flavour */}
        <motion.div
          animate={{ backgroundColor: accent }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
          className="absolute inset-[-4%] rounded-full opacity-70 blur-3xl"
        />

        {/* Stand: top + side make a little cylinder, with a live shadow */}
        <div className="absolute inset-x-[14%] bottom-[3%] h-[20%] rounded-[50%] bg-choc/15" />
        <motion.div
          animate={{ backgroundColor: accent }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
          className="absolute inset-x-[14%] bottom-[6%] h-[20%] rounded-[50%] shadow-[inset_0_-10px_24px_rgb(110_55_42/0.16),inset_0_6px_14px_rgb(255_255_255/0.5)]"
        />
        <motion.div
          style={{ scale: shadowScale, opacity: shadowOpacity }}
          className="absolute inset-x-[30%] bottom-[12%] h-[8%] rounded-[50%] bg-choc/50 blur-md"
        />

        {/* Tilting 3D scene */}
        <motion.div
          style={reduceMotion ? undefined : { rotateX: tiltX, rotateY: sceneRotateY }}
          className="absolute inset-0 [transform-style:preserve-3d]"
        >
          <motion.div
            initial={{ opacity: 0, y: -70, rotateX: 50, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 80, damping: 12, delay: 0.25 }}
            className="absolute top-[7%] left-[18%] aspect-square w-[64%] [transform-style:preserve-3d]"
          >
            <motion.div style={{ y: coinY }} className="relative size-full [transform-style:preserve-3d]">
              {/* Orbit ring through the cookie */}
              <motion.div
                style={{ rotateX: 76, rotateZ: ringSpin }}
                className="absolute inset-[-17%] rounded-full border-[3px] border-dashed border-choc/35 [transform-style:preserve-3d]"
              >
                {BEADS.map((cls) => (
                  <span key={cls} className={`absolute size-[12px] -translate-x-1/2 rounded-full shadow-sm ${cls}`} />
                ))}
              </motion.div>

              {/* The coin: two faces + edge slices, flips on rotateY */}
              <motion.button
                type="button"
                tabIndex={-1}
                onClick={() => flipTo((active + 1) % FLAVOURS.length)}
                style={{ rotateY: rotation, rotateZ: spin }}
                className="relative block size-full cursor-pointer [transform-style:preserve-3d]"
              >
                {EDGE_Z.map((z) => (
                  <div key={z} className="absolute inset-0" style={{ transform: `translateZ(${z}px)` }}>
                    <Image
                      src={FLAVOURS[faces[visibleSlot]].image.src}
                      width={FLAVOURS[faces[visibleSlot]].image.width}
                      height={FLAVOURS[faces[visibleSlot]].image.height}
                      alt=""
                      sizes="(max-width: 768px) 55vw, 330px"
                      className="size-full object-contain brightness-[0.62] saturate-[1.1]"
                    />
                  </div>
                ))}
                <CookieFace cookie={FLAVOURS[faces[0]]} priority />
                <CookieFace cookie={FLAVOURS[faces[1]]} back />
              </motion.button>

              {/* Moving light sheen */}
              {!reduceMotion && (
                <motion.div
                  style={{ background: sheen, opacity: sheenOpacity, z: THICKNESS / 2 + 2 }}
                  className="pointer-events-none absolute inset-[7%] rounded-full mix-blend-soft-light"
                />
              )}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Flavour name, price, order ────────────────────────────────── */}
      <div className="relative h-[52px] md:mt-2" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={cookie.slug}
            initial={{ opacity: 0, y: 14, rotateX: -60 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -10, rotateX: 60, transition: { duration: 0.15 } }}
            transition={{ type: 'spring', stiffness: 220, damping: 20 }}
            className="absolute inset-x-0 flex justify-center [perspective:600px]"
          >
            <span className="inline-flex items-center gap-2.5 rounded-full bg-white/85 py-1.5 pr-1.5 pl-4 shadow-[0_10px_24px_rgb(110_55_42/0.15)] backdrop-blur sm:gap-3 sm:pl-5">
              {cookie.tag && <Sparkles className="size-4 shrink-0 text-teal" aria-label={cookie.tag} />}
              <span className="font-display text-lg leading-none whitespace-nowrap sm:text-2xl">{cookie.name}</span>
              <span className="font-display text-lg leading-none sm:text-xl">{formatPrice(cookie.price)}</span>
              <a
                href={whatsappOrderUrl(cookie.name)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Order ${cookie.name} on WhatsApp`}
                className="grid size-10 place-items-center rounded-full bg-choc text-cream transition-transform hover:scale-110"
              >
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Thumbnails: click any cookie to flip it forward ───────────── */}
      <div className="mt-3 flex items-center justify-center gap-2 sm:gap-3 md:mt-4" role="group" aria-label="Choose a flavour">
        {FLAVOURS.map((c, i) => {
          const isActive = i === active;
          return (
            <button
              key={c.slug}
              type="button"
              onClick={() => flipTo(i)}
              aria-label={`Show ${c.name}`}
              aria-pressed={isActive}
              className="relative grid size-12 cursor-pointer place-items-center rounded-full sm:size-14"
            >
              {isActive && (
                <motion.span
                  layoutId="flavour-thumb"
                  transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                  className="absolute inset-0 rounded-full bg-white shadow-[0_6px_16px_rgb(110_55_42/0.18)]"
                />
              )}
              {isActive && !reduceMotion && (
                <svg viewBox="0 0 56 56" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
                  <motion.circle
                    cx="28"
                    cy="28"
                    r="26"
                    fill="none"
                    stroke="var(--color-choc)"
                    strokeWidth="2.5"
                    style={{ pathLength: timer }}
                  />
                </svg>
              )}
              <Image
                src={c.image.src}
                width={c.image.width}
                height={c.image.height}
                alt=""
                sizes="56px"
                className={`relative size-[78%] object-contain transition-[transform,opacity] duration-300 ${
                  isActive ? 'scale-100 opacity-100' : 'scale-90 opacity-60 hover:scale-100 hover:opacity-100'
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
