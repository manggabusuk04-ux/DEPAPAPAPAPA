import type { Language, Product } from './content';

export type ProductMaterialTier = 'natural-textile' | 'rpet-blend' | 'footwear';

export interface ProductEcoImpact {
  materialTier: ProductMaterialTier;
  rpetBottles: number;
  rubberGrams: number;
  waterLiters: number;
  textileGrams: number;
  carbonKg: number;
}

export interface AggregatedEcoImpact {
  rpetBottles: number;
  rubberGrams: number;
  waterLiters: number;
  textileGrams: number;
  carbonKg: number;
}

export type ImpactMetricKey =
  | 'rpetBottles'
  | 'rubberGrams'
  | 'waterLiters'
  | 'textileGrams'
  | 'carbonKg';

export interface ActiveImpactMetric {
  key: ImpactMetricKey;
  value: number;
  valueDisplay: string;
  shortLabel: string;
  cartSentence: string;
}

function formatInt(value: number, lang: Language): string {
  return new Intl.NumberFormat(lang === 'id' ? 'id-ID' : 'en-US').format(
    Math.round(value)
  );
}

function formatDecimal(value: number, lang: Language): string {
  return new Intl.NumberFormat(lang === 'id' ? 'id-ID' : 'en-US', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);
}

/**
 * Compact 1-line impact badge tailored to each product's real material composition.
 * - Pure natural/eco textiles (organic cotton, eco-rayon, twill, linen): water saved + recycled fiber grams (zero plastic bottles)
 * - rPET blends: rPET bottles + water saved
 * - Footwear: rPET bottles + reclaimed industrial rubber grams
 */
export function formatProductImpactSummary(
  product: Pick<Product, 'ecoImpact'>,
  lang: Language
): string {
  const { materialTier, rpetBottles, rubberGrams, waterLiters, textileGrams } =
    product.ecoImpact;
  const isId = lang === 'id';

  if (materialTier === 'natural-textile') {
    return isId
      ? `Hemat ${formatInt(waterLiters, lang)} L air · ${formatInt(textileGrams, lang)} g serat daur ulang`
      : `Saves ${formatInt(waterLiters, lang)} L water · ${formatInt(textileGrams, lang)} g recycled fiber`;
  }

  if (materialTier === 'footwear') {
    return isId
      ? `${formatInt(rpetBottles, lang)} botol rPET · ${formatInt(rubberGrams, lang)} g karet daur ulang`
      : `${formatInt(rpetBottles, lang)} rPET bottles · ${formatInt(rubberGrams, lang)} g recycled rubber`;
  }

  // rpet-blend apparel
  return isId
    ? `${formatInt(rpetBottles, lang)} botol rPET · Hemat ${formatInt(waterLiters, lang)} L air`
    : `${formatInt(rpetBottles, lang)} rPET bottles · Saves ${formatInt(waterLiters, lang)} L water`;
}

/**
 * Aggregates environmental metrics dynamically across a list of products and quantities.
 */
export function aggregateEcoImpact(
  entries: Array<{ product: Pick<Product, 'ecoImpact'>; quantity?: number }>
): AggregatedEcoImpact {
  const totals = entries.reduce(
    (acc, { product, quantity = 1 }) => {
      const impact = product.ecoImpact;
      acc.rpetBottles += impact.rpetBottles * quantity;
      acc.rubberGrams += impact.rubberGrams * quantity;
      acc.waterLiters += impact.waterLiters * quantity;
      acc.textileGrams += impact.textileGrams * quantity;
      acc.carbonKg += impact.carbonKg * quantity;
      return acc;
    },
    {
      rpetBottles: 0,
      rubberGrams: 0,
      waterLiters: 0,
      textileGrams: 0,
      carbonKg: 0,
    }
  );

  return {
    ...totals,
    carbonKg: Math.round(totals.carbonKg * 10) / 10,
  };
}

/**
 * Returns ONLY active environmental metrics with value > 0 so irrelevant metrics
 * (e.g., plastic bottles for pure cotton/rayon garments) are never displayed.
 */
export function getActiveImpactMetrics(
  totals: AggregatedEcoImpact,
  lang: Language
): ActiveImpactMetric[] {
  const isId = lang === 'id';
  const rows: ActiveImpactMetric[] = [];

  if (totals.rpetBottles > 0) {
    const val = formatInt(totals.rpetBottles, lang);
    rows.push({
      key: 'rpetBottles',
      value: totals.rpetBottles,
      valueDisplay: val,
      shortLabel: isId ? 'Botol Plastik rPET' : 'rPET Plastic Bottles',
      cartSentence: isId
        ? `Mendaur ulang ${val} botol plastik rPET`
        : `Recycles ${val} rPET plastic bottles`,
    });
  }

  if (totals.rubberGrams > 0) {
    const val = formatInt(totals.rubberGrams, lang);
    rows.push({
      key: 'rubberGrams',
      value: totals.rubberGrams,
      valueDisplay: `${val} g`,
      shortLabel: isId ? 'Karet Sisa Industri' : 'Industrial Rubber Reclaimed',
      cartSentence: isId
        ? `Memanfaatkan ${val} gram karet sisa industri`
        : `Reclaims ${val} g of industrial rubber waste`,
    });
  }

  if (totals.waterLiters > 0) {
    const val = formatInt(totals.waterLiters, lang);
    rows.push({
      key: 'waterLiters',
      value: totals.waterLiters,
      valueDisplay: `${val} L`,
      shortLabel: isId ? 'Penghematan Air Bersih' : 'Clean Water Saved',
      cartSentence: isId
        ? `Menghemat ${val} liter air bersih`
        : `Saves ${val} liters of clean water`,
    });
  }

  if (totals.textileGrams > 0) {
    const val = formatInt(totals.textileGrams, lang);
    rows.push({
      key: 'textileGrams',
      value: totals.textileGrams,
      valueDisplay: `${val} g`,
      shortLabel: isId ? 'Serat Tekstil Daur Ulang' : 'Recycled Textile Fiber',
      cartSentence: isId
        ? `Mengolah ${val} gram serat tekstil daur ulang`
        : `Upcycles ${val} g of recycled textile fiber`,
    });
  }

  if (totals.carbonKg > 0) {
    const val = formatDecimal(totals.carbonKg, lang);
    rows.push({
      key: 'carbonKg',
      value: totals.carbonKg,
      valueDisplay: `${val} kg`,
      shortLabel: isId ? 'Reduksi Emisi CO2e' : 'CO2e Emissions Reduced',
      cartSentence: isId
        ? `Mengurangi ${val} kg CO2e emisi karbon`
        : `Reduces ${val} kg CO2e carbon emissions`,
    });
  }

  return rows;
}
