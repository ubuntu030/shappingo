import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Check,
  Heart,
  Package,
  RotateCcw,
  Search,
  ShoppingCart,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { PRODUCT_MAP } from '../data/products';
import { useTranslation } from '../i18n/translations';
import { useShopStore } from '../store/useShopStore';
import { OrderStatus } from '../types';
import { formatPrice, pickText } from '../utils/format';
import { SafeImage } from '../components/common/SafeImage';

const STATUS_STEPS: OrderStatus[] = ['placed', 'packed', 'in_transit', 'delivered'];

export function OrdersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') === 'wishlist' ? 'wishlist' : 'orders';

  const { locale, currency, t } = useTranslation();
  const orders = useShopStore((s) => s.orders);
  const wishlist = useShopStore((s) => s.wishlist);
  const user = useShopStore((s) => s.user);
  const addToCart = useShopStore((s) => s.addToCart);
  const toggleWishlist = useShopStore((s) => s.toggleWishlist);
  const signInDemoPrime = useShopStore((s) => s.signInDemoPrime);

  const [orderSearch, setOrderSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'transit' | 'delivered'>('all');

  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter === 'delivered' && o.status !== 'delivered') return false;
      if (statusFilter === 'transit' && o.status === 'delivered') return false;
      if (!q) return true;
      const inId = o.id.toLowerCase().includes(q);
      const inItems = o.items.some(
        (it) =>
          it.title['zh-TW'].toLowerCase().includes(q) ||
          it.title['en-US'].toLowerCase().includes(q)
      );
      return inId || inItems;
    });
  }, [orders, orderSearch, statusFilter]);

  const wishlistProducts = wishlist
    .map((id) => PRODUCT_MAP[id])
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const getStatusLabel = (status: OrderStatus) => {
    switch (status) {
      case 'placed':
        return t.orders.statusPlaced;
      case 'packed':
        return t.orders.statusPacked;
      case 'in_transit':
        return t.orders.statusTransit;
      case 'delivered':
        return t.orders.statusDelivered;
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6 space-y-6">
      {/* Header + Member Status Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-xl sm:text-2xl font-bold text-slate-900">
            {activeTab === 'orders' ? t.orders.title : t.wishlist.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {user.isLoggedIn
              ? `${user.name} (${user.email}) · Shappingo Prime VIP`
              : locale === 'zh-TW'
                ? '訪客體驗模式（訂單與收藏將暫存於此瀏覽器）'
                : 'Guest Mode (Orders & Wishlist saved in browser LocalStorage)'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchParams({})}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
              activeTab === 'orders'
                ? 'bg-slate-900 text-amber-400'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Package className="w-4 h-4" />
            {t.orders.title} ({orders.length})
          </button>
          <button
            type="button"
            onClick={() => setSearchParams({ tab: 'wishlist' })}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
              activeTab === 'wishlist'
                ? 'bg-slate-900 text-amber-400'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Heart className="w-4 h-4" />
            {t.wishlist.title} ({wishlistProducts.length})
          </button>
          {!user.isLoggedIn && (
            <button
              type="button"
              onClick={signInDemoPrime}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-900 text-xs sm:text-sm font-bold"
            >
              <UserCheck className="w-4 h-4" />
              {t.nav.demoSignIn}
            </button>
          )}
        </div>
      </div>

      {activeTab === 'orders' ? (
        <div className="space-y-5">
          {/* Search & Filter Strip */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {[
                { id: 'all' as const, label: t.orders.all },
                { id: 'transit' as const, label: t.orders.inTransit },
                { id: 'delivered' as const, label: t.orders.delivered },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    statusFilter === tab.id
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
                placeholder={locale === 'zh-TW' ? '搜尋訂單編號或商品名稱...' : 'Search Order # or item...'}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-sm text-slate-500">
              {t.orders.empty}
            </div>
          ) : (
            <div className="space-y-5">
              {filteredOrders.map((order) => {
                const activeStepIdx = STATUS_STEPS.indexOf(order.status);
                return (
                  <article
                    key={order.id}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs"
                  >
                    {/* Order Card Top Metadata Header */}
                    <div className="bg-slate-50 border-b border-slate-200 px-5 py-3.5 flex flex-wrap items-center justify-between gap-4 text-xs">
                      <div className="flex flex-wrap items-center gap-6">
                        <div>
                          <span className="block text-slate-500 uppercase font-semibold">
                            {t.orders.placedOn}
                          </span>
                          <span className="font-bold text-slate-900">
                            {order.createdAt.slice(0, 10)}
                          </span>
                        </div>
                        <div>
                          <span className="block text-slate-500 uppercase font-semibold">
                            {t.orders.total}
                          </span>
                          <span className="font-heading font-bold text-slate-900">
                            {formatPrice(order.totalUsd, currency, locale)}
                          </span>
                        </div>
                        <div>
                          <span className="block text-slate-500 uppercase font-semibold">
                            {t.orders.shipTo}
                          </span>
                          <span className="font-bold text-sky-700">
                            {order.shippingAddress.fullName}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="block text-slate-500 uppercase font-semibold">
                          {t.orders.orderId}
                        </span>
                        <span className="font-heading font-bold text-slate-900">{order.id}</span>
                      </div>
                    </div>

                    <div className="p-5 space-y-5">
                      {/* 4-Step Delivery Stepper */}
                      <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-heading font-bold text-emerald-700">
                            {getStatusLabel(order.status)}
                          </span>
                          <span className="text-xs text-slate-500">
                            {t.checkout.estDelivery}: <strong>{order.estimatedDelivery}</strong>
                          </span>
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                          {STATUS_STEPS.map((st, idx) => {
                            const reached = idx <= activeStepIdx;
                            return (
                              <div key={st} className="space-y-1.5">
                                <div
                                  className={`h-2 rounded-full ${
                                    reached ? 'bg-emerald-500' : 'bg-slate-200'
                                  }`}
                                />
                                <p
                                  className={`text-[11px] font-semibold flex items-center gap-1 ${
                                    reached ? 'text-slate-900' : 'text-slate-400'
                                  }`}
                                >
                                  {reached && <Check className="w-3 h-3 text-emerald-600 shrink-0" />}
                                  <span className="truncate">{getStatusLabel(st)}</span>
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Order Items */}
                      <ul className="divide-y divide-slate-100">
                        {order.items.map((item, idx) => (
                          <li
                            key={item.productId + idx}
                            className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                          >
                            <div className="flex items-center gap-4">
                              <Link
                                to={`/product/${item.productId}`}
                                className="w-16 h-16 rounded-xl overflow-hidden bg-slate-50 border border-slate-200 shrink-0"
                              >
                                <SafeImage
                                  src={item.image}
                                  alt={pickText(item.title, locale)}
                                  className="w-full h-full"
                                />
                              </Link>
                              <div>
                                <Link
                                  to={`/product/${item.productId}`}
                                  className="text-sm font-semibold text-slate-900 hover:text-amber-700 line-clamp-2"
                                >
                                  {pickText(item.title, locale)}
                                </Link>
                                <p className="text-xs text-slate-500 mt-0.5">
                                  {item.variantText && <span>{item.variantText} · </span>}
                                  {t.product.quantity}: {item.quantity} ·{' '}
                                  {formatPrice(item.unitPriceUsd, currency, locale)}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() =>
                                  addToCart({ productId: item.productId, quantity: 1 })
                                }
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-900 text-xs font-bold transition-colors"
                              >
                                <RotateCcw className="w-3.5 h-3.5" />
                                {t.orders.buyAgain}
                              </button>
                              <Link
                                to={`/product/${item.productId}`}
                                className="px-3.5 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold"
                              >
                                {t.orders.viewItem}
                              </Link>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* Wishlist Tab */
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
          {wishlistProducts.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <Heart className="w-10 h-10 text-slate-300 mx-auto" />
              <h2 className="font-heading font-bold text-lg text-slate-900">
                {t.wishlist.emptyTitle}
              </h2>
              <p className="text-sm text-slate-500">{t.wishlist.emptySub}</p>
              <Link
                to="/products"
                className="inline-block mt-2 px-5 py-2.5 rounded-xl bg-amber-400 text-slate-900 font-bold text-sm"
              >
                {t.home.browseAll}
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {wishlistProducts.map((p) => {
                const title = pickText(p.title, locale);
                return (
                  <div
                    key={p.id}
                    className="rounded-xl border border-slate-200 p-3.5 flex flex-col"
                  >
                    <Link
                      to={`/product/${p.id}`}
                      className="aspect-square rounded-lg overflow-hidden bg-slate-50 mb-3"
                    >
                      <SafeImage
                        src={p.images[0]}
                        alt={title}
                        categoryId={p.categoryId}
                        className="w-full h-full"
                      />
                    </Link>
                    <Link
                      to={`/product/${p.id}`}
                      className="text-sm font-semibold text-slate-900 hover:text-amber-700 line-clamp-2"
                    >
                      {title}
                    </Link>
                    <span className="mt-1.5 font-heading font-bold text-lg text-slate-900">
                      {formatPrice(p.priceUsd, currency, locale)}
                    </span>
                    <div className="mt-auto pt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => addToCart({ productId: p.id, quantity: 1 })}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-amber-400 hover:bg-amber-500 text-slate-900 text-xs font-bold"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        {t.wishlist.moveCart}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(p.id)}
                        aria-label="Remove from wishlist"
                        className="p-2 rounded-lg border border-slate-200 text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
