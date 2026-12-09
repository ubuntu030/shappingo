import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  CreditCard,
  Lock,
  MapPin,
  PackageCheck,
  Plus,
  ShieldCheck,
  Smartphone,
  Truck,
} from 'lucide-react';
import { getEffectivePriceUsd, PRODUCT_MAP } from '../data/products';
import { useTranslation } from '../i18n/translations';
import { useShopStore } from '../store/useShopStore';
import { DeliverySpeed, Order, PaymentMethod } from '../types';
import { evaluateCoupon } from '../utils/coupons';
import {
  formatPrice,
  FREE_SHIPPING_THRESHOLD_USD,
  getEstimatedDeliveryDate,
  pickText,
} from '../utils/format';
import { SafeImage } from '../components/common/SafeImage';

export function CheckoutPage() {
  const { locale, currency, t } = useTranslation();

  const cart = useShopStore((s) => s.cart);
  const addresses = useShopStore((s) => s.addresses);
  const user = useShopStore((s) => s.user);
  const appliedCouponCode = useShopStore((s) => s.appliedCouponCode);
  const addAddress = useShopStore((s) => s.addAddress);
  const placeOrder = useShopStore((s) => s.placeOrder);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedAddressId, setSelectedAddressId] = useState<string>(addresses[0]?.id ?? '');
  const [showNewAddrForm, setShowNewAddrForm] = useState(false);

  // New Address Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [district, setDistrict] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [street, setStreet] = useState('');
  const [addrError, setAddrError] = useState('');

  // Step 2 & 3
  const [deliverySpeed, setDeliverySpeed] = useState<DeliverySpeed>(
    user.isPrimeMember ? 'prime_express' : 'standard'
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('credit_card');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8841');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvc, setCardCvc] = useState('842');
  const [paymentError, setPaymentError] = useState('');

  const [isPlacing, setIsPlacing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  const selectedItems = cart
    .filter((c) => c.selected)
    .map((item) => {
      const product = PRODUCT_MAP[item.productId];
      if (!product) return null;
      return {
        item,
        product,
        unitPriceUsd: getEffectivePriceUsd(product, item.optionId),
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotalUsd = selectedItems.reduce(
    (sum, x) => sum + x.unitPriceUsd * x.item.quantity,
    0
  );
  const couponEval = appliedCouponCode
    ? evaluateCoupon(appliedCouponCode, subtotalUsd, locale)
    : null;
  const discountUsd = couponEval?.valid ? couponEval.discountUsd : 0;

  const qualifiesFree =
    user.isPrimeMember ||
    Boolean(couponEval?.valid && couponEval.freeShipping) ||
    subtotalUsd >= FREE_SHIPPING_THRESHOLD_USD;

  let shippingUsd = 0;
  if (deliverySpeed === 'prime_express') {
    shippingUsd = user.isPrimeMember ? 0 : 9.99;
  } else if (deliverySpeed === 'standard') {
    shippingUsd = qualifiesFree ? 0 : 5.99;
  } else {
    shippingUsd = qualifiesFree ? 0 : 4.99;
  }

  const totalUsd = Math.max(0, subtotalUsd - discountUsd + shippingUsd);
  const activeAddress =
    addresses.find((a) => a.id === selectedAddressId) ?? addresses[0];

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !city.trim() || !street.trim()) {
      setAddrError(
        locale === 'zh-TW'
          ? '請填寫完整姓名、電話、城市與街道地址'
          : 'Please complete full name, phone, city, and street address.'
      );
      return;
    }
    setAddrError('');
    const created = addAddress({
      fullName: fullName.trim(),
      phone: phone.trim(),
      city: city.trim(),
      district: district.trim() || '-',
      postalCode: postalCode.trim() || '100',
      street: street.trim(),
      country: 'Taiwan',
    });
    setSelectedAddressId(created.id);
    setShowNewAddrForm(false);
    setFullName('');
    setPhone('');
    setCity('');
    setDistrict('');
    setPostalCode('');
    setStreet('');
  };

  const handleConfirmOrder = () => {
    if (!activeAddress) {
      setStep(1);
      return;
    }
    if (
      paymentMethod === 'credit_card' &&
      (!cardNumber.trim() || !cardExpiry.trim() || !cardCvc.trim())
    ) {
      setPaymentError(
        locale === 'zh-TW'
          ? '請完整填寫信用卡資訊或點擊一鍵帶入測試卡號'
          : 'Please complete card fields or click Auto-fill Demo Card.'
      );
      return;
    }
    setPaymentError('');
    setIsPlacing(true);
    window.setTimeout(() => {
      const order = placeOrder({
        address: activeAddress,
        deliverySpeed,
        paymentMethod,
      });
      setIsPlacing(false);
      if (order) {
        setCompletedOrder(order);
      }
    }, 550);
  };

  if (completedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl border border-emerald-200 shadow-lg p-6 sm:p-10 text-center space-y-5">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <PackageCheck className="w-9 h-9" />
          </div>
          <h1 className="font-heading text-2xl font-bold text-slate-900">
            {t.checkout.orderConfirmed}
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            {t.checkout.orderConfirmedSub}
          </p>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-left space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">{t.checkout.orderNumber}</span>
              <span className="font-heading font-bold text-slate-900">{completedOrder.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">{t.checkout.estDelivery}</span>
              <span className="font-semibold text-emerald-700">
                {completedOrder.estimatedDelivery}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">{t.cart.total}</span>
              <span className="font-heading font-bold text-slate-900">
                {formatPrice(completedOrder.totalUsd, currency, locale)}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              to="/orders"
              className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-heading font-bold text-sm"
            >
              {t.checkout.trackOrders}
            </Link>
            <Link
              to="/"
              className="px-6 py-3 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold text-sm"
            >
              {t.checkout.continueShop}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (selectedItems.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-heading text-xl font-bold text-slate-900">
          {t.cart.needSelect}
        </h1>
        <Link
          to="/cart"
          className="inline-block px-5 py-2.5 rounded-xl bg-amber-400 text-slate-900 font-bold text-sm"
        >
          {t.checkout.backToCart}
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-6">
      {/* Focused Checkout Sub-Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <Lock className="w-5 h-5 text-emerald-600" />
          <h1 className="font-heading text-xl sm:text-2xl font-bold text-slate-900">
            {t.checkout.title}
          </h1>
        </div>
        <Link to="/cart" className="text-xs sm:text-sm font-semibold text-sky-700 hover:underline">
          ← {t.checkout.backToCart}
        </Link>
      </div>

      {/* Stepper Indicator */}
      <div className="mb-6 flex items-center gap-2 sm:gap-4 max-w-2xl">
        {[
          { num: 1 as const, label: t.checkout.step1 },
          { num: 2 as const, label: t.checkout.step2 },
          { num: 3 as const, label: t.checkout.step3 },
        ].map((s, idx) => {
          const done = step > s.num;
          const active = step === s.num;
          return (
            <div key={s.num} className="flex items-center gap-2 flex-1">
              <button
                type="button"
                onClick={() => s.num < step && setStep(s.num)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                  active
                    ? 'bg-slate-900 text-amber-400'
                    : done
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-200 text-slate-500'
                }`}
              >
                <span>{done ? '✓' : s.num}</span>
                <span className="hidden sm:inline">{s.label}</span>
              </button>
              {idx < 2 && <div className="flex-1 h-0.5 bg-slate-200" />}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 3-Step Flow (8 cols) */}
        <div className="lg:col-span-8 space-y-5">
          {/* STEP 1: Shipping Address */}
          <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading font-bold text-lg text-slate-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-amber-500" />
                1. {t.checkout.step1}
              </h2>
              {step !== 1 && (
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-bold text-sky-700 hover:underline"
                >
                  {locale === 'zh-TW' ? '變更' : 'Change'}
                </button>
              )}
            </div>

            {step === 1 ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {addresses.map((addr) => {
                    const active = addr.id === selectedAddressId;
                    return (
                      <button
                        key={addr.id}
                        type="button"
                        onClick={() => setSelectedAddressId(addr.id)}
                        className={`text-left p-4 rounded-xl border-2 transition-all ${
                          active
                            ? 'border-amber-500 bg-amber-50/50'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-slate-900">{addr.fullName}</span>
                          {active && <CheckCircle2 className="w-4 h-4 text-amber-600" />}
                        </div>
                        <p className="text-xs text-slate-600 mt-1">{addr.phone}</p>
                        <p className="text-xs text-slate-700 mt-1">
                          {addr.postalCode} {addr.city} {addr.district} {addr.street}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {!showNewAddrForm ? (
                  <button
                    type="button"
                    onClick={() => setShowNewAddrForm(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:underline"
                  >
                    <Plus className="w-4 h-4" />
                    {t.checkout.addNewAddr}
                  </button>
                ) : (
                  <form
                    onSubmit={handleSaveAddress}
                    className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={t.checkout.fullName}
                        className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                      />
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.checkout.phone}
                        className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                      />
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder={t.checkout.city}
                        className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                      />
                      <input
                        type="text"
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        placeholder={t.checkout.district}
                        className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                      />
                      <input
                        type="text"
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        placeholder={t.checkout.postal}
                        className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                      />
                      <input
                        type="text"
                        value={street}
                        onChange={(e) => setStreet(e.target.value)}
                        placeholder={t.checkout.street}
                        className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                      />
                    </div>
                    {addrError && (
                      <p role="alert" className="text-xs font-semibold text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {addrError}
                      </p>
                    )}
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-bold"
                      >
                        {t.checkout.saveUseAddr}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowNewAddrForm(false)}
                        className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-600"
                      >
                        {locale === 'zh-TW' ? '取消' : 'Cancel'}
                      </button>
                    </div>
                  </form>
                )}

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-heading font-bold text-sm"
                  >
                    {t.checkout.nextDelivery}
                  </button>
                </div>
              </div>
            ) : (
              activeAddress && (
                <p className="text-sm text-slate-600">
                  <strong>{activeAddress.fullName}</strong> · {activeAddress.postalCode}{' '}
                  {activeAddress.city} {activeAddress.district} {activeAddress.street}
                </p>
              )
            )}
          </section>

          {/* STEP 2: Delivery Speed */}
          <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading font-bold text-lg text-slate-900 flex items-center gap-2">
                <Truck className="w-5 h-5 text-sky-600" />
                2. {t.checkout.step2}
              </h2>
              {step > 2 && (
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-xs font-bold text-sky-700 hover:underline"
                >
                  {locale === 'zh-TW' ? '變更' : 'Change'}
                </button>
              )}
            </div>

            {step === 2 ? (
              <div className="space-y-3">
                {[
                  {
                    id: 'prime_express' as const,
                    title: t.checkout.primeExpress,
                    eta: getEstimatedDeliveryDate(1, locale),
                    costUsd: user.isPrimeMember ? 0 : 9.99,
                  },
                  {
                    id: 'standard' as const,
                    title: t.checkout.standardDel,
                    eta: getEstimatedDeliveryDate(4, locale),
                    costUsd: qualifiesFree ? 0 : 5.99,
                  },
                  {
                    id: 'scheduled' as const,
                    title: t.checkout.scheduledDel,
                    eta: getEstimatedDeliveryDate(6, locale),
                    costUsd: qualifiesFree ? 0 : 4.99,
                  },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      deliverySpeed === opt.id
                        ? 'border-amber-500 bg-amber-50/50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="deliverySpeed"
                        checked={deliverySpeed === opt.id}
                        onChange={() => setDeliverySpeed(opt.id)}
                        className="text-amber-500 focus:ring-amber-400"
                      />
                      <div>
                        <p className="text-sm font-bold text-slate-900">{opt.title}</p>
                        <p className="text-xs text-emerald-700 font-semibold mt-0.5">
                          {t.checkout.estDelivery}: {opt.eta}
                        </p>
                      </div>
                    </div>
                    <span className="font-heading font-bold text-sm text-slate-900">
                      {opt.costUsd === 0 ? t.cart.free : formatPrice(opt.costUsd, currency, locale)}
                    </span>
                  </label>
                ))}

                <div className="pt-2 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700"
                  >
                    {t.checkout.prevStep}
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-heading font-bold text-sm"
                  >
                    {t.checkout.nextPayment}
                  </button>
                </div>
              </div>
            ) : (
              step > 2 && (
                <p className="text-sm text-slate-600">
                  {deliverySpeed === 'prime_express'
                    ? t.checkout.primeExpress
                    : deliverySpeed === 'standard'
                      ? t.checkout.standardDel
                      : t.checkout.scheduledDel}
                </p>
              )
            )}
          </section>

          {/* STEP 3: Payment & Confirm */}
          <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
            <h2 className="font-heading font-bold text-lg text-slate-900 flex items-center gap-2 mb-4">
              <CreditCard className="w-5 h-5 text-emerald-600" />
              3. {t.checkout.step3}
            </h2>

            {step === 3 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    { id: 'credit_card' as const, label: t.checkout.creditCard, icon: CreditCard },
                    { id: 'mobile_pay' as const, label: t.checkout.mobilePay, icon: Smartphone },
                    { id: 'cod' as const, label: t.checkout.cod, icon: ShieldCheck },
                  ].map((pm) => {
                    const Icon = pm.icon;
                    const active = paymentMethod === pm.id;
                    return (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setPaymentMethod(pm.id)}
                        className={`p-3 rounded-xl border-2 text-left flex items-center gap-2.5 text-xs font-bold transition-all ${
                          active
                            ? 'border-amber-500 bg-amber-50 text-slate-900'
                            : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Icon className="w-4 h-4 text-amber-600 shrink-0" />
                        <span>{pm.label}</span>
                      </button>
                    );
                  })}
                </div>

                {paymentMethod === 'credit_card' && (
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-700">
                        {t.checkout.creditCard}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setCardNumber('4532 8910 2234 8841');
                          setCardExpiry('08/29');
                          setCardCvc('842');
                          setPaymentError('');
                        }}
                        className="text-xs font-bold text-sky-700 hover:underline"
                      >
                        {t.checkout.fillDemoCard}
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder={t.checkout.cardNumber}
                        className="sm:col-span-2 px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                      />
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder={t.checkout.expiry}
                        className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                      />
                      <input
                        type="text"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        placeholder={t.checkout.cvc}
                        className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                      />
                    </div>
                  </div>
                )}

                {paymentError && (
                  <p role="alert" className="text-xs font-semibold text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {paymentError}
                  </p>
                )}

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-4 py-3 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700"
                  >
                    {t.checkout.prevStep}
                  </button>
                  <button
                    type="button"
                    disabled={isPlacing}
                    onClick={handleConfirmOrder}
                    className="flex-1 sm:flex-none px-8 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:bg-slate-300 text-white font-heading font-bold text-sm shadow-md transition-colors"
                  >
                    {isPlacing ? t.checkout.processing : t.checkout.placeOrder}
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Right: Sticky Order Summary Sidebar (4 cols) */}
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 space-y-4 sticky top-28">
          <h2 className="font-heading font-bold text-lg text-slate-900">
            {t.cart.summary} ({selectedItems.length})
          </h2>

          <ul className="divide-y divide-slate-100 max-h-64 overflow-y-auto pr-1">
            {selectedItems.map(({ item, product, unitPriceUsd }) => (
              <li key={item.key} className="py-2.5 flex items-center gap-3">
                <SafeImage
                  src={product.images[0]}
                  alt={pickText(product.title, locale)}
                  categoryId={product.categoryId}
                  className="w-12 h-12 rounded-lg shrink-0 border border-slate-200"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-900 truncate">
                    {pickText(product.title, locale)}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {t.product.quantity}: {item.quantity}
                  </p>
                </div>
                <span className="text-xs font-heading font-bold text-slate-900 shrink-0">
                  {formatPrice(unitPriceUsd * item.quantity, currency, locale)}
                </span>
              </li>
            ))}
          </ul>

          <div className="border-t border-slate-200 pt-3 space-y-2 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>{t.cart.subtotal}</span>
              <span>{formatPrice(subtotalUsd, currency, locale)}</span>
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
              <span>{shippingUsd === 0 ? t.cart.free : formatPrice(shippingUsd, currency, locale)}</span>
            </div>
            <div className="flex justify-between items-baseline border-t border-slate-200 pt-3">
              <span className="font-heading font-bold text-base text-slate-900">
                {t.cart.total}
              </span>
              <span className="font-heading font-bold text-2xl text-orange-600">
                {formatPrice(totalUsd, currency, locale)}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
