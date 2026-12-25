'use client';

import { motion, type MotionValue, useTransform } from 'framer-motion';
import { BAKE_STEPS } from '@/libs/constant';

const SEGMENT = 1 / BAKE_STEPS.length;

function StepPill({ label, index, progress }: { label: string; index: number; progress: MotionValue<number> }) {
  const fill = useTransform(progress, [index * SEGMENT, (index + 1) * SEGMENT], [0, 1]);
  const opacity = useTransform(progress, [Math.max(0, index * SEGMENT - 0.04), index * SEGMENT], [0.45, 1]);

  return (
    <li className="text-center">
      <motion.span style={{ opacity }} className="text-xs font-bold tracking-wide uppercase sm:text-sm">
        {index + 1}. {label}
      </motion.span>
      <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-choc/15">
        <motion.span style={{ scaleX: fill }} className="block h-full origin-left rounded-full bg-choc" />
      </span>
    </li>
  );
}

function StepCaption({
  title,
  description,
  index,
  progress,
}: {
  title: string;
  description: string;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = index * SEGMENT;
  const end = start + SEGMENT;
  const last = index === BAKE_STEPS.length - 1;
  const input = index === 0 ? [0, end - 0.04, end] : last ? [start, start + 0.04, 1] : [start, start + 0.04, end - 0.04, end];
  const output = index === 0 ? [1, 1, 0] : last ? [0, 1, 1] : [0, 1, 1, 0];
  const opacity = useTransform(progress, input, output);
  const y = useTransform(opacity, [0, 1], [10, 0]);

  return (
    <motion.li style={{ opacity, y }} className="absolute inset-x-0 top-0 text-center">
      <span className="font-display text-xl">{title}</span>
      <span className="block text-sm opacity-80">{description}</span>
    </motion.li>
  );
}

/** Step tracker under the bake scene: 4 filling bars + the current step's caption. */
export function BakeProgress({
  progress,
  toppingsText,
  className = '',
}: {
  progress: MotionValue<number>;
  toppingsText?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <ol className="grid grid-cols-4 gap-2" aria-label="How your cookie is made">
        {BAKE_STEPS.map((step, i) => (
          <StepPill key={step.label} label={step.label} index={i} progress={progress} />
        ))}
      </ol>
      <ol className="relative mt-3 h-14" aria-hidden="true">
        {BAKE_STEPS.map((step, i) => (
          <StepCaption
            key={step.label}
            title={step.title}
            description={i === 1 && toppingsText ? toppingsText : step.description}
            index={i}
            progress={progress}
          />
        ))}
      </ol>
    </div>
  );
}

function StepRow({
  step,
  index,
  progress,
  description,
}: {
  step: (typeof BAKE_STEPS)[number];
  index: number;
  progress: MotionValue<number>;
  description: string;
}) {
  const start = index * SEGMENT;
  // Steps light up as you reach them and stay lit once done.
  const opacity = useTransform(progress, [Math.max(0, start - 0.04), start], [0.35, 1]);
  const x = useTransform(progress, [Math.max(0, start - 0.04), start], [-8, 0]);
  const fill = useTransform(progress, [start, start + SEGMENT], [0, 1]);

  return (
    <motion.li style={{ opacity, x }} className="relative flex gap-4">
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-choc font-display text-2xl text-cream shadow-[0_6px_0_rgb(110_55_42/0.25)]">
        {index + 1}
      </span>
      <div className="flex-1 pt-1">
        <h3 className="text-2xl">{step.title}</h3>
        <p className="mt-1">{description}</p>
        <span className="mt-3 block h-1.5 overflow-hidden rounded-full bg-choc/15">
          <motion.span style={{ scaleX: fill }} className="block h-full origin-left rounded-full bg-choc" />
        </span>
      </div>
    </motion.li>
  );
}

/** Desktop step list beside the bake scene. */
export function BakeStepList({
  progress,
  toppingsText,
  className = '',
}: {
  progress: MotionValue<number>;
  toppingsText?: string;
  className?: string;
}) {
  return (
    <ol className={`flex flex-col gap-6 ${className}`}>
      {BAKE_STEPS.map((step, i) => (
        <StepRow
          key={step.label}
          step={step}
          index={i}
          progress={progress}
          description={i === 1 && toppingsText ? toppingsText : step.description}
        />
      ))}
    </ol>
  );
}
