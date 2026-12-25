'use client';

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { LOGO, NAV_LINKS, WHATSAPP_URL } from '@/libs/constant';
import { EASE_OUT, SPRING_SNAPPY } from '@/libs/motion';

export function SiteNav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 40));

  // Highlight the nav link for the section currently in the middle of the screen.
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is Element => el !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE_OUT }}
      className="fixed inset-x-0 top-0 z-40 px-3 pt-[calc(12px+env(safe-area-inset-top,0px))]"
    >
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-[1100px] items-center justify-between gap-4 rounded-full px-3 transition-[background-color,box-shadow,padding] duration-300 ${
          scrolled || open
            ? 'bg-mint/85 py-1.5 shadow-[0_10px_30px_rgb(110_55_42/0.14)] backdrop-blur-md'
            : 'bg-transparent py-3'
        }`}
      >
        <Link href="/" className="shrink-0 rounded-full px-2 py-1" aria-label="Kookiebae home">
          <Image
            src={LOGO.src}
            width={LOGO.width}
            height={LOGO.height}
            alt=""
            sizes="(max-width: 640px) 150px, 180px"
            preload
            className="h-8 w-auto sm:h-9"
          />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={active === link.href ? 'location' : undefined}
                className="relative block rounded-full px-4 py-2 font-bold no-underline"
              >
                {active === link.href && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 -z-10 rounded-full bg-pink"
                  />
                )}
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-choc px-5 py-2.5 font-bold text-cream no-underline transition-transform hover:-translate-y-0.5 sm:inline-block"
          >
            Order now
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-choc text-cream md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98, transition: { duration: 0.15 } }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="mx-auto mt-2 flex max-w-[1100px] origin-top flex-col gap-1 rounded-[28px] bg-mint/95 p-3 shadow-[0_10px_30px_rgb(110_55_42/0.14)] backdrop-blur-md md:hidden"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.li
                key={link.href}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * i, ease: EASE_OUT }}
              >
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-2xl px-4 py-3 font-display text-2xl no-underline ${
                    active === link.href ? 'bg-pink' : ''
                  }`}
                >
                  {link.label}
                </a>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
