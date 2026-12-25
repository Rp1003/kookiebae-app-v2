import { Clock, EggOff, Heart, Truck, Wallet, Wheat } from 'lucide-react';
import type { Feature } from '@/libs/types';

const ICONS = {
  'egg-off': EggOff,
  wheat: Wheat,
  clock: Clock,
  truck: Truck,
  wallet: Wallet,
  heart: Heart,
} as const;

export function FeatureIcon({ name, className }: { name: Feature['icon']; className?: string }) {
  const Icon = ICONS[name];
  return <Icon className={className} strokeWidth={2} aria-hidden="true" />;
}
