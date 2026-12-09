import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  LayoutGrid,
  List,
  RotateCcw,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { useTranslation } from '../i18n/translations';
import { CategoryId } from '../types';
import { formatPrice, pickText } from '../utils/format';
import { ProductCard } from '../components/common/ProductCard';
import { ProductCardSkeleton } from '../components/common/Skeleton';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'reviews';

export function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { locale, currency, t } = useTranslation();

  const categoryParam = searchParams.get('category') as CategoryId | null;
  const queryParam = searchParams.get('q') || '';
  const dealsParam = searchParams.get('deals') === '1';
  const primeParam = searchParams.get('prime') === '1';
  const sortParam = (searchParams.get('sort') as SortOption) || 'featured';

  const [minRating, setMinRating] = useState<number>(0);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minPriceUsd, setMinPriceUsd] = useState<string>('');
  const [maxPriceUsd, setMaxPriceUsd] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Trigger simulated API loading skeleton whenever URL filter criteria changes
  useEffect(() => {
    setIsLoading(true);
    const timer = window.setTimeout(() => setIsLoading(false), 260);
    return () => window.clearTimeout(timer);
  }, [categoryParam, queryParam, dealsParam, primeParam, sortParam]);

  const availableBrands = useMemo(() => {
    const base = categoryParam
      ? PRODUCTS.filter((p) => p.categoryId === categoryParam)
      : PRODUCTS;
    return Array.from(new Set(base.map((p) => p.brand))).sort();
  }, [categoryParam]);

  const filteredProducts = useMemo(() => {
    const q = queryParam.trim().toLowerCase();
    const minP = minPriceUsd ? Number(minPriceUsd) : null;
    const maxP = maxPriceUsd ? Number(maxPriceUsd) : null;

    const list = PRODUCTS.filter((p) => {
      if (categoryParam && p.categoryId !== categoryParam) return false;
      if (dealsParam && !p.lightningDeal && !(p.originalPriceUsd && p.originalPriceUsd > p.priceUsd)) {
        return false;
      }
      if (primeParam && !p.isPrime) return false;
      if (minRating > 0 && p.rating < minRating) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
      if (minP !== null && !Number.isNaN(minP) && p.priceUsd < minP) return false;
      if (maxP !== null && !Number.isNaN(maxP) && p.priceUsd > maxP) return false;
      if (q) {
        const hay = `${p.title['zh-TW']} ${p.title['en-US']} ${p.brand} ${p.subtitle['zh-TW']} ${p.subtitle['en-US']}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortParam) {
      case 'price-asc':
        sorted.sort((a, b) => a.priceUsd - b.priceUsd);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.priceUsd - a.priceUsd);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'reviews':
        sorted.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      default:
        sorted.sort((a, b) => Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)));
        break;
    }
    return sorted;
  }, [
    categoryParam,
    dealsParam,
    primeParam,
    queryParam,
    minRating,
    selectedBrands,
    minPriceUsd,
    maxPriceUsd,
    sortParam,
  ]);

  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  const clearAllFilters = () => {
    setMinRating(0);
    setSelectedBrands([]);
    setMinPriceUsd('');
    setMaxPriceUsd('');
    setSearchParams({});
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const filterSidebarContent = (
    <div className="space-y-6 text-sm">
      <div className="flex items-center justify-between">
        <h2 className="font-heading font-bold text-base text-slate-900">{t.list.filters}</h2>
        <button
          type="button"
          onClick={clearAllFilters}
          className="text-xs font-semibold text-sky-700 hover:text-amber-700 flex items-center gap-1"
        >
          <RotateCcw className="w-3 h-3" />
          {t.list.clearAll}
        </button>
      </div>

      {/* Department */}
      <div>
        <h3 className="font-bold text-slate-800 mb-2 text-xs uppercase tracking-wider">
          {t.list.department}
        </h3>
        <ul className="space-y-1.5">
          <li>
            <button
              type="button"
              onClick={() => updateParam('category', null)}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs sm:text-sm transition-colors ${
                !categoryParam
                  ? 'bg-amber-100 text-slate-900 font-bold'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t.list.allDepts}
            </button>
          </li>
          {CATEGORIES.map((cat) => (
            <li key={cat.id}>
              <button
                type="button"
                onClick={() => {
                  setSelectedBrands([]);
                  updateParam('category', cat.id);
                }}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs sm:text-sm transition-colors ${
                  categoryParam === cat.id
                    ? 'bg-amber-100 text-slate-900 font-bold'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {pickText(cat.name, locale)}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Shipping & Deals */}
      <div className="border-t border-slate-200 pt-4">
        <h3 className="font-bold text-slate-800 mb-2.5 text-xs uppercase tracking-wider">
          {t.list.shippingDeals}
        </h3>
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer text-xs sm:text-sm text-slate-700">
            <input
              type="checkbox"
              checked={primeParam}
              onChange={(e) => updateParam('prime', e.target.checked ? '1' : null)}
              className="rounded border-slate-300 text-amber-500 focus:ring-amber-400"
            />
            <span className="font-semibold text-sky-700">Prime</span>
            <span>{locale === 'zh-TW' ? '快速免運' : 'Free Shipping'}</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer text-xs sm:text-sm text-slate-700">
            <input
              type="checkbox"
              checked={dealsParam}
              onChange={(e) => updateParam('deals', e.target.checked ? '1' : null)}
              className="rounded border-slate-300 text-amber-500 focus:ring-amber-400"
            />
            <span>{t.list.dealsOnly}</span>
          </label>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="border-t border-slate-200 pt-4">
        <h3 className="font-bold text-slate-800 mb-2 text-xs uppercase tracking-wider">
          {t.list.rating}
        </h3>
        <div className="space-y-1">
          {[4.5, 4, 3].map((stars) => (
            <button
              key={stars}
              type="button"
              onClick={() => setMinRating((prev) => (prev === stars ? 0 : stars))}
              className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs transition-colors ${
                minRating === stars
                  ? 'bg-amber-100 font-bold text-slate-900'
                  : 'hover:bg-slate-100 text-slate-700'
              }`}
            >
              <span className="flex items-center text-amber-500">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span className="ml-1 font-bold text-slate-800">{stars}+</span>
              </span>
              <span>{t.list.andUp}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range (USD base) */}
      <div className="border-t border-slate-200 pt-4">
        <h3 className="font-bold text-slate-800 mb-2 text-xs uppercase tracking-wider">
          {t.list.price} (USD)
        </h3>
        <div className="flex flex-wrap gap-1.5 mb-2.5">
          {[
            { label: `< ${formatPrice(50, currency, locale)}`, min: '', max: '50' },
            { label: `${formatPrice(50, currency, locale)}–${formatPrice(150, currency, locale)}`, min: '50', max: '150' },
            { label: `> ${formatPrice(150, currency, locale)}`, min: '150', max: '' },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setMinPriceUsd(preset.min);
                setMaxPriceUsd(preset.max);
              }}
              className={`px-2.5 py-1 rounded-md text-xs border transition-colors ${
                minPriceUsd === preset.min && maxPriceUsd === preset.max
                  ? 'bg-amber-100 border-amber-400 font-bold text-slate-900'
                  : 'border-slate-200 hover:bg-slate-100 text-slate-700'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <input
            type="number"
            min={0}
            value={minPriceUsd}
            onChange={(e) => setMinPriceUsd(e.target.value)}
            placeholder={t.list.min}
            className="w-full px-2 py-1.5 rounded-lg border border-slate-300 text-xs focus:border-amber-500 focus:outline-none"
          />
          <span className="text-slate-400">-</span>
          <input
            type="number"
            min={0}
            value={maxPriceUsd}
            onChange={(e) => setMaxPriceUsd(e.target.value)}
            placeholder={t.list.max}
            className="w-full px-2 py-1.5 rounded-lg border border-slate-300 text-xs focus:border-amber-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Brands */}
      <div className="border-t border-slate-200 pt-4">
        <h3 className="font-bold text-slate-800 mb-2 text-xs uppercase tracking-wider">
          {t.list.brands}
        </h3>
        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          {availableBrands.map((brand) => (
            <label
              key={brand}
              className="flex items-center gap-2 cursor-pointer text-xs sm:text-sm text-slate-700"
            >
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="rounded border-slate-300 text-amber-500 focus:ring-amber-400"
              />
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-5">
      {/* Top Result Summary & Sort Toolbar */}
      <div className="bg-white rounded-xl border border-slate-200 p-3.5 sm:px-5 mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 font-semibold text-xs text-slate-800"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            {t.list.filters}
          </button>

          <p className="text-slate-700 font-medium">
            {t.list.showing}{' '}
            <span className="font-heading font-bold text-slate-900">
              {filteredProducts.length}
            </span>{' '}
            {t.list.results}
            {categoryParam && CATEGORY_MAP[categoryParam] && (
              <span className="ml-1 text-amber-700 font-bold">
                · {pickText(CATEGORY_MAP[categoryParam].name, locale)}
              </span>
            )}
            {queryParam && (
              <span className="ml-1 text-slate-900 font-bold">
                {t.list.forKeyword} “{queryParam}”
              </span>
            )}
          </p>
        </div>

        <div className="flex items-center gap-2.5 ml-auto">
          <div className="flex items-center gap-1.5">
            <label htmlFor="sort-select" className="text-xs text-slate-500 hidden sm:inline">
              {t.list.sortBy}:
            </label>
            <select
              id="sort-select"
              value={sortParam}
              onChange={(e) => updateParam('sort', e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm font-medium text-slate-800 focus:border-amber-500 focus:outline-none"
            >
              <option value="featured">{t.list.sortFeatured}</option>
              <option value="price-asc">{t.list.sortPriceAsc}</option>
              <option value="price-desc">{t.list.sortPriceDesc}</option>
              <option value="rating">{t.list.sortRating}</option>
              <option value="reviews">{t.list.sortReviews}</option>
            </select>
          </div>

          <div className="hidden sm:flex items-center border border-slate-300 rounded-lg overflow-hidden">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              className={`p-1.5 transition-colors ${
                viewMode === 'grid'
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              className={`p-1.5 transition-colors ${
                viewMode === 'list'
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Layout: Left Sidebar + Product Grid */}
      <div className="flex items-start gap-6">
        <aside className="hidden lg:block w-64 shrink-0 bg-white rounded-2xl border border-slate-200 p-5 sticky top-28">
          {filterSidebarContent}
        </aside>

        <div className="flex-1 min-w-0">
          {isLoading ? (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4'
                  : 'space-y-4'
              }
            >
              {Array.from({ length: 8 }).map((_, i) => (
                <ProductCardSkeleton key={i} view={viewMode} />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
              <h3 className="font-heading font-bold text-lg text-slate-900">
                {t.list.emptyTitle}
              </h3>
              <p className="text-sm text-slate-500 mt-1">{t.list.emptySub}</p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold text-sm"
              >
                <RotateCcw className="w-4 h-4" />
                {t.list.clearAll}
              </button>
            </div>
          ) : (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4'
                  : 'space-y-4'
              }
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} view={viewMode} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
          <div
            onClick={() => setMobileFilterOpen(false)}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
          />
          <aside className="relative z-10 w-80 max-w-[85vw] bg-white h-full overflow-y-auto p-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200">
              <span className="font-heading font-bold text-base text-slate-900">
                {t.list.filters}
              </span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filters"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterSidebarContent}
          </aside>
        </div>
      )}
    </div>
  );
}
