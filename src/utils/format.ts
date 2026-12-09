import { BilingualText, Currency, Locale } from '../types';

export const USD_TO_TWD_RATE = 32;
export const FREE_SHIPPING_THRESHOLD_USD = 49;

export function pickText(text: BilingualText, locale: Locale): string {
  return text[locale] || text['zh-TW'];
}

export function convertPrice(priceUsd: number, currency: Currency): number {
  if (currency === 'TWD') {
    return Math.round(priceUsd * USD_TO_TWD_RATE);
  }
  return Number(priceUsd.toFixed(2));
}

export function formatPrice(priceUsd: number, currency: Currency, locale: Locale): string {
  const value = convertPrice(priceUsd, currency);
  if (currency === 'TWD') {
    return `NT$ ${new Intl.NumberFormat('zh-TW', { maximumFractionDigits: 0 }).format(value)}`;
  }
  return new Intl.NumberFormat(locale === 'zh-TW' ? 'en-US' : 'en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function calcDiscountPercent(priceUsd: number, originalPriceUsd?: number): number {
  if (!originalPriceUsd || originalPriceUsd <= priceUsd) return 0;
  return Math.round(((originalPriceUsd - priceUsd) / originalPriceUsd) * 100);
}

export function getEstimatedDeliveryDate(
  daysOffset: number,
  locale: Locale
): string {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  return new Intl.DateTimeFormat(locale === 'zh-TW' ? 'zh-TW' : 'en-US', {
    month: 'short',
    day: 'numeric',
    weekday: 'short',
  }).format(date);
}

export function formatCountdown(totalSeconds: number): {
  hours: string;
  minutes: string;
  seconds: string;
} {
  const safe = Math.max(0, totalSeconds);
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  return {
    hours: String(h).padStart(2, '0'),
    minutes: String(m).padStart(2, '0'),
    seconds: String(s).padStart(2, '0'),
  };
}
