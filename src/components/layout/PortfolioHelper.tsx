import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Compass,
  RotateCcw,
  Sparkles,
  Tag,
  UserCheck,
  UserX,
  X,
} from 'lucide-react';
import { AVAILABLE_COUPONS } from '../../utils/coupons';
import { useTranslation } from '../../i18n/translations';
import { useShopStore } from '../../store/useShopStore';

export function PortfolioHelper() {
  const navigate = useNavigate();
  const { locale, currency, t } = useTranslation();
  const user = useShopStore((s) => s.user);
  const appliedCouponCode = useShopStore((s) => s.appliedCouponCode);
  const setLocale = useShopStore((s) => s.setLocale);
  const setCurrency = useShopStore((s) => s.setCurrency);
  const signInDemoPrime = useShopStore((s) => s.signInDemoPrime);
  const signOut = useShopStore((s) => s.signOut);
  const applyCoupon = useShopStore((s) => s.applyCoupon);
  const pushToast = useShopStore((s) => s.pushToast);
  const resetDemoData = useShopStore((s) => s.resetDemoData);

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {isOpen ? (
        <div className="w-80 max-w-[92vw] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
          <div className="bg-[#0F172A] text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="font-heading font-bold text-xs sm:text-sm">
                {t.helper.title}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Minimize portfolio guide"
              className="p-1 rounded-md text-slate-300 hover:text-white hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3.5 space-y-3.5 max-h-[75vh] overflow-y-auto text-xs">
            {/* Quick Links */}
            <div>
              <p className="font-bold text-slate-500 uppercase tracking-wider text-[10px] mb-1.5">
                {t.helper.quickLinks}
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { to: '/', label: locale === 'zh-TW' ? '首頁 Showcase' : 'Home' },
                  { to: '/products', label: locale === 'zh-TW' ? '篩選列表' : 'Catalog & Filters' },
                  { to: '/product/elec-01', label: locale === 'zh-TW' ? 'Buy Box 詳情' : 'Product Buy Box' },
                  { to: '/cart', label: locale === 'zh-TW' ? '購物車' : 'Cart' },
                  { to: '/checkout', label: locale === 'zh-TW' ? '結帳流程' : 'Checkout' },
                  { to: '/orders', label: locale === 'zh-TW' ? '訂單追蹤' : 'Orders & Wishlist' },
                ].map((item) => (
                  <button
                    key={item.to}
                    type="button"
                    onClick={() => {
                      navigate(item.to);
                      setIsOpen(false);
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-amber-100 text-slate-800 font-semibold text-left truncate transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Language & Currency Quick Toggle */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLocale(locale === 'zh-TW' ? 'en-US' : 'zh-TW')}
                className="flex-1 py-1.5 px-2 rounded-lg border border-slate-200 hover:bg-slate-50 font-semibold text-slate-700"
              >
                {locale === 'zh-TW' ? '切換 English' : 'Switch 繁體中文'}
              </button>
              <button
                type="button"
                onClick={() => setCurrency(currency === 'TWD' ? 'USD' : 'TWD')}
                className="flex-1 py-1.5 px-2 rounded-lg border border-slate-200 hover:bg-slate-50 font-bold text-amber-700"
              >
                {currency === 'TWD' ? '切換 USD ($)' : 'Switch TWD (NT$)'}
              </button>
            </div>

            {/* Demo Coupons */}
            <div>
              <p className="font-bold text-slate-500 uppercase tracking-wider text-[10px] mb-1.5 flex items-center gap-1">
                <Tag className="w-3 h-3 text-orange-600" />
                {t.helper.coupons}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {AVAILABLE_COUPONS.map((c) => {
                  const active = appliedCouponCode === c.code;
                  return (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => {
                        const res = applyCoupon(c.code);
                        pushToast(res.ok ? 'success' : 'warning', res.message);
                      }}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-heading font-bold border transition-colors ${
                        active
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-700'
                          : 'bg-amber-50 border-amber-300 text-slate-900 hover:bg-amber-100'
                      }`}
                    >
                      {active && <CheckCircle2 className="w-3 h-3" />}
                      {c.code}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Auth State Toggle */}
            <div>
              <p className="font-bold text-slate-500 uppercase tracking-wider text-[10px] mb-1.5">
                {t.helper.authState}
              </p>
              {user.isLoggedIn ? (
                <button
                  type="button"
                  onClick={signOut}
                  className="w-full py-1.5 px-3 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold flex items-center justify-center gap-1.5"
                >
                  <UserX className="w-3.5 h-3.5 text-slate-500" />
                  {t.nav.signOut} ({user.name})
                </button>
              ) : (
                <button
                  type="button"
                  onClick={signInDemoPrime}
                  className="w-full py-1.5 px-3 rounded-lg bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold flex items-center justify-center gap-1.5"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  {t.nav.demoSignIn}
                </button>
              )}
            </div>

            {/* Reset Demo Data */}
            <button
              type="button"
              onClick={resetDemoData}
              className="w-full py-2 px-3 rounded-lg bg-slate-100 hover:bg-red-50 hover:text-red-700 text-slate-600 font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t.helper.reset}
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0F172A] hover:bg-slate-800 text-white shadow-xl border border-amber-400/60 text-xs font-heading font-bold transition-transform hover:-translate-y-0.5"
        >
          <Compass className="w-4 h-4 text-amber-400" />
          <span>{t.helper.badge}</span>
        </button>
      )}
    </div>
  );
}
