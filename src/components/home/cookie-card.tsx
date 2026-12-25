import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { TiltCard } from '@/components/motion/tilt-card';
import { formatPrice, whatsappOrderUrl } from '@/libs/helper';
import type { Cookie } from '@/libs/types';

const CARD_COLOURS = ['bg-mint', 'bg-butter', 'bg-pink', 'bg-white'] as const;

export function CookieCard({ cookie, index }: { cookie: Cookie; index: number }) {
  return (
    <TiltCard
      className={`flex h-full flex-col rounded-[32px] p-6 pt-4 text-center shadow-[0_14px_0_rgb(110_55_42/0.08)] ${CARD_COLOURS[index % CARD_COLOURS.length]}`}
    >
      <div className="[transform:translateZ(60px)]">
        <Image
          src={cookie.image.src}
          width={cookie.image.width}
          height={cookie.image.height}
          alt={`${cookie.name} cookie`}
          sizes="(max-width: 640px) 70vw, (max-width: 1024px) 40vw, 240px"
          className="mx-auto h-auto w-[82%] drop-shadow-[0_20px_18px_rgb(110_55_42/0.3)] transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-[24deg] motion-reduce:transition-none"
        />
      </div>
      <h3 className="mt-3 [transform:translateZ(40px)]">{cookie.name}</h3>
      <p className="mt-2 flex-1 text-[0.95rem]">{cookie.description}</p>
      <div className="mt-5 flex items-center justify-between gap-3 [transform:translateZ(30px)]">
        <b className="rounded-full bg-white/80 px-4 py-1 leading-tight">{formatPrice(cookie.price)}</b>
        <a
          href={whatsappOrderUrl(cookie.name)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Order ${cookie.name} on WhatsApp`}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-choc px-4 py-2 font-bold text-cream no-underline transition-transform hover:-translate-y-0.5"
        >
          Order
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </TiltCard>
  );
}
