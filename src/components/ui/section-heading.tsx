import { Reveal } from '@/components/motion/reveal';

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  tone = 'dark',
}: {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
  tone?: 'dark' | 'light';
}) {
  return (
    <Reveal className="mx-auto mb-12 max-w-[640px] text-center">
      <span
        className={`inline-block rounded-full border-2 px-4 py-1 text-sm font-bold tracking-wide uppercase ${
          tone === 'dark' ? 'border-choc/20 bg-white/60 text-teal' : 'border-cream/30 text-pink'
        }`}
      >
        {eyebrow}
      </span>
      <h2 id={id} className="mt-4 mb-0 text-[clamp(2.3rem,6vw,3.6rem)] leading-[1.05]">
        {title}
      </h2>
      {description && <p className="mt-3 text-lg opacity-80">{description}</p>}
    </Reveal>
  );
}
