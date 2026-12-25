'use client';

import { motion } from 'framer-motion';
import { OrderButtons } from '@/components/ui/order-buttons';
import { SPRING_SOFT } from '@/libs/motion';

/** Sticky order bar on phones. Always visible, as the hero hides its buttons on mobile. */
export function MobileOrderBar() {
  return (
    <motion.div
      initial={{ y: '110%' }}
      animate={{ y: 0 }}
      transition={{ ...SPRING_SOFT, delay: 0.8 }}
      className="fixed inset-x-0 bottom-0 z-30 hidden gap-2.5 rounded-t-3xl bg-cream/95 px-3 pt-3 pb-[calc(12px+env(safe-area-inset-bottom,0px))] shadow-[0_-6px_24px_rgb(110_55_42/0.16)] backdrop-blur-md max-[700px]:flex"
    >
      <OrderButtons variant="bar" />
    </motion.div>
  );
}
