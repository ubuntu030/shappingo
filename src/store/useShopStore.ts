import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  Address,
  CartItem,
  Currency,
  DeliverySpeed,
  Locale,
  Order,
  PaymentMethod,
  ProductReview,
  ToastItem,
  UserProfile,
} from '../types';
import { PRODUCT_MAP, getEffectivePriceUsd } from '../data/products';
import { INITIAL_ORDERS } from '../data/initialOrders';
import { evaluateCoupon } from '../utils/coupons';
import { FREE_SHIPPING_THRESHOLD_USD, getEstimatedDeliveryDate, pickText } from '../utils/format';

export const DELIVERY_LOCATIONS = [
  { id: 'taipei', label: { 'zh-TW': '台北市 110', 'en-US': 'Taipei, TW 110' } },
  { id: 'taichung', label: { 'zh-TW': '台中市 407', 'en-US': 'Taichung, TW 407' } },
  { id: 'kaohsiung', label: { 'zh-TW': '高雄市 800', 'en-US': 'Kaohsiung, TW 800' } },
  { id: 'seattle', label: { 'zh-TW': 'Seattle, WA 98101', 'en-US': 'Seattle, WA 98101' } },
  { id: 'newyork', label: { 'zh-TW': 'New York, NY 10001', 'en-US': 'New York, NY 10001' } },
  { id: 'tokyo', label: { 'zh-TW': '東京都澀谷區 150', 'en-US': 'Tokyo, JP 150' } },
];

export const DEMO_PRIME_USER: UserProfile = {
  isLoggedIn: true,
  isPrimeMember: true,
  name: 'Alex Chen',
  email: 'alex.chen@shappingo.demo',
  avatarInitials: 'AC',
};

const GUEST_USER: UserProfile = {
  isLoggedIn: false,
  isPrimeMember: false,
  name: '',
  email: '',
  avatarInitials: 'G',
};

export const INITIAL_ADDRESSES: Address[] = [
  {
    id: 'addr-tw',
    fullName: 'Alex Chen (陳亞歷)',
    phone: '0912-345-678',
    city: '台北市',
    district: '信義區',
    street: '松仁路 100 號 18 樓',
    postalCode: '110',
    country: 'Taiwan',
    isDefault: true,
  },
  {
    id: 'addr-us',
    fullName: 'Alex Chen',
    phone: '+1 (206) 555-0194',
    city: 'Seattle',
    district: 'WA',
    street: '410 Terry Ave N, Suite 320',
    postalCode: '98109',
    country: 'United States',
    isDefault: false,
  },
];

export function makeCartKey(productId: string, colorId?: string, optionId?: string): string {
  return `${productId}__${colorId ?? ''}__${optionId ?? ''}`;
}

const INITIAL_CART: CartItem[] = [
  {
    key: makeCartKey('elec-02', 'obsidian', 'linear'),
    productId: 'elec-02',
    colorId: 'obsidian',
    optionId: 'linear',
    quantity: 1,
    selected: true,
    addedAt: Date.now() - 1000 * 60 * 15,
  },
];

interface ShopState {
  locale: Locale;
  currency: Currency;
  deliveryLocationId: string;
  user: UserProfile;
  addresses: Address[];
  cart: CartItem[];
  savedForLater: CartItem[];
  wishlist: string[];
  recentlyViewed: string[];
  searchHistory: string[];
  orders: Order[];
  customReviews: Record<string, ProductReview[]>;
  appliedCouponCode: string | null;

  // Transient UI state (excluded from localStorage persist)
  toasts: ToastItem[];
  isDrawerOpen: boolean;
  isAuthModalOpen: boolean;
  isLocationModalOpen: boolean;

  setLocale: (locale: Locale) => void;
  setCurrency: (currency: Currency) => void;
  toggleLocaleAndCurrency: () => void;
  setDeliveryLocation: (locationId: string) => void;

  setDrawerOpen: (open: boolean) => void;
  setAuthModalOpen: (open: boolean) => void;
  setLocationModalOpen: (open: boolean) => void;

  signInDemoPrime: () => void;
  signInCustom: (name: string, email: string) => void;
  signOut: () => void;

  addToCart: (params: {
    productId: string;
    colorId?: string;
    optionId?: string;
    quantity?: number;
    silent?: boolean;
  }) => void;
  updateCartQuantity: (key: string, quantity: number) => void;
  toggleCartSelection: (key: string) => void;
  setAllCartSelected: (selected: boolean) => void;
  removeFromCart: (key: string) => void;
  saveItemForLater: (key: string) => void;
  moveSavedToCart: (key: string) => void;
  removeSavedItem: (key: string) => void;

  toggleWishlist: (productId: string) => void;
  recordRecentlyViewed: (productId: string) => void;
  addSearchHistory: (term: string) => void;
  clearSearchHistory: () => void;

  applyCoupon: (code: string) => { ok: boolean; message: string };
  clearCoupon: () => void;

  addAddress: (address: Omit<Address, 'id'>) => Address;
  placeOrder: (params: {
    address: Address;
    deliverySpeed: DeliverySpeed;
    paymentMethod: PaymentMethod;
  }) => Order | null;

  addProductReview: (
    productId: string,
    review: Omit<ProductReview, 'id' | 'date' | 'verifiedPurchase' | 'helpfulCount'>
  ) => void;

  pushToast: (type: ToastItem['type'], message: string) => void;
  dismissToast: (id: string) => void;
  resetDemoData: () => void;
}

export const useShopStore = create<ShopState>()(
  persist(
    (set, get) => ({
      locale: 'zh-TW',
      currency: 'TWD',
      deliveryLocationId: 'taipei',
      user: DEMO_PRIME_USER,
      addresses: INITIAL_ADDRESSES,
      cart: INITIAL_CART,
      savedForLater: [],
      wishlist: ['elec-01', 'home-01', 'fash-01'],
      recentlyViewed: ['elec-01', 'home-03', 'fash-02', 'sprt-02'],
      searchHistory: ['SoundCore', '4K 螢幕', 'Espresso', 'Mechanical Keyboard'],
      orders: INITIAL_ORDERS,
      customReviews: {},
      appliedCouponCode: null,

      toasts: [],
      isDrawerOpen: false,
      isAuthModalOpen: false,
      isLocationModalOpen: false,

      setLocale: (locale) => set({ locale }),
      setCurrency: (currency) => set({ currency }),
      toggleLocaleAndCurrency: () => {
        const nextLocale: Locale = get().locale === 'zh-TW' ? 'en-US' : 'zh-TW';
        const nextCurrency: Currency = nextLocale === 'zh-TW' ? 'TWD' : 'USD';
        set({ locale: nextLocale, currency: nextCurrency });
      },
      setDeliveryLocation: (deliveryLocationId) => set({ deliveryLocationId }),

      setDrawerOpen: (isDrawerOpen) => set({ isDrawerOpen }),
      setAuthModalOpen: (isAuthModalOpen) => set({ isAuthModalOpen }),
      setLocationModalOpen: (isLocationModalOpen) => set({ isLocationModalOpen }),

      signInDemoPrime: () => {
        set({ user: DEMO_PRIME_USER, isAuthModalOpen: false });
        get().pushToast(
          'success',
          get().locale === 'zh-TW'
            ? '已登入 Demo Prime 會員：Alex Chen'
            : 'Signed in as Demo Prime Member: Alex Chen'
        );
      },

      signInCustom: (name, email) => {
        const trimmedName = name.trim() || 'Guest Shopper';
        const initials = trimmedName
          .split(/\s+/)
          .map((p) => p[0])
          .join('')
          .slice(0, 2)
          .toUpperCase();
        set({
          user: {
            isLoggedIn: true,
            isPrimeMember: true,
            name: trimmedName,
            email: email.trim() || 'guest@shappingo.demo',
            avatarInitials: initials || 'GS',
          },
          isAuthModalOpen: false,
        });
        get().pushToast(
          'success',
          get().locale === 'zh-TW' ? `歡迎回來，${trimmedName}` : `Welcome back, ${trimmedName}`
        );
      },

      signOut: () => {
        set({ user: GUEST_USER });
        get().pushToast(
          'info',
          get().locale === 'zh-TW' ? '已登出帳戶' : 'Signed out of Demo account'
        );
      },

      addToCart: ({ productId, colorId, optionId, quantity = 1, silent = false }) => {
        const product = PRODUCT_MAP[productId];
        if (!product) return;

        const resolvedColor = colorId ?? product.colors?.[0]?.id;
        const resolvedOption = optionId ?? product.options?.[0]?.id;
        const key = makeCartKey(productId, resolvedColor, resolvedOption);

        const existing = get().cart.find((c) => c.key === key);
        if (existing) {
          set({
            cart: get().cart.map((c) =>
              c.key === key
                ? {
                    ...c,
                    quantity: Math.min(product.inStock, c.quantity + quantity),
                    selected: true,
                  }
                : c
            ),
          });
        } else {
          set({
            cart: [
              {
                key,
                productId,
                colorId: resolvedColor,
                optionId: resolvedOption,
                quantity: Math.min(product.inStock, Math.max(1, quantity)),
                selected: true,
                addedAt: Date.now(),
              },
              ...get().cart,
            ],
          });
        }

        if (!silent) {
          const locale = get().locale;
          get().pushToast(
            'success',
            locale === 'zh-TW'
              ? `已加入購物車：${pickText(product.title, locale).slice(0, 28)}…`
              : `Added to cart: ${pickText(product.title, locale).slice(0, 32)}…`
          );
        }
      },

      updateCartQuantity: (key, quantity) => {
        if (quantity < 1) return;
        set({
          cart: get().cart.map((c) => {
            if (c.key !== key) return c;
            const max = PRODUCT_MAP[c.productId]?.inStock ?? 99;
            return { ...c, quantity: Math.min(max, quantity) };
          }),
        });
      },

      toggleCartSelection: (key) => {
        set({
          cart: get().cart.map((c) => (c.key === key ? { ...c, selected: !c.selected } : c)),
        });
      },

      setAllCartSelected: (selected) => {
        set({
          cart: get().cart.map((c) => ({ ...c, selected })),
        });
      },

      removeFromCart: (key) => {
        set({
          cart: get().cart.filter((c) => c.key !== key),
        });
      },

      saveItemForLater: (key) => {
        const target = get().cart.find((c) => c.key === key);
        if (!target) return;
        const alreadySaved = get().savedForLater.some((s) => s.key === key);
        set({
          cart: get().cart.filter((c) => c.key !== key),
          savedForLater: alreadySaved ? get().savedForLater : [target, ...get().savedForLater],
        });
        get().pushToast(
          'info',
          get().locale === 'zh-TW' ? '已移至「稍後再買」' : 'Saved for later'
        );
      },

      moveSavedToCart: (key) => {
        const target = get().savedForLater.find((s) => s.key === key);
        if (!target) return;
        set({
          savedForLater: get().savedForLater.filter((s) => s.key !== key),
        });
        get().addToCart({
          productId: target.productId,
          colorId: target.colorId,
          optionId: target.optionId,
          quantity: target.quantity,
        });
      },

      removeSavedItem: (key) => {
        set({
          savedForLater: get().savedForLater.filter((s) => s.key !== key),
        });
      },

      toggleWishlist: (productId) => {
        const exists = get().wishlist.includes(productId);
        set({
          wishlist: exists
            ? get().wishlist.filter((id) => id !== productId)
            : [productId, ...get().wishlist],
        });
        get().pushToast(
          exists ? 'info' : 'success',
          get().locale === 'zh-TW'
            ? exists
              ? '已從願望清單移除'
              : '已加入願望清單'
            : exists
              ? 'Removed from Wishlist'
              : 'Saved to Wishlist'
        );
      },

      recordRecentlyViewed: (productId) => {
        const filtered = get().recentlyViewed.filter((id) => id !== productId);
        set({
          recentlyViewed: [productId, ...filtered].slice(0, 10),
        });
      },

      addSearchHistory: (term) => {
        const clean = term.trim();
        if (!clean) return;
        const filtered = get().searchHistory.filter(
          (t) => t.toLowerCase() !== clean.toLowerCase()
        );
        set({
          searchHistory: [clean, ...filtered].slice(0, 8),
        });
      },

      clearSearchHistory: () => set({ searchHistory: [] }),

      applyCoupon: (code) => {
        const selectedCart = get().cart.filter((c) => c.selected);
        const subtotalUsd = selectedCart.reduce((acc, item) => {
          const p = PRODUCT_MAP[item.productId];
          if (!p) return acc;
          return acc + getEffectivePriceUsd(p, item.optionId) * item.quantity;
        }, 0);

        const res = evaluateCoupon(code, subtotalUsd, get().locale);
        if (!res.valid || !res.coupon) {
          return { ok: false, message: res.errorMessage ?? 'Invalid coupon' };
        }
        set({ appliedCouponCode: res.coupon.code });
        return {
          ok: true,
          message:
            get().locale === 'zh-TW'
              ? `已套用優惠碼 ${res.coupon.code}`
              : `Applied promo code ${res.coupon.code}`,
        };
      },

      clearCoupon: () => set({ appliedCouponCode: null }),

      addAddress: (addrInput) => {
        const newAddr: Address = {
          ...addrInput,
          id: `addr-${Date.now()}`,
        };
        set({
          addresses: [newAddr, ...get().addresses],
        });
        return newAddr;
      },

      placeOrder: ({ address, deliverySpeed, paymentMethod }) => {
        const selectedItems = get().cart.filter((c) => c.selected);
        if (selectedItems.length === 0) return null;

        const locale = get().locale;
        const itemsSnapshot = selectedItems
          .map((item) => {
            const product = PRODUCT_MAP[item.productId];
            if (!product) return null;
            const colorLabel = product.colors?.find((c) => c.id === item.colorId)?.label;
            const optLabel = product.options?.find((o) => o.id === item.optionId)?.label;
            const variantText = [
              colorLabel ? pickText(colorLabel, locale) : '',
              optLabel ? pickText(optLabel, locale) : '',
            ]
              .filter(Boolean)
              .join(' / ');

            return {
              productId: product.id,
              title: product.title,
              image: product.images[0],
              variantText,
              quantity: item.quantity,
              unitPriceUsd: getEffectivePriceUsd(product, item.optionId),
            };
          })
          .filter((x): x is NonNullable<typeof x> => x !== null);

        const subtotalUsd = Number(
          itemsSnapshot
            .reduce((sum, it) => sum + it.unitPriceUsd * it.quantity, 0)
            .toFixed(2)
        );

        const couponCode = get().appliedCouponCode ?? undefined;
        const couponResult = couponCode
          ? evaluateCoupon(couponCode, subtotalUsd, locale)
          : null;
        const discountUsd = couponResult?.valid ? couponResult.discountUsd : 0;

        const isPrime = get().user.isPrimeMember;
        const qualifiesFree =
          isPrime ||
          couponResult?.freeShipping ||
          subtotalUsd >= FREE_SHIPPING_THRESHOLD_USD;

        let shippingUsd = 0;
        if (deliverySpeed === 'prime_express') {
          shippingUsd = isPrime ? 0 : 9.99;
        } else if (deliverySpeed === 'standard') {
          shippingUsd = qualifiesFree ? 0 : 5.99;
        } else {
          shippingUsd = qualifiesFree ? 0 : 4.99;
        }

        const totalUsd = Number(Math.max(0, subtotalUsd - discountUsd + shippingUsd).toFixed(2));
        const daysOffset = deliverySpeed === 'prime_express' ? 1 : deliverySpeed === 'standard' ? 4 : 6;
        const orderNumber = `SHP-2026-${Math.floor(100000 + Math.random() * 900000)}`;

        const newOrder: Order = {
          id: orderNumber,
          createdAt: new Date().toISOString().slice(0, 10),
          status: 'placed',
          items: itemsSnapshot,
          subtotalUsd,
          discountUsd,
          shippingUsd,
          totalUsd,
          couponCode: couponResult?.valid ? couponCode : undefined,
          shippingAddress: address,
          deliverySpeed,
          paymentMethod,
          estimatedDelivery: getEstimatedDeliveryDate(daysOffset, locale),
        };

        set({
          orders: [newOrder, ...get().orders],
          cart: get().cart.filter((c) => !c.selected),
          appliedCouponCode: null,
        });

        return newOrder;
      },

      addProductReview: (productId, review) => {
        const newReview: ProductReview = {
          ...review,
          id: `rev-user-${Date.now()}`,
          date: new Date().toISOString().slice(0, 10),
          verifiedPurchase: true,
          helpfulCount: 0,
        };
        const current = get().customReviews[productId] ?? [];
        set({
          customReviews: {
            ...get().customReviews,
            [productId]: [newReview, ...current],
          },
        });
        get().pushToast(
          'success',
          get().locale === 'zh-TW' ? '感謝您的評價！評論已發布' : 'Thank you! Your review is live.'
        );
      },

      pushToast: (type, message) => {
        const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        set({
          toasts: [...get().toasts.slice(-2), { id, type, message }],
        });
        setTimeout(() => {
          get().dismissToast(id);
        }, 3200);
      },

      dismissToast: (id) => {
        set({
          toasts: get().toasts.filter((t) => t.id !== id),
        });
      },

      resetDemoData: () => {
        set({
          locale: 'zh-TW',
          currency: 'TWD',
          deliveryLocationId: 'taipei',
          user: DEMO_PRIME_USER,
          addresses: INITIAL_ADDRESSES,
          cart: INITIAL_CART,
          savedForLater: [],
          wishlist: ['elec-01', 'home-01', 'fash-01'],
          recentlyViewed: ['elec-01', 'home-03', 'fash-02', 'sprt-02'],
          searchHistory: ['SoundCore', '4K 螢幕', 'Espresso', 'Mechanical Keyboard'],
          orders: INITIAL_ORDERS,
          customReviews: {},
          appliedCouponCode: null,
        });
        get().pushToast(
          'info',
          '已重置所有作品集展示資料 (Demo state reset)'
        );
      },
    }),
    {
      name: 'shappingo-store-v1',
      partialize: (state) => ({
        locale: state.locale,
        currency: state.currency,
        deliveryLocationId: state.deliveryLocationId,
        user: state.user,
        addresses: state.addresses,
        cart: state.cart,
        savedForLater: state.savedForLater,
        wishlist: state.wishlist,
        recentlyViewed: state.recentlyViewed,
        searchHistory: state.searchHistory,
        orders: state.orders,
        customReviews: state.customReviews,
        appliedCouponCode: state.appliedCouponCode,
      }),
    }
  )
);
