import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Check,
  ChevronRight,
  Heart,
  Lock,
  MapPin,
  RotateCcw,
  ShieldCheck,
  ShoppingCart,
  Star,
  ThumbsUp,
  Truck,
  X,
  Zap,
} from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import { getEffectivePriceUsd, PRODUCTS, PRODUCT_MAP } from '../data/products';
import { useTranslation } from '../i18n/translations';
import { DELIVERY_LOCATIONS, useShopStore } from '../store/useShopStore';
import {
  calcDiscountPercent,
  formatPrice,
  getEstimatedDeliveryDate,
  pickText,
} from '../utils/format';
import { ProductCard } from '../components/common/ProductCard';
import { SafeImage } from '../components/common/SafeImage';
import { StarRating } from '../components/common/StarRating';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { locale, currency, t } = useTranslation();

  const product = id ? PRODUCT_MAP[id] : undefined;

  const recordRecentlyViewed = useShopStore((s) => s.recordRecentlyViewed);
  const addToCart = useShopStore((s) => s.addToCart);
  const toggleWishlist = useShopStore((s) => s.toggleWishlist);
  const wishlist = useShopStore((s) => s.wishlist);
  const user = useShopStore((s) => s.user);
  const deliveryLocationId = useShopStore((s) => s.deliveryLocationId);
  const customReviews = useShopStore((s) => s.customReviews);
  const addProductReview = useShopStore((s) => s.addProductReview);
  const [helpfulReviewIds, setHelpfulReviewIds] = useState<string[]>([]);

  const deliveryLocation =
    DELIVERY_LOCATIONS.find((l) => l.id === deliveryLocationId)?.label[locale] ??
    DELIVERY_LOCATIONS[0].label[locale];

  const toggleHelpfulReview = (revId: string) => {
    setHelpfulReviewIds((prev) =>
      prev.includes(revId) ? prev.filter((x) => x !== revId) : [...prev, revId]
    );
  };

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [selectedColorId, setSelectedColorId] = useState<string | undefined>(undefined);
  const [selectedOptionId, setSelectedOptionId] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);

  const [starFilter, setStarFilter] = useState<number | null>(null);
  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewAuthor, setReviewAuthor] = useState(user.isLoggedIn ? user.name : '');
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewBody, setReviewBody] = useState('');
  const [reviewError, setReviewError] = useState('');

  useEffect(() => {
    if (!product) return;
    recordRecentlyViewed(product.id);
    setActiveImgIdx(0);
    setSelectedColorId(product.colors?.[0]?.id);
    setSelectedOptionId(product.options?.[0]?.id);
    setQuantity(1);
    setStarFilter(null);
  }, [product, recordRecentlyViewed]);

  const allReviews = useMemo(() => {
    if (!product) return [];
    const added = customReviews[product.id] ?? [];
    return [...added, ...product.reviews];
  }, [product, customReviews]);

  const filteredReviews = useMemo(() => {
    if (!starFilter) return allReviews;
    return allReviews.filter((r) => Math.round(r.rating) === starFilter);
  }, [allReviews, starFilter]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="font-heading text-2xl font-bold text-slate-900">
          {locale === 'zh-TW' ? '找不到該商品' : 'Product Not Found'}
        </h1>
        <Link
          to="/products"
          className="mt-4 inline-block px-5 py-2.5 rounded-xl bg-amber-400 text-slate-900 font-bold text-sm"
        >
          {t.home.browseAll}
        </Link>
      </div>
    );
  }

  const effectivePriceUsd = getEffectivePriceUsd(product, selectedOptionId);
  const originalPriceUsd = product.originalPriceUsd
    ? product.originalPriceUsd +
      (product.options?.find((o) => o.id === selectedOptionId)?.priceDeltaUsd ?? 0)
    : undefined;
  const discount = calcDiscountPercent(effectivePriceUsd, originalPriceUsd);
  const isWishlisted = wishlist.includes(product.id);
  const category = CATEGORY_MAP[product.categoryId];

  const relatedProducts = PRODUCTS.filter(
    (p) => p.categoryId === product.categoryId && p.id !== product.id
  ).slice(0, 4);

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      colorId: selectedColorId,
      optionId: selectedOptionId,
      quantity,
    });
  };

  const handleBuyNow = () => {
    addToCart({
      productId: product.id,
      colorId: selectedColorId,
      optionId: selectedOptionId,
      quantity,
    });
    navigate('/checkout');
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewTitle.trim() || !reviewBody.trim()) {
      setReviewError(
        locale === 'zh-TW' ? '請填寫評價標題與詳細內容' : 'Please enter both a headline and review text.'
      );
      return;
    }
    setReviewError('');
    addProductReview(product.id, {
      author: reviewAuthor.trim() || (locale === 'zh-TW' ? 'Shappingo 買家' : 'Shappingo Buyer'),
      rating: reviewRating,
      title: { 'zh-TW': reviewTitle.trim(), 'en-US': reviewTitle.trim() },
      body: { 'zh-TW': reviewBody.trim(), 'en-US': reviewBody.trim() },
    });
    setReviewTitle('');
    setReviewBody('');
    setReviewFormOpen(false);
  };

  const title = pickText(product.title, locale);

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-5 space-y-10">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 overflow-x-auto">
        <Link to="/" className="hover:text-amber-700 font-medium shrink-0">
          Shappingo
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <Link
          to={`/products?category=${product.categoryId}`}
          className="hover:text-amber-700 font-medium shrink-0"
        >
          {pickText(category.name, locale)}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <span className="text-slate-800 font-semibold truncate">{title}</span>
      </nav>

      {/* Main 3-Column Product Architecture */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Image Gallery (4 cols) */}
        <div className="lg:col-span-5 xl:col-span-4 space-y-3">
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            className="w-full aspect-square rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 group relative block"
          >
            <SafeImage
              src={product.images[activeImgIdx] || product.images[0]}
              alt={title}
              categoryId={product.categoryId}
              priority
              className="w-full h-full group-hover:scale-105 transition-transform duration-300"
            />
            <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-slate-900/70 text-white text-[11px] font-medium backdrop-blur-xs">
              {locale === 'zh-TW' ? '點擊放大預覽' : 'Click to zoom'}
            </span>
          </button>

          {product.images.length > 1 && (
            <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
              {product.images.map((imgUrl, idx) => (
                <button
                  key={imgUrl + idx}
                  type="button"
                  onClick={() => setActiveImgIdx(idx)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    idx === activeImgIdx
                      ? 'border-amber-500 ring-2 ring-amber-400/40'
                      : 'border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <SafeImage
                    src={imgUrl}
                    alt={`${title} ${idx + 1}`}
                    categoryId={product.categoryId}
                    className="w-full h-full"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Middle: Details, Variants, Highlights (5 cols) */}
        <div className="lg:col-span-7 xl:col-span-5 space-y-4">
          <div>
            <Link
              to={`/products?q=${encodeURIComponent(product.brand)}`}
              className="text-xs font-bold uppercase tracking-wider text-sky-700 hover:underline"
            >
              {product.brand}
            </Link>
            <h1 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 leading-snug mt-1">
              {title}
            </h1>
            <p className="text-sm text-slate-600 mt-1.5">{pickText(product.subtitle, locale)}</p>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <a href="#reviews-section" className="hover:opacity-80">
                <StarRating
                  rating={product.rating}
                  reviewCount={product.reviewCount + (customReviews[product.id]?.length ?? 0)}
                  size="md"
                  showNumeric
                />
              </a>
              {product.isBestSeller && (
                <span className="px-2 py-0.5 rounded bg-orange-600 text-white text-xs font-bold">
                  {t.product.bestSeller}
                </span>
              )}
              {product.isChoice && (
                <span className="px-2 py-0.5 rounded bg-slate-900 text-amber-400 text-xs font-bold">
                  {t.product.choice}
                </span>
              )}
            </div>
          </div>

          {/* Price Block */}
          <div className="border-y border-slate-200 py-4 space-y-1.5">
            <div className="flex items-baseline gap-2.5 flex-wrap">
              {discount > 0 && (
                <span className="text-xl font-heading font-bold text-red-600">
                  -{discount}%
                </span>
              )}
              <span className="text-3xl font-heading font-bold text-slate-900">
                {formatPrice(effectivePriceUsd, currency, locale)}
              </span>
            </div>
            {originalPriceUsd && originalPriceUsd > effectivePriceUsd && (
              <p className="text-xs text-slate-500">
                {locale === 'zh-TW' ? '原價：' : 'List Price: '}
                <span className="line-through">
                  {formatPrice(originalPriceUsd, currency, locale)}
                </span>
              </p>
            )}
            {product.lightningDeal && (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-50 border border-red-200 text-red-700 text-xs font-bold mt-1">
                <Zap className="w-3.5 h-3.5 fill-current" />
                {t.product.dealBadge} · {product.lightningDeal.claimedPercent}% {t.home.claimed}
              </div>
            )}
          </div>

          {/* Color Variants */}
          {product.colors && product.colors.length > 0 && (
            <div>
              <p className="text-xs font-bold text-slate-700 mb-2">
                {locale === 'zh-TW' ? '選擇配色：' : 'Color: '}
                <span className="text-slate-900">
                  {pickText(
                    product.colors.find((c) => c.id === selectedColorId)?.label ??
                      product.colors[0].label,
                    locale
                  )}
                </span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => {
                  const active = color.id === selectedColorId;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => setSelectedColorId(color.id)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                        active
                          ? 'border-amber-500 bg-amber-50 text-slate-900 ring-2 ring-amber-400/40'
                          : 'border-slate-200 hover:border-slate-400 text-slate-700'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-slate-300"
                        style={{ backgroundColor: color.hex }}
                      />
                      {pickText(color.label, locale)}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Option Variants (Size / Capacity / Edition) */}
          {product.options && product.options.length > 0 && (
            <div>
              <p className="text-xs font-bold text-slate-700 mb-2">
                {product.optionLabel ? pickText(product.optionLabel, locale) : locale === 'zh-TW' ? '規格選項' : 'Option'}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.options.map((opt) => {
                  const active = opt.id === selectedOptionId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedOptionId(opt.id)}
                      className={`px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all ${
                        active
                          ? 'border-amber-500 bg-amber-50 text-slate-900 ring-2 ring-amber-400/40'
                          : 'border-slate-200 hover:border-slate-400 text-slate-700'
                      }`}
                    >
                      {pickText(opt.label, locale)}
                      {opt.priceDeltaUsd !== 0 && (
                        <span className="ml-1 text-slate-500">
                          ({opt.priceDeltaUsd > 0 ? '+' : ''}
                          {formatPrice(opt.priceDeltaUsd, currency, locale)})
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* About This Item */}
          <div>
            <h2 className="font-heading font-bold text-sm text-slate-900 mb-2">
              {t.product.aboutItem}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-3">
              {pickText(product.description, locale)}
            </p>
            <ul className="space-y-1.5">
              {product.highlights[locale].map((bullet, i) => (
                <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Specs Table */}
          {product.specs.length > 0 && (
            <div className="pt-2">
              <h2 className="font-heading font-bold text-sm text-slate-900 mb-2">
                {t.product.specs}
              </h2>
              <div className="rounded-xl border border-slate-200 overflow-hidden text-xs sm:text-sm">
                <table className="w-full">
                  <tbody className="divide-y divide-slate-200">
                    {product.specs.map((row, idx) => (
                      <tr key={idx} className={idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                        <th className="text-left px-3.5 py-2 font-semibold text-slate-600 w-1/3">
                          {pickText(row.key, locale)}
                        </th>
                        <td className="px-3.5 py-2 text-slate-900 font-medium">
                          {pickText(row.value, locale)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Right: Sticky Signature Amazon Buy Box (3 cols) */}
        <div className="lg:col-span-12 xl:col-span-3">
          <div className="rounded-2xl border border-slate-300 bg-slate-50/70 p-5 space-y-4 sticky top-28">
            <div className="font-heading text-2xl font-bold text-slate-900">
              {formatPrice(effectivePriceUsd, currency, locale)}
            </div>

            {product.isPrime && (
              <div className="flex items-center gap-1.5 text-xs font-bold text-sky-700">
                <Check className="w-4 h-4 text-amber-500 stroke-[3]" />
                <span>Shappingo Prime</span>
              </div>
            )}

            <div className="text-xs text-slate-700 space-y-1.5">
              <p className="flex items-start gap-2">
                <Truck className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
                <span>
                  {user.isPrimeMember && product.isPrime
                    ? `${t.product.freeDeliveryTomorrow} (${getEstimatedDeliveryDate(1, locale)})`
                    : `${t.product.freeDeliveryOver49} (${getEstimatedDeliveryDate(3, locale)})`}
                </span>
              </p>
              <p className="flex items-center gap-2 text-slate-600">
                <MapPin className="w-4 h-4 text-slate-500 shrink-0" />
                <span>
                  {t.nav.deliverTo}: <strong>{deliveryLocation}</strong>
                </span>
              </p>
            </div>

            <p className="text-sm font-bold text-emerald-700">
              {product.inStock <= 15
                ? `${t.product.lowStock} ${product.inStock} ${t.product.units}`
                : t.product.inStock}
            </p>

            {/* Quantity */}
            <div className="flex items-center gap-3">
              <label htmlFor="buybox-qty" className="text-xs font-bold text-slate-700">
                {t.product.quantity}:
              </label>
              <select
                id="buybox-qty"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:border-amber-500 focus:outline-none"
              >
                {Array.from({ length: Math.min(10, product.inStock) }).map((_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </select>
            </div>

            {/* CTAs */}
            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-heading font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                <ShoppingCart className="w-4 h-4" />
                {t.product.addToCart}
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full py-3 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-heading font-bold text-sm shadow-sm transition-colors"
              >
                {t.product.buyNow}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`w-full py-2.5 px-4 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-colors ${
                  isWishlisted
                    ? 'border-rose-300 bg-rose-50 text-rose-700'
                    : 'border-slate-300 bg-white hover:bg-slate-100 text-slate-700'
                }`}
              >
                <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
                {isWishlisted ? t.product.savedWishlist : t.product.addWishlist}
              </button>
            </div>

            <div className="border-t border-slate-200 pt-3 space-y-1.5 text-[11px] text-slate-500">
              <p className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                {t.product.secureTx}
              </p>
              <p className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                {t.product.soldBy}
              </p>
              <p className="flex items-center gap-1.5">
                <RotateCcw className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                {t.product.returns30}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews & Interactive Star Breakdown */}
      <section
        id="reviews-section"
        className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8"
      >
        <div className="lg:col-span-4 space-y-4">
          <h2 className="font-heading font-bold text-xl text-slate-900">
            {t.product.reviewsTitle}
          </h2>
          <div className="flex items-center gap-3">
            <StarRating rating={product.rating} size="lg" />
            <span className="font-heading font-bold text-lg text-slate-900">
              {product.rating.toFixed(1)} / 5
            </span>
          </div>
          <p className="text-xs text-slate-500">
            {(product.reviewCount + (customReviews[product.id]?.length ?? 0)).toLocaleString()}{' '}
            {locale === 'zh-TW' ? '筆全球買家評分' : 'global ratings'}
          </p>

          {/* Clickable 5-to-1 Star Breakdown */}
          <div className="space-y-2 pt-2">
            {[5, 4, 3, 2, 1].map((star) => {
              const pct = product.ratingBreakdown[star as 5 | 4 | 3 | 2 | 1];
              const isActive = starFilter === star;
              return (
                <button
                  key={star}
                  type="button"
                  onClick={() => setStarFilter(isActive ? null : star)}
                  className={`w-full flex items-center gap-2.5 text-xs py-1 px-1.5 rounded-lg transition-colors ${
                    isActive ? 'bg-amber-50 ring-1 ring-amber-400' : 'hover:bg-slate-50'
                  }`}
                >
                  <span className="w-12 text-left font-semibold text-sky-700 shrink-0">
                    {star} {t.product.starFilter}
                  </span>
                  <div className="flex-1 h-4 rounded-md bg-slate-100 border border-slate-200 overflow-hidden">
                    <div
                      className="h-full bg-amber-400"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-9 text-right font-semibold text-slate-600">{pct}%</span>
                </button>
              );
            })}
          </div>

          {starFilter && (
            <button
              type="button"
              onClick={() => setStarFilter(null)}
              className="text-xs font-bold text-sky-700 hover:underline"
            >
              {t.product.allStars}
            </button>
          )}

          <div className="border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={() => setReviewFormOpen((prev) => !prev)}
              className="w-full py-2.5 px-4 rounded-xl border border-slate-300 hover:bg-slate-50 font-heading font-bold text-sm text-slate-800 transition-colors"
            >
              {t.product.writeReview}
            </button>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-5">
          {reviewFormOpen && (
            <form
              onSubmit={handleSubmitReview}
              className="rounded-2xl border border-amber-300 bg-amber-50/40 p-5 space-y-3.5"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-heading font-bold text-base text-slate-900">
                  {t.product.writeReview}
                </h3>
                <button
                  type="button"
                  onClick={() => setReviewFormOpen(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setReviewRating(s)}
                    aria-label={`${s} stars`}
                    className="p-1"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        s <= reviewRating ? 'text-amber-500 fill-current' : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={reviewAuthor}
                  onChange={(e) => setReviewAuthor(e.target.value)}
                  placeholder={t.product.reviewAuthor}
                  className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm focus:border-amber-500 focus:outline-none"
                />
                <input
                  type="text"
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  placeholder={t.product.reviewTitle}
                  className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm focus:border-amber-500 focus:outline-none"
                />
              </div>

              <textarea
                rows={3}
                value={reviewBody}
                onChange={(e) => setReviewBody(e.target.value)}
                placeholder={t.product.reviewBody}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm focus:border-amber-500 focus:outline-none"
              />

              {reviewError && <p className="text-xs font-semibold text-red-600">{reviewError}</p>}

              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-heading font-bold text-sm"
              >
                {t.product.submitReview}
              </button>
            </form>
          )}

          {filteredReviews.length === 0 ? (
            <p className="text-sm text-slate-500 py-6">{t.product.noReviews}</p>
          ) : (
            <div className="divide-y divide-slate-200">
              {filteredReviews.map((rev) => {
                const voted = helpfulReviewIds.includes(rev.id);
                return (
                  <article key={rev.id} className="py-4 first:pt-0 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center">
                          {rev.author.slice(0, 1).toUpperCase()}
                        </div>
                        <span className="text-sm font-semibold text-slate-900">{rev.author}</span>
                      </div>
                      <span className="text-xs text-slate-400">{rev.date}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <StarRating rating={rev.rating} />
                      <h4 className="text-sm font-bold text-slate-900">
                        {pickText(rev.title, locale)}
                      </h4>
                    </div>

                    <div className="flex items-center gap-2 text-[11px]">
                      {rev.verifiedPurchase && (
                        <span className="font-bold text-orange-700">
                          {t.product.verifiedPurchase}
                        </span>
                      )}
                      {rev.variantLabel && (
                        <span className="text-slate-400">| {rev.variantLabel}</span>
                      )}
                    </div>

                    <p className="text-sm text-slate-700 leading-relaxed">
                      {pickText(rev.body, locale)}
                    </p>

                    <button
                      type="button"
                      onClick={() => toggleHelpfulReview(rev.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-medium transition-colors ${
                        voted
                          ? 'border-sky-400 bg-sky-50 text-sky-800'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      {t.product.helpful} ({rev.helpfulCount + (voted ? 1 : 0)})
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="font-heading font-bold text-lg sm:text-xl text-slate-900 mb-4">
            {t.product.related}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Zoom Lightbox Modal */}
      {zoomOpen && (
        <div
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/85 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoom modal"
            className="absolute top-4 right-4 p-2 rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full aspect-square bg-white rounded-2xl overflow-hidden shadow-2xl"
          >
            <SafeImage
              src={product.images[activeImgIdx] || product.images[0]}
              alt={title}
              categoryId={product.categoryId}
              className="w-full h-full"
            />
          </div>
        </div>
      )}
    </div>
  );
}
