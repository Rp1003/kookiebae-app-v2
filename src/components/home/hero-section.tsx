'use client';

import { motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { HeroFlavourSpotlight } from '@/components/home/hero-flavour-spotlight';
import { Container } from '@/components/ui/container';
import { OrderButtonGroup } from '@/components/ui/order-buttons';
import { COOKIES, FEATURED_COOKIE, ORDER_NOTICE } from '@/libs/constant';
import { EASE_OUT } from '@/libs/motion';

const HEADLINE = ['Just', 'two', 'friends', 'and', 'a', 'lot', 'of'];
const FLAVOUR_COUNT = COOKIES.length + 1;

export function HeroSection() {
  return (
    <section
      id="top"
      aria-label="Kookiebae"
      className="relative isolate flex min-h-[100dvh] items-center overflow-clip pt-24 pb-16 md:pt-32"
    >
      {/* Soft animated colour blobs */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-24 size-[420px] animate-blob rounded-full bg-pink/70 blur-3xl motion-reduce:animate-none" />
        <div className="absolute top-1/3 -right-32 size-[460px] animate-blob rounded-full bg-teal/20 blur-3xl [animation-delay:-5s] motion-reduce:animate-none" />
        <div className="absolute -bottom-32 left-1/3 size-[380px] animate-blob rounded-full bg-butter blur-3xl [animation-delay:-9s] motion-reduce:animate-none" />
      </div>

      <Container size="wide" className="grid w-full items-center gap-6 md:grid-cols-[1.05fr_1fr] md:gap-10">
        <div className="order-2 text-center md:order-1 md:text-left">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-choc/15 bg-white/60 px-3 py-1.5 text-xs font-bold whitespace-nowrap backdrop-blur min-[360px]:gap-2 min-[360px]:px-4 min-[360px]:text-sm"
          >
            <Sparkles className="size-4 text-teal" aria-hidden="true" />
            Eggless · Whole wheat · Ahmedabad
          </motion.span>

          <h1 className="mt-5 text-[clamp(2.6rem,7.5vw,5.4rem)] leading-[1.02]">
            {HEADLINE.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.1 + i * 0.06 }}
                >
                  {word}
                </motion.span>
                {'\u00A0'}
              </span>
            ))}
            <span className="relative inline-block overflow-hidden pb-3 align-bottom">
              <motion.span
                className="inline-block text-teal"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.1 + HEADLINE.length * 0.06 }}
              >
                cookies.
              </motion.span>
              <svg
                aria-hidden="true"
                viewBox="0 0 300 20"
                preserveAspectRatio="none"
                className="absolute bottom-0 left-0 h-3 w-full"
              >
                <motion.path
                  d="M4 14 C 60 4, 110 18, 160 10 S 250 4, 296 12"
                  fill="none"
                  stroke="var(--color-pink)"
                  strokeWidth="7"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.9 }}
                />
              </svg>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.6 }}
            className="mx-auto mt-5 max-w-[46ch] text-lg md:mx-0 md:text-xl"
          >
            Soft, chewy, eggless, whole-wheat cookies from Ahmedabad.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.75 }}
          >
            <OrderButtonGroup className="mt-8 justify-center md:justify-start" />
            <ul className="mt-8 flex flex-wrap justify-center gap-2 text-sm font-bold md:justify-start">
              <li className="rounded-full bg-white/70 px-3 py-1">{FLAVOUR_COUNT} flavours</li>
              <li className="rounded-full bg-white/70 px-3 py-1">
                {FEATURED_COOKIE.tag}: {FEATURED_COOKIE.name}
              </li>
              <li className="rounded-full bg-white/70 px-3 py-1">{ORDER_NOTICE}</li>
            </ul>
          </motion.div>
        </div>

        <div className="order-1 md:order-2">
          <HeroFlavourSpotlight />
        </div>
      </Container>

      <a
        href="#made"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center text-sm font-bold no-underline md:flex"
      >
        See how it&apos;s made
        <ChevronDown className="size-5 animate-bounce motion-reduce:animate-none" aria-hidden="true" />
      </a>
    </section>
  );
}
