import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import {
  Building2,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Droplets,
  Layers,
  Leaf,
  Lock,
  Minus,
  Plus,
  QrCode,
  Recycle,
  ScanLine,
  Shirt,
  ShoppingBag,
  Trash2,
  Wallet,
  X,
} from 'lucide-react';
import {
  formatIdr,
  formatProductSize,
  Language,
  Product,
  ProductColorVariant,
  ProductSize,
  TRANSLATIONS,
} from '../data/content';
import {
  aggregateEcoImpact,
  getActiveImpactMetrics,
  ImpactMetricKey,
} from '../data/ecoImpact';
import { getMixMatchSlot, MixMatchSlot } from '../data/mixMatch';
import { RecoloredProductImage } from './RecoloredProductImage';

type PaymentMethodId = 'qris' | 'credit_card' | 'virtual_account' | 'ewallet';
type VaBankId = 'BCA' | 'Mandiri' | 'BNI' | 'BRI';
type EwalletProviderId = 'GoPay' | 'OVO' | 'DANA' | 'ShopeePay';

interface ConfirmedOrderSnapshot {
  ref: string;
  total: number;
  customerName: string;
  customerPhone: string;
  paymentMethod: PaymentMethodId;
  paymentTitle: string;
  paymentDetail: string;
  vaNumber?: string;
}

const VA_BANKS: Array<{ id: VaBankId; prefix: string }> = [
  { id: 'BCA', prefix: '3901' },
  { id: 'Mandiri', prefix: '88608' },
  { id: 'BNI', prefix: '8810' },
  { id: 'BRI', prefix: '26215' },
];

const EWALLET_PROVIDERS: EwalletProviderId[] = ['GoPay', 'OVO', 'DANA', 'ShopeePay'];

const QRIS_SCANNED_IMAGE =
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_21.49.55_686097b8.jpeg';

function QrisPreviewGraphic({
  label,
  onSimulateScan,
}: {
  label: string;
  onSimulateScan: () => void;
}) {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    let active = true;
    const targetUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/?qris=1`
        : QRIS_SCANNED_IMAGE;

    QRCode.toDataURL(targetUrl, {
      width: 320,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#000000',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  return (
    <button
      type="button"
      onClick={onSimulateScan}
      aria-label={label}
      className="group relative mx-auto block rounded-xl bg-[#FFFFFF] p-2.5 border border-[#E2DDD0] hover:border-[#4A5D3F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
    >
      {qrDataUrl ? (
        <img
          src={qrDataUrl}
          alt={label}
          className="w-44 h-44 mx-auto block rounded-md"
        />
      ) : (
        <div className="w-44 h-44 mx-auto rounded-md bg-[#F2EFE7] flex items-center justify-center">
          <QrCode className="w-10 h-10 text-[#5C5E58]" aria-hidden="true" />
        </div>
      )}
    </button>
  );
}

function formatCardNumberInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiryInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function detectCardBrand(digits: string): string {
  if (digits.startsWith('4')) return 'VISA';
  if (/^(5[1-5]|2[2-7])/.test(digits)) return 'Mastercard';
  if (/^35/.test(digits)) return 'JCB';
  return 'Card';
}

function buildVaNumber(bank: VaBankId, phone: string): string {
  const bankMeta = VA_BANKS.find((b) => b.id === bank) ?? VA_BANKS[0];
  const phoneDigits = phone.replace(/\D/g, '');
  const suffix = (phoneDigits.length >= 8 ? phoneDigits.slice(-10) : '0812345678').padStart(
    10,
    '0'
  );
  const full = `${bankMeta.prefix}${suffix}`;
  return full.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function renderCartImpactIcon(key: ImpactMetricKey) {
  const cls = 'w-3.5 h-3.5 text-[#4A5D3F] shrink-0 mt-0.5';
  switch (key) {
    case 'rpetBottles':
      return <Recycle className={cls} aria-hidden="true" />;
    case 'rubberGrams':
      return <Layers className={cls} aria-hidden="true" />;
    case 'waterLiters':
      return <Droplets className={cls} aria-hidden="true" />;
    case 'textileGrams':
      return <Shirt className={cls} aria-hidden="true" />;
    case 'carbonKg':
      return <Leaf className={cls} aria-hidden="true" />;
  }
}

export interface CartItem {
  product: Product;
  size: ProductSize;
  color: ProductColorVariant;
  unitPrice: number;
  quantity: number;
  mixMatchSlot?: MixMatchSlot;
}

interface CartDrawerProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, size: ProductSize, colorId: string, delta: number) => void;
  onRemoveItem: (productId: string, size: ProductSize, colorId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  lang,
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');

  // Payment method state
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('qris');
  const [selectedBank, setSelectedBank] = useState<VaBankId>('BCA');
  const [selectedEwallet, setSelectedEwallet] = useState<EwalletProviderId>('GoPay');
  const [ewalletPhone, setEwalletPhone] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrderSnapshot | null>(null);
  const [isQrisModalOpen, setIsQrisModalOpen] = useState(false);

  const previewVaNumber = useMemo(
    () => buildVaNumber(selectedBank, customerPhone),
    [selectedBank, customerPhone]
  );

  if (!isOpen) return null;

  const t = TRANSLATIONS[lang].cart;
  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const slotPresence = items.reduce(
    (acc, item) => {
      const slot = item.mixMatchSlot ?? getMixMatchSlot(item.product);
      acc[slot] = true;
      return acc;
    },
    { top: false, outer: false, bottom: false, footwear: false }
  );
  const hasCompleteBundle =
    slotPresence.top && slotPresence.bottom && slotPresence.footwear;
  const bundleDiscount = hasCompleteBundle ? Math.round(subtotal * 0.1) : 0;
  const finalTotal = subtotal - bundleDiscount;
  const cartImpact = aggregateEcoImpact(
    items.map((item) => ({ product: item.product, quantity: item.quantity }))
  );
  const activeImpactMetrics = getActiveImpactMetrics(cartImpact, lang);

  const paymentOptions: Array<{
    id: PaymentMethodId;
    title: string;
    hint: string;
    icon: typeof QrCode;
  }> = [
    {
      id: 'qris',
      title: t.paymentQris,
      hint: t.paymentQrisHint,
      icon: QrCode,
    },
    {
      id: 'credit_card',
      title: t.paymentCreditCard,
      hint: t.paymentCreditCardHint,
      icon: CreditCard,
    },
    {
      id: 'virtual_account',
      title: t.paymentVa,
      hint: t.paymentVaHint,
      icon: Building2,
    },
    {
      id: 'ewallet',
      title: t.paymentEwallet,
      hint: t.paymentEwalletHint,
      icon: Wallet,
    },
  ];

  const handleCopyText = (text: string, key: string) => {
    const clean = text.replace(/\s+/g, '');
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(clean).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 1800);
  };

  const resetSensitiveFields = () => {
    setCardHolder('');
    setCardNumber('');
    setCardExpiry('');
    setCardCvv('');
    setPaymentError(null);
  };

  const handleClose = () => {
    if (step === 'success') {
      setStep('cart');
      setConfirmedOrder(null);
    }
    setIsQrisModalOpen(false);
    resetSensitiveFields();
    onClose();
  };

  const handleSelectPaymentMethod = (method: PaymentMethodId) => {
    setPaymentMethod(method);
    setPaymentError(null);
    if (method === 'ewallet' && !ewalletPhone && customerPhone) {
      setEwalletPhone(customerPhone);
    }
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentError(null);

    let paymentTitle: string = t.paymentQris;
    let paymentDetail: string = t.paymentQrisMerchant;
    let vaNumber: string | undefined;

    if (paymentMethod === 'credit_card') {
      const digits = cardNumber.replace(/\D/g, '');
      if (!cardHolder.trim()) {
        setPaymentError(t.validationCardHolder);
        return;
      }
      if (digits.length !== 16) {
        setPaymentError(t.validationCardNumber);
        return;
      }
      const expiryMatch = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(cardExpiry.trim());
      if (!expiryMatch) {
        setPaymentError(t.validationCardExpiry);
        return;
      }
      const cvvDigits = cardCvv.replace(/\D/g, '');
      if (cvvDigits.length < 3 || cvvDigits.length > 4) {
        setPaymentError(t.validationCardCvv);
        return;
      }
      const brand = detectCardBrand(digits);
      paymentTitle = t.paymentCreditCard;
      paymentDetail = `${brand} •••• ${digits.slice(-4)}`;
    } else if (paymentMethod === 'virtual_account') {
      vaNumber = buildVaNumber(selectedBank, customerPhone);
      paymentTitle = `${t.paymentVa} ${selectedBank}`;
      paymentDetail = vaNumber;
    } else if (paymentMethod === 'ewallet') {
      const effectivePhone = (ewalletPhone || customerPhone).trim();
      const phoneDigits = effectivePhone.replace(/\D/g, '');
      if (phoneDigits.length < 10) {
        setPaymentError(t.validationEwalletPhone);
        return;
      }
      paymentTitle = `${t.paymentEwallet} (${selectedEwallet})`;
      paymentDetail = effectivePhone;
    }

    const randomCode = `ERK-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrder({
      ref: randomCode,
      total: finalTotal,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      paymentMethod,
      paymentTitle,
      paymentDetail,
      vaNumber,
    });
    resetSensitiveFields();
    setStep('success');
    onClearCart();
  };

  const cardDigits = cardNumber.replace(/\D/g, '');
  const detectedCardBrand = cardDigits.length > 0 ? detectCardBrand(cardDigits) : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-black/45 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer Panel */}
      <div
        data-a11y-filter-target="true"
        className="relative z-10 w-full max-w-md bg-[#F9F8F4] h-full flex flex-col border-l border-[#E2DDD0] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2DDD0] bg-[#FFFFFF]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#4A5D3F]" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-[#1E201D]">{t.title}</h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={TRANSLATIONS[lang].controls.close}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#5C5E58] hover:text-[#1E201D] hover:bg-[#F2EFE7] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === 'success' && confirmedOrder ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#E9EDE4] text-[#4A5D3F] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#1E201D]">
                {t.orderSuccessTitle}
              </h3>
              <p className="text-sm text-[#5C5E58] max-w-xs mx-auto leading-relaxed">
                {t.orderSuccessDesc}
              </p>

              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E2DDD0] text-left space-y-3">
                <div>
                  <p className="text-xs text-[#5C5E58]">{t.orderCodeLabel}</p>
                  <p className="font-mono text-base font-semibold text-[#1E201D] tabular-nums">
                    {confirmedOrder.ref}
                  </p>
                </div>

                {confirmedOrder.customerName && (
                  <p className="text-xs text-[#5C5E58] border-t border-[#EFECE3] pt-2.5">
                    {confirmedOrder.customerName} · {confirmedOrder.customerPhone}
                  </p>
                )}

                <div className="border-t border-[#EFECE3] pt-2.5 space-y-1.5 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[#5C5E58]">{t.paymentMethodLabel}</span>
                    <div className="text-right">
                      <p className="font-semibold text-[#1E201D]">
                        {confirmedOrder.paymentTitle}
                      </p>
                      {!confirmedOrder.vaNumber && (
                        <p className="text-[11px] font-mono text-[#5C5E58] mt-0.5">
                          {confirmedOrder.paymentDetail}
                        </p>
                      )}
                    </div>
                  </div>

                  {confirmedOrder.vaNumber && (
                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <span className="font-mono font-semibold text-[#1E201D] tabular-nums">
                        {confirmedOrder.vaNumber}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyText(confirmedOrder.vaNumber!, 'receipt-va')}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#D4CFC2] bg-[#F9F8F4] text-[11px] font-medium text-[#1E201D] hover:bg-[#EFECE3] transition-colors"
                      >
                        {copiedKey === 'receipt-va' ? (
                          <>
                            <Check className="w-3 h-3 text-[#4A5D3F]" aria-hidden="true" />
                            <span>{t.copiedCode}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" aria-hidden="true" />
                            <span>{t.copyCode}</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <span className="text-[#5C5E58]">{t.paymentStatusLabel}</span>
                    <span className="font-medium text-[#4A5D3F]">
                      {confirmedOrder.paymentMethod === 'virtual_account'
                        ? t.paymentStatusPendingVa
                        : t.paymentStatusPaid}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EFECE3] text-sm">
                    <span className="font-semibold text-[#1E201D]">{t.totalPaidLabel}</span>
                    <span className="font-mono font-semibold text-[#1E201D] tabular-nums">
                      {formatIdr(confirmedOrder.total)}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3 px-4 rounded-lg bg-[#4A5D3F] text-[#F9F8F4] text-sm font-semibold hover:bg-[#38482F] transition-colors"
              >
                {t.continueShopping}
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingBag className="w-10 h-10 mx-auto text-[#B5B0A3]" strokeWidth={1.5} />
              <p className="font-display text-lg font-medium text-[#1E201D]">{t.empty}</p>
              <p className="text-xs sm:text-sm text-[#5C5E58] max-w-xs mx-auto leading-relaxed">
                {t.emptyHint}
              </p>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-4">
              {items.map((item) => {
                const title = lang === 'id' ? item.product.name : item.product.nameEn;
                const colorLabel = lang === 'id' ? item.color.name : item.color.nameEn;
                return (
                  <div
                    key={`${item.product.id}-${String(item.size)}-${item.color.id}`}
                    className="flex gap-4 p-4 rounded-xl bg-[#FFFFFF] border border-[#E2DDD0]"
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#F2EFE7] shrink-0">
                      <RecoloredProductImage
                        src={item.product.image}
                        maskBaseSrc={item.product.maskBaseImage}
                        maskSrc={item.product.maskImage}
                        autoMaskMode={item.product.autoMaskMode}
                        basePhotoColorId={item.product.basePhotoColorId}
                        nativeBaseColorId={item.product.nativeBaseColorId}
                        defaultColorId={item.product.defaultColorId ?? item.product.colors[0].id}
                        activeColorId={item.color.id}
                        activeColorHex={item.color.hex}
                        alt={`${title} - ${colorLabel}`}
                        fallbackLabel={title}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#1E201D] truncate">
                          {title}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.product.id, item.size, item.color.id)}
                          aria-label="Remove item"
                          className="text-[#8C8A82] hover:text-[#1E201D] p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#5C5E58] mt-0.5 flex items-center gap-1.5 flex-wrap">
                        <span className="font-mono">
                          {t.size}: {formatProductSize(item.size)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <span
                            className="inline-block w-2.5 h-2.5 rounded-full border border-[#D4CFC2]"
                            style={{ backgroundColor: item.color.hex }}
                            aria-hidden="true"
                          />
                          <span>{colorLabel}</span>
                        </span>
                      </p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-[#E2DDD0] rounded-lg bg-[#F9F8F4]">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(item.product.id, item.size, item.color.id, -1)
                            }
                            aria-label="Decrease quantity"
                            className="w-7 h-7 inline-flex items-center justify-center text-[#1E201D] hover:bg-[#EFECE3]"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-mono tabular-nums font-medium">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(item.product.id, item.size, item.color.id, 1)
                            }
                            aria-label="Increase quantity"
                            className="w-7 h-7 inline-flex items-center justify-center text-[#1E201D] hover:bg-[#EFECE3]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-mono text-sm font-semibold text-[#1E201D] tabular-nums">
                          {formatIdr(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Dynamic Environmental Impact Summary of Cart (only non-zero metrics) */}
              {activeImpactMetrics.length > 0 && (
                <div className="p-4 rounded-xl bg-[#E9EDE4] border border-[#D4DEC9] space-y-2">
                  <p className="text-xs font-semibold text-[#38482F]">
                    {t.impactSummary}
                  </p>
                  <ul className="space-y-1.5">
                    {activeImpactMetrics.map((metric) => (
                      <li
                        key={metric.key}
                        className="flex items-start gap-2 text-xs text-[#38482F] tabular-nums leading-snug"
                      >
                        {renderCartImpactIcon(metric.key)}
                        <span>{metric.cartSentence}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <form id="checkout-sim-form" onSubmit={handleConfirmOrder} className="space-y-5">
              {/* Shipping Details */}
              <div className="space-y-3.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#4A5D3F]">
                  {t.shippingSectionTitle}
                </h3>
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-medium text-[#1E201D] mb-1.5"
                  >
                    {t.customerName}
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Raka Pratama"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#D4CFC2] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs font-medium text-[#1E201D] mb-1.5"
                  >
                    {t.customerPhone}
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="0812-3456-7890"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#D4CFC2] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-medium text-[#1E201D] mb-1.5"
                  >
                    {t.customerAddress}
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={2}
                    required
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder="Jl. Merdeka No. 18, Bandung"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#D4CFC2] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
                  />
                </div>
              </div>

              {/* Payment Method Selection */}
              <div className="space-y-3 pt-4 border-t border-[#E2DDD0]">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#4A5D3F]">
                  {t.paymentSectionTitle}
                </h3>

                <div
                  role="radiogroup"
                  aria-label={t.paymentSectionTitle}
                  className="space-y-2"
                >
                  {paymentOptions.map((option) => {
                    const Icon = option.icon;
                    const isSelected = paymentMethod === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleSelectPaymentMethod(option.id)}
                        className={`w-full text-left p-3 rounded-xl border transition-colors flex items-center gap-3 ${
                          isSelected
                            ? 'bg-[#FFFFFF] border-[#4A5D3F] ring-1 ring-[#4A5D3F]'
                            : 'bg-[#FFFFFF] border-[#E2DDD0] hover:border-[#B5B0A3]'
                        }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                            isSelected
                              ? 'bg-[#4A5D3F] text-[#F9F8F4]'
                              : 'bg-[#F2EFE7] text-[#4A5D3F]'
                          }`}
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-[#1E201D] leading-tight">
                            {option.title}
                          </p>
                          <p className="text-[11px] text-[#5C5E58] mt-0.5 leading-snug">
                            {option.hint}
                          </p>
                        </div>
                        <span
                          aria-hidden="true"
                          className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            isSelected
                              ? 'border-[#4A5D3F] bg-[#4A5D3F]'
                              : 'border-[#B5B0A3] bg-[#FFFFFF]'
                          }`}
                        >
                          {isSelected && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF]" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Method-Specific Interactive Details */}
                <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E2DDD0] space-y-3">
                  {paymentMethod === 'qris' && (
                    <div className="text-center space-y-2.5">
                      <div className="flex items-center justify-between text-xs border-b border-[#EFECE3] pb-2">
                        <span className="font-semibold text-[#1E201D]">
                          {t.paymentQrisMerchant}
                        </span>
                        <span className="font-mono font-semibold text-[#4A5D3F] tabular-nums">
                          {formatIdr(finalTotal)}
                        </span>
                      </div>
                      <QrisPreviewGraphic
                        label={`${t.paymentQris} - ${t.paymentQrisMerchant}`}
                        onSimulateScan={() => setIsQrisModalOpen(true)}
                      />
                      <p className="text-[11px] font-mono text-[#5C5E58]">
                        NMID: ID1026041893204
                      </p>
                      <button
                        type="button"
                        onClick={() => setIsQrisModalOpen(true)}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#4A5D3F] bg-[#E9EDE4] text-xs font-semibold text-[#38482F] hover:bg-[#DCE4D4] transition-colors"
                      >
                        <ScanLine className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.paymentQrisScanBtn}</span>
                      </button>
                      <p className="text-xs text-[#5C5E58] leading-relaxed">
                        {t.paymentQrisInstruction}
                      </p>
                    </div>
                  )}

                  {paymentMethod === 'credit_card' && (
                    <div className="space-y-3">
                      <div>
                        <label
                          htmlFor="checkout-card-holder"
                          className="block text-xs font-medium text-[#1E201D] mb-1"
                        >
                          {t.cardHolderLabel}
                        </label>
                        <input
                          id="checkout-card-holder"
                          type="text"
                          autoComplete="cc-name"
                          value={cardHolder}
                          onChange={(e) => {
                            setCardHolder(e.target.value);
                            setPaymentError(null);
                          }}
                          placeholder="RAKA PRATAMA"
                          className="w-full px-3 py-2 text-sm bg-[#F9F8F4] border border-[#D4CFC2] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label
                            htmlFor="checkout-card-number"
                            className="block text-xs font-medium text-[#1E201D]"
                          >
                            {t.cardNumberLabel}
                          </label>
                          {detectedCardBrand && (
                            <span className="text-[10px] font-mono font-semibold text-[#4A5D3F]">
                              {detectedCardBrand}
                            </span>
                          )}
                        </div>
                        <input
                          id="checkout-card-number"
                          type="text"
                          inputMode="numeric"
                          autoComplete="cc-number"
                          maxLength={19}
                          value={cardNumber}
                          onChange={(e) => {
                            setCardNumber(formatCardNumberInput(e.target.value));
                            setPaymentError(null);
                          }}
                          placeholder="4532 1890 4421 0089"
                          className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#F9F8F4] border border-[#D4CFC2] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label
                            htmlFor="checkout-card-expiry"
                            className="block text-xs font-medium text-[#1E201D] mb-1"
                          >
                            {t.cardExpiryLabel}
                          </label>
                          <input
                            id="checkout-card-expiry"
                            type="text"
                            inputMode="numeric"
                            autoComplete="cc-exp"
                            maxLength={5}
                            value={cardExpiry}
                            onChange={(e) => {
                              setCardExpiry(formatExpiryInput(e.target.value));
                              setPaymentError(null);
                            }}
                            placeholder="08/28"
                            className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#F9F8F4] border border-[#D4CFC2] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="checkout-card-cvv"
                            className="block text-xs font-medium text-[#1E201D] mb-1"
                          >
                            {t.cardCvvLabel}
                          </label>
                          <input
                            id="checkout-card-cvv"
                            type="password"
                            inputMode="numeric"
                            autoComplete="cc-csc"
                            maxLength={4}
                            value={cardCvv}
                            onChange={(e) => {
                              setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4));
                              setPaymentError(null);
                            }}
                            placeholder="•••"
                            className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#F9F8F4] border border-[#D4CFC2] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
                          />
                        </div>
                      </div>

                      <p className="flex items-center gap-1.5 text-[11px] text-[#5C5E58]">
                        <Lock className="w-3.5 h-3.5 text-[#4A5D3F] shrink-0" aria-hidden="true" />
                        <span>{t.paymentCardSecurityNote}</span>
                      </p>
                    </div>
                  )}

                  {paymentMethod === 'virtual_account' && (
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-medium text-[#1E201D] mb-2">
                          {t.vaSelectBank}
                        </p>
                        <div className="grid grid-cols-4 gap-2">
                          {VA_BANKS.map((bank) => {
                            const active = selectedBank === bank.id;
                            return (
                              <button
                                key={bank.id}
                                type="button"
                                onClick={() => setSelectedBank(bank.id)}
                                aria-pressed={active}
                                className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-colors ${
                                  active
                                    ? 'bg-[#4A5D3F] text-[#F9F8F4] border-[#4A5D3F]'
                                    : 'bg-[#F9F8F4] text-[#1E201D] border-[#D4CFC2] hover:bg-[#EFECE3]'
                                }`}
                              >
                                {bank.id}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-[#F9F8F4] border border-[#E2DDD0] space-y-1">
                        <p className="text-[11px] text-[#5C5E58]">
                          {t.vaNumberLabel} ({selectedBank})
                        </p>
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-mono text-sm font-semibold text-[#1E201D] tabular-nums">
                            {previewVaNumber}
                          </p>
                          <button
                            type="button"
                            onClick={() => handleCopyText(previewVaNumber, 'checkout-va')}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#D4CFC2] bg-[#FFFFFF] text-[11px] font-medium text-[#1E201D] hover:bg-[#EFECE3] transition-colors shrink-0"
                          >
                            {copiedKey === 'checkout-va' ? (
                              <>
                                <Check className="w-3 h-3 text-[#4A5D3F]" aria-hidden="true" />
                                <span>{t.copiedCode}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" aria-hidden="true" />
                                <span>{t.copyCode}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <p className="text-xs text-[#5C5E58] leading-relaxed">
                        {t.vaInstruction}
                      </p>
                    </div>
                  )}

                  {paymentMethod === 'ewallet' && (
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-medium text-[#1E201D] mb-2">
                          {t.ewalletSelectProvider}
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          {EWALLET_PROVIDERS.map((provider) => {
                            const active = selectedEwallet === provider;
                            return (
                              <button
                                key={provider}
                                type="button"
                                onClick={() => setSelectedEwallet(provider)}
                                aria-pressed={active}
                                className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-colors ${
                                  active
                                    ? 'bg-[#4A5D3F] text-[#F9F8F4] border-[#4A5D3F]'
                                    : 'bg-[#F9F8F4] text-[#1E201D] border-[#D4CFC2] hover:bg-[#EFECE3]'
                                }`}
                              >
                                {provider}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="checkout-ewallet-phone"
                          className="block text-xs font-medium text-[#1E201D] mb-1"
                        >
                          {t.ewalletPhoneLabel}
                        </label>
                        <input
                          id="checkout-ewallet-phone"
                          type="tel"
                          value={ewalletPhone}
                          onChange={(e) => {
                            setEwalletPhone(e.target.value);
                            setPaymentError(null);
                          }}
                          placeholder="0812-3456-7890"
                          className="w-full px-3 py-2 text-sm bg-[#F9F8F4] border border-[#D4CFC2] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
                        />
                      </div>

                      <p className="text-xs text-[#5C5E58] leading-relaxed">
                        {t.ewalletInstruction}
                      </p>
                    </div>
                  )}
                </div>

                {paymentError && (
                  <p
                    role="alert"
                    className="text-xs font-medium text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3 py-2"
                  >
                    {paymentError}
                  </p>
                )}
              </div>
            </form>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && step !== 'success' && (
          <div className="p-6 border-t border-[#E2DDD0] bg-[#FFFFFF] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-[#5C5E58]">
                <span>{t.shipping}</span>
                <span className="text-xs font-medium text-[#4A5D3F]">{t.freeShipping}</span>
              </div>
              <div className="flex items-center justify-between text-[#5C5E58] pt-1">
                <span>{t.subtotal}</span>
                <span className="font-mono text-sm tabular-nums">{formatIdr(subtotal)}</span>
              </div>
              {hasCompleteBundle && (
                <div className="flex items-center justify-between text-xs font-semibold text-[#4A5D3F]">
                  <span>{t.bundleDiscountLabel}</span>
                  <span className="font-mono tabular-nums">-{formatIdr(bundleDiscount)}</span>
                </div>
              )}
              <div className="flex items-center justify-between font-semibold text-[#1E201D] pt-1 border-t border-[#EFECE3]">
                <span>{hasCompleteBundle ? t.totalAfterDiscount : t.total}</span>
                <span className="font-mono text-base tabular-nums">{formatIdr(finalTotal)}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => {
                  setPaymentError(null);
                  setStep('checkout');
                }}
                className="w-full py-3 px-4 rounded-lg bg-[#4A5D3F] text-[#F9F8F4] text-sm font-semibold hover:bg-[#38482F] transition-colors"
              >
                {t.checkoutBtn}
              </button>
            ) : (
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setPaymentError(null);
                    setStep('cart');
                  }}
                  className="px-4 py-3 rounded-lg border border-[#D4CFC2] text-sm font-medium text-[#1E201D] hover:bg-[#F2EFE7] transition-colors"
                >
                  {t.backToCart}
                </button>
                <button
                  type="submit"
                  form="checkout-sim-form"
                  className="flex-1 py-3 px-4 rounded-lg bg-[#4A5D3F] text-[#F9F8F4] text-sm font-semibold hover:bg-[#38482F] transition-colors"
                >
                  {t.confirmPayBtn}
                </button>
              </div>
            )}
          </div>
        )}
        {/* In-App QRIS Scan Result Modal */}
        {isQrisModalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t.paymentQrisPreviewTitle}
            className="fixed inset-0 z-60 flex items-center justify-center p-4"
          >
            <div
              onClick={() => setIsQrisModalOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            />
            <div className="relative z-10 w-full max-w-sm rounded-2xl bg-[#FFFFFF] border border-[#E2DDD0] shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#E2DDD0]">
                <div className="flex items-center gap-2">
                  <QrCode className="w-4 h-4 text-[#4A5D3F]" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-[#1E201D]">
                    {t.paymentQrisPreviewTitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsQrisModalOpen(false)}
                  aria-label={TRANSLATIONS[lang].controls.close}
                  className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#5C5E58] hover:text-[#1E201D] hover:bg-[#F2EFE7] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-3 bg-[#111210]">
                <img
                  src={QRIS_SCANNED_IMAGE}
                  alt={t.paymentQrisPreviewTitle}
                  className="w-full max-h-[70vh] object-contain rounded-xl mx-auto"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
