import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Flame,
  Heart,
  Package,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  X,
  Zap,
} from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { useTranslation } from '../../i18n/translations';
import { useShopStore } from '../../store/useShopStore';
import { pickText } from '../../utils/format';

interface CategoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CategoryDrawer({ isOpen, onClose }: CategoryDrawerProps) {
  const { locale, t } = useTranslation();
  const user = useShopStore((s) => s.user);
  const signInDemoPrime = useShopStore((s) => s.signInDemoPrime);
  const signOut = useShopStore((s) => s.signOut);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex"
      role="dialog"
      aria-modal="true"
      aria-label="Category navigation menu"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity"
      />

      <aside className="relative z-10 w-80 max-w-[85vw] bg-white h-full flex flex-col shadow-2xl">
        <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-amber-400 text-slate-900 flex items-center justify-center font-bold text-xs">
              {user.isLoggedIn ? user.avatarInitials : 'G'}
            </div>
            <div>
              <p className="text-sm font-bold leading-tight">
                {t.nav.hello}
                {user.isLoggedIn ? user.name : locale === 'zh-TW' ? '訪客' : 'Guest'}
              </p>
              {user.isPrimeMember && (
                <span className="text-[11px] font-semibold text-amber-400">
                  Shappingo Prime VIP
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation drawer"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto divide-y divide-slate-100">
          <div className="p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 px-2">
              {locale === 'zh-TW' ? '精選專區' : 'Trending & Deals'}
            </h3>
            <ul className="space-y-1">
              <li>
                <Link
                  to="/products?sort=rating"
                  onClick={onClose}
                  className="flex items-center justify-between px-2.5 py-2 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100"
                >
                  <span className="flex items-center gap-2.5">
                    <TrendingUp className="w-4 h-4 text-amber-600" />
                    {t.nav.bestSellers}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </Link>
              </li>
              <li>
                <Link
                  to="/products?deals=1"
                  onClick={onClose}
                  className="flex items-center justify-between px-2.5 py-2 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100"
                >
                  <span className="flex items-center gap-2.5">
                    <Flame className="w-4 h-4 text-red-600" />
                    {t.nav.todaysDeals}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </Link>
              </li>
              <li>
                <Link
                  to="/products?prime=1"
                  onClick={onClose}
                  className="flex items-center justify-between px-2.5 py-2 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100"
                >
                  <span className="flex items-center gap-2.5">
                    <Zap className="w-4 h-4 text-sky-600" />
                    {t.nav.primeDelivery}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </Link>
              </li>
            </ul>
          </div>

          <div className="p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 px-2">
              {t.list.department}
            </h3>
            <ul className="space-y-1">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/products?category=${cat.id}`}
                    onClick={onClose}
                    className="flex items-center justify-between px-2.5 py-2 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100"
                  >
                    <span>{pickText(cat.name, locale)}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 px-2">
              {t.nav.accountLists}
            </h3>
            <ul className="space-y-1">
              <li>
                <Link
                  to="/orders"
                  onClick={onClose}
                  className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100"
                >
                  <Package className="w-4 h-4 text-slate-500" />
                  {t.nav.ordersReturns}
                </Link>
              </li>
              <li>
                <Link
                  to="/orders?tab=wishlist"
                  onClick={onClose}
                  className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100"
                >
                  <Heart className="w-4 h-4 text-rose-500" />
                  {t.nav.wishlist}
                </Link>
              </li>
            </ul>

            <div className="mt-3 px-2">
              {user.isLoggedIn ? (
                <button
                  type="button"
                  onClick={() => {
                    signOut();
                    onClose();
                  }}
                  className="w-full py-2 px-3 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-1.5"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  {t.nav.signOut}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    signInDemoPrime();
                    onClose();
                  }}
                  className="w-full py-2 px-3 rounded-lg bg-amber-400 hover:bg-amber-500 text-xs font-bold text-slate-900 flex items-center justify-center gap-1.5"
                >
                  <UserCheck className="w-4 h-4" />
                  {t.nav.demoSignIn}
                </button>
              )}
            </div>
          </div>
        </nav>
      </aside>
    </div>
  );
}
