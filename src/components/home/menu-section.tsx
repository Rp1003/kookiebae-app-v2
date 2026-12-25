import { CookieCard } from '@/components/home/cookie-card';
import { FeaturedCookie } from '@/components/home/featured-cookie';
import { RevealGroup, RevealItem } from '@/components/motion/reveal';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { COOKIES, FEATURED_COOKIE } from '@/libs/constant';

export function MenuSection() {
  return (
    <section id="menu" aria-labelledby="menu-title" className="bg-cream py-20 md:py-28">
      <Container size="wide">
        <SectionHeading
          id="menu-title"
          eyebrow="The menu"
          title="Our cookie menu"
          description="Soft, chewy and eggless, every one baked fresh to order."
        />
        <FeaturedCookie cookie={FEATURED_COOKIE} />
        <RevealGroup as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COOKIES.map((cookie, i) => (
            <RevealItem as="li" key={cookie.slug} className="h-full">
              <CookieCard cookie={cookie} index={i} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
