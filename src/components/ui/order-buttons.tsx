'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { InstagramIcon } from '@/components/icons/brand-icons';
import { Magnetic } from '@/components/motion/magnetic';
import { INSTAGRAM_URL, WHATSAPP_URL } from '@/libs/constant';
import { SPRING_SNAPPY } from '@/libs/motion';

type Variant = 'default' | 'footer' | 'bar';

const BASE =
  'inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border-2 font-bold no-underline transition-shadow';

// Chunky "3D" drop shadow that deepens on hover and squashes on press.
const SHADOW_CHOC =
  'shadow-[0_6px_0_rgb(110_55_42/0.9)] hover:shadow-[0_10px_0_rgb(110_55_42/0.9)] active:shadow-[0_2px_0_rgb(110_55_42/0.9)]';

const STYLES: Record<Variant, { wa: string; ig: string; size: string }> = {
  default: {
    wa: `border-choc bg-choc text-cream ${SHADOW_CHOC}`,
    ig: `border-choc bg-pink text-choc ${SHADOW_CHOC}`,
    size: 'px-6 py-3',
  },
  footer: {
    wa: 'border-cream bg-cream text-choc shadow-[0_6px_0_rgb(255_211_218)] hover:shadow-[0_10px_0_rgb(255_211_218)] active:shadow-[0_2px_0_rgb(255_211_218)]',
    ig: 'border-pink bg-pink text-choc shadow-[0_6px_0_rgb(255_247_234)] hover:shadow-[0_10px_0_rgb(255_247_234)] active:shadow-[0_2px_0_rgb(255_247_234)]',
    size: 'px-6 py-3',
  },
  bar: {
    wa: 'border-choc bg-choc text-cream',
    ig: 'border-choc bg-pink text-choc',
    size: 'flex-1 px-2 py-2 text-[0.95rem]',
  },
};

function OrderLink({
  href,
  className,
  children,
  magnetic,
}: {
  href: string;
  className: string;
  children: React.ReactNode;
  magnetic: boolean;
}) {
  const link = (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      whileHover={{ y: -3 }}
      whileTap={{ y: 3, scale: 0.98 }}
      transition={SPRING_SNAPPY}
    >
      {children}
    </motion.a>
  );
  return magnetic ? <Magnetic strength={0.25}>{link}</Magnetic> : link;
}

export function OrderButtons({ variant = 'default' }: { variant?: Variant }) {
  const s = STYLES[variant];
  const magnetic = variant !== 'bar';

  return (
    <>
      <OrderLink href={WHATSAPP_URL} className={`${BASE} ${s.wa} ${s.size}`} magnetic={magnetic}>
        <MessageCircle className="size-5" aria-hidden="true" />
        {variant === 'bar' ? 'WhatsApp' : 'Order on WhatsApp'}
      </OrderLink>
      <OrderLink href={INSTAGRAM_URL} className={`${BASE} ${s.ig} ${s.size}`} magnetic={magnetic}>
        <InstagramIcon className="size-5" />
        {variant === 'bar' ? 'Instagram' : 'Order on Instagram'}
      </OrderLink>
    </>
  );
}

export function OrderButtonGroup({
  variant = 'default',
  className = 'mt-8 justify-center',
}: {
  variant?: Variant;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap gap-4 ${className}`}>
      <OrderButtons variant={variant} />
    </div>
  );
}
