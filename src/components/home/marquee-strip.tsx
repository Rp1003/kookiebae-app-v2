import { Marquee } from '@/components/motion/marquee';
import { MARQUEE_ITEMS } from '@/libs/constant';

/** Two crossed, tilted ticker bands between the hero and the menu. */
export function MarqueeStrip() {
  return (
    <div className="relative overflow-hidden py-10" role="presentation">
      <div className="-mx-[5%] w-[110%] -rotate-2 bg-choc py-4 font-display text-[clamp(1.4rem,3.5vw,2.2rem)] text-cream shadow-lg">
        <Marquee items={MARQUEE_ITEMS} />
      </div>
      <div className="absolute inset-x-0 top-1/2 -z-10 -mx-[5%] w-[110%] -translate-y-1/2 rotate-2 bg-pink py-4 font-display text-[clamp(1.4rem,3.5vw,2.2rem)] text-choc">
        <Marquee items={MARQUEE_ITEMS} className="[&>ul]:[animation-direction:reverse]" />
      </div>
    </div>
  );
}
