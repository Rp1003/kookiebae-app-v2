'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { useRef } from 'react';
import { Reveal } from '@/components/motion/reveal';
import { formatPrice, whatsappOrderUrl } from '@/libs/helper';
import type { Cookie } from '@/libs/types';

export function FeaturedCookie({ cookie }: { cookie: Cookie }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-50, 70]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1.05, 0.9]);

  return (
    <div
      ref={ref}
      className="relative isolate mb-16 grid items-center gap-8 overflow-hidden rounded-[40px] bg-pink p-6 sm:p-10 md:grid-cols-2 md:p-14"
    >
      <div className="relative mx-auto w-full max-w-[400px]">
        <div
          aria-hidden="true"
          className="absolute inset-[-6%] animate-spin-slow rounded-full border-[3px] border-dashed border-choc/25 motion-reduce:animate-none"
        />
        <motion.div style={reduceMotion ? undefined : { rotate, scale }}>
          <Image
            src={cookie.image.src}
            width={cookie.image.width}
            height={cookie.image.height}
            alt={`${cookie.name} cookie`}
            sizes="(max-width: 768px) 85vw, 400px"
            className="h-auto w-full drop-shadow-[0_30px_30px_rgb(110_55_42/0.35)]"
          />
        </motion.div>
        <motion.span
          initial={{ scale: 0, rotate: -20 }}
          whileInView={{ scale: 1, rotate: 10 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 220, damping: 12, delay: 0.3 }}
          className="absolute -top-2 -right-1 grid size-20 place-items-center rounded-full border-4 border-pink bg-choc font-display text-xl text-cream shadow-lg sm:size-24 sm:text-2xl"
        >
          {formatPrice(cookie.price)}
        </motion.span>
      </div>

      <Reveal className="text-center md:text-left">
        {cookie.tag && (
          <span className="inline-flex items-center gap-2 rounded-full bg-choc px-4 py-1.5 font-bold text-cream">
            <Sparkles className="size-4" aria-hidden="true" />
            {cookie.tag}
          </span>
        )}
        <h3 className="mt-4 text-[clamp(2.4rem,6vw,3.8rem)] leading-[1.02]">{cookie.name}</h3>
        <p className="mt-3 text-lg">{cookie.description}</p>
        <a
          href={whatsappOrderUrl(cookie.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-choc px-6 py-3 font-bold text-cream no-underline shadow-[0_6px_0_rgb(110_55_42/0.35)] transition-transform hover:-translate-y-1"
        >
          Order the {cookie.tag ?? 'special'}
          <ArrowUpRight className="size-5" aria-hidden="true" />
        </a>
      </Reveal>
    </div>
  );
}
