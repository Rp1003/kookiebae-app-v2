export interface ImageAsset {
  src: string;
  width: number;
  height: number;
}

export interface Cookie {
  slug: string;
  name: string;
  description: string;
  price: number;
  image: ImageAsset;
  tag?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: 'egg-off' | 'wheat' | 'clock' | 'truck' | 'wallet' | 'heart';
}

export interface OrderStep {
  title: string;
  description: string;
}

export interface BakeStep {
  label: string;
  title: string;
  description: string;
}
