import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  ShieldCheck,
  Sparkles,
  Truck,
  Zap,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS, PRODUCT_MAP } from '../data/products';
import { useTranslation } from '../i18n/translations';
import { useShopStore } from '../store/useShopStore';
import { calcDiscountPercent, formatCountdown, formatPrice, pickText } from '../utils/format';
import { ProductCard } from '../components/common/ProductCard';
import { SafeImage } from '../components/common/SafeImage';

const HERO_SLIDES = [
  {
    id: 'slide-tech',
    badge: { 'zh-TW': '2026 旗艦工作站季', 'en-US': '2026 Pro Desk Season' },
    title: {
      'zh-TW': '打造您的高效率 4K 桌面與沉浸音場',
      'en-US': 'Upgrade Your Workspace & Studio Sound',
    },
    subtitle: {
      'zh-TW': '精選 CNC 機械鍵盤、4K 護眼顯示器與主動降噪耳機，輸入 SHAPPINGO10 再享 9 折',
      'en-US': 'Save on 4K USB-C displays, CNC mechanical keyboards, and flagship ANC headphones.',
    },
    ctaTo: '/products?category=electronics',
    image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=1400&q=80',
    gradient: 'from-slate-950/90 via-slate-900/75 to-slate-900/35',
  },
  {
    id: 'slide-home',
    badge: { 'zh-TW': '職人咖啡與居家美學', 'en-US': 'Artisan Home & Espresso' },
    title: {
      'zh-TW': '把精品手沖咖啡館與極簡居家搬進客廳',
      'en-US': 'Bring Café-Grade Rituals & Calm Home Design',
    },
    subtitle: {
      'zh-TW': '義大利幫浦半自動咖啡機、HEPA 空氣清淨機與人體工學升降桌限時直降',
      'en-US': 'Explore PID espresso machines, smart purifiers, and dual-motor standing desks.',
    },
    ctaTo: '/products?category=home',
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=1400&q=80',
    gradient: 'from-slate-950/90 via-slate-900/70 to-amber-950/35',
  },
  {
    id: 'slide-deals',
    badge: { 'zh-TW': '限時閃購高達 75 折', 'en-US': 'Lightning Deals Up to 35% Off' },
    title: {
      'zh-TW': '今日閃購特惠・Prime 會員最快隔日到貨',
      'en-US': "Today's Lightning Deals — Free Next-Day Prime Delivery",
    },
    subtitle: {
      'zh-TW': '全館 6 大精選分類、24 款雙語實境商品，支援即時搜尋與完整結帳體驗',
      'en-US': 'Discover curated deals across 6 departments with live countdowns and instant promo codes.',
    },
    ctaTo: '/products?deals=1',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=80',
    gradient: 'from-slate-950/90 via-slate-900/70 to-orange-950/35',
  },
];

export function HomePage() {
  const { locale, currency, t } = useTranslation();
  const recentlyViewed = useShopStore((s) => s.recentlyViewed);
  const user = useShopStore((s) => s.user);
  const signInDemoPrime = useShopStore((s) => s.signInDemoPrime);
  const addToCart = useShopStore((s) => s.addToCart);

  const [slideIdx, setSlideIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(14285); // ~3h 58m live countdown

  useEffect(() => {
    const slideTimer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(slideTimer);
  }, []);

  useEffect(() => {
    const countdownTimer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 14285));
    }, 1000);
    return () => window.clearInterval(countdownTimer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];
  const timer = formatCountdown(secondsLeft);

  const lightningDeals = PRODUCTS.filter((p) => Boolean(p.lightningDeal));
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8);
  const recentProducts = recentlyViewed
    .map((id) => PRODUCT_MAP[id])
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 6);

  const techQuad = PRODUCTS.filter((p) => p.categoryId === 'electronics').slice(0, 4);
  const homeQuad = PRODUCTS.filter((p) => p.categoryId === 'home').slice(0, 4);
  const lifestyleQuad = [
    PRODUCT_MAP['fash-01'],
    PRODUCT_MAP['sprt-01'],
    PRODUCT_MAP['beau-01'],
    PRODUCT_MAP['book-01'],
  ].filter(Boolean);

  return (
    <div className="pb-6">
      {/* Hero Banner Carousel */}
      <section className="relative bg-slate-900 overflow-hidden">
        <div className="max-w-[1440px] mx-auto relative h-[360px] sm:h-[430px] lg:h-[470px]">
          <SafeImage
            src={currentSlide.image}
            alt={pickText(currentSlide.title, locale)}
            priority
            className="w-full h-full object-cover"
          />
          <div
            className={`absolute inset-0 bg-gradient-to-r ${currentSlide.gradient}`}
          />
          {/* Amazon-style subtle bottom fade into slate-100 canvas */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F1F5F9] via-[#F1F5F9]/60 to-transparent" />

          <div className="absolute inset-0 flex items-center">
            <div className="px-6 sm:px-14 lg:px-20 max-w-2xl pb-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-heading font-bold uppercase tracking-wider shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                {pickText(currentSlide.badge, locale)}
              </span>
              <h1 className="mt-3 text-2xl sm:text-4xl lg:text-[42px] font-heading font-bold text-white leading-tight drop-shadow-sm">
                {pickText(currentSlide.title, locale)}
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
                {pickText(currentSlide.subtitle, locale)}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  to={currentSlide.ctaTo}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-heading font-bold text-sm shadow-lg transition-all"
                >
                  {t.home.heroShopNow}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/products?deals=1"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white backdrop-blur-xs border border-white/25 font-semibold text-sm transition-all"
                >
                  <Flame className="w-4 h-4 text-orange-400" />
                  {t.home.heroViewDeals}
                </Link>
              </div>
            </div>
          </div>

          {/* Prev / Next Controls */}
          <button
            type="button"
            onClick={() =>
              setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
            }
            aria-label="Previous slide"
            className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-10 h-14 rounded-lg bg-slate-950/35 hover:bg-slate-950/60 text-white items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
            aria-label="Next slide"
            className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-10 h-14 rounded-lg bg-slate-950/35 hover:bg-slate-950/60 text-white items-center justify-center transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setSlideIdx(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === slideIdx ? 'w-7 bg-amber-400' : 'w-2 bg-white/50 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 space-y-8">
        {/* Overlapping 4-Column Signature Amazon Quad-Cards */}
        <section className="-mt-14 sm:-mt-16 relative z-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
          {/* Card 1: Categories 2x2 */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-md p-4 sm:p-5 flex flex-col">
            <h2 className="font-heading font-bold text-base sm:text-lg text-slate-900 mb-3">
              {t.home.quadCategories}
            </h2>
            <div className="grid grid-cols-2 gap-3 flex-1">
              {CATEGORIES.slice(0, 4).map((cat) => (
                <Link
                  key={cat.id}
                  to={`/products?category=${cat.id}`}
                  className="group flex flex-col"
                >
                  <div className="aspect-square rounded-lg overflow-hidden bg-slate-100">
                    <SafeImage
                      src={cat.coverImage}
                      alt={pickText(cat.name, locale)}
                      categoryId={cat.id}
                      className="w-full h-full group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <span className="mt-1.5 text-xs font-semibold text-slate-700 group-hover:text-amber-700 truncate">
                    {pickText(cat.shortName, locale)}
                  </span>
                </Link>
              ))}
            </div>
            <Link
              to="/products"
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:text-amber-700"
            >
              {t.home.seeMore}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 2: Tech Desk 2x2 */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-md p-4 sm:p-5 flex flex-col">
            <h2 className="font-heading font-bold text-base sm:text-lg text-slate-900 mb-3">
              {t.home.quadWorkstation}
            </h2>
            <div className="grid grid-cols-2 gap-3 flex-1">
              {techQuad.map((p) => (
                <Link key={p.id} to={`/product/${p.id}`} className="group flex flex-col">
                  <div className="aspect-square rounded-lg overflow-hidden bg-slate-100">
                    <SafeImage
                      src={p.images[0]}
                      alt={pickText(p.title, locale)}
                      categoryId={p.categoryId}
                      className="w-full h-full group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <span className="mt-1.5 text-xs font-semibold text-slate-700 group-hover:text-amber-700 truncate">
                    {p.brand} · {formatPrice(p.priceUsd, currency, locale)}
                  </span>
                </Link>
              ))}
            </div>
            <Link
              to="/products?category=electronics"
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:text-amber-700"
            >
              {t.home.seeMore}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 3: Home & Espresso 2x2 */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-md p-4 sm:p-5 flex flex-col">
            <h2 className="font-heading font-bold text-base sm:text-lg text-slate-900 mb-3">
              {t.home.quadHomeLiving}
            </h2>
            <div className="grid grid-cols-2 gap-3 flex-1">
              {homeQuad.map((p) => (
                <Link key={p.id} to={`/product/${p.id}`} className="group flex flex-col">
                  <div className="aspect-square rounded-lg overflow-hidden bg-slate-100">
                    <SafeImage
                      src={p.images[0]}
                      alt={pickText(p.title, locale)}
                      categoryId={p.categoryId}
                      className="w-full h-full group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <span className="mt-1.5 text-xs font-semibold text-slate-700 group-hover:text-amber-700 truncate">
                    {p.brand} · {formatPrice(p.priceUsd, currency, locale)}
                  </span>
                </Link>
              ))}
            </div>
            <Link
              to="/products?category=home"
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:text-amber-700"
            >
              {t.home.seeMore}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 4: Curated Picks + Prime Box */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-md p-4 sm:p-5 flex flex-col">
            <h2 className="font-heading font-bold text-base sm:text-lg text-slate-900 mb-3">
              {t.home.quadPrimePerks}
            </h2>
            <div className="grid grid-cols-2 gap-3 flex-1">
              {lifestyleQuad.map((p) => (
                <Link key={p.id} to={`/product/${p.id}`} className="group flex flex-col">
                  <div className="aspect-square rounded-lg overflow-hidden bg-slate-100">
                    <SafeImage
                      src={p.images[0]}
                      alt={pickText(p.title, locale)}
                      categoryId={p.categoryId}
                      className="w-full h-full group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <span className="mt-1.5 text-xs font-semibold text-slate-700 group-hover:text-amber-700 truncate">
                    {pickText(CATEGORIES.find((c) => c.id === p.categoryId)!.shortName, locale)}
                  </span>
                </Link>
              ))}
            </div>
            <button
              type="button"
              onClick={signInDemoPrime}
              className={`mt-4 w-full py-2 px-3 rounded-xl text-xs font-bold transition-colors ${
                user.isLoggedIn && user.isPrimeMember
                  ? 'bg-sky-50 text-sky-800 border border-sky-200'
                  : 'bg-amber-400 hover:bg-amber-500 text-slate-900'
              }`}
            >
              {user.isLoggedIn && user.isPrimeMember
                ? t.home.primeActive
                : t.home.primeActivate}
            </button>
          </div>
        </section>

        {/* Value Props Trust Strip */}
        <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-heading font-bold text-slate-900">
                {t.home.primeStripTitle}
              </p>
              <p className="text-xs text-slate-500">{t.home.primeStripSub}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs font-semibold text-slate-700 shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              {locale === 'zh-TW' ? '30天安心退貨' : '30-Day Returns'}
            </span>
            <Link
              to="/products"
              className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold transition-colors"
            >
              {t.home.browseAll}
            </Link>
          </div>
        </section>

        {/* Lightning Deals with Live Countdown */}
        <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-red-600 text-white flex items-center justify-center shadow-sm">
                <Zap className="w-5 h-5 fill-current" />
              </div>
              <div>
                <h2 className="font-heading font-bold text-lg sm:text-xl text-slate-900">
                  {t.home.lightningDeals}
                </h2>
                <div className="flex items-center gap-2 text-xs text-slate-600 mt-0.5">
                  <Clock className="w-3.5 h-3.5 text-red-600" />
                  <span>{t.home.endsIn}:</span>
                  <span className="inline-flex items-center gap-1 font-heading font-bold text-red-700">
                    <kbd className="px-1.5 py-0.5 rounded bg-red-50 border border-red-200">
                      {timer.hours}
                    </kbd>
                    :
                    <kbd className="px-1.5 py-0.5 rounded bg-red-50 border border-red-200">
                      {timer.minutes}
                    </kbd>
                    :
                    <kbd className="px-1.5 py-0.5 rounded bg-red-50 border border-red-200">
                      {timer.seconds}
                    </kbd>
                  </span>
                </div>
              </div>
            </div>

            <Link
              to="/products?deals=1"
              className="inline-flex items-center gap-1 text-sm font-bold text-sky-700 hover:text-amber-700"
            >
              {t.home.heroViewDeals}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {lightningDeals.slice(0, 4).map((product) => {
              const discount = calcDiscountPercent(product.priceUsd, product.originalPriceUsd);
              const claimed = product.lightningDeal?.claimedPercent ?? 65;
              return (
                <div
                  key={product.id}
                  className="rounded-xl border border-slate-200 hover:border-red-300 p-3.5 flex flex-col transition-all bg-slate-50/40"
                >
                  <Link
                    to={`/product/${product.id}`}
                    className="relative aspect-[4/3] rounded-lg overflow-hidden bg-white mb-3"
                  >
                    <SafeImage
                      src={product.images[0]}
                      alt={pickText(product.title, locale)}
                      categoryId={product.categoryId}
                      className="w-full h-full hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-red-600 text-white text-xs font-bold shadow-sm">
                      -{discount}%
                    </span>
                  </Link>

                  <Link
                    to={`/product/${product.id}`}
                    className="text-sm font-semibold text-slate-900 hover:text-amber-700 line-clamp-2"
                  >
                    {pickText(product.title, locale)}
                  </Link>

                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-lg font-heading font-bold text-red-600">
                      {formatPrice(product.priceUsd, currency, locale)}
                    </span>
                    {product.originalPriceUsd && (
                      <span className="text-xs text-slate-400 line-through">
                        {formatPrice(product.originalPriceUsd, currency, locale)}
                      </span>
                    )}
                  </div>

                  {/* Claimed Progress Bar */}
                  <div className="mt-2.5">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600 mb-1">
                      <span>{t.home.claimed}</span>
                      <span className="text-orange-700">{claimed}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-amber-500 to-red-600"
                        style={{ width: `${claimed}%` }}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => addToCart({ productId: product.id, quantity: 1 })}
                    className="mt-3 w-full py-2 rounded-lg bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold text-xs transition-colors"
                  >
                    {t.product.addToCart}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Best Sellers Grid */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-bold text-lg sm:text-xl text-slate-900">
              {t.home.bestSellers}
            </h2>
            <Link
              to="/products?sort=rating"
              className="inline-flex items-center gap-1 text-sm font-bold text-sky-700 hover:text-amber-700"
            >
              {t.home.seeMore}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Recently Viewed Horizontal Strip */}
        {recentProducts.length > 0 && (
          <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6">
            <h2 className="font-heading font-bold text-base sm:text-lg text-slate-900 mb-4">
              {t.home.recentlyViewed}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {recentProducts.map((p) => (
                <Link
                  key={p.id}
                  to={`/product/${p.id}`}
                  className="group rounded-xl border border-slate-200 hover:border-amber-400 p-2.5 flex flex-col transition-all"
                >
                  <div className="aspect-square rounded-lg overflow-hidden bg-slate-50 mb-2">
                    <SafeImage
                      src={p.images[0]}
                      alt={pickText(p.title, locale)}
                      categoryId={p.categoryId}
                      className="w-full h-full group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <p className="text-xs font-semibold text-slate-800 line-clamp-2 group-hover:text-amber-700">
                    {pickText(p.title, locale)}
                  </p>
                  <span className="mt-auto pt-1.5 text-sm font-heading font-bold text-slate-900">
                    {formatPrice(p.priceUsd, currency, locale)}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
