import type { Metadata, Viewport } from 'next';
import { Chewy, DM_Sans } from 'next/font/google';
import './globals.css';
import { MotionProvider } from '@/components/providers/motion-provider';
import { SITE_DESCRIPTION, SITE_TITLE } from '@/libs/constant';

const chewy = Chewy({
  variable: '--font-chewy',
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
});

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${chewy.variable} ${dmSans.variable} antialiased`}>
      <body suppressHydrationWarning className="bg-mint font-sans text-base leading-[1.6] text-choc overflow-x-clip max-[700px]:pb-[76px]">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-choc px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
