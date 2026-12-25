'use client';

import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useRef, useState } from 'react';
import { BakeProgress, BakeStepList } from '@/components/home/bake-progress';
import { BAKE_RECIPES } from '@/components/home/bake-toppings';
import { CookieBakeScene } from '@/components/home/cookie-bake-scene';
import { Container } from '@/components/ui/container';
import { SPRING_SNAPPY } from '@/libs/motion';

/**
 * "How it's made": a tall section with a pinned frame. Scrolling through it
 * plays dough → toppings → bake → ready like a video. Reduced-motion users
 * get a normal section showing the finished cookie and all four steps.
 */
export function BakeStorySection() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const finished = useMotionValue(1);
  const progress = reduceMotion ? finished : scrollYProgress;
  const hintOpacity = useTransform(scrollYProgress, [0, 0.08, 0.9, 1], [1, 0, 0, 0]);
  const [recipeIndex, setRecipeIndex] = useState(0);
  const recipe = BAKE_RECIPES[recipeIndex];

  const recipeTabs = (
    <div
      role="group"
      aria-label="Choose a cookie to bake"
      className="inline-flex rounded-full bg-white/70 p-1 shadow-[0_6px_18px_rgb(110_55_42/0.12)] backdrop-blur"
    >
      {BAKE_RECIPES.map((r, i) => (
        <button
          key={r.slug}
          type="button"
          onClick={() => setRecipeIndex(i)}
          aria-pressed={i === recipeIndex}
          className="relative min-h-10 cursor-pointer rounded-full px-4 text-sm font-bold sm:px-5 sm:text-base"
        >
          {i === recipeIndex && (
            <motion.span
              layoutId="recipe-tab"
              transition={SPRING_SNAPPY}
              className="absolute inset-0 rounded-full bg-choc"
            />
          )}
          <span className={`relative transition-colors ${i === recipeIndex ? 'text-cream' : ''}`}>{r.label}</span>
        </button>
      ))}
    </div>
  );

  return (
    <section
      id="made"
      ref={ref}
      aria-labelledby="made-title"
      className="relative h-[320vh] motion-reduce:h-auto"
    >
      <div className="sticky top-0 isolate flex h-dvh items-center overflow-hidden pt-20 pb-[92px] sm:pb-8 md:pt-24 motion-reduce:relative motion-reduce:h-auto motion-reduce:py-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 -left-40 size-[420px] animate-blob rounded-full bg-butter blur-3xl motion-reduce:animate-none" />
          <div className="absolute -right-32 bottom-0 size-[420px] animate-blob rounded-full bg-pink/60 blur-3xl [animation-delay:-6s] motion-reduce:animate-none" />
        </div>

        <Container size="wide" className="grid w-full items-center gap-4 md:grid-cols-[1fr_1.05fr] md:gap-12">
          <div className="text-center md:text-left">
            <span className="inline-block rounded-full border-2 border-choc/20 bg-white/60 px-4 py-1 text-sm font-bold tracking-wide text-teal uppercase">
              How it&apos;s made
            </span>
            <h2
              id="made-title"
              className="mt-3 mb-0 text-[clamp(1.9rem,5.5vw,3.6rem)] leading-[1.05] md:text-left"
            >
              From dough to delicious
            </h2>
            <div className="mt-4 md:mt-6">{recipeTabs}</div>
            <BakeStepList progress={progress} toppingsText={recipe.toppingsText} className="mt-8 hidden md:flex" />
          </div>

          <div className="flex flex-col items-center">
            <div className="w-[min(64vw,34dvh)] md:w-[min(100%,58dvh)]">
              <CookieBakeScene key={recipe.slug} progress={progress} recipe={recipe} />
            </div>
            <BakeProgress
              progress={progress}
              toppingsText={recipe.toppingsText}
              className="mt-4 w-[min(420px,88vw)] md:hidden"
            />
          </div>
        </Container>

        <motion.div
          aria-hidden="true"
          style={{ opacity: hintOpacity }}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center text-sm font-bold motion-reduce:hidden sm:flex"
        >
          Keep scrolling to bake
          <ChevronDown className="size-5 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
