import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  Flame,
  Globe,
  Heart,
  MapPin,
  Menu,
  ShoppingCart,
  Tag,
  UserCheck,
  Zap,
} from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { AVAILABLE_COUPONS } from '../../utils/coupons';
import { useTranslation } from '../../i18n/translations';
import { DELIVERY_LOCATIONS, useShopStore } from '../../store/useShopStore';
import { pickText } from '../../utils/format';
import { CategoryDrawer } from './CategoryDrawer';
import { SearchBar } from './SearchBar';

export function Header() {
  const { locale, currency, t } = useTranslation();
  const cart = useShopStore((s) => s.cart);
  const wishlist = useShopStore((s) => s.wishlist);
  const user = useShopStore((s) => s.user);
  const deliveryLocationId = useShopStore((s) => s.deliveryLocationId);
  const setLocale = useShopStore((s) => s.setLocale);
  const setCurrency = useShopStore((s) => s.setCurrency);
  const setDeliveryLocation = useShopStore((s) => s.setDeliveryLocation);
  const signInDemoPrime = useShopStore((s) => s.signInDemoPrime);
  const signOut = useShopStore((s) => s.signOut);
  const applyCoupon = useShopStore((s) => s.applyCoupon);
  const pushToast = useShopStore((s) => s.pushToast);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cityModalOpen, setCityModalOpen] = useState(false);
  const [couponModalOpen, setCouponModalOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const currentLocationLabel =
    DELIVERY_LOCATIONS.find((l) => l.id === deliveryLocationId)?.label[locale] ??
    DELIVERY_LOCATIONS[0].label[locale];

  return (
    <>
      <header className="sticky top-0 z-40 shadow-md">
        {/* Primary Slate Navy Header */}
        <div className="bg-[#0F172A] text-white">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center gap-2.5 sm:gap-4">
            {/* Brand Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 px-1.5 py-1 rounded-lg hover:ring-1 hover:ring-slate-600 transition-all shrink-0"
            >
              <div className="w-8 h-8 rounded-lg bg-slate-800 border border-amber-400/70 flex items-center justify-center">
                <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" aria-hidden="true">
                  <path
                    d="M10 12C10 8.686 12.686 6 16 6C19.314 6 22 8.686 22 12"
                    stroke="#F59E0B"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <rect x="6" y="11" width="20" height="15" rx="4" stroke="#F59E0B" strokeWidth="2.2" />
                  <path d="M11 18.5C13 21 18 21.5 21.5 18" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="leading-none">
                <span className="font-heading text-lg sm:text-xl font-bold tracking-tight text-white">
                  Shappingo
                </span>
                <span className="block text-[10px] font-semibold tracking-wider text-amber-400 uppercase">
                  {locale === 'zh-TW' ? '購物旗艦展示' : 'Marketplace'}
                </span>
              </div>
            </Link>

            {/* Delivery Location Picker */}
            <button
              type="button"
              onClick={() => setCityModalOpen(true)}
              className="hidden lg:flex items-center gap-1.5 px-2 py-1 rounded-lg hover:ring-1 hover:ring-slate-600 text-left shrink-0 transition-all"
            >
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
              <div className="leading-tight">
                <span className="block text-[11px] text-slate-300">{t.nav.deliverTo}</span>
                <span className="text-xs font-bold text-white">{currentLocationLabel}</span>
              </div>
            </button>

            {/* Scoped Search Bar */}
            <div className="order-last sm:order-none w-full sm:w-auto sm:flex-1">
              <SearchBar />
            </div>

            {/* Right Controls */}
            <div className="ml-auto sm:ml-0 flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              {/* Language & Currency Switcher */}
              <div className="flex items-center bg-slate-800/90 border border-slate-700 rounded-lg p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setLocale(locale === 'zh-TW' ? 'en-US' : 'zh-TW')}
                  title="Switch Language"
                  className="flex items-center gap-1 px-2 py-1 rounded-md hover:bg-slate-700 text-slate-100 font-semibold transition-colors"
                >
                  <Globe className="w-3.5 h-3.5 text-amber-400" />
                  <span>{locale === 'zh-TW' ? '繁中' : 'EN'}</span>
                </button>
                <span className="text-slate-600">|</span>
                <button
                  type="button"
                  onClick={() => setCurrency(currency === 'TWD' ? 'USD' : 'TWD')}
                  title="Switch Currency"
                  className="px-2 py-1 rounded-md hover:bg-slate-700 text-amber-300 font-heading font-bold transition-colors"
                >
                  {currency === 'TWD' ? 'NT$' : 'USD'}
                </button>
              </div>

              {/* Account & Lists Dropdown */}
              <div
                className="relative hidden md:block"
                onMouseLeave={() => setAccountOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setAccountOpen((prev) => !prev)}
                  onMouseEnter={() => setAccountOpen(true)}
                  className="flex items-center gap-1 px-2 py-1 rounded-lg hover:ring-1 hover:ring-slate-600 text-left transition-all"
                >
                  <div className="leading-tight">
                    <span className="block text-[11px] text-slate-300">
                      {t.nav.hello}
                      {user.isLoggedIn ? user.name : locale === 'zh-TW' ? '訪客' : 'Guest'}
                    </span>
                    <span className="text-xs font-bold text-white flex items-center gap-0.5">
                      {t.nav.accountLists}
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                    </span>
                  </div>
                </button>

                {accountOpen && (
                  <div className="absolute right-0 top-full pt-1 z-50 w-64">
                    <div className="bg-white text-slate-900 rounded-xl shadow-2xl border border-slate-200 p-3 space-y-2.5">
                      <div className="pb-2.5 border-b border-slate-100">
                        {user.isLoggedIn ? (
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <p className="text-sm font-bold text-slate-900">{user.name}</p>
                              <p className="text-[11px] font-semibold text-sky-700">
                                Shappingo Prime VIP
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                signOut();
                                setAccountOpen(false);
                              }}
                              className="text-xs text-slate-500 hover:text-red-600 font-medium"
                            >
                              {t.nav.signOut}
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              signInDemoPrime();
                              setAccountOpen(false);
                            }}
                            className="w-full py-2 px-3 rounded-lg bg-amber-400 hover:bg-amber-500 text-slate-900 text-xs font-bold flex items-center justify-center gap-1.5"
                          >
                            <UserCheck className="w-4 h-4" />
                            {t.nav.demoSignIn}
                          </button>
                        )}
                      </div>
                      <Link
                        to="/orders"
                        onClick={() => setAccountOpen(false)}
                        className="block px-2.5 py-1.5 rounded-lg text-sm font-medium hover:bg-slate-100"
                      >
                        {t.nav.ordersReturns}
                      </Link>
                      <Link
                        to="/orders?tab=wishlist"
                        onClick={() => setAccountOpen(false)}
                        className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-sm font-medium hover:bg-slate-100"
                      >
                        <span>{t.nav.wishlist}</span>
                        <span className="px-1.5 py-0.5 text-xs rounded-full bg-slate-100 font-bold text-slate-700">
                          {wishlist.length}
                        </span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Orders Shortcut */}
              <Link
                to="/orders"
                className="hidden sm:flex flex-col px-2 py-1 rounded-lg hover:ring-1 hover:ring-slate-600 leading-tight transition-all"
              >
                <span className="text-[11px] text-slate-300">
                  {locale === 'zh-TW' ? '查詢' : 'Returns'}
                </span>
                <span className="text-xs font-bold text-white">& {locale === 'zh-TW' ? '訂單' : 'Orders'}</span>
              </Link>

              {/* Wishlist Icon (Mobile/Tablet shortcut) */}
              <Link
                to="/orders?tab=wishlist"
                aria-label={t.nav.wishlist}
                className="relative flex md:hidden items-center justify-center p-2 rounded-lg hover:bg-slate-800 text-slate-200"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Cart Button */}
              <Link
                to="/cart"
                aria-label={t.nav.cart}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:ring-1 hover:ring-slate-600 transition-all relative"
              >
                <div className="relative">
                  <ShoppingCart className="w-6 h-6 text-white" />
                  <span className="absolute -top-2 -right-2 min-w-[20px] h-5 px-1 rounded-full bg-amber-400 text-slate-950 font-heading font-bold text-xs flex items-center justify-center shadow-sm">
                    {totalCartItems}
                  </span>
                </div>
                <span className="hidden sm:inline text-xs font-bold text-white mt-2">
                  {t.nav.cart}
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Secondary Sub-Nav Strip */}
        <div className="bg-[#1E293B] text-slate-100 border-t border-slate-700/60">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-5 h-10 flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar text-xs font-medium">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md hover:bg-slate-700/80 font-bold text-white shrink-0 transition-colors"
            >
              <Menu className="w-4 h-4" />
              <span>{t.nav.allMenu}</span>
            </button>

            <Link
              to="/products?deals=1"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md hover:bg-slate-700/80 text-amber-300 font-semibold shrink-0 transition-colors"
            >
              <Flame className="w-3.5 h-3.5 text-orange-400" />
              {t.nav.todaysDeals}
            </Link>

            <Link
              to="/products?prime=1"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md hover:bg-slate-700/80 text-sky-300 font-semibold shrink-0 transition-colors"
            >
              <Zap className="w-3.5 h-3.5" />
              {t.nav.primeDelivery}
            </Link>

            <Link
              to="/products?sort=rating"
              className="px-2.5 py-1.5 rounded-md hover:bg-slate-700/80 shrink-0 transition-colors"
            >
              {t.nav.bestSellers}
            </Link>

            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category=${cat.id}`}
                className="px-2.5 py-1.5 rounded-md hover:bg-slate-700/80 text-slate-200 hover:text-white shrink-0 transition-colors"
              >
                {pickText(cat.shortName, locale)}
              </Link>
            ))}

            <button
              type="button"
              onClick={() => setCouponModalOpen(true)}
              className="ml-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-orange-600/90 hover:bg-orange-600 text-white font-bold shrink-0 transition-colors"
            >
              <Tag className="w-3.5 h-3.5" />
              {t.nav.coupons}
            </button>
          </div>
        </div>
      </header>

      <CategoryDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />

      {/* Delivery City Picker Modal */}
      {cityModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full overflow-hidden border border-slate-200">
            <div className="bg-slate-900 text-white px-5 py-3.5 flex items-center justify-between">
              <span className="font-heading font-bold text-sm">{t.nav.deliverTo}</span>
              <button
                type="button"
                onClick={() => setCityModalOpen(false)}
                className="text-slate-300 hover:text-white text-xs font-semibold"
              >
                ✕
              </button>
            </div>
            <div className="p-4 space-y-2">
              {DELIVERY_LOCATIONS.map((loc) => {
                const label = loc.label[locale];
                const active = deliveryLocationId === loc.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => {
                      setDeliveryLocation(loc.id);
                      setCityModalOpen(false);
                      pushToast('info', `${t.nav.deliverTo}: ${label}`);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm font-semibold transition-colors ${
                      active
                        ? 'border-amber-500 bg-amber-50 text-slate-900'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Today's Coupons Modal */}
      {couponModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200">
            <div className="bg-slate-900 text-white px-5 py-3.5 flex items-center justify-between">
              <span className="font-heading font-bold text-sm flex items-center gap-2">
                <Tag className="w-4 h-4 text-amber-400" />
                {t.nav.coupons}
              </span>
              <button
                type="button"
                onClick={() => setCouponModalOpen(false)}
                className="text-slate-300 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>
            <div className="p-4 space-y-3">
              {AVAILABLE_COUPONS.map((coupon) => (
                <div
                  key={coupon.code}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl border border-dashed border-amber-400 bg-amber-50/60"
                >
                  <div>
                    <span className="font-heading font-bold text-sm text-slate-900 tracking-wide">
                      {coupon.code}
                    </span>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {pickText(coupon.description, locale)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const res = applyCoupon(coupon.code);
                      pushToast(res.ok ? 'success' : 'warning', res.message);
                      setCouponModalOpen(false);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-500 text-slate-900 text-xs font-bold shrink-0"
                  >
                    {t.cart.apply}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
