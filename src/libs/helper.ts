import { WHATSAPP_URL } from '@/libs/constant';

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export const formatPrice = (amount: number): string => inrFormatter.format(amount);

/** WhatsApp deep link with a pre-filled order message. */
export const whatsappOrderUrl = (cookieName?: string): string => {
  const text = cookieName
    ? `Hi Kookiebae! I'd like to order the ${cookieName} cookies.`
    : "Hi Kookiebae! I'd like to place an order.";
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
};

export const lowestPrice = (prices: number[]): number => Math.min(...prices);
