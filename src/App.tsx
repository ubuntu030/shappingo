import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { PortfolioHelper } from './components/layout/PortfolioHelper';
import { ToastContainer } from './components/common/ToastContainer';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { HomePage } from './pages/HomePage';
import { OrdersPage } from './pages/OrdersPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductListPage } from './pages/ProductListPage';
import { useTranslation } from './i18n/translations';

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, search]);
  return null;
}

function NotFoundPage() {
  const { locale } = useTranslation();
  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
      <h1 className="font-heading text-4xl font-bold text-slate-900">404</h1>
      <p className="text-slate-600 text-sm">
        {locale === 'zh-TW' ? '找不到您請求的頁面' : 'The requested page could not be found.'}
      </p>
      <Link
        to="/"
        className="inline-block px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold text-sm"
      >
        {locale === 'zh-TW' ? '返回 Shappingo 首頁' : 'Return to Shappingo Home'}
      </Link>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#F1F5F9] text-[#0F172A]">
        <Header />
        <ToastContainer />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductListPage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <PortfolioHelper />
      </div>
    </BrowserRouter>
  );
}

export default App;
