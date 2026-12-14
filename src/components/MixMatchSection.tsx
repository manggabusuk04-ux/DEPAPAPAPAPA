import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Droplets,
  Layers,
  Leaf,
  Recycle,
  RotateCcw,
  Shirt,
  ShoppingBag,
  Shuffle,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  formatIdr,
  formatProductSize,
  getProductPrice,
  Language,
  Product,
  ProductColorVariant,
  ProductSize,
} from '../data/content';
import {
  aggregateEcoImpact,
  formatProductImpactSummary,
  getActiveImpactMetrics,
  ImpactMetricKey,
} from '../data/ecoImpact';
import {
  buildOutfitFromPreset,
  buildRandomOutfit,
  getMixMatchCatalogBySlot,
  getMixMatchCopy,
  MIX_MATCH_PRESETS,
  MixMatchGenderFilter,
  MixMatchOutfitState,
  MixMatchPreset,
  MixMatchSlot,
  MixMatchSlotPick,
} from '../data/mixMatch';
import { RecoloredProductImage } from './RecoloredProductImage';

function renderImpactIcon(key: ImpactMetricKey, className: string) {
  switch (key) {
    case 'rpetBottles':
      return <Recycle className={className} aria-hidden="true" />;
    case 'rubberGrams':
      return <Layers className={className} aria-hidden="true" />;
    case 'waterLiters':
      return <Droplets className={className} aria-hidden="true" />;
    case 'textileGrams':
      return <Shirt className={className} aria-hidden="true" />;
    case 'carbonKg':
      return <Leaf className={className} aria-hidden="true" />;
  }
}

interface MixMatchSectionProps {
  lang: Language;
  onAddOutfitToCart: (
    entries: Array<{
      product: Product;
      size: ProductSize;
      color: ProductColorVariant;
      unitPrice: number;
      mixMatchSlot?: MixMatchSlot;
    }>
  ) => void;
  onOpenCart: () => void;
}

const DEFAULT_PRESET = MIX_MATCH_PRESETS[2]; // Rapi ke Kampus/Kantor
const INITIAL_SHOW_COUNT = 6;
const SLOTS_ORDER: MixMatchSlot[] = ['top', 'outer', 'bottom', 'footwear'];

export function MixMatchSection({
  lang,
  onAddOutfitToCart,
  onOpenCart,
}: MixMatchSectionProps) {
  const copy = getMixMatchCopy(lang);

  const [genderFilter, setGenderFilter] = useState<MixMatchGenderFilter>('all');
  const [activeTab, setActiveTab] = useState<MixMatchSlot>('top');
  const [activePresetId, setActivePresetId] = useState<string | null>(DEFAULT_PRESET.id);
  const [outfit, setOutfit] = useState<MixMatchOutfitState>(() =>
    buildOutfitFromPreset(DEFAULT_PRESET)
  );
  const [cardSizes, setCardSizes] = useState<Record<string, ProductSize>>({});
  const [cardColors, setCardColors] = useState<Record<string, string>>({});
  const [showAllInTab, setShowAllInTab] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState<{
    count: number;
    bundleDiscountApplied: boolean;
  } | null>(null);

  const catalogBySlot = useMemo(
    () => ({
      top: getMixMatchCatalogBySlot('top', genderFilter),
      outer: getMixMatchCatalogBySlot('outer', genderFilter),
      bottom: getMixMatchCatalogBySlot('bottom', genderFilter),
      footwear: getMixMatchCatalogBySlot('footwear', genderFilter),
    }),
    [genderFilter]
  );

  const activeCatalogList = catalogBySlot[activeTab];

  // Prioritize currently selected item for this tab so it is always visible first
  const orderedCatalogList = useMemo(() => {
    const pickedId = outfit[activeTab]?.product.id;
    if (!pickedId) return activeCatalogList;
    const picked = activeCatalogList.find((p) => p.id === pickedId);
    if (!picked) return activeCatalogList;
    return [picked, ...activeCatalogList.filter((p) => p.id !== pickedId)];
  }, [activeCatalogList, activeTab, outfit]);

  const displayedCatalogList = showAllInTab
    ? orderedCatalogList
    : orderedCatalogList.slice(0, INITIAL_SHOW_COUNT);

  // Sync card defaults cleanly when preset/shuffle/reset changes outfit
  const syncCardSelectionsFromOutfit = (nextOutfit: MixMatchOutfitState) => {
    setCardSizes((prev) => {
      const updated = { ...prev };
      SLOTS_ORDER.forEach((slot) => {
        const pick = nextOutfit[slot];
        if (pick) updated[pick.product.id] = pick.size;
      });
      return updated;
    });
    setCardColors((prev) => {
      const updated = { ...prev };
      SLOTS_ORDER.forEach((slot) => {
        const pick = nextOutfit[slot];
        if (pick) updated[pick.product.id] = pick.color.id;
      });
      return updated;
    });
  };

  useEffect(() => {
    if (!addedFeedback) return;
    const timer = window.setTimeout(() => setAddedFeedback(null), 6500);
    return () => window.clearTimeout(timer);
  }, [addedFeedback]);

  const handleSelectGender = (nextGender: MixMatchGenderFilter) => {
    setGenderFilter(nextGender);
    setShowAllInTab(false);
  };

  const handleApplyPreset = (preset: MixMatchPreset) => {
    const nextOutfit = buildOutfitFromPreset(preset);
    setActivePresetId(preset.id);
    setGenderFilter(preset.gender);
    setOutfit(nextOutfit);
    syncCardSelectionsFromOutfit(nextOutfit);
    setAddedFeedback(null);
  };

  const handleShuffle = () => {
    const nextOutfit = buildRandomOutfit(genderFilter, outfit.outer !== null);
    setActivePresetId(null);
    setOutfit(nextOutfit);
    syncCardSelectionsFromOutfit(nextOutfit);
    setAddedFeedback(null);
  };

  const handleReset = () => {
    const nextOutfit: MixMatchOutfitState = {
      ...buildOutfitFromPreset(DEFAULT_PRESET),
      outer: null,
    };
    setGenderFilter('all');
    setActivePresetId(DEFAULT_PRESET.id);
    setOutfit(nextOutfit);
    syncCardSelectionsFromOutfit(nextOutfit);
    setAddedFeedback(null);
  };

  const handlePickProduct = (slot: MixMatchSlot, product: Product) => {
    const size = cardSizes[product.id] ?? product.defaultSize ?? product.sizes[0];
    const colorId =
      cardColors[product.id] ?? product.defaultColorId ?? product.colors[0].id;
    const color =
      product.colors.find((c) => c.id === colorId) ?? product.colors[0];

    setActivePresetId(null);
    setAddedFeedback(null);
    setOutfit((prev) => ({
      ...prev,
      [slot]: { product, size, color },
    }));
  };

  const handleClearSlot = (slot: MixMatchSlot) => {
    setActivePresetId(null);
    setAddedFeedback(null);
    setOutfit((prev) => ({
      ...prev,
      [slot]: null,
    }));
  };

  const handleUpdateProductSize = (
    slot: MixMatchSlot,
    product: Product,
    nextSize: ProductSize
  ) => {
    setCardSizes((prev) => ({ ...prev, [product.id]: nextSize }));
    setOutfit((prev) => {
      const current = prev[slot];
      if (!current || current.product.id !== product.id) return prev;
      return {
        ...prev,
        [slot]: { ...current, size: nextSize },
      };
    });
  };

  const handleUpdateProductColor = (
    slot: MixMatchSlot,
    product: Product,
    nextColor: ProductColorVariant
  ) => {
    setCardColors((prev) => ({ ...prev, [product.id]: nextColor.id }));
    setOutfit((prev) => {
      const current = prev[slot];
      if (!current || current.product.id !== product.id) return prev;
      return {
        ...prev,
        [slot]: { ...current, color: nextColor },
      };
    });
  };

  // Price & Sustainability Impact Calculations
  const selectedPicks = SLOTS_ORDER.map((slot) => ({
    slot,
    pick: outfit[slot],
  })).filter(
    (entry): entry is { slot: MixMatchSlot; pick: MixMatchSlotPick } =>
      entry.pick !== null
  );

  const isBundleComplete =
    outfit.top !== null && outfit.bottom !== null && outfit.footwear !== null;

  const regularTotal = selectedPicks.reduce(
    (sum, { pick }) => sum + getProductPrice(pick.product, pick.size),
    0
  );
  const bundleDiscount = isBundleComplete ? Math.round(regularTotal * 0.1) : 0;
  const finalTotal = regularTotal - bundleDiscount;

  const outfitImpact = aggregateEcoImpact(
    selectedPicks.map(({ pick }) => ({ product: pick.product }))
  );
  const activeImpactMetrics = getActiveImpactMetrics(outfitImpact, lang);

  const handleAddAllToCart = () => {
    if (selectedPicks.length === 0) return;
    onAddOutfitToCart(
      selectedPicks.map(({ slot, pick }) => ({
        product: pick.product,
        size: pick.size,
        color: pick.color,
        unitPrice: getProductPrice(pick.product, pick.size),
        mixMatchSlot: slot,
      }))
    );
    setAddedFeedback({
      count: selectedPicks.length,
      bundleDiscountApplied: isBundleComplete,
    });
  };

  return (
    <section
      id="mix-match"
      aria-labelledby="mix-match-heading"
      className="border-b border-[#E2DDD0] bg-[#FFFFFF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
        {/* Top Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#4A5D3F] mb-2">
              {copy.kicker}
            </p>
            <h2
              id="mix-match-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#1E201D] [text-wrap:balance] mb-3"
            >
              {copy.title}
            </h2>
            <p className="text-sm sm:text-base text-[#5C5E58] leading-relaxed">
              {copy.subtitle}
            </p>
          </div>

          {/* Gender / Collection Filter */}
          <div className="flex flex-col sm:items-end gap-2 shrink-0">
            <span className="text-xs font-medium text-[#5C5E58]">
              {copy.genderLabel}
            </span>
            <div
              role="tablist"
              aria-label={copy.genderLabel}
              className="inline-flex items-center gap-1 p-1 bg-[#EFECE3] border border-[#E2DDD0] rounded-lg self-start sm:self-auto"
            >
              {copy.genders.map((g) => {
                const active = genderFilter === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectGender(g.id)}
                    className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F] ${
                      active
                        ? 'bg-[#4A5D3F] text-[#F9F8F4] shadow-xs'
                        : 'text-[#5C5E58] hover:text-[#1E201D]'
                    }`}
                  >
                    {g.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quick Style Presets Strip */}
        <div className="mb-10 pb-8 border-b border-[#E2DDD0]">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#4A5D3F] mb-3">
            <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{copy.presetsLabel}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {MIX_MATCH_PRESETS.map((preset) => {
              const isSelected = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleApplyPreset(preset)}
                  aria-pressed={isSelected}
                  className={`text-left px-4 py-3 rounded-xl border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F] ${
                    isSelected
                      ? 'bg-[#4A5D3F] text-[#F9F8F4] border-[#4A5D3F] shadow-xs'
                      : 'bg-[#F9F8F4] text-[#1E201D] border-[#E2DDD0] hover:border-[#4A5D3F] hover:bg-[#F3EFE6]'
                  }`}
                >
                  <p className="text-xs sm:text-sm font-semibold leading-snug">
                    {lang === 'id' ? preset.labelId : preset.labelEn}
                  </p>
                  <p
                    className={`text-[11px] mt-0.5 truncate ${
                      isSelected ? 'text-[#DCE5D5]' : 'text-[#5C5E58]'
                    }`}
                  >
                    {lang === 'id' ? preset.subtitleId : preset.subtitleEn}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Responsive Split View: Left Canvas + Summary, Right Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT SIDE: Outfit Preview Canvas + Bundle Summary */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-20">
            {/* Kanvas Pratinjau Outfit */}
            <div className="bg-[#F9F8F4] border border-[#E2DDD0] rounded-xl p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#E2DDD0]">
                <h3 className="font-display text-lg sm:text-xl font-semibold text-[#1E201D]">
                  {copy.canvasTitle}
                </h3>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleShuffle}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-[#4A5D3F] text-[#F9F8F4] hover:bg-[#38482F] transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
                  >
                    <Shuffle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{copy.shuffleBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#D4CFC2] bg-[#FFFFFF] text-[#1E201D] hover:bg-[#EFECE3] transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
                  >
                    <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{copy.resetBtn}</span>
                  </button>
                </div>
              </div>

              {/* 4 Vertical Proportional Outfit Slots (Outer / Layering Optional) */}
              <div className="space-y-3.5">
                {SLOTS_ORDER.map((slot) => {
                  const pick = outfit[slot];
                  const slotMeta = copy.slots[slot];
                  const isTabFocused = activeTab === slot;

                  if (!pick) {
                    if (slot === 'outer') {
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => {
                            setActiveTab('outer');
                            setShowAllInTab(false);
                          }}
                          className={`w-full text-left p-4 rounded-xl border border-dashed transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F] ${
                            isTabFocused
                              ? 'border-[#4A5D3F] bg-[#F3EFE6]/60'
                              : 'border-[#C7C1B2] bg-[#FFFFFF] hover:border-[#4A5D3F] hover:bg-[#F3EFE6]/50'
                          }`}
                        >
                          <div className="flex items-center gap-2 text-xs">
                            <span className="font-mono font-semibold text-[#4A5D3F]">
                              {slotMeta.order}.
                            </span>
                            <span className="font-semibold text-[#1E201D]">
                              {slotMeta.canvasLabel}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm font-semibold text-[#4A5D3F] mt-1.5">
                            {slotMeta.emptyCta}
                          </p>
                          <p className="text-[11px] text-[#5C5E58] mt-0.5">
                            {slotMeta.emptyHint}
                          </p>
                        </button>
                      );
                    }

                    return (
                      <div
                        key={slot}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-dashed border-[#C7C1B2] bg-[#FFFFFF]"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs">
                            <span className="font-mono font-semibold text-[#4A5D3F]">
                              {slotMeta.order}.
                            </span>
                            <span className="font-semibold text-[#1E201D]">
                              {slotMeta.canvasLabel}
                            </span>
                          </div>
                          <p className="text-xs text-[#5C5E58]">{slotMeta.emptyHint}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveTab(slot);
                            setShowAllInTab(false);
                          }}
                          className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#E9EDE4] text-[#38482F] hover:bg-[#DCE5D5] transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
                        >
                          {copy.selectTabHint}
                        </button>
                      </div>
                    );
                  }

                  const title =
                    lang === 'id' ? pick.product.name : pick.product.nameEn;
                  const colorName =
                    lang === 'id' ? pick.color.name : pick.color.nameEn;
                  const slotPrice = getProductPrice(pick.product, pick.size);

                  return (
                    <div
                      key={`${slot}-${pick.product.id}-${pick.color.id}`}
                      className={`group flex items-stretch gap-3.5 p-3 rounded-xl bg-[#FFFFFF] border transition-all duration-200 motion-reduce:transition-none animate-[fadeIn_220ms_ease-out] ${
                        isTabFocused
                          ? 'border-[#4A5D3F] shadow-xs'
                          : 'border-[#E2DDD0]'
                      }`}
                    >
                      {/* Proportional 4:3 Studio Visual */}
                      <div className="w-28 sm:w-32 aspect-[4/3] rounded-lg overflow-hidden bg-[#F5F2EB] border border-[#EFECE3] shrink-0 self-center">
                        <RecoloredProductImage
                          src={pick.product.image}
                          maskBaseSrc={pick.product.maskBaseImage}
                          maskSrc={pick.product.maskImage}
                          autoMaskMode={pick.product.autoMaskMode}
                          basePhotoColorId={pick.product.basePhotoColorId}
                          nativeBaseColorId={pick.product.nativeBaseColorId}
                          defaultColorId={
                            pick.product.defaultColorId ?? pick.product.colors[0].id
                          }
                          activeColorId={pick.color.id}
                          activeColorHex={pick.color.hex}
                          alt={`${title} - ${colorName}`}
                          fallbackLabel={title}
                          className="w-full h-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.03] motion-reduce:transition-none"
                        />
                      </div>

                      {/* Slot Details */}
                      <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-[11px] font-medium text-[#4A5D3F]">
                              <span className="font-mono">{slotMeta.order}.</span>{' '}
                              {slotMeta.canvasLabel}
                            </span>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  setActiveTab(slot);
                                  setShowAllInTab(false);
                                }}
                                className="text-[11px] font-semibold text-[#4A5D3F] hover:text-[#38482F] underline underline-offset-2 px-1 py-0.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
                              >
                                {copy.editSlot}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleClearSlot(slot)}
                                aria-label={`${copy.clearSlot} ${slotMeta.label}`}
                                title={copy.clearSlot}
                                className="w-6 h-6 inline-flex items-center justify-center rounded text-[#8C8A82] hover:text-[#1E201D] hover:bg-[#F2EFE7] transition-colors"
                              >
                                <X className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>

                          <h4 className="font-display text-sm sm:text-base font-semibold text-[#1E201D] leading-snug line-clamp-1">
                            {title}
                          </h4>

                          <p className="text-xs text-[#5C5E58] mt-1 flex items-center gap-1.5 flex-wrap">
                            <span className="inline-flex items-center gap-1">
                              <span
                                className="inline-block w-2.5 h-2.5 rounded-full border border-[#D4CFC2]"
                                style={{ backgroundColor: pick.color.hex }}
                                aria-hidden="true"
                              />
                              <span>{colorName}</span>
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono">
                              {copy.sizeLabel}: {formatProductSize(pick.size)}
                            </span>
                          </p>
                        </div>

                        <div className="flex items-end justify-between gap-2 pt-2">
                          <p className="text-[11px] text-[#4A5D3F] tabular-nums leading-snug">
                            {formatProductImpactSummary(pick.product, lang)}
                          </p>
                          <span className="font-mono text-xs sm:text-sm font-semibold text-[#1E201D] tabular-nums shrink-0">
                            {formatIdr(slotPrice)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Summary Card: Item List, 10% Bundle Discount, Eco-Impact & Add All CTA */}
            <div className="bg-[#F9F8F4] border border-[#E2DDD0] rounded-xl p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2DDD0]">
                <h3 className="font-display text-lg font-semibold text-[#1E201D]">
                  {copy.summaryTitle}
                </h3>
                <span className="font-mono text-xs font-medium text-[#4A5D3F] tabular-nums">
                  {selectedPicks.length}/{outfit.outer ? 4 : 3}
                </span>
              </div>

              {/* Selected Items Breakdown */}
              {selectedPicks.length > 0 ? (
                <ul className="space-y-2.5 text-xs sm:text-sm">
                  {selectedPicks.map(({ slot, pick }) => {
                    const itemTitle =
                      lang === 'id' ? pick.product.name : pick.product.nameEn;
                    const price = getProductPrice(pick.product, pick.size);
                    return (
                      <li
                        key={`summary-${slot}-${pick.product.id}`}
                        className="flex items-start justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="font-medium text-[#1E201D] truncate">
                            {itemTitle}
                          </p>
                          <p className="text-[11px] text-[#5C5E58] font-mono">
                            {copy.slots[slot].label} · {formatProductSize(pick.size)}
                          </p>
                        </div>
                        <span className="font-mono text-xs sm:text-sm font-medium text-[#1E201D] tabular-nums shrink-0">
                          {formatIdr(price)}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="text-xs sm:text-sm text-[#5C5E58]">
                  {copy.noItemsSelected}
                </p>
              )}

              {/* Pricing & Automatic 10% Bundle Status */}
              <div className="pt-3 border-t border-[#E2DDD0] space-y-2">
                <div
                  className={`flex items-start gap-2 p-3 rounded-lg border text-xs ${
                    isBundleComplete
                      ? 'bg-[#E9EDE4] border-[#C7D6B9] text-[#2F3F26]'
                      : 'bg-[#FFFFFF] border-[#E2DDD0] text-[#5C5E58]'
                  }`}
                >
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      isBundleComplete ? 'text-[#4A5D3F]' : 'text-[#8C8A82]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="leading-snug font-medium">
                    {isBundleComplete
                      ? outfit.outer
                        ? copy.bundleQualifiedWithOuter
                        : copy.bundleQualified
                      : copy.bundleIncompleteHint}
                  </span>
                </div>

                {isBundleComplete && (
                  <>
                    <div className="flex items-center justify-between text-xs text-[#5C5E58] pt-1">
                      <span>{copy.subtotalLabel}</span>
                      <span className="font-mono line-through tabular-nums">
                        {formatIdr(regularTotal)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs font-semibold text-[#4A5D3F]">
                      <span>{copy.discountLabel}</span>
                      <span className="font-mono tabular-nums">
                        -{formatIdr(bundleDiscount)}
                      </span>
                    </div>
                  </>
                )}

                <div className="flex items-center justify-between pt-2">
                  <span className="text-sm font-semibold text-[#1E201D]">
                    {copy.finalTotalLabel}
                  </span>
                  <span className="font-mono text-xl font-semibold text-[#1E201D] tabular-nums">
                    {formatIdr(finalTotal)}
                  </span>
                </div>
              </div>

              {/* Estimasi Dampak Lestari Dinamis */}
              <div className="p-4 rounded-xl bg-[#2D3926] text-[#F9F8F4] space-y-3">
                <p className="text-xs font-semibold text-[#D7DEC9]">
                  {copy.impactHeading}
                </p>
                {activeImpactMetrics.length > 0 ? (
                  <div
                    className={`grid gap-3 ${
                      activeImpactMetrics.length <= 2
                        ? 'grid-cols-2'
                        : 'grid-cols-2 sm:grid-cols-3'
                    }`}
                  >
                    {activeImpactMetrics.map((metric) => (
                      <div key={metric.key} className="space-y-1">
                        <div className="flex items-center gap-1.5 text-[#C7D2BE]">
                          {renderImpactIcon(metric.key, 'w-3.5 h-3.5 shrink-0')}
                          <span className="font-mono text-sm sm:text-base font-semibold text-[#F9F8F4] tabular-nums">
                            {metric.valueDisplay}
                          </span>
                        </div>
                        <p className="text-[11px] leading-tight text-[#D7DEC9]">
                          {metric.shortLabel}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[#D7DEC9] leading-relaxed">
                    {copy.impactEmpty}
                  </p>
                )}
              </div>

              {/* Primary Add All to Cart CTA */}
              <button
                type="button"
                disabled={selectedPicks.length === 0}
                onClick={handleAddAllToCart}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold rounded-lg bg-[#4A5D3F] text-[#F9F8F4] hover:bg-[#38482F] disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150 whitespace-nowrap min-h-[46px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#4A5D3F]"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{copy.addAllBtn}</span>
              </button>

              {/* Accessible Confirmation Notice */}
              {addedFeedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-lg bg-[#E9EDE4] border border-[#4A5D3F]/30 text-xs text-[#24331C]"
                >
                  <div className="flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-[#4A5D3F] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold">{copy.addedSuccessTitle}</p>
                      <p className="text-[11px] text-[#38482F] mt-0.5">
                        {addedFeedback.count}{' '}
                        {lang === 'id' ? 'produk ditambahkan' : 'items added'}
                        {addedFeedback.bundleDiscountApplied
                          ? lang === 'id'
                            ? ' · Diskon Hemat 10% otomatis diterapkan di keranjang.'
                            : ' · 10% Bundle Saving active in bag.'
                          : ''}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenCart}
                    className="px-3 py-1.5 rounded-md bg-[#4A5D3F] text-[#F9F8F4] font-semibold hover:bg-[#38482F] transition-colors whitespace-nowrap shrink-0 min-h-[34px]"
                  >
                    {copy.addedSuccessBtn}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT SIDE: 4-Tab Product Selector */}
          <div className="lg:col-span-7 space-y-6">
            {/* Slot Tabs: Atasan | Outer / Layering | Bawahan | Alas Kaki */}
            <div
              role="tablist"
              aria-label={copy.selectTabHint}
              className="grid grid-cols-2 xl:grid-cols-4 gap-1.5 p-1.5 bg-[#EFECE3] border border-[#E2DDD0] rounded-xl"
            >
              {SLOTS_ORDER.map((slot) => {
                const isActive = activeTab === slot;
                const count = catalogBySlot[slot].length;
                const isSlotFilled = outfit[slot] !== null;
                return (
                  <button
                    key={slot}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveTab(slot);
                      setShowAllInTab(false);
                    }}
                    className={`flex flex-wrap items-center justify-center gap-x-1 gap-y-0.5 px-2 py-2.5 text-xs font-semibold leading-tight text-center rounded-lg transition-colors duration-150 min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F] ${
                      isActive
                        ? 'bg-[#4A5D3F] text-[#F9F8F4] shadow-xs'
                        : 'text-[#5C5E58] hover:text-[#1E201D] hover:bg-[#F9F8F4]/70'
                    }`}
                  >
                    <span>{copy.slots[slot].label}</span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isActive ? 'text-[#DCE5D5]' : 'text-[#8C8A82]'
                        }`}
                      >
                        ({count})
                      </span>
                      {isSlotFilled && (
                        <Check
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isActive ? 'text-[#DCE5D5]' : 'text-[#4A5D3F]'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Product Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
              {displayedCatalogList.map((product) => {
                const isPicked = outfit[activeTab]?.product.id === product.id;
                const selectedSize =
                  (isPicked ? outfit[activeTab]?.size : undefined) ??
                  cardSizes[product.id] ??
                  product.defaultSize ??
                  product.sizes[0];
                const selectedColorId =
                  (isPicked ? outfit[activeTab]?.color.id : undefined) ??
                  cardColors[product.id] ??
                  product.defaultColorId ??
                  product.colors[0].id;
                const selectedColor =
                  product.colors.find((c) => c.id === selectedColorId) ??
                  product.colors[0];

                const title = lang === 'id' ? product.name : product.nameEn;
                const categoryText =
                  lang === 'id'
                    ? product.category === 'Cardigan'
                      ? 'Cardigan Laki-Laki'
                      : product.category
                    : product.categoryEn;
                const materialText =
                  lang === 'id' ? product.material : product.materialEn;
                const colorLabel =
                  lang === 'id' ? selectedColor.name : selectedColor.nameEn;
                const currentPrice = getProductPrice(product, selectedSize);

                return (
                  <article
                    key={product.id}
                    className={`flex flex-col justify-between rounded-xl border overflow-hidden transition-all duration-150 ${
                      isPicked
                        ? 'bg-[#F9F8F4] border-[#4A5D3F] ring-1 ring-[#4A5D3F]'
                        : 'bg-[#FFFFFF] border-[#E2DDD0] hover:border-[#C7C1B2]'
                    }`}
                  >
                    <div>
                      {/* Consistent 4:3 Product Frame */}
                      <div className="relative aspect-[4/3] w-full bg-[#F5F2EB] overflow-hidden border-b border-[#E2DDD0]">
                        <RecoloredProductImage
                          src={product.image}
                          maskBaseSrc={product.maskBaseImage}
                          maskSrc={product.maskImage}
                          autoMaskMode={product.autoMaskMode}
                          basePhotoColorId={product.basePhotoColorId}
                          nativeBaseColorId={product.nativeBaseColorId}
                          defaultColorId={
                            product.defaultColorId ?? product.colors[0].id
                          }
                          activeColorId={selectedColor.id}
                          activeColorHex={selectedColor.hex}
                          alt={`${title} - ${colorLabel}`}
                          fallbackLabel={title}
                          className="w-full h-full object-cover object-center"
                        />
                      </div>

                      <div className="p-4 space-y-3">
                        {/* Unboxed Metadata */}
                        <div className="flex items-center gap-1.5 text-[11px] text-[#5C5E58]">
                          <span className="font-semibold text-[#4A5D3F] shrink-0">
                            {categoryText}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{materialText}</span>
                        </div>

                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-display text-base font-semibold text-[#1E201D] leading-snug line-clamp-2">
                            {title}
                          </h4>
                          <span className="font-mono text-sm font-semibold text-[#1E201D] tabular-nums shrink-0">
                            {formatIdr(currentPrice)}
                          </span>
                        </div>

                        {/* Color Swatches */}
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-[11px] text-[#5C5E58]">
                            <span>
                              {copy.colorLabel}:{' '}
                              <strong className="text-[#1E201D] font-medium">
                                {colorLabel}
                              </strong>
                            </span>
                            <span className="font-mono tabular-nums">
                              {product.colors.length}{' '}
                              {lang === 'id' ? 'warna' : 'colors'}
                            </span>
                          </div>
                          <div
                            role="radiogroup"
                            aria-label={`${copy.colorLabel} ${title}`}
                            className="flex flex-wrap items-center gap-1.5"
                          >
                            {product.colors.map((variant) => {
                              const isColorActive = variant.id === selectedColor.id;
                              const variantName =
                                lang === 'id' ? variant.name : variant.nameEn;
                              return (
                                <button
                                  key={variant.id}
                                  type="button"
                                  role="radio"
                                  aria-checked={isColorActive}
                                  aria-label={variantName}
                                  title={variantName}
                                  onClick={() =>
                                    handleUpdateProductColor(
                                      activeTab,
                                      product,
                                      variant
                                    )
                                  }
                                  className={`w-5 h-5 rounded-full border transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[#4A5D3F] ${
                                    isColorActive
                                      ? 'ring-2 ring-offset-1 ring-[#4A5D3F] border-[#1E201D] scale-110'
                                      : 'border-[#D4CFC2] hover:scale-105'
                                  }`}
                                  style={{ backgroundColor: variant.hex }}
                                />
                              );
                            })}
                          </div>
                        </div>

                        {/* Material-Accurate Environmental Impact */}
                        <p className="text-[11px] font-medium text-[#4A5D3F] tabular-nums leading-snug">
                          {formatProductImpactSummary(product, lang)}
                        </p>

                        {/* Size Selector (S-XXXL / XS-XXL for apparel, 38-44 for footwear) */}
                        <div className="space-y-1.5">
                          <span className="block text-[11px] text-[#5C5E58]">
                            {copy.sizeLabel}:
                          </span>
                          <div
                            role="radiogroup"
                            aria-label={`${copy.sizeLabel} ${title}`}
                            className="flex flex-wrap gap-1.5"
                          >
                            {product.sizes.map((sz) => {
                              const activeSz = sz === selectedSize;
                              return (
                                <button
                                  key={String(sz)}
                                  type="button"
                                  role="radio"
                                  aria-checked={activeSz}
                                  onClick={() =>
                                    handleUpdateProductSize(activeTab, product, sz)
                                  }
                                  className={`px-2 py-1 text-[11px] font-mono font-semibold rounded border transition-colors min-w-[34px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F] ${
                                    activeSz
                                      ? 'bg-[#4A5D3F] text-[#F9F8F4] border-[#4A5D3F]'
                                      : 'bg-[#F9F8F4] text-[#1E201D] border-[#D4CFC2] hover:bg-[#EFECE3]'
                                  }`}
                                >
                                  {typeof sz === 'number' ? sz : sz}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Pick Action Footer */}
                    <div className="px-4 pb-4 pt-2 border-t border-[#F0ECE2]">
                      <button
                        type="button"
                        onClick={() => handlePickProduct(activeTab, product)}
                        className={`w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[#4A5D3F] ${
                          isPicked
                            ? 'bg-[#E9EDE4] text-[#38482F] border border-[#4A5D3F]/40'
                            : 'bg-[#4A5D3F] text-[#F9F8F4] hover:bg-[#38482F]'
                        }`}
                      >
                        {isPicked && (
                          <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        )}
                        <span>{isPicked ? copy.selectedBadge : copy.pickBtn}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Expand / Collapse All Models in Current Tab */}
            {orderedCatalogList.length > INITIAL_SHOW_COUNT && (
              <div className="pt-2 flex items-center justify-between gap-4 border-t border-[#E2DDD0]">
                <span className="text-xs text-[#5C5E58] tabular-nums">
                  {lang === 'id'
                    ? `Menampilkan ${displayedCatalogList.length} dari ${orderedCatalogList.length} produk`
                    : `Showing ${displayedCatalogList.length} of ${orderedCatalogList.length} products`}
                </span>
                <button
                  type="button"
                  onClick={() => setShowAllInTab((prev) => !prev)}
                  className="px-4 py-2 text-xs font-semibold rounded-lg border border-[#D4CFC2] bg-[#F9F8F4] text-[#1E201D] hover:border-[#4A5D3F] hover:bg-[#EFECE3] transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
                >
                  {showAllInTab
                    ? lang === 'id'
                      ? 'Tampilkan Lebih Sedikit'
                      : 'Show Fewer'
                    : lang === 'id'
                      ? `Lihat Semua (${orderedCatalogList.length})`
                      : `Show All (${orderedCatalogList.length})`}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
