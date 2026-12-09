import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Search, TrendingUp, X } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { PRODUCTS } from '../../data/products';
import { useTranslation } from '../../i18n/translations';
import { useShopStore } from '../../store/useShopStore';
import { CategoryId } from '../../types';
import { formatPrice, pickText } from '../../utils/format';
import { SafeImage } from '../common/SafeImage';

const TRENDING_TAGS: Record<'zh-TW' | 'en-US', string[]> = {
  'zh-TW': ['降噪耳機', '機械鍵盤', '4K 螢幕', '咖啡機', '後背包', '吹風機'],
  'en-US': ['Headphones', 'Mechanical Keyboard', '4K Monitor', 'Espresso', 'Backpack', 'Hair Dryer'],
};

export function SearchBar() {
  const navigate = useNavigate();
  const { locale, currency, t } = useTranslation();
  const searchHistory = useShopStore((s) => s.searchHistory);
  const addSearchHistory = useShopStore((s) => s.addSearchHistory);
  const clearSearchHistory = useShopStore((s) => s.clearSearchHistory);

  const [selectedCat, setSelectedCat] = useState<CategoryId | 'all'>('all');
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const liveMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter((p) => {
      if (selectedCat !== 'all' && p.categoryId !== selectedCat) return false;
      const haystack = `${p.title['zh-TW']} ${p.title['en-US']} ${p.brand} ${p.subtitle['zh-TW']} ${p.subtitle['en-US']}`.toLowerCase();
      return haystack.includes(q);
    }).slice(0, 5);
  }, [query, selectedCat]);

  const executeSearch = (targetQuery = query, targetCat = selectedCat) => {
    const trimmed = targetQuery.trim();
    if (trimmed) {
      addSearchHistory(trimmed);
    }
    setIsOpen(false);
    const params = new URLSearchParams();
    if (targetCat !== 'all') params.set('category', targetCat);
    if (trimmed) params.set('q', trimmed);
    const qs = params.toString();
    navigate(qs ? `/products?${qs}` : '/products');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeSearch();
  };

  return (
    <div ref={containerRef} className="relative flex-1 min-w-0">
      <form
        onSubmit={handleSubmit}
        role="search"
        className="flex h-10 rounded-lg overflow-hidden bg-white ring-2 ring-transparent focus-within:ring-amber-400 transition-shadow shadow-sm"
      >
        <label htmlFor="scoped-category-select" className="sr-only">
          {t.nav.allDepartments}
        </label>
        <select
          id="scoped-category-select"
          value={selectedCat}
          onChange={(e) => setSelectedCat(e.target.value as CategoryId | 'all')}
          className="hidden sm:block h-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold px-2.5 border-r border-slate-300 focus:outline-none max-w-[130px] truncate transition-colors"
        >
          <option value="all">{t.nav.allDepartments}</option>
          {CATEGORIES.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {pickText(cat.shortName, locale)}
            </option>
          ))}
        </select>

        <div className="relative flex-1 flex items-center min-w-0">
          <input
            type="text"
            value={query}
            onFocus={() => setIsOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setIsOpen(false);
            }}
            placeholder={t.nav.searchPlaceholder}
            aria-label={t.nav.searchPlaceholder}
            className="w-full h-full px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="p-1 mr-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <button
          type="submit"
          aria-label={t.nav.searchBtn}
          className="px-4 h-full bg-amber-400 hover:bg-amber-500 text-slate-900 flex items-center justify-center transition-colors shrink-0"
        >
          <Search className="w-5 h-5 stroke-[2.25]" />
        </button>
      </form>

      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-1.5 bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden z-50 text-slate-900">
          {query.trim() ? (
            <div className="p-2">
              <div className="px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
                <span>{t.nav.liveMatches}</span>
                <button
                  type="button"
                  onClick={() => executeSearch()}
                  className="text-sky-700 hover:underline font-semibold normal-case"
                >
                  {locale === 'zh-TW' ? `查看「${query.trim()}」所有結果 →` : `See all results for "${query.trim()}" →`}
                </button>
              </div>
              {liveMatches.length > 0 ? (
                <ul className="divide-y divide-slate-100">
                  {liveMatches.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          addSearchHistory(query.trim());
                          setIsOpen(false);
                          navigate(`/product/${item.id}`);
                        }}
                        className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 text-left transition-colors"
                      >
                        <SafeImage
                          src={item.images[0]}
                          alt={pickText(item.title, locale)}
                          categoryId={item.categoryId}
                          className="w-11 h-11 rounded-md shrink-0 border border-slate-200"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate">
                            {pickText(item.title, locale)}
                          </p>
                          <p className="text-xs text-slate-500">
                            {item.brand} · ★ {item.rating.toFixed(1)}
                          </p>
                        </div>
                        <span className="text-sm font-heading font-bold text-slate-900 shrink-0">
                          {formatPrice(item.priceUsd, currency, locale)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-3 py-4 text-sm text-slate-500 text-center">
                  {locale === 'zh-TW'
                    ? '按 Enter 搜尋完整商品庫，或試試其他關鍵字。'
                    : 'Press Enter to search the full catalog, or try another term.'}
                </p>
              )}
            </div>
          ) : (
            <div className="p-3 space-y-3">
              {searchHistory.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-1.5 px-1">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <Clock className="w-3.5 h-3.5" />
                      {t.nav.recentSearches}
                    </span>
                    <button
                      type="button"
                      onClick={clearSearchHistory}
                      className="text-xs text-slate-400 hover:text-red-600 transition-colors"
                    >
                      {t.nav.clearHistory}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {searchHistory.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => {
                          setQuery(term);
                          executeSearch(term);
                        }}
                        className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-slate-900 text-xs font-medium transition-colors"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center gap-1.5 mb-1.5 px-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <TrendingUp className="w-3.5 h-3.5 text-orange-600" />
                  {t.nav.trendingSearches}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {TRENDING_TAGS[locale].map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        setQuery(tag);
                        executeSearch(tag, 'all');
                      }}
                      className="px-2.5 py-1 rounded-full border border-slate-200 hover:border-amber-400 hover:bg-amber-50 text-slate-700 text-xs font-medium transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
