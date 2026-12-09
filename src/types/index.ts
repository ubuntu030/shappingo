export type Locale = 'zh-TW' | 'en-US';
export type Currency = 'TWD' | 'USD';

export interface BilingualText {
  'zh-TW': string;
  'en-US': string;
}

export type CategoryId =
  | 'electronics'
  | 'home'
  | 'fashion'
  | 'sports'
  | 'books'
  | 'beauty';

export interface Category {
  id: CategoryId;
  name: BilingualText;
  shortName: BilingualText;
  description: BilingualText;
  coverImage: string;
  quadTitle: BilingualText;
  accentColor: string;
}

export interface ColorVariant {
  id: string;
  label: BilingualText;
  hex: string;
}

export interface OptionVariant {
  id: string;
  label: BilingualText;
  priceDeltaUsd: number;
}

export interface ProductSpec {
  key: BilingualText;
  value: BilingualText;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  title: BilingualText;
  body: BilingualText;
  date: string;
  verifiedPurchase: boolean;
  helpfulCount: number;
  variantLabel?: string;
}

export interface Product {
  id: string;
  sku: string;
  categoryId: CategoryId;
  brand: string;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  highlights: {
    'zh-TW': string[];
    'en-US': string[];
  };
  specs: ProductSpec[];
  priceUsd: number;
  originalPriceUsd?: number;
  images: string[];
  colors?: ColorVariant[];
  optionLabel?: BilingualText;
  options?: OptionVariant[];
  rating: number;
  reviewCount: number;
  ratingBreakdown: Record<1 | 2 | 3 | 4 | 5, number>;
  inStock: number;
  isPrime: boolean;
  isBestSeller?: boolean;
  isChoice?: boolean;
  lightningDeal?: {
    claimedPercent: number;
    endsInMinutes: number;
  };
  reviews: ProductReview[];
}

export interface CartItem {
  key: string;
  productId: string;
  colorId?: string;
  optionId?: string;
  quantity: number;
  selected: boolean;
  addedAt: number;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  city: string;
  district: string;
  street: string;
  postalCode: string;
  country: string;
  isDefault?: boolean;
}

export type DeliverySpeed = 'prime_express' | 'standard' | 'scheduled';
export type PaymentMethod = 'credit_card' | 'mobile_pay' | 'cod';

export interface OrderItemSnapshot {
  productId: string;
  title: BilingualText;
  image: string;
  variantText: string;
  quantity: number;
  unitPriceUsd: number;
}

export type OrderStatus = 'placed' | 'packed' | 'in_transit' | 'delivered';

export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatus;
  items: OrderItemSnapshot[];
  subtotalUsd: number;
  discountUsd: number;
  shippingUsd: number;
  totalUsd: number;
  couponCode?: string;
  shippingAddress: Address;
  deliverySpeed: DeliverySpeed;
  paymentMethod: PaymentMethod;
  estimatedDelivery: string;
}

export interface CouponDefinition {
  code: string;
  type: 'percent' | 'shipping';
  value: number;
  minSubtotalUsd: number;
  description: BilingualText;
}

export interface UserProfile {
  isLoggedIn: boolean;
  isPrimeMember: boolean;
  name: string;
  email: string;
  avatarInitials: string;
}

export interface ToastItem {
  id: string;
  type: 'success' | 'info' | 'warning';
  message: string;
}
