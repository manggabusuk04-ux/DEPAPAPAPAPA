import { useState } from 'react';
import { ArrowRight, ChevronDown, Ruler, ShoppingBag } from 'lucide-react';
import {
  ApparelCategory,
  FootwearCategory,
  formatIdr,
  formatProductSize,
  getProductPrice,
  Language,
  Product,
  ProductCategory,
  ProductColorVariant,
  ProductDepartment,
  ProductSize,
  PRODUCTS,
  TRANSLATIONS,
  WomensApparelCategory,
  WomensBottomsCategory,
} from '../data/content';
import { formatProductImpactSummary } from '../data/ecoImpact';
import { RecoloredProductImage } from './RecoloredProductImage';
import { SizeGuideModal } from './SizeGuideModal';

interface ProductCatalogProps {
  lang: Language;
  onBuyProduct: (
    product: Product,
    size: ProductSize,
    color: ProductColorVariant,
    unitPrice: number
  ) => void;
}

const FOOTWEAR_CATEGORIES: FootwearCategory[] = [
  'Sendal',
  'Slides',
  'Sepatu',
  'Slip on',
  'Sepatu Wanita',
];

const APPAREL_CATEGORIES: ApparelCategory[] = [
  'Kemeja',
  'Baju Berkerah',
  'T-Shirt',
  'Cardigan',
  'Hoodie',
  'Sweater',
  'Shortpants',
  'Chino',
  'Cargo',
  'Loose Pants Pria',
  'Jeans',
  'Jogger',
];

const WOMENS_APPAREL_CATEGORIES: WomensApparelCategory[] = [
  'Slim Fit Body Shirt',
  'Tanktop',
  'Tanktop Croptop',
  'T-Shirt Croptop',
  'Cardigan Perempuan',
];

const WOMENS_BOTTOM_CATEGORIES: WomensBottomsCategory[] = [
  'Hotpants',
  'Rok Pendek',
  'Loose Pants',
  'Rok Panjang',
];

const INITIAL_BATCH_SIZE = 6;

export function ProductCatalog({ lang, onBuyProduct }: ProductCatalogProps) {
  const [selectedDepartment, setSelectedDepartment] = useState<'ALL' | ProductDepartment>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | ProductCategory>('ALL');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, ProductSize>>({});
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>({});
  const [visibleFootwearCount, setVisibleFootwearCount] = useState(INITIAL_BATCH_SIZE);
  const [visibleApparelCount, setVisibleApparelCount] = useState(INITIAL_BATCH_SIZE);
  const [visibleWomensApparelCount, setVisibleWomensApparelCount] = useState(INITIAL_BATCH_SIZE);
  const [visibleWomensBottomsCount, setVisibleWomensBottomsCount] = useState(INITIAL_BATCH_SIZE);
  const [visibleFilteredCount, setVisibleFilteredCount] = useState(INITIAL_BATCH_SIZE);
  const [sizeGuideProduct, setSizeGuideProduct] = useState<Product | null>(null);

  const t = TRANSLATIONS[lang].shop;

  const totalFootwearCount = PRODUCTS.filter((p) => p.department === 'footwear').length;
  const totalApparelCount = PRODUCTS.filter((p) => p.department === 'apparel').length;
  const totalWomensApparelCount = PRODUCTS.filter((p) => p.department === 'womens-apparel').length;
  const totalWomensBottomsCount = PRODUCTS.filter((p) => p.department === 'womens-bottoms').length;

  const visibleCategories: Array<'ALL' | ProductCategory> =
    selectedDepartment === 'footwear'
      ? ['ALL', ...FOOTWEAR_CATEGORIES]
      : selectedDepartment === 'apparel'
        ? ['ALL', ...APPAREL_CATEGORIES]
        : selectedDepartment === 'womens-apparel'
          ? ['ALL', ...WOMENS_APPAREL_CATEGORIES]
          : selectedDepartment === 'womens-bottoms'
            ? ['ALL', ...WOMENS_BOTTOM_CATEGORIES]
            : [
                'ALL',
                ...FOOTWEAR_CATEGORIES,
                ...APPAREL_CATEGORIES,
                ...WOMENS_APPAREL_CATEGORIES,
                ...WOMENS_BOTTOM_CATEGORIES,
              ];

  const handleSelectDepartment = (dept: 'ALL' | ProductDepartment) => {
    setSelectedDepartment(dept);
    setSelectedCategory('ALL');
    setVisibleFootwearCount(INITIAL_BATCH_SIZE);
    setVisibleApparelCount(INITIAL_BATCH_SIZE);
    setVisibleWomensApparelCount(INITIAL_BATCH_SIZE);
    setVisibleWomensBottomsCount(INITIAL_BATCH_SIZE);
    setVisibleFilteredCount(INITIAL_BATCH_SIZE);
  };

  const handleSelectCategory = (cat: 'ALL' | ProductCategory) => {
    setSelectedCategory(cat);
    setVisibleFilteredCount(INITIAL_BATCH_SIZE);
  };

  const getCategoryCount = (cat: 'ALL' | ProductCategory) => {
    if (cat === 'ALL') {
      return selectedDepartment === 'footwear'
        ? totalFootwearCount
        : selectedDepartment === 'apparel'
          ? totalApparelCount
          : selectedDepartment === 'womens-apparel'
            ? totalWomensApparelCount
            : selectedDepartment === 'womens-bottoms'
              ? totalWomensBottomsCount
              : PRODUCTS.length;
    }
    return PRODUCTS.filter((p) => p.category === cat).length;
  };

  const getCategoryLabel = (cat: 'ALL' | ProductCategory) => {
    const count = getCategoryCount(cat);
    if (cat === 'ALL') return `${t.filterAll} (${count})`;
    if (lang === 'en') {
      const match = PRODUCTS.find((p) => p.category === cat);
      return `${match ? match.categoryEn : cat} (${count})`;
    }
    if (cat === 'Cardigan') return `Cardigan Laki-Laki (${count})`;
    return `${cat} (${count})`;
  };

  const filteredProducts = PRODUCTS.filter((item) => {
    const matchesDept =
      selectedDepartment === 'ALL' || item.department === selectedDepartment;
    const matchesCat =
      selectedCategory === 'ALL' || item.category === selectedCategory;
    return matchesDept && matchesCat;
  });

  const footwearProducts = filteredProducts.filter((p) => p.department === 'footwear');
  const apparelProducts = filteredProducts.filter((p) => p.department === 'apparel');
  const womensApparelProducts = filteredProducts.filter(
    (p) => p.department === 'womens-apparel'
  );
  const womensBottomsProducts = filteredProducts.filter(
    (p) => p.department === 'womens-bottoms'
  );

  const shownFootwearProducts = footwearProducts.slice(0, visibleFootwearCount);
  const shownApparelProducts = apparelProducts.slice(0, visibleApparelCount);
  const shownWomensApparelProducts = womensApparelProducts.slice(0, visibleWomensApparelCount);
  const shownWomensBottomsProducts = womensBottomsProducts.slice(0, visibleWomensBottomsCount);
  const shownFilteredProducts = filteredProducts.slice(0, visibleFilteredCount);

  const renderLoadMoreBar = (
    shownCount: number,
    totalCount: number,
    onLoadMore: () => void,
    onShowAll: () => void,
    labelScope: string
  ) => {
    const remaining = totalCount - shownCount;
    if (remaining <= 0) return null;
    const nextStep = Math.min(INITIAL_BATCH_SIZE, remaining);

    return (
      <div className="mt-8 pt-6 border-t border-[#E2DDD0] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-[#5C5E58] tabular-nums">
          {lang === 'id'
            ? `Menampilkan ${shownCount} dari ${totalCount} model ${labelScope}`
            : `Showing ${shownCount} of ${totalCount} ${labelScope} models`}
        </p>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onLoadMore}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#4A5D3F] text-[#38482F] hover:bg-[#E9EDE4] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
          >
            <span>
              {lang === 'id'
                ? `Muat Lebih Banyak (+${nextStep})`
                : `Load More (+${nextStep})`}
            </span>
            <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          {remaining > INITIAL_BATCH_SIZE && (
            <button
              type="button"
              onClick={onShowAll}
              className="px-4 py-2.5 rounded-lg border border-[#D4CFC2] bg-[#F9F8F4] hover:bg-[#EFECE3] text-[#1E201D] text-xs sm:text-sm font-medium transition-colors whitespace-nowrap min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
            >
              {lang === 'id' ? `Tampilkan Semua (${totalCount})` : `View All (${totalCount})`}
            </button>
          )}
        </div>
      </div>
    );
  };

  const renderProductCard = (product: Product) => {
    const currentSize =
      selectedSizes[product.id] ?? product.defaultSize ?? product.sizes[0];
    const activeColorId =
      selectedColors[product.id] ?? product.defaultColorId ?? product.colors[0].id;
    const activeColor =
      product.colors.find((c) => c.id === activeColorId) ?? product.colors[0];
    const currentPrice = getProductPrice(product, currentSize);

    const title = lang === 'id' ? product.name : product.nameEn;
    const categoryText =
      lang === 'id'
        ? product.category === 'Cardigan'
          ? 'Cardigan Laki-Laki'
          : product.category
        : product.categoryEn;
    const styleLabel = lang === 'id' ? product.styleTag : product.styleTagEn;
    const materialText = lang === 'id' ? product.material : product.materialEn;
    const descText = lang === 'id' ? product.description : product.descriptionEn;
    const colorLabel = lang === 'id' ? activeColor.name : activeColor.nameEn;
    const tierNote = lang === 'id' ? product.priceTierNote : product.priceTierNoteEn;
    const isApparel =
      product.department === 'apparel' ||
      product.department === 'womens-apparel' ||
      product.department === 'womens-bottoms';
    const sizeHeading =
      product.department === 'womens-bottoms'
        ? t.womensBottomsSizeLabel
        : product.department === 'womens-apparel'
          ? t.womensApparelSizeLabel
          : t.apparelSizeLabel;

    return (
      <article
        key={product.id}
        className="group flex flex-col justify-between bg-[#FFFFFF] border border-[#E2DDD0] rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
      >
        <div>
          {/* Product Visual Surface (4:3) */}
          <div className="relative aspect-[4/3] w-full bg-[#F5F2EB] overflow-hidden border-b border-[#E2DDD0]">
            <RecoloredProductImage
              src={product.image}
              maskBaseSrc={product.maskBaseImage}
              maskSrc={product.maskImage}
              autoMaskMode={product.autoMaskMode}
              basePhotoColorId={product.basePhotoColorId}
              nativeBaseColorId={product.nativeBaseColorId}
              defaultColorId={product.defaultColorId ?? product.colors[0].id}
              activeColorId={activeColor.id}
              activeColorHex={activeColor.hex}
              alt={`${title} - ${colorLabel}`}
              fallbackLabel={title}
              className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
            />
            {activeColor.id !== (product.defaultColorId ?? product.colors[0].id) && (
              <div className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#F9F8F4]/95 border border-[#E2DDD0] shadow-xs">
                <span
                  className="w-3.5 h-3.5 rounded-full border border-[#1E201D]/20 shrink-0"
                  style={{ backgroundColor: activeColor.hex }}
                  aria-hidden="true"
                />
                <span className="text-[11px] font-medium text-[#1E201D]">
                  {lang === 'id' ? 'Warna:' : 'Shade:'} {colorLabel}
                </span>
              </div>
            )}
          </div>

          {/* Card Body */}
          <div className="p-5">
            {/* Unboxed Clean Metadata */}
            <div className="flex items-center gap-1.5 text-xs text-[#5C5E58] mb-2">
              <span className="font-semibold text-[#4A5D3F] shrink-0">{categoryText}</span>
              {styleLabel && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#1E201D] shrink-0">{styleLabel}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span className="truncate">{materialText}</span>
            </div>

            <h3 className="font-display text-lg font-semibold text-[#1E201D] leading-snug mb-2">
              {title}
            </h3>

            <p className="text-xs sm:text-sm text-[#5C5E58] leading-relaxed mb-4 line-clamp-2">
              {descText}
            </p>

            {/* Color Variants Selector */}
            <div className="mb-3 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#5C5E58]">
                  {lang === 'id' ? 'Pilihan Warna:' : 'Color:'}{' '}
                  <strong className="text-[#1E201D] font-medium">{colorLabel}</strong>
                </span>
                <span className="font-mono text-[11px] text-[#5C5E58] tabular-nums">
                  {product.colors.length} {lang === 'id' ? 'warna' : 'colors'}
                </span>
              </div>

              <div
                role="radiogroup"
                aria-label={`${lang === 'id' ? 'Warna' : 'Color'} ${title}`}
                className="flex flex-wrap items-center gap-2"
              >
                {product.colors.map((variant) => {
                  const isSelected = variant.id === activeColor.id;
                  const variantName = lang === 'id' ? variant.name : variant.nameEn;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      aria-label={variantName}
                      title={variantName}
                      onClick={() =>
                        setSelectedColors((prev) => ({
                          ...prev,
                          [product.id]: variant.id,
                        }))
                      }
                      className={`w-6 h-6 rounded-full border transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#4A5D3F] ${
                        isSelected
                          ? 'ring-2 ring-offset-2 ring-[#4A5D3F] border-[#1E201D] scale-110'
                          : 'border-[#D4CFC2] hover:scale-105'
                      }`}
                      style={{ backgroundColor: variant.hex }}
                    />
                  );
                })}
              </div>
            </div>

            <p className="text-xs text-[#4A5D3F] font-medium tabular-nums">
              {formatProductImpactSummary(product, lang)}
            </p>
          </div>
        </div>

        {/* Purchase Footer */}
        <div className="px-5 pb-5 pt-3 border-t border-[#F0ECE2] space-y-3">
          {isApparel ? (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] text-[#5C5E58]">{sizeHeading}</span>
                <span className="text-base sm:text-lg font-semibold text-[#1E201D] tabular-nums font-mono">
                  {formatIdr(currentPrice)}
                </span>
              </div>

              <div
                role="radiogroup"
                aria-label={`${sizeHeading} - ${title}`}
                className="grid grid-cols-6 gap-1.5"
              >
                {product.sizes.map((sz) => {
                  const isActiveSize = sz === currentSize;
                  return (
                    <button
                      key={String(sz)}
                      type="button"
                      role="radio"
                      aria-checked={isActiveSize}
                      onClick={() =>
                        setSelectedSizes((prev) => ({
                          ...prev,
                          [product.id]: sz,
                        }))
                      }
                      className={`py-1.5 text-[11px] font-mono font-semibold rounded-md border transition-colors ${
                        isActiveSize
                          ? 'bg-[#4A5D3F] text-[#F9F8F4] border-[#4A5D3F]'
                          : 'bg-[#F9F8F4] text-[#1E201D] border-[#D4CFC2] hover:bg-[#EFECE3]'
                      }`}
                    >
                      {formatProductSize(sz)}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-2 pt-0.5">
                {tierNote ? (
                  <p className="text-[11px] text-[#5C5E58] font-mono tabular-nums truncate">
                    {tierNote}
                  </p>
                ) : (
                  <span aria-hidden="true" />
                )}
                <button
                  type="button"
                  onClick={() => setSizeGuideProduct(product)}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4A5D3F] hover:text-[#38482F] underline underline-offset-2 whitespace-nowrap shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
                >
                  <Ruler className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{lang === 'id' ? 'Panduan Ukuran' : 'Size Guide'}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-end justify-between gap-3">
              <div>
                <div className="flex items-center gap-2.5 mb-0.5">
                  <span className="text-[11px] text-[#5C5E58] whitespace-nowrap">
                    {t.sizeLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSizeGuideProduct(product)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4A5D3F] hover:text-[#38482F] underline underline-offset-2 whitespace-nowrap shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
                  >
                    <Ruler className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{lang === 'id' ? 'Panduan Ukuran' : 'Size Guide'}</span>
                  </button>
                </div>
                <select
                  aria-label={`${t.sizeLabel} - ${title}`}
                  value={String(currentSize)}
                  onChange={(e) =>
                    setSelectedSizes((prev) => ({
                      ...prev,
                      [product.id]: Number(e.target.value),
                    }))
                  }
                  className="mt-0.5 bg-[#F9F8F4] border border-[#D4CFC2] rounded-md px-2 py-1 text-xs font-mono font-medium text-[#1E201D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
                >
                  {product.sizes.map((sz) => (
                    <option key={String(sz)} value={String(sz)}>
                      {formatProductSize(sz)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="text-right">
                <span className="text-base sm:text-lg font-semibold text-[#1E201D] tabular-nums font-mono">
                  {formatIdr(currentPrice)}
                </span>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => onBuyProduct(product, currentSize, activeColor, currentPrice)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg bg-[#4A5D3F] text-[#F9F8F4] hover:bg-[#38482F] transition-colors duration-150 whitespace-nowrap min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#4A5D3F]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.buyNow}</span>
          </button>
        </div>
      </article>
    );
  };

  return (
    <section id="produk" className="border-b border-[#E2DDD0] bg-[#F9F8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
        {/* Section Header & Department Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#4A5D3F] mb-2">
              {t.kicker}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#1E201D] [text-wrap:balance] mb-3">
              {t.title}
            </h2>
            <p className="text-sm sm:text-base text-[#5C5E58] leading-relaxed">
              {t.subtitle}
            </p>
            <div className="pt-4">
              <a
                href="#mix-match"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-[#4A5D3F] bg-[#E9EDE4] text-[#38482F] hover:bg-[#DCE5D5] transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
              >
                <span>
                  {lang === 'id'
                    ? 'Coba Mix & Match Outfit (Hemat 10%)'
                    : 'Try Mix & Match Studio (Save 10%)'}
                </span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Primary Department Switcher */}
          <div
            role="tablist"
            aria-label={t.kicker}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFECE3] border border-[#E2DDD0] rounded-lg self-start lg:self-auto"
          >
            {(
              [
                { id: 'ALL', label: `${t.deptAll} (${PRODUCTS.length})` },
                { id: 'footwear', label: `${t.deptFootwear} (${totalFootwearCount})` },
                { id: 'apparel', label: `${t.deptApparel} (${totalApparelCount})` },
                {
                  id: 'womens-apparel',
                  label: `${t.deptWomensApparel} (${totalWomensApparelCount})`,
                },
                {
                  id: 'womens-bottoms',
                  label: `${t.deptWomensBottoms} (${totalWomensBottomsCount})`,
                },
              ] as const
            ).map((dept) => {
              const isActive = selectedDepartment === dept.id;
              return (
                <button
                  key={dept.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectDepartment(dept.id)}
                  className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F] ${
                    isActive
                      ? 'bg-[#4A5D3F] text-[#F9F8F4] shadow-xs'
                      : 'text-[#5C5E58] hover:text-[#1E201D]'
                  }`}
                >
                  {dept.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label={t.filterAll}
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FFFFFF] border border-[#E2DDD0] rounded-lg mb-10 sm:mb-12"
        >
          {visibleCategories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[34px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F] ${
                  isActive
                    ? 'bg-[#E9EDE4] text-[#38482F] font-semibold'
                    : 'text-[#5C5E58] hover:text-[#1E201D] hover:bg-[#F9F8F4]'
                }`}
              >
                {getCategoryLabel(cat)}
              </button>
            );
          })}
        </div>

        {/* Grouped Catalog View when All Products are shown, or Single Filtered Grid */}
        {selectedDepartment === 'ALL' && selectedCategory === 'ALL' ? (
          <div className="space-y-14">
            {/* Footwear Sub-Catalog */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-6 border-b border-[#E2DDD0]">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1E201D]">
                    {lang === 'id' ? 'Katalog Alas Kaki Sirkular' : 'Circular Footwear Catalog'}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C5E58] mt-1">
                    {lang === 'id'
                      ? 'Sendal, Slides, Sepatu, Slip on & Koleksi Sepatu Wanita · Rp 150.000 – Rp 399.000'
                      : 'Sandals, Slides, Sneakers, Slip-Ons & Women’s Shoes · IDR 150k – 399k'}
                  </p>
                </div>
                <span className="font-mono text-xs font-medium text-[#4A5D3F] tabular-nums">
                  {footwearProducts.length} {lang === 'id' ? 'model' : 'models'}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {shownFootwearProducts.map(renderProductCard)}
              </div>
              {renderLoadMoreBar(
                shownFootwearProducts.length,
                footwearProducts.length,
                () => setVisibleFootwearCount((c) => c + INITIAL_BATCH_SIZE),
                () => setVisibleFootwearCount(footwearProducts.length),
                lang === 'id' ? 'alas kaki' : 'footwear'
              )}
            </div>

            {/* Men's Apparel Sub-Catalog */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-6 border-b border-[#E2DDD0]">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1E201D]">
                    {lang === 'id'
                      ? 'Katalog Baju & Celana Pria Berkelanjutan'
                      : "Men's Sustainable Clothing & Pants Catalog"}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C5E58] mt-1">
                    {lang === 'id'
                      ? 'Atasan & Celana Pria: Kemeja, Baju Berkerah, T-Shirt, Cardigan, Hoodie, Sweater, Shortpants, Chino, Cargo, Loose Pants Pria, Jeans & Jogger · Ukuran S–XXXL'
                      : "Men's Cut: Shirts, Polos, T-Shirts, Cardigans, Hoodies, Sweaters, Shortpants, Chino, Cargo, Loose Pants, Jeans & Jogger · Sizes S–XXXL"}
                  </p>
                </div>
                <span className="font-mono text-xs font-medium text-[#4A5D3F] tabular-nums">
                  {apparelProducts.length} {lang === 'id' ? 'model' : 'models'}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {shownApparelProducts.map(renderProductCard)}
              </div>
              {renderLoadMoreBar(
                shownApparelProducts.length,
                apparelProducts.length,
                () => setVisibleApparelCount((c) => c + INITIAL_BATCH_SIZE),
                () => setVisibleApparelCount(apparelProducts.length),
                lang === 'id' ? 'pakaian pria' : "men's apparel"
              )}
            </div>

            {/* Women's Apparel Sub-Catalog */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-6 border-b border-[#E2DDD0]">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1E201D]">
                    {lang === 'id'
                      ? 'Katalog Baju Perempuan Berkelanjutan'
                      : "Women's Sustainable Clothing Catalog"}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C5E58] mt-1">
                    {lang === 'id'
                      ? 'Koleksi Perempuan: Slim Fit Body Shirt, Tanktop, Tanktop Croptop, T-Shirt Croptop & Cardigan · Ukuran XS–XXL · 8 Pilihan Warna'
                      : "Women's Cut: Slim Fit Body Shirt, Tanktop, Crop Tank, Crop T-Shirt & Cardigan · Sizes XS–XXL · 8 Shades"}
                  </p>
                </div>
                <span className="font-mono text-xs font-medium text-[#4A5D3F] tabular-nums">
                  {womensApparelProducts.length} {lang === 'id' ? 'model' : 'models'}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {shownWomensApparelProducts.map(renderProductCard)}
              </div>
              {renderLoadMoreBar(
                shownWomensApparelProducts.length,
                womensApparelProducts.length,
                () => setVisibleWomensApparelCount((c) => c + INITIAL_BATCH_SIZE),
                () => setVisibleWomensApparelCount(womensApparelProducts.length),
                lang === 'id' ? 'baju perempuan' : "women's apparel"
              )}
            </div>

            {/* Women's Bottoms Sub-Catalog */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-6 border-b border-[#E2DDD0]">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1E201D]">
                    {lang === 'id'
                      ? 'Katalog Celana & Rok Perempuan ERKAJA'
                      : "ERKAJA Women's Sustainable Pants & Skirts Catalog"}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C5E58] mt-1">
                    {lang === 'id'
                      ? 'Koleksi Bawahan Perempuan ERKAJA: Hotpants (Twill & Rumahan), Rok Pendek, Loose Pants & Rok Panjang · Ukuran XS–XXL · 8 Pilihan Warna'
                      : "ERKAJA Women's Bottoms: Hotpants (Twill & Lounge), Mini Skirts, Loose Pants & Maxi Skirts · Sizes XS–XXL · 8 Shades"}
                  </p>
                </div>
                <span className="font-mono text-xs font-medium text-[#4A5D3F] tabular-nums">
                  {womensBottomsProducts.length} {lang === 'id' ? 'model' : 'models'}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {shownWomensBottomsProducts.map(renderProductCard)}
              </div>
              {renderLoadMoreBar(
                shownWomensBottomsProducts.length,
                womensBottomsProducts.length,
                () => setVisibleWomensBottomsCount((c) => c + INITIAL_BATCH_SIZE),
                () => setVisibleWomensBottomsCount(womensBottomsProducts.length),
                lang === 'id' ? 'celana & rok perempuan' : "women's bottoms"
              )}
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {shownFilteredProducts.map(renderProductCard)}
            </div>
            {renderLoadMoreBar(
              shownFilteredProducts.length,
              filteredProducts.length,
              () => setVisibleFilteredCount((c) => c + INITIAL_BATCH_SIZE),
              () => setVisibleFilteredCount(filteredProducts.length),
              lang === 'id' ? 'produk' : 'products'
            )}
          </>
        )}
      </div>

      <SizeGuideModal
        lang={lang}
        product={sizeGuideProduct}
        selectedSize={
          sizeGuideProduct
            ? (selectedSizes[sizeGuideProduct.id] ??
              sizeGuideProduct.defaultSize ??
              sizeGuideProduct.sizes[0])
            : 'M'
        }
        onSelectSize={(productId, sz) =>
          setSelectedSizes((prev) => ({
            ...prev,
            [productId]: sz,
          }))
        }
        onClose={() => setSizeGuideProduct(null)}
      />
    </section>
  );
}
