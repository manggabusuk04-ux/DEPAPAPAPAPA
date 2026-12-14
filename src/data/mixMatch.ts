import {
  APPAREL_SIZES,
  Language,
  MENS_COLORS,
  Product,
  ProductColorVariant,
  PRODUCTS,
  ProductSize,
  WOMENS_APPAREL_COLORS,
} from './content';

export type MixMatchSlot = 'top' | 'outer' | 'bottom' | 'footwear';
export type MixMatchGenderFilter = 'all' | 'men' | 'women';

const MENS_BOTTOM_CATEGORIES = new Set([
  'Shortpants',
  'Chino',
  'Cargo',
  'Loose Pants Pria',
  'Jeans',
  'Jogger',
]);

const OUTER_COMPATIBLE_CATALOG_IDS = new Set([
  'apparel-kemeja-overshirt',
  'apparel-cardigan-shawl',
  'apparel-cardigan-zip',
  'apparel-hoodie-fullzip',
  'apparel-hoodie',
  'apparel-kemeja',
  'womens-cardigan',
]);

export const MIX_MATCH_OUTER_PRODUCTS: Product[] = [
  {
    id: 'outer-mens-field-jacket',
    department: 'apparel',
    category: 'Jaket',
    categoryEn: "Men's Jacket",
    styleTag: 'Field Utility 4-Saku',
    styleTagEn: '4-Pocket Field Jacket',
    name: 'ReWear Jaket Field Utility rPET Pria',
    nameEn: "ReWear Men's Utility Field Eco-Jacket",
    material: 'Twill Katun Organik & rPET Tebal · 4 Saku Tutup',
    materialEn: 'Heavyweight Organic Cotton-rPET Twill · 4 Flap Pockets',
    description:
      'Jaket luaran pria bergaya field utility dengan kerah lipat rapi dan empat saku berkancing dari twill daur ulang tahan angin untuk aktivitas harian maupun luar ruang.',
    descriptionEn:
      'Structured men’s utility field jacket crafted from wind-resistant recycled twill with four buttoned flap pockets for effortless everyday layering.',
    priceIdr: 299000,
    sizePrices: {
      S: 299000,
      M: 299000,
      L: 299000,
      XL: 329000,
      XXL: 329000,
      XXXL: 329000,
    },
    priceTierNote: 'S–L: Rp 299.000 · XL–XXXL: Rp 329.000',
    priceTierNoteEn: 'S–L: IDR 299k · XL–XXXL: IDR 329k',
    image: '/src/assets/images/outer_mens_field_jacket_1797260252682.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 16,
      rubberGrams: 0,
      waterLiters: 1120,
      textileGrams: 0,
      carbonKg: 4.3,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'L',
    defaultColorId: 'olive-green',
    colors: MENS_COLORS,
  },
  {
    id: 'outer-mens-knit-vest',
    department: 'apparel',
    category: 'Vest',
    categoryEn: "Men's Knit Vest",
    styleTag: 'Smart Layering V-Neck',
    styleTagEn: 'V-Neck Layering Vest',
    name: 'ReWear Vest Rajut V-Neck Pria',
    nameEn: "ReWear Men's V-Neck Recycled Knit Vest",
    material: 'Rajut Katun Organik & Benang rPET · Leher V Rib',
    materialEn: 'Organic Cotton & rPET Yarn Knit · Ribbed V-Neck',
    description:
      'Rompi rajut tanpa lengan pria berkerah V dengan keliman rib elastis yang mudah dipadukan di atas kaos maupun kemeja untuk gaya smart-casual kampus dan kantor.',
    descriptionEn:
      'Sleeveless V-neck men’s ribbed sweater vest spun from breathable organic cotton and recycled PET yarn, ideal layered over tees or collared shirts.',
    priceIdr: 189000,
    sizePrices: {
      S: 189000,
      M: 189000,
      L: 189000,
      XL: 209000,
      XXL: 209000,
      XXXL: 209000,
    },
    priceTierNote: 'S–L: Rp 189.000 · XL–XXXL: Rp 209.000',
    priceTierNoteEn: 'S–L: IDR 189k · XL–XXXL: IDR 209k',
    image: '/src/assets/images/outer_mens_knit_vest_1797260294585.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 10,
      rubberGrams: 0,
      waterLiters: 740,
      textileGrams: 0,
      carbonKg: 2.6,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'L',
    defaultColorId: 'choco',
    colors: MENS_COLORS,
  },
  {
    id: 'outer-womens-eco-blazer',
    department: 'womens-apparel',
    category: 'Blazer',
    categoryEn: "Women's Blazer",
    styleTag: 'Tailored Single-Breasted',
    styleTagEn: 'Tailored Linen Blazer',
    name: 'ReWear Blazer Linen-rPET Perempuan',
    nameEn: "ReWear Women's Tailored Linen-rPET Blazer",
    material: 'Linen Rami & Serat rPET · Kancing Kayu Tunggal',
    materialEn: 'Hemp Linen & rPET Blend · Single Wood Button',
    description:
      'Blazer luaran perempuan berpotongan rapi dengan kerah lapel klasik dan kancing kayu alami, ringan dipakai sepanjang hari untuk kerja, presentasi, hingga acara semi-formal.',
    descriptionEn:
      'Lightweight tailored women’s single-breasted blazer woven from breathable hemp-linen and recycled PET with a natural wood button closure.',
    priceIdr: 289000,
    sizePrices: {
      S: 289000,
      M: 289000,
      L: 289000,
      XL: 315000,
      XXL: 315000,
      XXXL: 315000,
    },
    priceTierNote: 'S–L: Rp 289.000 · XL–XXXL: Rp 315.000',
    priceTierNoteEn: 'S–L: IDR 289k · XL–XXXL: IDR 315k',
    image: '/src/assets/images/outer_womens_eco_blazer_1797260257684.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 14,
      rubberGrams: 0,
      waterLiters: 980,
      textileGrams: 0,
      carbonKg: 3.6,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'M',
    defaultColorId: 'navy',
    colors: WOMENS_APPAREL_COLORS,
  },
  {
    id: 'outer-womens-cropped-jacket',
    department: 'womens-apparel',
    category: 'Jaket',
    categoryEn: "Women's Jacket",
    styleTag: 'Cropped Utility Twill',
    styleTagEn: 'Cropped Utility Jacket',
    name: 'ReWear Jaket Twill Cropped Perempuan',
    nameEn: "ReWear Women's Cropped Eco-Twill Jacket",
    material: 'Twill Katun Organik Tebal · Saku Dada Ganda',
    materialEn: 'Heavyweight Organic Cotton Twill · Dual Chest Flap Pockets',
    description:
      'Jaket luaran perempuan potongan pas pinggang (cropped) berbahan twill katun organik kokoh yang sejuk dengan dua saku dada berkancing untuk padu padan celana loose maupun rok.',
    descriptionEn:
      'Waist-cropped women’s utility jacket cut from structured organic cotton twill with twin flap chest pockets for effortless high-waist layering.',
    priceIdr: 265000,
    sizePrices: {
      S: 265000,
      M: 265000,
      L: 265000,
      XL: 289000,
      XXL: 289000,
      XXXL: 289000,
    },
    priceTierNote: 'S–L: Rp 265.000 · XL–XXXL: Rp 289.000',
    priceTierNoteEn: 'S–L: IDR 265k · XL–XXXL: IDR 289k',
    image: '/src/assets/images/outer_womens_cropped_jacket_1797260264127.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'natural-textile',
      rpetBottles: 0,
      rubberGrams: 0,
      waterLiters: 1250,
      textileGrams: 300,
      carbonKg: 3.2,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'M',
    defaultColorId: 'olive-green',
    colors: WOMENS_APPAREL_COLORS,
  },
  {
    id: 'outer-womens-knit-vest',
    department: 'womens-apparel',
    category: 'Vest',
    categoryEn: "Women's Knit Vest",
    styleTag: 'Fine-Knit Kancing Kayu',
    styleTagEn: 'Button-Front Knit Vest',
    name: 'ReWear Vest Rajut Kancing Kayu Perempuan',
    nameEn: "ReWear Women's Button-Front Eco-Knit Vest",
    material: 'Rajut Halus rPET & Katun · 4 Kancing Kayu Depan',
    materialEn: 'Fine rPET-Cotton Knit · 4 Natural Wood Buttons',
    description:
      'Vest rajut tanpa lengan perempuan berkerah V dengan deretan empat kancing kayu alami yang tampil manis sebagai lapisan luar di atas body shirt atau kaos.',
    descriptionEn:
      'Sleeveless women’s fine-knit V-neck vest accented with four natural wooden buttons, designed to layer cleanly over slim body shirts or tees.',
    priceIdr: 179000,
    sizePrices: {
      S: 179000,
      M: 179000,
      L: 179000,
      XL: 199000,
      XXL: 199000,
      XXXL: 199000,
    },
    priceTierNote: 'S–L: Rp 179.000 · XL–XXXL: Rp 199.000',
    priceTierNoteEn: 'S–L: IDR 179k · XL–XXXL: IDR 199k',
    image: '/src/assets/images/outer_womens_knit_vest_1797260254149.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 9,
      rubberGrams: 0,
      waterLiters: 690,
      textileGrams: 0,
      carbonKg: 2.4,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'M',
    defaultColorId: 'choco',
    colors: WOMENS_APPAREL_COLORS,
  },
];

const ALL_MIX_MATCH_PRODUCTS: Product[] = [...PRODUCTS, ...MIX_MATCH_OUTER_PRODUCTS];

export function getMixMatchSlot(product: Product): MixMatchSlot {
  if (product.id.startsWith('outer-')) {
    return 'outer';
  }
  if (product.department === 'footwear') {
    return 'footwear';
  }
  if (
    product.department === 'womens-bottoms' ||
    MENS_BOTTOM_CATEGORIES.has(product.category)
  ) {
    return 'bottom';
  }
  return 'top';
}

export function getMixMatchProductGender(
  product: Product
): 'men' | 'women' | 'unisex' {
  if (
    product.department === 'womens-apparel' ||
    product.department === 'womens-bottoms' ||
    product.category === 'Sepatu Wanita'
  ) {
    return 'women';
  }
  if (product.department === 'apparel') {
    return 'men';
  }
  return 'unisex';
}

export function getMixMatchCatalogBySlot(
  slot: MixMatchSlot,
  gender: MixMatchGenderFilter
): Product[] {
  const slotItems =
    slot === 'outer'
      ? [
          ...MIX_MATCH_OUTER_PRODUCTS,
          ...PRODUCTS.filter((p) => OUTER_COMPATIBLE_CATALOG_IDS.has(p.id)),
        ]
      : PRODUCTS.filter((p) => getMixMatchSlot(p) === slot);

  if (gender === 'all') {
    return slotItems;
  }
  if (gender === 'men') {
    return slotItems.filter((p) => {
      const g = getMixMatchProductGender(p);
      return g === 'men' || g === 'unisex';
    });
  }
  // For women: prioritize dedicated women's footwear before unisex footwear
  const filtered = slotItems.filter((p) => {
    const g = getMixMatchProductGender(p);
    return g === 'women' || g === 'unisex';
  });
  if (slot === 'footwear') {
    return [...filtered].sort((a, b) => {
      const aWomen = a.category === 'Sepatu Wanita' ? 0 : 1;
      const bWomen = b.category === 'Sepatu Wanita' ? 0 : 1;
      return aWomen - bWomen;
    });
  }
  return filtered;
}

export interface MixMatchSlotPick {
  product: Product;
  size: ProductSize;
  color: ProductColorVariant;
}

export type MixMatchOutfitState = Record<MixMatchSlot, MixMatchSlotPick | null>;

export interface MixMatchPreset {
  id: string;
  labelId: string;
  labelEn: string;
  subtitleId: string;
  subtitleEn: string;
  gender: MixMatchGenderFilter;
  picks: {
    top: { productId: string; size: ProductSize; colorId: string };
    outer?: { productId: string; size: ProductSize; colorId: string } | null;
    bottom: { productId: string; size: ProductSize; colorId: string };
    footwear: { productId: string; size: ProductSize; colorId: string };
  };
}

export const MIX_MATCH_PRESETS: MixMatchPreset[] = [
  {
    id: 'daily-casual',
    labelId: 'Kasual Harian',
    labelEn: 'Daily Casual',
    subtitleId: 'Kaos boxy adem & denim lurus',
    subtitleEn: 'Airy boxy tee & straight denim',
    gender: 'men',
    picks: {
      top: { productId: 'apparel-tshirt-boxy', size: 'L', colorId: 'olive-green' },
      outer: null,
      bottom: { productId: 'apparel-jeans-straight', size: 'L', colorId: 'navy' },
      footwear: { productId: 'sepatu-origin', size: 42, colorId: 'forest' },
    },
  },
  {
    id: 'weekend-lounge',
    labelId: 'Santai Akhir Pekan',
    labelEn: 'Weekend Lounge',
    subtitleId: 'Camisole rib & hotpants twill',
    subtitleEn: 'Rib camisole & twill hotpants',
    gender: 'women',
    picks: {
      top: { productId: 'womens-tanktop-square', size: 'M', colorId: 'matcha-green' },
      outer: null,
      bottom: { productId: 'womens-bottom-hotpants', size: 'M', colorId: 'navy' },
      footwear: { productId: 'slides-cross', size: 39, colorId: 'oat' },
    },
  },
  {
    id: 'smart-campus-office',
    labelId: 'Rapi ke Kampus/Kantor',
    labelEn: 'Campus & Office',
    subtitleId: 'Rajut cable & chino ankle lipit',
    subtitleEn: 'Cable sweater & pleated chino',
    gender: 'men',
    picks: {
      top: { productId: 'apparel-sweater-cable', size: 'L', colorId: 'olive-green' },
      outer: null,
      bottom: { productId: 'apparel-chino-ankle', size: 'L', colorId: 'choco' },
      footwear: { productId: 'sepatu-origin', size: 42, colorId: 'espresso' },
    },
  },
  {
    id: 'womens-smart-studio',
    labelId: 'Anggun & Rapi Perempuan',
    labelEn: "Women's Studio Chic",
    subtitleId: 'Body shirt, cardigan outer & loose pants',
    subtitleEn: 'Body shirt, cardigan outer & loose pants',
    gender: 'women',
    picks: {
      top: { productId: 'womens-slim-bodyshirt-short', size: 'M', colorId: 'ivory' },
      outer: { productId: 'womens-cardigan', size: 'M', colorId: 'choco' },
      bottom: { productId: 'womens-bottom-loose-pants', size: 'M', colorId: 'olive-green' },
      footwear: { productId: 'maryjane-kirana', size: 39, colorId: 'choco' },
    },
  },
];

function findPick(
  productId: string,
  preferredSize?: ProductSize,
  preferredColorId?: string
): MixMatchSlotPick | null {
  const product = ALL_MIX_MATCH_PRODUCTS.find((p) => p.id === productId);
  if (!product) return null;
  const size =
    preferredSize !== undefined && product.sizes.includes(preferredSize)
      ? preferredSize
      : product.defaultSize ?? product.sizes[0];
  const color =
    product.colors.find((c) => c.id === preferredColorId) ??
    product.colors.find((c) => c.id === product.defaultColorId) ??
    product.colors[0];
  return { product, size, color };
}

export function buildOutfitFromPreset(preset: MixMatchPreset): MixMatchOutfitState {
  return {
    top: findPick(
      preset.picks.top.productId,
      preset.picks.top.size,
      preset.picks.top.colorId
    ),
    outer: preset.picks.outer
      ? findPick(
          preset.picks.outer.productId,
          preset.picks.outer.size,
          preset.picks.outer.colorId
        )
      : null,
    bottom: findPick(
      preset.picks.bottom.productId,
      preset.picks.bottom.size,
      preset.picks.bottom.colorId
    ),
    footwear: findPick(
      preset.picks.footwear.productId,
      preset.picks.footwear.size,
      preset.picks.footwear.colorId
    ),
  };
}

export function buildRandomOutfit(
  gender: MixMatchGenderFilter,
  prevHadOuter?: boolean
): MixMatchOutfitState {
  const pickRandom = (list: Product[]): MixMatchSlotPick | null => {
    if (list.length === 0) return null;
    const product = list[Math.floor(Math.random() * list.length)];
    const color =
      product.colors[Math.floor(Math.random() * product.colors.length)] ??
      product.colors[0];
    const size = product.defaultSize ?? product.sizes[0];
    return { product, size, color };
  };

  const topPick = pickRandom(getMixMatchCatalogBySlot('top', gender));

  // Vary shuffled looks naturally between including an outer and leaving outer empty
  const includeOuterChance =
    prevHadOuter === undefined ? 0.55 : prevHadOuter ? 0.35 : 0.72;
  const shouldIncludeOuter = Math.random() < includeOuterChance;

  const outerCandidates = getMixMatchCatalogBySlot('outer', gender).filter(
    (p) => p.id !== topPick?.product.id
  );
  const outerPick = shouldIncludeOuter ? pickRandom(outerCandidates) : null;

  return {
    top: topPick,
    outer: outerPick,
    bottom: pickRandom(getMixMatchCatalogBySlot('bottom', gender)),
    footwear: pickRandom(getMixMatchCatalogBySlot('footwear', gender)),
  };
}

export function getMixMatchCopy(lang: Language) {
  const isId = lang === 'id';
  return {
    navLabel: 'Mix & Match',
    kicker: isId ? 'Studio Padu Padan Outfit' : 'Circular Outfit Studio',
    title: isId
      ? 'Mix & Match Koleksi Sirkular'
      : 'Mix & Match Circular Collection',
    subtitle: isId
      ? 'Padukan langsung atasan, outer opsional, bawahan, dan alas kaki ERKAJA ReStep pilihan Anda. Lihat pratinjau seketika, hitung dampak lestari gabungan, dan hemat 10% untuk paket lengkap 3 item utama (otomatis mencakup outer jika ditambahkan).'
      : 'Pair your favorite ERKAJA ReStep tops, optional layering outerwear, bottoms, and circular footwear in real time. Preview your full outfit, track combined eco-impact, and enjoy a 10% bundle saving on 3 core items (automatically including outer if added).',
    genderLabel: isId ? 'Kategori Koleksi:' : 'Collection Filter:',
    genders: [
      { id: 'all' as const, label: isId ? 'Semua' : 'All' },
      { id: 'men' as const, label: isId ? 'Pria' : 'Men' },
      { id: 'women' as const, label: isId ? 'Perempuan' : 'Women' },
    ],
    presetsLabel: isId ? 'Preset Gaya Cepat:' : 'Quick Style Presets:',
    canvasTitle: isId ? 'Kanvas Pratinjau Outfit' : 'Outfit Preview Canvas',
    shuffleBtn: isId ? 'Acak Gaya' : 'Shuffle Look',
    resetBtn: isId ? 'Reset' : 'Reset',
    slots: {
      top: {
        order: '01',
        label: isId ? 'Atasan' : 'Top',
        canvasLabel: isId ? 'Atasan' : 'Top',
        optional: false,
        emptyCta: '',
        emptyHint: isId
          ? 'Pilih Atasan dari panel kanan untuk melengkapi tampilan Anda.'
          : 'Select a Top from the right panel to complete your outfit.',
      },
      outer: {
        order: '02',
        label: 'Outer / Layering',
        canvasLabel: isId
          ? 'Outer / Layering (Opsional)'
          : 'Outer / Layering (Optional)',
        optional: true,
        emptyCta: isId
          ? '+ Tambah Outer / Layering (Opsional)'
          : '+ Add Outer / Layering (Optional)',
        emptyHint: isId
          ? 'Opsional · Klik untuk memilih jaket, blazer, vest, overshirt, atau cardigan.'
          : 'Optional · Click to browse jackets, blazers, vests, overshirts, or cardigans.',
      },
      bottom: {
        order: '03',
        label: isId ? 'Bawahan' : 'Bottom',
        canvasLabel: isId ? 'Bawahan' : 'Bottom',
        optional: false,
        emptyCta: '',
        emptyHint: isId
          ? 'Pilih Bawahan dari panel kanan untuk melengkapi tampilan Anda.'
          : 'Select a Bottom from the right panel to complete your outfit.',
      },
      footwear: {
        order: '04',
        label: isId ? 'Alas Kaki' : 'Footwear',
        canvasLabel: isId ? 'Alas Kaki' : 'Footwear',
        optional: false,
        emptyCta: '',
        emptyHint: isId
          ? 'Pilih Alas Kaki dari panel kanan untuk melengkapi tampilan Anda.'
          : 'Select Footwear from the right panel to complete your outfit.',
      },
    },
    editSlot: isId ? 'Ganti' : 'Change',
    clearSlot: isId ? 'Hapus slot' : 'Clear slot',
    selectTabHint: isId ? 'Pilih dari Katalog' : 'Choose from Catalog',
    sizeLabel: isId ? 'Ukuran' : 'Size',
    colorLabel: isId ? 'Warna' : 'Color',
    selectedBadge: isId ? 'Terpasang di Kanvas' : 'In Outfit Canvas',
    pickBtn: isId ? 'Pasang ke Outfit' : 'Select for Outfit',
    summaryTitle: isId ? 'Ringkasan Paket & Dampak Lestari' : 'Bundle Summary & Eco-Impact',
    bundleQualified: isId
      ? 'Hemat 10% Bundle Mix & Match aktif (Atasan + Bawahan + Alas Kaki lengkap)'
      : '10% Mix & Match Bundle Saving applied (Complete Top + Bottom + Footwear)',
    bundleQualifiedWithOuter: isId
      ? 'Hemat 10% Bundle Mix & Match aktif untuk 4 item (termasuk Outer / Layering)'
      : '10% Mix & Match Bundle Saving applied to all 4 items (including Outer / Layering)',
    bundleIncompleteHint: isId
      ? 'Lengkapi 3 item utama (Atasan + Bawahan + Alas Kaki) untuk mengaktifkan diskon paket Hemat 10%.'
      : 'Complete the 3 core items (Top + Bottom + Footwear) to unlock the 10% Bundle Saving.',
    subtotalLabel: isId ? 'Total Harga Normal' : 'Regular Total',
    discountLabel: isId ? 'Hemat 10% Bundle Mix & Match' : '10% Mix & Match Bundle Saving',
    finalTotalLabel: isId ? 'Total Bayar' : 'Bundle Total',
    impactHeading: isId ? 'Estimasi Dampak Lestari Outfit Ini' : 'Estimated Eco-Impact of This Outfit',
    impactEmpty: isId
      ? 'Pilih produk pada kanvas untuk melihat estimasi dampak lingkungan sesuai bahannya.'
      : 'Select products on the canvas to preview material-specific environmental impact.',
    addAllBtn: isId ? 'Tambah Semua ke Keranjang' : 'Add All to Cart',
    noItemsSelected: isId
      ? 'Pilih minimal 1 item untuk ditambahkan ke keranjang.'
      : 'Select at least 1 item to add to your cart.',
    addedSuccessTitle: isId
      ? 'Outfit berhasil masuk ke keranjang belanja!'
      : 'Outfit successfully added to your cart!',
    addedSuccessBtn: isId ? 'Buka Keranjang' : 'View Bag',
    quickAccessCta: isId ? 'Padu Padan di Mix & Match' : 'Style in Mix & Match',
  };
}
