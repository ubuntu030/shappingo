import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bookmark,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
} from 'lucide-react';
import { getEffectivePriceUsd, PRODUCT_MAP } from '../data/products';
import { useTranslation } from '../i18n/translations';
import { useShopStore } from '../store/useShopStore';
import { AVAILABLE_COUPONS, evaluateCoupon } from '../utils/coupons';
import { formatPrice, FREE_SHIPPING_THRESHOLD_USD, pickText } from '../utils/format';
import { SafeImage } from '../components/common/SafeImage';

export function CartPage() {
  const navigate = useNavigate();
  const { locale, currency, t } = useTranslation();

  const cart = useShopStore((s) => s.cart);
  const savedForLater = useShopStore((s) => s.savedForLater);
  const user = useShopStore((s) => s.user);
  const appliedCouponCode = useShopStore((s) => s.appliedCouponCode);

  const toggleCartSelect = useShopStore((s) => s.toggleCartSelection);
  const toggleSelectAllCart = useShopStore((s) => s.setAllCartSelected);
  const updateCartQuantity = useShopStore((s) => s.updateCartQuantity);
  const removeFromCart = useShopStore((s) => s.removeFromCart);
  const moveToSavedForLater = useShopStore((s) => s.saveItemForLater);
  const moveSavedToCart = useShopStore((s) => s.moveSavedToCart);
  const removeSavedItem = useShopStore((s) => s.removeSavedItem);
  const applyCoupon = useShopStore((s) => s.applyCoupon);
  const removeCoupon = useShopStore((s) => s.clearCoupon);
  const pushToast = useShopStore((s) => s.pushToast);

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);

  const enrichedCart = cart
    .map((item) => {
      const product = PRODUCT_MAP[item.productId];
      if (!product) return null;
      const unitPriceUsd = getEffectivePriceUsd(product, item.optionId);
      const colorObj = product.colors?.find((c) => c.id === item.colorId);
      const optionObj = product.options?.find((o) => o.id === item.optionId);
      return { item, product, unitPriceUsd, colorObj, optionObj };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const selectedItems = enrichedCart.filter((x) => x.item.selected);
  const selectedQtyCount = selectedItems.reduce((sum, x) => sum + x.item.quantity, 0);
  const selectedSubtotalUsd = selectedItems.reduce(
    (sum, x) => sum + x.unitPriceUsd * x.item.quantity,
    0
  );

  const couponEval = appliedCouponCode
    ? evaluateCoupon(appliedCouponCode, selectedSubtotalUsd, locale)
    : null;
  const discountUsd = couponEval?.valid ? couponEval.discountUsd : 0;

  const isFreeShipping =
    selectedSubtotalUsd === 0 ||
    user.isPrimeMember ||
    selectedSubtotalUsd >= FREE_SHIPPING_THRESHOLD_USD ||
    Boolean(couponEval?.valid && couponEval.freeShipping);

  const shippingUsd = isFreeShipping ? 0 : 6.99;
  const finalTotalUsd = Math.max(0, selectedSubtotalUsd - discountUsd + shippingUsd);
  const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD_USD - selectedSubtotalUsd);
  const progressPct = Math.min(100, (selectedSubtotalUsd / FREE_SHIPPING_THRESHOLD_USD) * 100);

  const allSelected = enrichedCart.length > 0 && enrichedCart.every((x) => x.item.selected);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = evaluateCoupon(promoInput, selectedSubtotalUsd, locale);
    if (res.valid && res.coupon) {
      applyCoupon(res.coupon.code);
      setPromoFeedback(null);
      setPromoInput('');
    } else {
      setPromoFeedback(res.errorMessage || 'Invalid code');
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6 space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Cart Items List (8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <h1 className="font-heading text-xl sm:text-2xl font-bold text-slate-900">
              {t.cart.title} ({enrichedCart.length})
            </h1>
            {enrichedCart.length > 0 && (
              <button
                type="button"
                onClick={() => toggleSelectAllCart(!allSelected)}
                className="text-xs sm:text-sm font-semibold text-sky-700 hover:underline"
              >
                {allSelected ? t.cart.deselectAll : t.cart.selectAll}
              </button>
            )}
          </div>

          {/* Free Shipping Progress */}
          {enrichedCart.length > 0 && (
            <div className="my-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                {isFreeShipping ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-emerald-700">{t.cart.freeShipDone}</span>
                  </>
                ) : (
                  <>
                    <Truck className="w-4 h-4 text-sky-700 shrink-0" />
                    <span className="text-slate-700">
                      {t.cart.freeShipNeed.replace(
                        '{amount}',
                        formatPrice(remainingForFreeShip, currency, locale)
                      )}
                    </span>
                  </>
                )}
              </div>
              <div className="mt-2 h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isFreeShipping ? 'bg-emerald-500' : 'bg-amber-400'
                  }`}
                  style={{ width: `${isFreeShipping ? 100 : progressPct}%` }}
                />
              </div>
            </div>
          )}

          {enrichedCart.length === 0 ? (
            <div className="py-14 text-center space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h2 className="font-heading font-bold text-lg text-slate-900">
                {t.cart.emptyTitle}
              </h2>
              <p className="text-sm text-slate-500 max-w-md mx-auto">{t.cart.emptySub}</p>
              <Link
                to="/products"
                className="inline-block mt-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-heading font-bold text-sm"
              >
                {t.cart.exploreBtn}
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200">
              {enrichedCart.map(({ item, product, unitPriceUsd, colorObj, optionObj }) => {
                const title = pickText(product.title, locale);
                return (
                  <li key={item.key} className="py-4 flex flex-col sm:flex-row gap-4">
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={item.selected}
                        onChange={() => toggleCartSelect(item.key)}
                        aria-label={`Select ${title}`}
                        className="mt-2 w-4 h-4 rounded border-slate-300 text-amber-500 focus:ring-amber-400 cursor-pointer"
                      />
                      <Link
                        to={`/product/${product.id}`}
                        className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-slate-50 border border-slate-200 shrink-0"
                      >
                        <SafeImage
                          src={product.images[0]}
                          alt={title}
                          categoryId={product.categoryId}
                          className="w-full h-full"
                        />
                      </Link>
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <Link
                          to={`/product/${product.id}`}
                          className="text-sm sm:text-base font-semibold text-slate-900 hover:text-amber-700 line-clamp-2"
                        >
                          {title}
                        </Link>
                        <span className="font-heading font-bold text-base sm:text-lg text-slate-900 shrink-0">
                          {formatPrice(unitPriceUsd * item.quantity, currency, locale)}
                        </span>
                      </div>

                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span>{product.brand}</span>
                        {colorObj && (
                          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                            {pickText(colorObj.label, locale)}
                          </span>
                        )}
                        {optionObj && (
                          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                            {pickText(optionObj.label, locale)}
                          </span>
                        )}
                      </div>

                      <p className="text-xs font-semibold text-emerald-700 mt-1">
                        {t.product.inStock}
                      </p>

                      <div className="mt-auto pt-3 flex flex-wrap items-center gap-3">
                        {/* Quantity Stepper */}
                        <div className="inline-flex items-center rounded-lg border border-slate-300 bg-slate-50">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 hover:bg-slate-200 rounded-l-lg text-slate-700"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-bold text-slate-900">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 hover:bg-slate-200 rounded-r-lg text-slate-700"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => moveToSavedForLater(item.key)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:underline"
                        >
                          <Bookmark className="w-3.5 h-3.5" />
                          {t.cart.saveLater}
                        </button>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-red-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          {t.cart.delete}
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Right: Sticky Summary & Promo Code (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 space-y-4 sticky top-28">
          <h2 className="font-heading font-bold text-lg text-slate-900">{t.cart.summary}</h2>

          <div className="space-y-2 text-sm border-b border-slate-200 pb-4">
            <div className="flex justify-between text-slate-600">
              <span>
                {t.cart.subtotal} ({selectedQtyCount})
              </span>
              <span className="font-semibold text-slate-900">
                {formatPrice(selectedSubtotalUsd, currency, locale)}
              </span>
            </div>

            {discountUsd > 0 && (
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>
                  {t.cart.discount} ({appliedCouponCode})
                </span>
                <span>-{formatPrice(discountUsd, currency, locale)}</span>
              </div>
            )}

            <div className="flex justify-between text-slate-600">
              <span>{t.cart.shipping}</span>
              <span className={isFreeShipping ? 'text-emerald-700 font-bold' : 'font-semibold'}>
                {isFreeShipping ? t.cart.free : formatPrice(shippingUsd, currency, locale)}
              </span>
            </div>
          </div>

          <div className="flex justify-between items-baseline">
            <span className="font-heading font-bold text-base text-slate-900">
              {t.cart.total}
            </span>
            <span className="font-heading font-bold text-2xl text-slate-900">
              {formatPrice(finalTotalUsd, currency, locale)}
            </span>
          </div>

          {/* Promo Code Input */}
          <div className="border-t border-slate-200 pt-4 space-y-2.5">
            {appliedCouponCode ? (
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
                <span className="font-bold text-emerald-800 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  {appliedCouponCode}
                </span>
                <button
                  type="button"
                  onClick={removeCoupon}
                  className="text-slate-500 hover:text-red-600 font-semibold"
                >
                  {t.cart.remove}
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder={t.cart.promoPlaceholder}
                  className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-xs focus:border-amber-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                >
                  {t.cart.apply}
                </button>
              </form>
            )}

            {promoFeedback && (
              <p className="text-xs font-medium text-red-600">{promoFeedback}</p>
            )}

            <div>
              <p className="text-[11px] text-slate-500 mb-1.5">{t.cart.tryCodes}</p>
              <div className="flex flex-wrap gap-1.5">
                {AVAILABLE_COUPONS.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => {
                      const res = applyCoupon(c.code);
                      if (!res.ok) setPromoFeedback(res.message);
                      else {
                        setPromoFeedback(null);
                        pushToast('success', res.message);
                      }
                    }}
                    className="px-2 py-1 rounded-md border border-dashed border-amber-400 bg-amber-50 hover:bg-amber-100 text-[11px] font-heading font-bold text-slate-900"
                  >
                    {c.code}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={selectedQtyCount === 0}
            onClick={() => navigate('/checkout')}
            className={`w-full py-3 px-4 rounded-xl font-heading font-bold text-sm transition-colors shadow-sm ${
              selectedQtyCount > 0
                ? 'bg-amber-400 hover:bg-amber-500 text-slate-950'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            {selectedQtyCount > 0 ? t.cart.checkoutBtn : t.cart.needSelect}
          </button>
        </div>
      </div>

      {/* Saved for Later Section */}
      <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6">
        <h2 className="font-heading font-bold text-lg text-slate-900 mb-4">
          {t.cart.savedTitle} ({savedForLater.length})
        </h2>
        {savedForLater.length === 0 ? (
          <p className="text-sm text-slate-500">{t.cart.savedEmpty}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {savedForLater.map((saved) => {
              const product = PRODUCT_MAP[saved.productId];
              if (!product) return null;
              const unitPriceUsd = getEffectivePriceUsd(product, saved.optionId);
              const title = pickText(product.title, locale);
              return (
                <div
                  key={saved.key}
                  className="rounded-xl border border-slate-200 p-3.5 flex flex-col"
                >
                  <Link
                    to={`/product/${product.id}`}
                    className="aspect-square rounded-lg overflow-hidden bg-slate-50 mb-3"
                  >
                    <SafeImage
                      src={product.images[0]}
                      alt={title}
                      categoryId={product.categoryId}
                      className="w-full h-full"
                    />
                  </Link>
                  <Link
                    to={`/product/${product.id}`}
                    className="text-sm font-semibold text-slate-900 line-clamp-2 hover:text-amber-700"
                  >
                    {title}
                  </Link>
                  <span className="mt-1.5 font-heading font-bold text-base text-slate-900">
                    {formatPrice(unitPriceUsd, currency, locale)}
                  </span>
                  <div className="mt-auto pt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => moveSavedToCart(saved.key)}
                      className="flex-1 py-2 px-3 rounded-lg bg-amber-400 hover:bg-amber-500 text-slate-900 text-xs font-bold"
                    >
                      {t.cart.moveToCart}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeSavedItem(saved.key)}
                      aria-label={t.cart.delete}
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
      </section>
    </div>
  );
}
