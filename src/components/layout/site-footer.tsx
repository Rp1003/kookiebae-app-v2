import { MapPin, MessageCircle } from 'lucide-react';
import Image from 'next/image';
import { InstagramIcon } from '@/components/icons/brand-icons';
import { Reveal } from '@/components/motion/reveal';
import { OrderButtonGroup } from '@/components/ui/order-buttons';
import {
  COOKIES,
  COPYRIGHT_YEAR,
  FEATURED_COOKIE,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LOCATION,
  ORDER_NOTICE,
  SITE_NAME,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from '@/libs/constant';

export function SiteFooter() {
  const leftCookie = FEATURED_COOKIE.image;
  const rightCookie = COOKIES[3].image;

  return (
    <footer
      id="contact"
      className="relative isolate -mt-12 overflow-hidden rounded-t-[48px] bg-choc px-5 pt-20 pb-10 text-center text-cream"
    >
      <Image
        src={leftCookie.src}
        width={leftCookie.width}
        height={leftCookie.height}
        alt=""
        sizes="220px"
        className="pointer-events-none absolute -top-6 -left-16 -z-10 w-[220px] animate-float opacity-30 motion-reduce:animate-none max-[700px]:w-[150px]"
      />
      <Image
        src={rightCookie.src}
        width={rightCookie.width}
        height={rightCookie.height}
        alt=""
        sizes="240px"
        className="pointer-events-none absolute -right-16 -bottom-10 -z-10 w-[240px] animate-float opacity-30 [animation-delay:-3s] motion-reduce:animate-none max-[700px]:w-[160px]"
      />

      <Reveal className="mx-auto max-w-[720px]">
        <span className="inline-block rounded-full border-2 border-cream/30 px-4 py-1 text-sm font-bold tracking-wide text-pink uppercase">
          Craving yet?
        </span>
        <h2 className="mt-4 mb-0 text-[clamp(2.6rem,8vw,4.8rem)] leading-[1.02]">
          Order your cookies
        </h2>
        <p className="mt-3 text-lg text-cream/80">{ORDER_NOTICE}</p>
        <OrderButtonGroup variant="footer" />

        <ul className="mt-12 flex flex-col items-center justify-center gap-1 text-cream/90 sm:flex-row sm:gap-8">
          <li className="flex min-h-11 items-center gap-2">
            <MapPin className="size-5 text-pink" aria-hidden="true" />
            {LOCATION}
          </li>
          <li>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-2 underline-offset-4 hover:underline"
            >
              <MessageCircle className="size-5 text-pink" aria-hidden="true" />
              {WHATSAPP_DISPLAY}
            </a>
          </li>
          <li>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-2 underline-offset-4 hover:underline"
            >
              <InstagramIcon className="size-5 text-pink" />
              {INSTAGRAM_HANDLE}
            </a>
          </li>
        </ul>
      </Reveal>

      <p className="mt-14 border-t border-cream/15 pt-6 text-sm text-cream/60">
        © {COPYRIGHT_YEAR} {SITE_NAME}. Baked with love in {LOCATION}.
      </p>
    </footer>
  );
}
