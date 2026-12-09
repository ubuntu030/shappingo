import { Link } from 'react-router-dom';
import { Check, Heart, ShoppingCart, Zap } from 'lucide-react';
import { Product } from '../../types';
import { useShopStore } from '../../store/useShopStore';
import { useTranslation } from '../../i18n/translations';
import { calcDiscountPercent, formatPrice, pickText } from '../../utils/format';
import { SafeImage } from './SafeImage';
import { StarRating } from './StarRating';

interface ProductCardProps {
  product: Product;
  view?: 'grid' | 'list';
}

export function ProductCard({ product, view = 'grid' }: ProductCardProps) {
  const { locale, currency, t } = useTranslation();
  const addToCart = useShopStore((s) => s.addToCart);
  const toggleWishlist = useShopStore((s) => s.toggleWishlist);
  const wishlist = useShopStore((s) => s.wishlist);

  const isWishlisted = wishlist.includes(product.id);
  const discount = calcDiscountPercent(product.priceUsd, product.originalPriceUsd);
  const title = pickText(product.title, locale);
  const subtitle = pickText(product.subtitle, locale);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ productId: product.id, quantity: 1 });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  if (view === 'list') {
    return (
      <article className="group bg-white rounded-xl border border-slate-200 hover:border-amber-400/80 hover:shadow-md transition-all duration-200 p-4 flex flex-col sm:flex-row gap-4">
        <Link
          to={`/product/${product.id}`}
          className="relative w-full sm:w-52 h-52 shrink-0 rounded-lg overflow-hidden bg-slate-50"
        >
          <SafeImage
            src={product.images[0]}
            alt={title}
            categoryId={product.categoryId}
            className="w-full h-full group-hover:scale-105 transition-transform duration-300"
          />
          {product.isBestSeller && (
            <span className="absolute top-2 left-2 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide rounded bg-orange-600 text-white shadow-sm">
              {t.product.bestSeller}
            </span>
          )}
          {!product.isBestSeller && product.isChoice && (
            <span className="absolute top-2 left-2 px-2 py-0.5 text-[11px] font-bold rounded bg-slate-900 text-amber-400 shadow-sm">
              {t.product.choice}
            </span>
          )}
        </Link>

        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex items-start justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {product.brand}
            </span>
            <button
              type="button"
              onClick={handleWishlist}
              aria-label={isWishlisted ? t.product.savedWishlist : t.product.addWishlist}
              className={`p-2 rounded-full transition-colors ${
                isWishlisted
                  ? 'text-rose-600 bg-rose-50'
                  : 'text-slate-400 hover:text-rose-600 hover:bg-slate-100'
              }`}
            >
              <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>

          <Link
            to={`/product/${product.id}`}
            className="text-base font-semibold text-slate-900 hover:text-amber-700 transition-colors line-clamp-2 mt-0.5"
          >
            {title}
          </Link>
          <p className="text-xs text-slate-500 line-clamp-1 mt-1">{subtitle}</p>

          <div className="mt-2">
            <StarRating rating={product.rating} reviewCount={product.reviewCount} showNumeric />
          </div>

          <div className="mt-3 flex flex-wrap items-baseline gap-2">
            <span className="text-xl font-heading font-bold text-slate-900">
              {formatPrice(product.priceUsd, currency, locale)}
            </span>
            {product.originalPriceUsd && product.originalPriceUsd > product.priceUsd && (
              <>
                <span className="text-xs text-slate-400 line-through">
                  {formatPrice(product.originalPriceUsd, currency, locale)}
                </span>
                <span className="px-1.5 py-0.5 text-xs font-bold bg-red-600 text-white rounded">
                  -{discount}%
                </span>
              </>
            )}
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
            {product.isPrime && (
              <span className="inline-flex items-center gap-1 font-bold text-sky-700">
                <Check className="w-3.5 h-3.5 text-amber-500 stroke-[3]" />
                Shappingo Prime
              </span>
            )}
            <span className="text-emerald-700 font-medium">{t.product.inStock}</span>
          </div>

          <div className="mt-auto pt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={handleQuickAdd}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-500 text-slate-900 font-semibold text-sm transition-colors shadow-xs"
            >
              <ShoppingCart className="w-4 h-4" />
              {t.product.addToCart}
            </button>
            <Link
              to={`/product/${product.id}`}
              className="px-3 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors"
            >
              {t.orders.viewItem}
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-white rounded-xl border border-slate-200 hover:border-amber-400/80 hover:shadow-md transition-all duration-200 p-3.5 flex flex-col h-full">
      <div className="relative aspect-square rounded-lg overflow-hidden bg-slate-50 mb-3">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <SafeImage
            src={product.images[0]}
            alt={title}
            categoryId={product.categoryId}
            className="w-full h-full group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        <div className="absolute top-2 left-2 flex flex-col gap-1 pointer-events-none">
          {product.lightningDeal && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold rounded bg-red-600 text-white shadow-sm">
              <Zap className="w-3 h-3 fill-current" />
              {discount > 0 ? `-${discount}%` : t.product.dealBadge}
            </span>
          )}
          {!product.lightningDeal && product.isBestSeller && (
            <span className="px-2 py-0.5 text-[11px] font-bold rounded bg-orange-600 text-white shadow-sm">
              {t.product.bestSeller}
            </span>
          )}
          {!product.lightningDeal && !product.isBestSeller && product.isChoice && (
            <span className="px-2 py-0.5 text-[11px] font-bold rounded bg-slate-900 text-amber-400 shadow-sm">
              {t.product.choice}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={isWishlisted ? t.product.savedWishlist : t.product.addWishlist}
          className={`absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-colors ${
            isWishlisted
              ? 'bg-rose-50 text-rose-600 border border-rose-200'
              : 'bg-white/90 text-slate-500 hover:text-rose-600 border border-slate-200/80'
          }`}
        >
          <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>
      </div>

      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
        {product.brand}
      </span>

      <Link
        to={`/product/${product.id}`}
        className="text-sm font-semibold text-slate-900 hover:text-amber-700 transition-colors line-clamp-2 mt-0.5 leading-snug"
      >
        {title}
      </Link>

      <div className="mt-1.5">
        <StarRating rating={product.rating} reviewCount={product.reviewCount} />
      </div>

      {product.colors && product.colors.length > 0 && (
        <div className="flex items-center gap-1.5 mt-2">
          {product.colors.slice(0, 4).map((c) => (
            <span
              key={c.id}
              title={pickText(c.label, locale)}
              className="w-3.5 h-3.5 rounded-full border border-slate-300 shadow-inner"
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      )}

      <div className="mt-auto pt-3">
        <div className="flex items-baseline gap-1.5 flex-wrap">
          <span className="text-lg font-heading font-bold text-slate-900">
            {formatPrice(product.priceUsd, currency, locale)}
          </span>
          {product.originalPriceUsd && product.originalPriceUsd > product.priceUsd && (
            <span className="text-xs text-slate-400 line-through">
              {formatPrice(product.originalPriceUsd, currency, locale)}
            </span>
          )}
        </div>

        {product.isPrime && (
          <div className="flex items-center gap-1 text-[11px] font-bold text-sky-700 mt-0.5">
            <Check className="w-3.5 h-3.5 text-amber-500 stroke-[3]" />
            <span>Prime</span>
          </div>
        )}

        <button
          type="button"
          onClick={handleQuickAdd}
          className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-amber-400 hover:bg-amber-500 active:scale-[0.99] text-slate-900 font-semibold text-xs sm:text-sm transition-all"
        >
          <ShoppingCart className="w-4 h-4" />
          {t.product.addToCart}
        </button>
      </div>
    </article>
  );
}
