'use client';

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useState } from 'react';
import { SPRING_SNAPPY } from '@/libs/motion';

/**
 * Floating "back to top" button, bottom right. Scrolls smoothly to the top
 * without adding a #hash to the URL. Sits above the mobile order bar on phones.
 */
export function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => setVisible(y > window.innerHeight * 1.5));

  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20, transition: { duration: 0.15 } }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.92 }}
          transition={SPRING_SNAPPY}
          className="fixed right-4 bottom-[calc(96px+env(safe-area-inset-bottom,0px))] z-30 grid size-13 cursor-pointer place-items-center rounded-full bg-choc text-cream shadow-[0_8px_24px_rgb(110_55_42/0.35)] min-[701px]:right-6 min-[701px]:bottom-6"
        >
          {/* Ring that fills as you scroll down the page */}
          <svg viewBox="0 0 52 52" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
            <circle cx="26" cy="26" r="23" fill="none" stroke="rgb(255 247 234 / 0.2)" strokeWidth="3" />
            <motion.circle
              cx="26"
              cy="26"
              r="23"
              fill="none"
              stroke="var(--color-pink)"
              strokeWidth="3"
              strokeLinecap="round"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <ArrowUp className="relative size-5" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
