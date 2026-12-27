import Image from 'next/image';
import { FeatureIcon } from '@/components/icons/feature-icon';
import { RevealGroup, RevealItem } from '@/components/motion/reveal';
import { TiltCard } from '@/components/motion/tilt-card';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { COOKIES, FEATURES } from '@/libs/constant';

// Bento layout: the first and last tiles are wide on desktop.
const TILES = [
  { span: 'lg:col-span-2', tile: 'bg-choc text-cream' },
  { span: '', tile: 'bg-white/80' },
  { span: '', tile: 'bg-butter' },
  { span: '', tile: 'border-2 border-choc/10 bg-mint' },
  { span: '', tile: 'bg-white/80' },
  { span: 'lg:col-span-2', tile: 'bg-pink' },
];

export function FeaturesSection() {
  const accent = COOKIES[1].image;

  return (
    <section id="why" aria-labelledby="why-title" className="py-20 md:py-28">
      <Container size="wide">
        <SectionHeading
          id="why-title"
          eyebrow="Why Kookiebae"
          title="Small batch, big love"
          description="Everything we bake follows a few simple promises."
        />
        <RevealGroup as="ul" className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <RevealItem as="li" key={feature.title} className={`h-full ${TILES[i].span}`}>
              <TiltCard max={7} className={`relative h-full rounded-[32px] p-7 ${TILES[i].tile}`}>
                <span
                  className={`grid size-14 place-items-center rounded-2xl [transform:translateZ(40px)] ${
                    i === 0 ? 'bg-pink text-choc' : 'bg-choc text-cream'
                  }`}
                >
                  <FeatureIcon name={feature.icon} className="size-7" />
                </span>
                <h3 className="mt-5 [transform:translateZ(30px)]">{feature.title}</h3>
                <p className={`mt-2 max-w-[38ch] ${i === 0 ? 'text-cream/85' : ''}`}>
                  {feature.description}
                </p>
                {i === 0 && (
                  <Image
                    src={accent.src}
                    width={accent.width}
                    height={accent.height}
                    alt=""
                    sizes="160px"
                    className="pointer-events-none absolute -top-8 -right-3 w-[110px] animate-float drop-shadow-[0_20px_20px_rgb(0_0_0/0.35)] motion-reduce:animate-none sm:w-[130px] lg:top-auto lg:-right-4 lg:-bottom-6 lg:w-[160px] [transform:translateZ(70px)]"
                  />
                )}
              </TiltCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
