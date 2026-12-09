import { CouponDefinition, Locale } from '../types';

export const AVAILABLE_COUPONS: CouponDefinition[] = [
  {
    code: 'SHAPPINGO10',
    type: 'percent',
    value: 10,
    minSubtotalUsd: 0,
    description: {
      'zh-TW': '全館商品不限金額享 9 折優惠 (10% OFF)',
      'en-US': '10% off sitewide with no minimum spend',
    },
  },
  {
    code: 'VIP20',
    type: 'percent',
    value: 20,
    minSubtotalUsd: 100,
    description: {
      'zh-TW': '滿 NT$3,200 ($100) 享 8 折 VIP 折扣 (20% OFF)',
      'en-US': '20% off orders over $100 (NT$3,200)',
    },
  },
  {
    code: 'FREESHIP',
    type: 'shipping',
    value: 100,
    minSubtotalUsd: 0,
    description: {
      'zh-TW': '不限金額與會員等級即享免運費',
      'en-US': 'Free standard shipping on any order',
    },
  },
];

export interface CouponValidationResult {
  valid: boolean;
  coupon?: CouponDefinition;
  discountUsd: number;
  freeShipping: boolean;
  errorMessage?: string;
}

export function evaluateCoupon(
  rawCode: string,
  subtotalUsd: number,
  locale: Locale
): CouponValidationResult {
  const normalized = rawCode.trim().toUpperCase();
  if (!normalized) {
    return {
      valid: false,
      discountUsd: 0,
      freeShipping: false,
      errorMessage:
        locale === 'zh-TW' ? '請輸入優惠碼' : 'Please enter a promo code.',
    };
  }

  const found = AVAILABLE_COUPONS.find((c) => c.code === normalized);
  if (!found) {
    return {
      valid: false,
      discountUsd: 0,
      freeShipping: false,
      errorMessage:
        locale === 'zh-TW'
          ? '無效的優惠碼（可試試 SHAPPINGO10、VIP20 或 FREESHIP）'
          : 'Invalid promo code (try SHAPPINGO10, VIP20, or FREESHIP).',
    };
  }

  if (subtotalUsd < found.minSubtotalUsd) {
    return {
      valid: false,
      discountUsd: 0,
      freeShipping: false,
      errorMessage:
        locale === 'zh-TW'
          ? `此優惠碼需消費滿 $${found.minSubtotalUsd} (約 NT$${found.minSubtotalUsd * 32}) 才可使用`
          : `Requires a minimum subtotal of $${found.minSubtotalUsd}.`,
    };
  }

  if (found.type === 'percent') {
    return {
      valid: true,
      coupon: found,
      discountUsd: Number(((subtotalUsd * found.value) / 100).toFixed(2)),
      freeShipping: false,
    };
  }

  return {
    valid: true,
    coupon: found,
    discountUsd: 0,
    freeShipping: true,
  };
}
