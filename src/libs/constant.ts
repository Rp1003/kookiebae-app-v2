import type { BakeStep, Cookie, FaqItem, Feature, ImageAsset, NavLink, OrderStep } from '@/libs/types';

// ─── Brand & contact ───────────────────────────────────────────────────────
export const SITE_NAME = 'Kookiebae';
export const SITE_TITLE = 'Kookiebae | Eggless cookies in Ahmedabad';
export const SITE_DESCRIPTION =
  'Kookiebae is a home bakery in Ahmedabad making soft, chewy, eggless, whole-wheat cookies. Browse our flavours and order on WhatsApp or Instagram.';

export const LOCATION = 'Ahmedabad, Gujarat';
export const WHATSAPP_DISPLAY = '+91 92741 42190';
export const WHATSAPP_URL = 'https://wa.me/919274142190';
export const INSTAGRAM_HANDLE = '@kookiebae.in';
export const INSTAGRAM_URL = 'https://instagram.com/kookiebae.in';
export const ORDER_NOTICE = 'Please order 24 hours in advance.';

// ─── Navigation ────────────────────────────────────────────────────────────
export const NAV_LINKS: NavLink[] = [
  { label: "How it's made", href: '#made' },
  { label: 'Menu', href: '#menu' },
  { label: 'How to order', href: '#order' },
  { label: 'About', href: '#about' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

// ─── Images (dimensions are the intrinsic size of each file) ──────────────
export const LOGO: ImageAsset = { src: '/images/kookiebae-logo.svg', width: 813, height: 173 };

// ─── Menu ──────────────────────────────────────────────────────────────────
export const FEATURED_COOKIE: Cookie = {
  slug: 'nutella-strawberry',
  name: 'Nutella Strawberry',
  tag: 'Winter Special',
  description:
    'A rich chocolate cookie with a gooey strawberry-filled centre and Nutella on top.',
  price: 160,
  image: { src: '/images/nutella-strawberry.webp', width: 451, height: 452 },
};

export const COOKIES: Cookie[] = [
  {
    slug: 'nutella-drizzle',
    name: 'Nutella Drizzle',
    description: 'A soft, chewy cookie finished with a delicious Nutella drizzle.',
    price: 100,
    image: { src: '/images/nutella-drizzle.webp', width: 406, height: 414 },
  },
  {
    slug: 'nutella-stuffed',
    name: 'Nutella Stuffed',
    description: 'A soft, chewy cookie filled with a rich, gooey Nutella centre.',
    price: 120,
    image: { src: '/images/nutella-stuffed.webp', width: 420, height: 418 },
  },
  {
    slug: 'red-velvet-crush',
    name: 'Red Velvet Crush',
    description:
      'A red velvet cookie with white chocolate, Oreo and a creamy cheesecake-style centre.',
    price: 150,
    image: { src: '/images/red-velvet-crush.webp', width: 464, height: 443 },
  },
  {
    slug: 'biscoff-bliss',
    name: 'Biscoff Bliss',
    description:
      'A delicious combination of Biscoff biscuits, Biscoff spread and white chocolate.',
    price: 170,
    image: { src: '/images/biscoff-bliss.webp', width: 423, height: 425 },
  },
];

// ─── FAQs ──────────────────────────────────────────────────────────────────
export const FAQS: FaqItem[] = [
  {
    question: 'Are your cookies eggless?',
    answer: 'Yes. Our cookies are eggless and made with whole wheat.',
  },
  {
    question: 'How do I order?',
    answer: `Message us on WhatsApp at ${WHATSAPP_DISPLAY} or DM ${INSTAGRAM_HANDLE} on Instagram.`,
  },
  { question: 'How early should I order?', answer: ORDER_NOTICE },
  { question: 'Where are you based?', answer: 'We’re a home bakery in Ahmedabad, Gujarat.' },
  {
    question: 'Do you deliver, or is it pickup?',
    answer:
      'Free pickup is available, or we offer delivery across Ahmedabad (delivery charges apply).',
  },
  { question: 'How can I pay?', answer: 'You can pay via UPI or cash.' },
  {
    question: 'What allergens do the cookies contain?',
    answer:
      'Our cookies may contain wheat (gluten), milk, soy and nuts, depending on the flavour. Please contact us to confirm the allergens in your chosen cookie.',
  },
  {
    question: 'How should I store them?',
    answer:
      'Store your cookies in an airtight container in a cool, dry place, away from direct sunlight. Refrigerate cream-filled cookies.',
  },
];

// ─── Marquee ───────────────────────────────────────────────────────────────
export const MARQUEE_ITEMS = [
  'Eggless',
  'Whole wheat',
  'Soft & chewy',
  'Baked to order',
  'Made in Ahmedabad',
  'Two friends, one oven',
];

// ─── Why Kookiebae ─────────────────────────────────────────────────────────
export const FEATURES: Feature[] = [
  {
    icon: 'egg-off',
    title: '100% eggless',
    description: 'Every cookie is eggless, so everyone at the table can have one.',
  },
  {
    icon: 'wheat',
    title: 'Whole wheat',
    description: 'Made with whole wheat for a soft, chewy bite that still feels good.',
  },
  {
    icon: 'clock',
    title: 'Baked to order',
    description: 'Order 24 hours ahead and we bake your box fresh.',
  },
  {
    icon: 'truck',
    title: 'Pickup or delivery',
    description: 'Free pickup, or delivery across Ahmedabad (charges apply).',
  },
  {
    icon: 'wallet',
    title: 'UPI or cash',
    description: 'Pay the way that suits you, with UPI or cash.',
  },
  {
    icon: 'heart',
    title: 'Made by friends',
    description: 'A home bakery started by two friends with a love for cookies.',
  },
];

// ─── How to order ──────────────────────────────────────────────────────────
export const ORDER_STEPS: OrderStep[] = [
  {
    title: 'Pick your flavours',
    description: 'Browse the menu and choose your favourites, from Nutella to Biscoff.',
  },
  {
    title: 'Message us',
    description: `WhatsApp us at ${WHATSAPP_DISPLAY} or DM ${INSTAGRAM_HANDLE}, 24 hours ahead.`,
  },
  {
    title: 'Pickup or delivery',
    description: 'Collect for free or get them delivered across Ahmedabad. Pay by UPI or cash.',
  },
];

export const ABOUT_TEXT =
  'Kookiebae is a home bakery based in Ahmedabad, Gujarat, started by two friends with a love for cookies. We make soft, chewy, eggless, whole-wheat cookies in delicious flavours.';

export const COPYRIGHT_YEAR = 2026;

// ─── Hero: scroll-driven "how it's made" story ─────────────────────────────
export const BAKE_STEPS: BakeStep[] = [
  {
    label: 'Mix',
    title: 'Mix the dough',
    description: 'Whole wheat, no eggs, mixed soft and chewy.',
  },
  {
    label: 'Top',
    title: 'Add the toppings',
    description: 'Chocolate chunks, Biscoff biscuits, crunchy nuts and a swirl of Nutella go in.',
  },
  {
    label: 'Bake',
    title: 'Bake it fresh',
    description: 'Every order goes into the oven only after you place it.',
  },
  {
    label: 'Ready',
    title: 'Fresh & ready',
    description: 'Pick it up for free or get it delivered across Ahmedabad.',
  },
];

// ─── Hero flavour spotlight ────────────────────────────────────────────────
// Glow colour shown behind each flavour in the header.
export const FLAVOUR_ACCENTS: Record<string, string> = {
  'nutella-strawberry': '#ffc9d3',
  'nutella-drizzle': '#ffe2b8',
  'nutella-stuffed': '#c8ecea',
  'red-velvet-crush': '#ffb8c2',
  'biscoff-bliss': '#f4d3a1',
};
