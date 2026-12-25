import { AboutSection } from '@/components/home/about-section';
import { BakeStorySection } from '@/components/home/bake-story-section';
import { FaqSection } from '@/components/home/faq-section';
import { FeaturesSection } from '@/components/home/features-section';
import { HeroSection } from '@/components/home/hero-section';
import { HowToOrderSection } from '@/components/home/how-to-order-section';
import { MarqueeStrip } from '@/components/home/marquee-strip';
import { MenuSection } from '@/components/home/menu-section';
import { BackToTop } from '@/components/layout/back-to-top';
import { MobileOrderBar } from '@/components/layout/mobile-order-bar';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteNav } from '@/components/layout/site-nav';

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <HeroSection />
        <MarqueeStrip />
        <BakeStorySection />
        <MenuSection />
        <FeaturesSection />
        <HowToOrderSection />
        <AboutSection />
        <FaqSection />
      </main>
      <SiteFooter />
      <MobileOrderBar />
      <BackToTop />
    </>
  );
}
