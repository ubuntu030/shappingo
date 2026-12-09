import { Address, Order } from '../types';

export const DEMO_ADDRESSES: Address[] = [
  {
    id: 'addr-tw-1',
    fullName: 'Alex Chen (陳亞歷)',
    phone: '+886 912-345-678',
    city: '台北市',
    district: '信義區',
    street: '松仁路 100 號 18 樓',
    postalCode: '110',
    country: '台灣 Taiwan',
    isDefault: true,
  },
  {
    id: 'addr-us-1',
    fullName: 'Alex Chen',
    phone: '+1 (206) 555-0194',
    city: 'Seattle',
    district: 'WA',
    street: '410 Terry Ave N, Suite 300',
    postalCode: '98109',
    country: 'United States',
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'SHP-2026-849201',
    createdAt: '2026-12-06T09:15:00Z',
    status: 'in_transit',
    items: [
      {
        productId: 'elec-01',
        title: {
          'zh-TW': 'AuraSound Studio Pro 主動降噪無線耳罩耳機 (空間音訊旗艦版)',
          'en-US': 'AuraSound Studio Pro ANC Wireless Over-Ear Headphones with Spatial Audio',
        },
        image:
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
        variantText: '午夜曜岩黑 · 標準單機組',
        quantity: 1,
        unitPriceUsd: 249.99,
      },
      {
        productId: 'home-03',
        title: {
          'zh-TW': 'NordicLight 非對稱螢幕掛燈 + 無線桌邊調光旋鈕',
          'en-US': 'NordicLight Asymmetric Monitor Light Bar with Wireless Puck Controller',
        },
        image:
          'https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=800&q=80',
        variantText: '太空深灰',
        quantity: 1,
        unitPriceUsd: 69.0,
      },
    ],
    subtotalUsd: 318.99,
    discountUsd: 31.9,
    shippingUsd: 0,
    totalUsd: 287.09,
    couponCode: 'SHAPPINGO10',
    shippingAddress: DEMO_ADDRESSES[0],
    deliverySpeed: 'prime_express',
    paymentMethod: 'credit_card',
    estimatedDelivery: '2026-12-10',
  },
  {
    id: 'SHP-2026-731045',
    createdAt: '2026-11-19T14:40:00Z',
    status: 'delivered',
    items: [
      {
        productId: 'book-01',
        title: {
          'zh-TW': '設計系統實戰聖經：從 Design Token 到企業級跨平台組件庫',
          'en-US': 'Designing Systems at Scale: From Design Tokens to Enterprise Component Libraries',
        },
        image:
          'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
        variantText: '精裝典藏實體書',
        quantity: 1,
        unitPriceUsd: 42.0,
      },
    ],
    subtotalUsd: 42.0,
    discountUsd: 0,
    shippingUsd: 0,
    totalUsd: 42.0,
    shippingAddress: DEMO_ADDRESSES[0],
    deliverySpeed: 'prime_express',
    paymentMethod: 'mobile_pay',
    estimatedDelivery: '2026-11-21',
  },
];
