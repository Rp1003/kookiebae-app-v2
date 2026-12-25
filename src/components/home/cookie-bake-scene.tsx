'use client';

import {
  motion,
  type MotionValue,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import Image from 'next/image';
import { useEffect } from 'react';
import { type BakeRecipe, BakeToppings, ToppingCallouts } from '@/components/home/bake-toppings';
import { COOKIES, FEATURED_COOKIE } from '@/libs/constant';
import { formatPrice } from '@/libs/helper';
import { SPRING_SOFT } from '@/libs/motion';

/*
 * Scroll timeline (progress 0 → 1):
 *   0.00 – 0.25  Mix      pale, soft dough ball wobbles on the plate
 *   0.25 – 0.50  Top      the recipe's toppings drop in, then its swirl
 *   0.50 – 0.78  Bake     oven glow, heat waves, dough spreads and turns golden
 *   0.78 – 1.00  Ready    the real cookie, steam, price sticker, friends pop in
 */

const ALL_COOKIES = [FEATURED_COOKIE, ...COOKIES];

const SATELLITES = [
  { cls: 'top-[0%] left-[-2%] w-[28%]', delay: '0s' },
  { cls: 'top-[4%] right-[-2%] w-[24%]', delay: '-2s' },
  { cls: 'bottom-[2%] left-[2%] w-[24%]', delay: '-4s' },
  { cls: 'right-[-4%] bottom-[6%] w-[28%]', delay: '-1s' },
];

function Satellite({
  cookie,
  index,
  progress,
}: {
  cookie: (typeof COOKIES)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const s = SATELLITES[index];
  const start = 0.84 + index * 0.025;
  const scale = useTransform(progress, [start, start + 0.06], [0, 1]);
  const opacity = useTransform(progress, [start, start + 0.03], [0, 1]);

  return (
    <motion.div style={{ scale, opacity }} className={`absolute ${s.cls}`}>
      <Image
        src={cookie.image.src}
        width={cookie.image.width}
        height={cookie.image.height}
        alt=""
        sizes="(max-width: 768px) 25vw, 150px"
        className="h-auto w-full animate-float drop-shadow-[0_16px_16px_rgb(110_55_42/0.3)] motion-reduce:animate-none"
        style={{ animationDelay: s.delay }}
      />
    </motion.div>
  );
}

/** Render with `key={recipe.slug}` so the dough transforms re-initialise per recipe. */
export function CookieBakeScene({ progress, recipe }: { progress: MotionValue<number>; recipe: BakeRecipe }) {
  const baseCookie = ALL_COOKIES.find((c) => c.slug === recipe.slug) ?? FEATURED_COOKIE;
  const friends = ALL_COOKIES.filter((c) => c.slug !== baseCookie.slug);
  const reduceMotion = useReducedMotion();

  // ── Mouse tilt of the whole scene ──────────────────────────────────────
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), SPRING_SOFT);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), SPRING_SOFT);

  useEffect(() => {
    if (reduceMotion) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, [mx, my, reduceMotion]);

  // ── Dough → baked cookie ───────────────────────────────────────────────
  const scale = useTransform(progress, [0, 0.5, 0.78, 1], [0.8, 0.84, 0.98, 1]);
  const wobble = useTransform(progress, [0, 0.08, 0.16, 0.24], [-6, 5, -4, 0]);
  const spin = useTransform(progress, [0.5, 0.78], [0, 25]);
  const sepia = useTransform(progress, [0.5, 0.78], [recipe.dough.sepia, 0]);
  const saturate = useTransform(progress, [0.5, 0.78], [recipe.dough.saturate, 1]);
  const brightness = useTransform(progress, [0.5, 0.78], [recipe.dough.brightness, 1]);
  const contrast = useTransform(progress, [0.5, 0.78], [recipe.dough.contrast, 1]);
  const blur = useTransform(progress, [0.5, 0.74], [2.5, 0]);
  const filter = useMotionTemplate`sepia(${sepia}) saturate(${saturate}) brightness(${brightness}) contrast(${contrast}) blur(${blur}px)`;

  // ── Stage effects ──────────────────────────────────────────────────────
  const oven = useTransform(progress, [0.48, 0.58, 0.76, 0.86], [0, 1, 1, 0]);
  const plateTint = useTransform(progress, [0.48, 0.58, 0.76, 0.86], [0, 0.55, 0.55, 0]);
  const ready = useTransform(progress, [0.8, 0.88], [0, 1]);
  const stickerScale = useTransform(progress, [0.88, 0.94], [0, 1]);

  return (
    <div aria-hidden="true" className="relative aspect-square w-full [perspective:1200px]">
      <motion.div
        style={reduceMotion ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative size-full"
      >
        {/* Oven glow behind everything */}
        <motion.div
          style={{ opacity: oven }}
          className="absolute -inset-[12%] rounded-full bg-[radial-gradient(circle,var(--color-oven)_0%,rgb(255_179_107/0.45)_40%,transparent_70%)] blur-xl"
        />

        {/* Plate + orbit ring */}
        <div className="absolute inset-[10%] overflow-hidden rounded-full bg-pink shadow-[inset_0_-20px_40px_rgb(110_55_42/0.12)] [transform:translateZ(-70px)]">
          <motion.div style={{ opacity: plateTint }} className="absolute inset-0 bg-oven" />
        </div>
        <div className="absolute inset-[3%] animate-spin-slow rounded-full border-[3px] border-dashed border-choc/25 motion-reduce:animate-none [transform:translateZ(-40px)]" />

        {/* Heat waves while baking */}
        <motion.div
          style={{ opacity: oven }}
          className="absolute inset-x-[30%] top-[2%] flex h-[16%] justify-between [transform:translateZ(90px)]"
        >
          {[0, 1, 2].map((i) => (
            <svg
              key={i}
              viewBox="0 0 10 40"
              className="h-full w-[14%] animate-heat text-oven motion-reduce:animate-none"
              style={{ animationDelay: `${i * -0.6}s` }}
            >
              <path
                d="M5 40 C 0 32, 10 26, 5 18 S 0 6, 5 0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          ))}
        </motion.div>

        {/* The cookie: one real photo that goes from dough to baked */}
        <div className="absolute inset-[16%] [transform:translateZ(60px)]">
          <motion.div style={{ scale, rotate: wobble }} className="relative size-full">
            <motion.div style={{ rotate: spin }} className="size-full drop-shadow-[0_28px_28px_rgb(110_55_42/0.35)]">
              <motion.div style={{ filter }} className="size-full">
                <Image
                  src={baseCookie.image.src}
                  width={baseCookie.image.width}
                  height={baseCookie.image.height}
                  alt=""
                  sizes="(max-width: 768px) 50vw, 340px"
                  preload
                  fetchPriority="high"
                  className="size-full object-contain"
                />
              </motion.div>
            </motion.div>

            {/* The recipe's toppings drop onto the dough, then its swirl */}
            <BakeToppings progress={progress} recipe={recipe} />
          </motion.div>
        </div>

        {/* Labels for each topping as it lands */}
        <div className="absolute inset-0 [transform:translateZ(140px)]">
          <ToppingCallouts progress={progress} recipe={recipe} />
        </div>

        {/* Ready: steam + friends + price sticker */}
        <motion.div
          style={{ opacity: ready }}
          className="absolute inset-x-[34%] top-[6%] flex h-[14%] justify-between [transform:translateZ(110px)]"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block h-full w-[18%] animate-steam rounded-full bg-white/80 blur-[6px] motion-reduce:animate-none"
              style={{ animationDelay: `${i * -0.8}s` }}
            />
          ))}
        </motion.div>

        {friends.slice(0, SATELLITES.length).map((cookie, i) => (
          <Satellite key={cookie.slug} cookie={cookie} index={i} progress={progress} />
        ))}

        <motion.div
          style={{ scale: stickerScale }}
          className="absolute top-[36%] right-[-4%] grid size-[30%] -rotate-12 place-items-center rounded-full border-4 border-cream bg-choc text-center leading-tight text-cream shadow-xl [transform:translateZ(160px)]"
        >
          <span className="font-display text-[clamp(0.7rem,1.7vw,1.05rem)]">
            Fresh!
            <br />
            {formatPrice(baseCookie.price)}
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}
