import { Link } from 'react-router-dom';
import { ArrowUp, Globe } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { useTranslation } from '../../i18n/translations';
import { useShopStore } from '../../store/useShopStore';
import { pickText } from '../../utils/format';

export function Footer() {
  const { locale, currency, t } = useTranslation();
  const setLocale = useShopStore((s) => s.setLocale);
  const setCurrency = useShopStore((s) => s.setCurrency);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-16 bg-[#0F172A] text-slate-300">
      {/* Back to Top Bar */}
      <button
        type="button"
        onClick={scrollToTop}
        className="w-full py-3.5 bg-[#1E293B] hover:bg-slate-700 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors border-b border-slate-700/60"
      >
        <ArrowUp className="w-4 h-4" />
        {t.footer.backToTop}
      </button>

      {/* 4-Column Retail Sitemap */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-xs sm:text-sm">
        <div>
          <h4 className="font-heading font-bold text-white mb-3 text-sm">{t.footer.col1}</h4>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-amber-400 transition-colors">
                {locale === 'zh-TW' ? 'Shappingo 首頁總覽' : 'Shappingo Home'}
              </Link>
            </li>
            <li>
              <Link to="/products?deals=1" className="hover:text-amber-400 transition-colors">
                {t.nav.todaysDeals}
              </Link>
            </li>
            <li>
              <Link to="/products?sort=rating" className="hover:text-amber-400 transition-colors">
                {t.nav.bestSellers}
              </Link>
            </li>
            <li>
              <Link to="/products?prime=1" className="hover:text-amber-400 transition-colors">
                {t.nav.primeDelivery}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-bold text-white mb-3 text-sm">{t.footer.col2}</h4>
          <ul className="space-y-2">
            {CATEGORIES.slice(0, 4).map((cat) => (
              <li key={cat.id}>
                <Link
                  to={`/products?category=${cat.id}`}
                  className="hover:text-amber-400 transition-colors"
                >
                  {pickText(cat.name, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-bold text-white mb-3 text-sm">{t.footer.col3}</h4>
          <ul className="space-y-2">
            <li>
              <Link to="/products" className="hover:text-amber-400 transition-colors">
                {locale === 'zh-TW' ? '多維度篩選與骨架屏' : 'Faceted Search & Skeleton UI'}
              </Link>
            </li>
            <li>
              <Link to="/product/elec-01" className="hover:text-amber-400 transition-colors">
                {locale === 'zh-TW' ? 'Buy Box 與規格變體切換' : 'Product Buy Box & Variants'}
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-amber-400 transition-colors">
                {locale === 'zh-TW' ? '購物車勾選與優惠券引擎' : 'Cart Selection & Promo Engine'}
              </Link>
            </li>
            <li>
              <Link to="/checkout" className="hover:text-amber-400 transition-colors">
                {locale === 'zh-TW' ? '三步驟安全結帳流程' : '3-Step Checkout Simulation'}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-bold text-white mb-3 text-sm">{t.footer.col4}</h4>
          <ul className="space-y-2">
            <li>
              <Link to="/orders" className="hover:text-amber-400 transition-colors">
                {t.nav.ordersReturns}
              </Link>
            </li>
            <li>
              <Link to="/orders?tab=wishlist" className="hover:text-amber-400 transition-colors">
                {t.nav.wishlist}
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-amber-400 transition-colors">
                {t.nav.cart}
              </Link>
            </li>
            <li>
              <Link to="/products?category=books" className="hover:text-amber-400 transition-colors">
                {pickText(CATEGORIES[4].name, locale)}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Brand & Locale Strip */}
      <div className="border-t border-slate-800 bg-slate-950/60">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-heading font-bold text-lg text-white">Shappingo</span>
            <span className="px-2 py-0.5 rounded bg-amber-400/15 border border-amber-400/40 text-amber-300 text-[11px] font-semibold">
              {t.brand.portfolioBadge}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLocale(locale === 'zh-TW' ? 'en-US' : 'zh-TW')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 hover:border-slate-500 text-xs font-medium text-slate-200 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              {locale === 'zh-TW' ? '繁體中文 (zh-TW)' : 'English (en-US)'}
            </button>
            <button
              type="button"
              onClick={() => setCurrency(currency === 'TWD' ? 'USD' : 'TWD')}
              className="px-3 py-1.5 rounded-lg border border-slate-700 hover:border-slate-500 text-xs font-bold text-amber-300 transition-colors"
            >
              {currency === 'TWD' ? 'NT$ TWD' : '$ USD'}
            </button>
          </div>
        </div>

        <p className="max-w-3xl mx-auto px-4 pb-6 text-center text-[11px] text-slate-400 leading-relaxed">
          {t.footer.disclaimer}
        </p>
      </div>
    </footer>
  );
}
