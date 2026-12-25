'use client';

import {
  motion,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { ABOUT_TEXT, COOKIES } from '@/libs/constant';

const WORDS = ABOUT_TEXT.split(' ');

function ScrollWord({
  word,
  index,
  progress,
}: {
  word: string;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = index / WORDS.length;
  const opacity = useTransform(progress, [start, start + 1 / WORDS.length], [0.18, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{word}</motion.span>{' '}
    </>
  );
}

export function AboutSection() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const left = COOKIES[2].image;
  const right = COOKIES[0].image;

  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 md:py-32">
      <Image
        src={left.src}
        width={left.width}
        height={left.height}
        alt=""
        sizes="180px"
        className="pointer-events-none absolute top-24 left-[3%] hidden w-[150px] -rotate-12 animate-float motion-reduce:animate-none lg:block xl:w-[180px]"
      />
      <Image
        src={right.src}
        width={right.width}
        height={right.height}
        alt=""
        sizes="180px"
        className="pointer-events-none absolute right-[3%] bottom-24 hidden w-[150px] rotate-12 animate-float [animation-delay:-3s] motion-reduce:animate-none lg:block xl:w-[180px]"
      />
      <Container size="narrow">
        <SectionHeading id="about-title" eyebrow="Our story" title="About us" />
        <p
          ref={ref}
          className="text-center font-display text-[clamp(1.7rem,4.4vw,2.8rem)] leading-[1.3] tracking-[0.02em]"
        >
          {reduceMotion
            ? ABOUT_TEXT
            : WORDS.map((word, i) => (
                <ScrollWord key={i} word={word} index={i} progress={scrollYProgress} />
              ))}
        </p>
      </Container>
    </section>
  );
}
