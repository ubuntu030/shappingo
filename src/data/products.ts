import { Product } from '../types';
import { ELECTRONICS_PRODUCTS } from './products/electronics';
import { HOME_PRODUCTS } from './products/home';
import { FASHION_PRODUCTS } from './products/fashion';
import { SPORTS_PRODUCTS } from './products/sports';
import { BOOKS_PRODUCTS } from './products/books';
import { BEAUTY_PRODUCTS } from './products/beauty';

export const PRODUCTS: Product[] = [
  ...ELECTRONICS_PRODUCTS,
  ...HOME_PRODUCTS,
  ...FASHION_PRODUCTS,
  ...SPORTS_PRODUCTS,
  ...BOOKS_PRODUCTS,
  ...BEAUTY_PRODUCTS,
];

export const PRODUCT_MAP: Record<string, Product> = Object.fromEntries(
  PRODUCTS.map((p) => [p.id, p])
);

export function getEffectivePriceUsd(product: Product, optionId?: string): number {
  const opt = product.options?.find((o) => o.id === optionId);
  return Number((product.priceUsd + (opt?.priceDeltaUsd ?? 0)).toFixed(2));
}
