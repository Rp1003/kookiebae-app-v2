'use client';

import { motion } from 'framer-motion';
import { RevealGroup, RevealItem } from '@/components/motion/reveal';
import { Container } from '@/components/ui/container';
import { OrderButtonGroup } from '@/components/ui/order-buttons';
import { SectionHeading } from '@/components/ui/section-heading';
import { ORDER_STEPS } from '@/libs/constant';
import { EASE_OUT, SPRING_SNAPPY } from '@/libs/motion';

export function HowToOrderSection() {
  return (
    <section
      id="order"
      aria-labelledby="order-title"
      className="mx-3 rounded-[48px] bg-butter py-20 md:py-28"
    >
      <Container size="wide">
        <SectionHeading
          id="order-title"
          eyebrow="How to order"
          title="Three steps to happy"
          description="No app, no account. Just a quick message."
        />

        <div className="relative">
          {/* Connector line that draws itself across the steps */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-20% 0px' }}
            transition={{ duration: 1.2, ease: EASE_OUT }}
            className="absolute top-11 right-[16%] left-[16%] hidden h-0 origin-left border-t-4 border-dashed border-choc/30 md:block"
          />
          <RevealGroup as="ol" stagger={0.15} className="relative grid gap-10 md:grid-cols-3 md:gap-6">
            {ORDER_STEPS.map((step, i) => (
              <RevealItem as="li" key={step.title} className="flex flex-col items-center text-center">
                <motion.span
                  whileHover={{ rotate: -10, scale: 1.08 }}
                  transition={SPRING_SNAPPY}
                  className="relative z-10 grid size-[88px] place-items-center rounded-full border-4 border-butter bg-choc font-display text-4xl text-cream shadow-[0_8px_0_rgb(110_55_42/0.25)]"
                >
                  {i + 1}
                </motion.span>
                <div className="-mt-6 w-full flex-1 rounded-[32px] bg-white/80 px-6 pt-10 pb-8">
                  <h3>{step.title}</h3>
                  <p className="mt-2">{step.description}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <OrderButtonGroup className="mt-12 justify-center" />
      </Container>
    </section>
  );
}
