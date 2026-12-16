import type { AutoMaskMode } from '../components/RecoloredProductImage';
import type { ProductEcoImpact } from './ecoImpact';

export type Language = 'id' | 'en';

export type ProductDepartment = 'footwear' | 'apparel' | 'womens-apparel' | 'womens-bottoms';

export type FootwearCategory = 'Sendal' | 'Slides' | 'Sepatu' | 'Slip on' | 'Sepatu Wanita';
export type ApparelCategory =
  | 'Kemeja'
  | 'Baju Berkerah'
  | 'T-Shirt'
  | 'Cardigan'
  | 'Hoodie'
  | 'Sweater'
  | 'Shortpants'
  | 'Chino'
  | 'Cargo'
  | 'Loose Pants Pria'
  | 'Jeans'
  | 'Jogger';

export type WomensApparelCategory =
  | 'Slim Fit Body Shirt'
  | 'Tanktop'
  | 'Tanktop Croptop'
  | 'T-Shirt Croptop'
  | 'Cardigan Perempuan';

export type WomensBottomsCategory =
  | 'Hotpants'
  | 'Rok Pendek'
  | 'Loose Pants'
  | 'Rok Panjang';

export type OuterCategory = 'Jaket' | 'Blazer' | 'Vest';

export type ProductCategory =
  | FootwearCategory
  | ApparelCategory
  | WomensApparelCategory
  | WomensBottomsCategory
  | OuterCategory;
export type ProductSize = number | 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'XXXL';

export interface ProductColorVariant {
  id: string;
  name: string;
  nameEn: string;
  hex: string;
  filterClass: string;
}

export interface Product {
  id: string;
  department: ProductDepartment;
  category: ProductCategory;
  categoryEn: string;
  styleTag?: string;
  styleTagEn?: string;
  name: string;
  nameEn: string;
  material: string;
  materialEn: string;
  description: string;
  descriptionEn: string;
  priceIdr: number;
  sizePrices?: Partial<Record<string, number>>;
  priceTierNote?: string;
  priceTierNoteEn?: string;
  image: string;
  maskImage?: string;
  maskBaseImage?: string;
  autoMaskMode?: AutoMaskMode;
  basePhotoColorId?: string;
  nativeBaseColorId?: string;
  ecoImpact: ProductEcoImpact;
  sizes: ProductSize[];
  defaultSize?: ProductSize;
  defaultColorId?: string;
  colors: ProductColorVariant[];
}

export function getProductPrice(product: Product, size: ProductSize): number {
  if (product.sizePrices) {
    const matched = product.sizePrices[String(size)];
    if (typeof matched === 'number') {
      return matched;
    }
  }
  return product.priceIdr;
}

export function formatProductSize(size: ProductSize): string {
  return typeof size === 'number' ? `EU ${size}` : size;
}

export interface TeamMemberNode {
  id: string;
  employeeCode: string;
  tier: 'ceo' | 'branch';
  name: string;
  departmentId: string;
  departmentEn: string;
  roleId: string;
  roleEn: string;
  educationId: string;
  educationEn: string;
  responsibilityId: string;
  responsibilityEn: string;
  jobDescriptionId: string;
  jobDescriptionEn: string;
  photo: string;
}

export const TEAM_STRUCTURE: TeamMemberNode[] = [
  {
    id: 'ceo-azka',
    employeeCode: 'ERK-001',
    tier: 'ceo',
    name: 'Muhammad Azka Putra Erlangga',
    departmentId: 'Direksi Utama',
    departmentEn: 'Executive Board',
    roleId: 'CEO (Chief Executive Officer)',
    roleEn: 'CEO (Chief Executive Officer)',
    educationId: 'S1 Ilmu Ekonomi',
    educationEn: 'S1 Ilmu Ekonomi (B.A. in Economics)',
    responsibilityId:
      'Memimpin arah strategis perusahaan, pengembangan kemitraan B2B korporat, serta pengawasan tata kelola ekonomi sirkular ERKAJA ReStep.',
    responsibilityEn:
      'Leads corporate strategy, B2B sustainability partnerships, and overall circular governance for ERKAJA ReStep.',
    jobDescriptionId:
      'Menyusun peta jalan bisnis tahunan, memimpin evaluasi kinerja lintas divisi, serta menjalin negosiasi kemitraan strategis dengan korporat dan lembaga berkelanjutan.',
    jobDescriptionEn:
      'Sets the annual business roadmap, leads cross-divisional performance reviews, and negotiates strategic partnerships with corporate and sustainability partners.',
    photo: '/src/assets/images/team_ceo_azka_white_1797252195025.jpg',
  },
  {
    id: 'finance-arthur',
    employeeCode: 'ERK-002',
    tier: 'branch',
    name: 'Muhammad Arthur Savero',
    departmentId: 'Keuangan & Akuntansi',
    departmentEn: 'Finance & Accounting',
    roleId: 'Finance Manager',
    roleEn: 'Finance Manager',
    educationId: 'S1 Ilmu Ekonomi',
    educationEn: 'S1 Ilmu Ekonomi (B.A. in Economics)',
    responsibilityId:
      'Mengelola perencanaan anggaran, pengendalian HPP dan arus kas, serta pelaporan keuangan UMKM yang transparan.',
    responsibilityEn:
      'Manages financial planning, unit COGS and cashflow control, and transparent MSME financial reporting.',
    jobDescriptionId:
      'Menyusun proyeksi arus kas bulanan, mengaudit struktur biaya produksi per unit di bengkel mitra, serta menyajikan laporan laba rugi dan neraca berkala.',
    jobDescriptionEn:
      'Prepares monthly cashflow projections, audits per-unit production cost structures across partner workshops, and delivers periodic profit-and-loss and balance sheet reports.',
    photo: '/src/assets/images/team_finance_arthur_white_1797252196297.jpg',
  },
  {
    id: 'ops-keanu',
    employeeCode: 'ERK-003',
    tier: 'branch',
    name: 'Mohammad Keanu Rafathaya S',
    departmentId: 'Operasional & ESG',
    departmentEn: 'Operations & ESG',
    roleId: 'Operations & ESG Manager',
    roleEn: 'Operations & ESG Manager',
    educationId: 'S1 Ilmu Ekonomi',
    educationEn: 'S1 Ilmu Ekonomi (B.A. in Economics)',
    responsibilityId:
      'Mengorkestrasi rantai pasok bank sampah, koordinasi 3 bengkel mitra UMKM, serta kepatuhan indikator dampak ESG.',
    responsibilityEn:
      'Orchestrates waste bank supply chains, 3 partner MSME workshops, and verified ESG impact tracking.',
    jobDescriptionId:
      'Menjadwalkan pengadaan bahan baku daur ulang dari bank sampah, mengatur alokasi pengerjaan ke 3 bengkel mitra UMKM, serta memverifikasi data dampak lingkungan.',
    jobDescriptionEn:
      'Schedules recycled material procurement from waste banks, allocates production orders across 3 partner MSME workshops, and verifies environmental impact metrics.',
    photo: '/src/assets/images/team_ops_keanu_white_1797252192764.jpg',
  },
  {
    id: 'prod-jordan',
    employeeCode: 'ERK-004',
    tier: 'branch',
    name: 'Jordan Binsar Tuahta',
    departmentId: 'Produksi & Mutu',
    departmentEn: 'Production & Quality',
    roleId: 'Production & Quality Supervisor',
    roleEn: 'Production & Quality Supervisor',
    educationId: 'S1 Ilmu Ekonomi',
    educationEn: 'S1 Ilmu Ekonomi (B.A. in Economics)',
    responsibilityId:
      'Mengawasi ketepatan pemotongan pola rPET, proses penjahitan harian bengkel, dan audit kualitas QC sebelum distribusi.',
    responsibilityEn:
      'Supervises rPET pattern cutting, daily workshop craftsmanship, and strict pre-shipment QC inspections.',
    jobDescriptionId:
      'Memeriksa presisi pola dan kerapian jahitan setiap batch produksi, menjalankan uji ketahanan produk, serta menyetujui kelayakan kirim sebelum pengemasan.',
    jobDescriptionEn:
      'Inspects pattern precision and stitching craftsmanship on every production batch, conducts product durability checks, and signs off final QC prior to packaging.',
    photo: '/src/assets/images/team_prod_jordan_white_1797252193786.jpg',
  },
  {
    id: 'mktg-devany',
    employeeCode: 'ERK-005',
    tier: 'branch',
    name: 'Angelie Devany Putri',
    departmentId: 'Pemasaran Digital',
    departmentEn: 'Digital Marketing',
    roleId: 'Digital Marketing Lead',
    roleEn: 'Digital Marketing Lead',
    educationId: 'S1 Ilmu Ekonomi',
    educationEn: 'S1 Ilmu Ekonomi (B.A. in Economics)',
    responsibilityId:
      'Merancang kampanye digital, narasi merek fesyen berkelanjutan, dan pertumbuhan penjualan kanal e-commerce D2C.',
    responsibilityEn:
      'Drives digital brand campaigns, sustainable storytelling, and D2C e-commerce channel growth.',
    jobDescriptionId:
      'Mengelola kalender konten media sosial, mengoptimalkan performa kampanye digital, serta menganalisis konversi dan retensi pelanggan pada kanal penjualan daring.',
    jobDescriptionEn:
      'Manages social media content calendars, optimizes digital campaign performance, and analyzes customer conversion and retention across online sales channels.',
    photo: '/src/assets/images/team_mktg_devany_white_1797252194373.jpg',
  },
];

export const HERO_IMAGE = '/src/assets/images/hero_erkaja_creative_duo_1797258161400.jpg';

export const APPAREL_SIZES: ProductSize[] = ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'];
const WOMENS_APPAREL_SIZES: ProductSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const FOOTWEAR_SIZES: ProductSize[] = [38, 39, 40, 41, 42, 43, 44];
const WOMENS_SIZES: ProductSize[] = [36, 37, 38, 39, 40, 41];

export const MENS_COLORS: ProductColorVariant[] = [
  { id: 'black', name: 'Black', nameEn: 'Black', hex: '#1E201D', filterClass: '' },
  { id: 'broken-white', name: 'Broken White', nameEn: 'Broken White', hex: '#F4F1E8', filterClass: '' },
  { id: 'navy', name: 'Navy', nameEn: 'Navy', hex: '#24354F', filterClass: '' },
  { id: 'choco', name: 'Choco', nameEn: 'Choco', hex: '#6B4A35', filterClass: '' },
  { id: 'beige', name: 'Beige', nameEn: 'Beige', hex: '#CFC3AD', filterClass: '' },
  { id: 'ivory', name: 'Ivory', nameEn: 'Ivory', hex: '#EAE3D2', filterClass: '' },
  { id: 'olive-green', name: 'Olive Green', nameEn: 'Olive Green', hex: '#4A5D3F', filterClass: '' },
  { id: 'matcha-green', name: 'Matcha Green', nameEn: 'Matcha Green', hex: '#7D9468', filterClass: '' },
];

export const WOMENS_APPAREL_COLORS: ProductColorVariant[] = [
  { id: 'navy', name: 'Navy', nameEn: 'Navy', hex: '#24354F', filterClass: '' },
  { id: 'choco', name: 'Choco', nameEn: 'Choco', hex: '#6B4A35', filterClass: '' },
  { id: 'ivory', name: 'Ivory', nameEn: 'Ivory', hex: '#EAE3D2', filterClass: '' },
  { id: 'cream', name: 'Cream', nameEn: 'Cream', hex: '#F2E5CD', filterClass: '' },
  { id: 'beige', name: 'Beige', nameEn: 'Beige', hex: '#CFC3AD', filterClass: '' },
  { id: 'broken-white', name: 'Broken White', nameEn: 'Broken White', hex: '#F6F4EC', filterClass: '' },
  { id: 'olive-green', name: 'Olive Green', nameEn: 'Olive Green', hex: '#4A5D3F', filterClass: '' },
  { id: 'matcha-green', name: 'Matcha Green', nameEn: 'Matcha Green', hex: '#7D9468', filterClass: '' },
];

const WOMENS_BOTTOM_COLORS: ProductColorVariant[] = [
  { id: 'black', name: 'Black', nameEn: 'Black', hex: '#1E201D', filterClass: '' },
  { id: 'navy', name: 'Navy', nameEn: 'Navy', hex: '#24354F', filterClass: '' },
  { id: 'choco', name: 'Choco', nameEn: 'Choco', hex: '#6B4A35', filterClass: '' },
  { id: 'olive-green', name: 'Olive Green', nameEn: 'Olive Green', hex: '#4A5D3F', filterClass: '' },
  { id: 'matcha-green', name: 'Matcha Green', nameEn: 'Matcha Green', hex: '#7D9468', filterClass: '' },
  { id: 'beige', name: 'Beige', nameEn: 'Beige', hex: '#CFC3AD', filterClass: '' },
  { id: 'cream', name: 'Cream', nameEn: 'Cream', hex: '#F2E5CD', filterClass: '' },
  { id: 'broken-white', name: 'Broken White', nameEn: 'Broken White', hex: '#F6F4EC', filterClass: '' },
];

export const PRODUCTS: Product[] = [
  // ============================================================================
  // 1. SENDAL (3 Varied Silhouettes)
  // ============================================================================
  {
    id: 'sendal-alpine',
    department: 'footwear',
    category: 'Sendal',
    categoryEn: 'Sandals',
    styleTag: 'Kasual Harian',
    styleTagEn: 'Daily Casual',
    name: 'ReStep Terracotta Olive Sandal',
    nameEn: 'ReStep Trail Olive Sandal',
    material: 'Tali Anyaman rPET · Sol Karet Daur Ulang',
    materialEn: 'Woven rPET Straps · Recycled Rubber Sole',
    description:
      'Sendal dua tali minimalis dengan webbing poliester botol daur ulang dan bantalan gabus alami yang mengikuti kontur kaki.',
    descriptionEn:
      'Minimalist dual-strap sandal crafted with recycled bottle webbing and natural cork-rubber cushioning.',
    priceIdr: 289000,
    image: '/src/assets/images/product_sendal_alpine_1797141526764.jpg',
    maskImage: '/src/assets/masks/sendal-alpine.png',
    maskBaseImage: '/src/assets/images/product_sendal_navy_twin_1797144468970.jpg',
    nativeBaseColorId: 'slate',
    ecoImpact: {
      materialTier: 'footwear',
      rpetBottles: 8,
      rubberGrams: 190,
      waterLiters: 0,
      textileGrams: 0,
      carbonKg: 2.1,
    },
    sizes: FOOTWEAR_SIZES,
    defaultSize: 41,
    defaultColorId: 'olive',
    colors: [
      { id: 'olive', name: 'Olive Zaitun', nameEn: 'Olive Moss', hex: '#4A5D3F', filterClass: '' },
      { id: 'terracotta', name: 'Terracotta Bumi', nameEn: 'Earth Terracotta', hex: '#9A5B41', filterClass: '' },
      { id: 'charcoal', name: 'Arang Gelap', nameEn: 'Dark Charcoal', hex: '#2F322E', filterClass: '' },
      { id: 'oat', name: 'Krem Gandum', nameEn: 'Oat Cream', hex: '#D8CEBA', filterClass: '' },
      { id: 'slate', name: 'Biru Batu', nameEn: 'Slate Navy', hex: '#445463', filterClass: '' },
    ],
  },
  {
    id: 'sendal-fisherman',
    department: 'footwear',
    category: 'Sendal',
    categoryEn: 'Sandals',
    styleTag: 'Outdoor Tangguh',
    styleTagEn: 'Outdoor Rugged',
    name: 'ReStep Rimba Fisherman Closed Sandal',
    nameEn: 'ReStep Rimba Fisherman Closed Sandal',
    material: 'Anyaman Pelindung Jari · Sol Lug Bintik',
    materialEn: 'Closed-Toe Braided rPET · Rugged Lug Sole',
    description:
      'Sendal outdoor tertutup berkonstruksi anyaman silang pelindung jari dengan gesper matte dan sol gerigi antiselip.',
    descriptionEn:
      'Protective closed-toe fisherman sandal featuring braided rPET straps, matte buckle closure, and speckled terrain lug soles.',
    priceIdr: 329000,
    image: '/src/assets/images/product_sandal_fisherman_olive_1797222676046.jpg',
    autoMaskMode: 'olive-straps',
    ecoImpact: {
      materialTier: 'footwear',
      rpetBottles: 10,
      rubberGrams: 230,
      waterLiters: 0,
      textileGrams: 0,
      carbonKg: 2.6,
    },
    sizes: FOOTWEAR_SIZES,
    defaultSize: 41,
    defaultColorId: 'olive',
    colors: [
      { id: 'olive', name: 'Olive Rimba', nameEn: 'Forest Olive', hex: '#4A5D3F', filterClass: '' },
      { id: 'choco', name: 'Cokelat Tanah', nameEn: 'Earth Brown', hex: '#6B4A35', filterClass: '' },
      { id: 'navy', name: 'Navy Gelap', nameEn: 'Deep Navy', hex: '#24354F', filterClass: '' },
      { id: 'charcoal', name: 'Hitam Batu', nameEn: 'Slate Black', hex: '#2B2D2A', filterClass: '' },
      { id: 'beige', name: 'Pasir Krem', nameEn: 'Sand Beige', hex: '#CBBFA9', filterClass: '' },
    ],
  },

  // ============================================================================
  // 2. SLIDES (2 Varied Silhouettes)
  // ============================================================================
  {
    id: 'slides-cork',
    department: 'footwear',
    category: 'Slides',
    categoryEn: 'Slides',
    styleTag: 'Semi-Formal Santai',
    styleTagEn: 'Smart Leisure',
    name: 'ReStep Atelier Double-Buckle Cork Slides',
    nameEn: 'ReStep Atelier Double-Buckle Cork Slides',
    material: 'Felt rPET Tebal · Gesper Logam & Sol Gabus',
    materialEn: 'Recycled Felt Straps · Cork Contoured Bed',
    description:
      'Slides dua tali dengan gesper besi adjustable dan alas gabus anatomis yang menyangga lengkung kaki sepanjang hari.',
    descriptionEn:
      'Twin-strap adjustable buckle slides crafted with thick recycled felt uppers and an anatomical cork footbed.',
    priceIdr: 299000,
    image: '/src/assets/images/product_slides_cork_choco_1797222676566.jpg',
    autoMaskMode: 'choco-felt',
    ecoImpact: {
      materialTier: 'footwear',
      rpetBottles: 7,
      rubberGrams: 185,
      waterLiters: 0,
      textileGrams: 0,
      carbonKg: 1.9,
    },
    sizes: FOOTWEAR_SIZES,
    defaultSize: 41,
    defaultColorId: 'choco',
    colors: [
      { id: 'choco', name: 'Cokelat Felt', nameEn: 'Chocolate Felt', hex: '#6B4A35', filterClass: '' },
      { id: 'olive', name: 'Olive Zaitun', nameEn: 'Olive Felt', hex: '#4A5D3F', filterClass: '' },
      { id: 'navy', name: 'Navy Tua', nameEn: 'Deep Navy', hex: '#24354F', filterClass: '' },
      { id: 'charcoal', name: 'Abu Arang', nameEn: 'Charcoal Felt', hex: '#2F322E', filterClass: '' },
      { id: 'beige', name: 'Oat Gandum', nameEn: 'Oat Felt', hex: '#CBBFA9', filterClass: '' },
    ],
  },
  {
    id: 'slides-cross',
    department: 'footwear',
    category: 'Slides',
    categoryEn: 'Slides',
    styleTag: 'Resort & Santai',
    styleTagEn: 'Resort Woven',
    name: 'ReStep Breeze Cross-Woven Slides',
    nameEn: 'ReStep Breeze Cross-Woven Slides',
    material: 'Tali Silang Kanvas rPET · Bantalan Empuk',
    materialEn: 'Cross-Band rPET Canvas · Cushioned Bed',
    description:
      'Slides model tali menyilang X-strap bertekstur tenun lembut yang tidak mudah melorot dan terasa sejuk di punggung kaki.',
    descriptionEn:
      'Crisscross X-band woven slides designed for a secure midfoot hug and breezy comfort indoors or outdoors.',
    priceIdr: 279000,
    image: '/src/assets/images/product_slides_navy_twin_1797144374188.jpg',
    maskImage: '/src/assets/masks/slides-terrace.png',
    maskBaseImage: '/src/assets/images/product_slides_navy_twin_1797144374188.jpg',
    ecoImpact: {
      materialTier: 'footwear',
      rpetBottles: 6,
      rubberGrams: 180,
      waterLiters: 0,
      textileGrams: 0,
      carbonKg: 1.8,
    },
    sizes: FOOTWEAR_SIZES,
    defaultSize: 40,
    defaultColorId: 'navy',
    colors: [
      { id: 'sage', name: 'Matcha Sage', nameEn: 'Matcha Sage', hex: '#7D9468', filterClass: '' },
      { id: 'choco', name: 'Mocca Kopi', nameEn: 'Coffee Mocha', hex: '#6B4A35', filterClass: '' },
      { id: 'oat', name: 'Krem Gading', nameEn: 'Warm Ivory', hex: '#DED6C4', filterClass: '' },
      { id: 'navy', name: 'Biru Navy', nameEn: 'Navy Blue', hex: '#24354F', filterClass: '' },
      { id: 'black', name: 'Hitam Matte', nameEn: 'Matte Black', hex: '#252724', filterClass: '' },
    ],
  },

  // ============================================================================
  // 3. SEPATU (3 Varied Silhouettes)
  // ============================================================================
  {
    id: 'sepatu-origin',
    department: 'footwear',
    category: 'Sepatu',
    categoryEn: 'Sneakers',
    styleTag: 'Kasual Harian',
    styleTagEn: 'Daily Casual',
    name: 'ReStep Origin Low Sneaker',
    nameEn: 'ReStep Origin Low Sneaker',
    material: 'Rajutan Botol PET · Sol Bintik Alami',
    materialEn: 'Recycled PET Knit · Speckled Natural Sole',
    description:
      'Sepatu harian berpotongan rendah dengan upper rajut breathable dari 12 botol plastik bekas dan tali katun organik.',
    descriptionEn:
      'Low-top everyday sneaker featuring a breathable knit upper spun from 12 plastic bottles and organic cotton laces.',
    priceIdr: 349000,
    image: '/src/assets/images/product_sepatu_origin_1797141526791.jpg',
    maskImage: '/src/assets/masks/sepatu-origin.png',
    maskBaseImage: '/src/assets/images/product_sepatu_origin_1797141526791.jpg',
    ecoImpact: {
      materialTier: 'footwear',
      rpetBottles: 12,
      rubberGrams: 240,
      waterLiters: 0,
      textileGrams: 0,
      carbonKg: 3.2,
    },
    sizes: FOOTWEAR_SIZES,
    defaultSize: 42,
    defaultColorId: 'forest',
    colors: [
      { id: 'forest', name: 'Hijau Zaitun', nameEn: 'Deep Olive', hex: '#43543A', filterClass: '' },
      { id: 'obsidian', name: 'Abu Arang', nameEn: 'Graphite Slate', hex: '#353734', filterClass: '' },
      { id: 'espresso', name: 'Cokelat Kopi', nameEn: 'Roasted Coffee', hex: '#5E493B', filterClass: '' },
      { id: 'stone', name: 'Krem Batu', nameEn: 'Warm Stone', hex: '#C7BEA9', filterClass: '' },
      { id: 'denim', name: 'Indigo Daur Ulang', nameEn: 'Recycled Indigo', hex: '#3C4E61', filterClass: '' },
    ],
  },
  {
    id: 'sepatu-hightop',
    department: 'footwear',
    category: 'Sepatu',
    categoryEn: 'Sneakers',
    styleTag: 'Outdoor Urban',
    styleTagEn: 'Urban Outdoor',
    name: 'ReStep Summit High-Top Eco Sneaker',
    nameEn: 'ReStep Summit High-Top Eco Sneaker',
    material: 'Rajutan Kerah Tinggi rPET · Sol Bintik Tebal',
    materialEn: 'High-Collar rPET Knit · Speckled Cup Sole',
    description:
      'Sepatu high-top dengan kerah rajut pelindung mata kaki, tab tumit praktis, dan sol karet bintik daur ulang berdaya cengkeram kuat.',
    descriptionEn:
      'Ankle-supporting high-top sneaker with sock-fit recycled knit collar, pull-tab heel, and speckled natural rubber outsole.',
    priceIdr: 399000,
    image: '/src/assets/images/product_sneaker_hightop_navy_1797222676744.jpg',
    autoMaskMode: 'navy-upper',
    ecoImpact: {
      materialTier: 'footwear',
      rpetBottles: 15,
      rubberGrams: 250,
      waterLiters: 0,
      textileGrams: 0,
      carbonKg: 3.8,
    },
    sizes: FOOTWEAR_SIZES,
    defaultSize: 42,
    defaultColorId: 'navy',
    colors: [
      { id: 'navy', name: 'Biru Navy', nameEn: 'Deep Navy', hex: '#24354F', filterClass: '' },
      { id: 'olive', name: 'Olive Zaitun', nameEn: 'Olive Green', hex: '#4A5D3F', filterClass: '' },
      { id: 'charcoal', name: 'Hitam Arang', nameEn: 'Charcoal Black', hex: '#282A27', filterClass: '' },
      { id: 'choco', name: 'Cokelat Kopi', nameEn: 'Coffee Brown', hex: '#6B4A35', filterClass: '' },
      { id: 'stone', name: 'Krem Pasir', nameEn: 'Warm Beige', hex: '#C9BEA7', filterClass: '' },
    ],
  },

  // ============================================================================
  // 4. SLIP ON (3 Varied Silhouettes)
  // ============================================================================
  {
    id: 'slipon-earth',
    department: 'footwear',
    category: 'Slip on',
    categoryEn: 'Slip-On',
    styleTag: 'Kasual Harian',
    styleTagEn: 'Daily Casual',
    name: 'ReStep Oat Canvas Slip-On',
    nameEn: 'ReStep Oat Canvas Slip-On',
    material: 'Kanvas Rami & rPET · Insole Gabus',
    materialEn: 'Hemp & rPET Canvas · Cork Insole',
    description:
      'Slip on praktis bernuansa bumi tanpa tali dengan tenunan serat daur ulang yang sejuk untuk aktivitas kerja maupun santai.',
    descriptionEn:
      'Effortless laceless slip-on woven from recycled yarn and natural hemp with moisture-wicking cork footbeds.',
    priceIdr: 319000,
    image: '/src/assets/images/product_slipon_earth_1797141527639.jpg',
    maskImage: '/src/assets/masks/slipon-earth.png',
    maskBaseImage: '/src/assets/images/product_slipon_navy_base_1797144306975.jpg',
    ecoImpact: {
      materialTier: 'footwear',
      rpetBottles: 10,
      rubberGrams: 215,
      waterLiters: 0,
      textileGrams: 0,
      carbonKg: 2.5,
    },
    sizes: FOOTWEAR_SIZES,
    defaultSize: 41,
    defaultColorId: 'oat',
    colors: [
      { id: 'oat', name: 'Oat Krem', nameEn: 'Oat Cream', hex: '#D4C7AD', filterClass: '' },
      { id: 'olive', name: 'Sage Zaitun', nameEn: 'Sage Olive', hex: '#6F8063', filterClass: '' },
      { id: 'charcoal', name: 'Abu Gelap', nameEn: 'Dark Ash', hex: '#434541', filterClass: '' },
      { id: 'terracotta', name: 'Sienna Bumi', nameEn: 'Warm Sienna', hex: '#9E6B52', filterClass: '' },
      { id: 'mocha', name: 'Mocca Hangat', nameEn: 'Warm Mocha', hex: '#7C6653', filterClass: '' },
    ],
  },

  // ============================================================================
  // 5. SEPATU WANITA (3 Varied Silhouettes)
  // ============================================================================
  {
    id: 'flatshoes-luna',
    department: 'footwear',
    category: 'Sepatu Wanita',
    categoryEn: "Women's Shoes",
    styleTag: 'Kasual Harian',
    styleTagEn: 'Daily Ballet',
    name: 'ReStep Luna Knit Flatshoes',
    nameEn: 'ReStep Luna Knit Flatshoes',
    material: 'Rajut rPET Wanita · Insole Gabus Empuk',
    materialEn: "Women's rPET Knit · Cushioned Cork Insole",
    description:
      'Flatshoes wanita ringan berdesain ujung membulat dari benang botol daur ulang yang lentur, antilecet, dan nyaman seharian.',
    descriptionEn:
      'Lightweight sculpted women’s ballet flatshoes knit from recycled yarn for blister-free all-day comfort.',
    priceIdr: 150000,
    image: '/src/assets/images/product_flatshoes_sage_1797143117166.jpg',
    maskImage: '/src/assets/masks/flatshoes-luna.png',
    maskBaseImage: '/src/assets/images/product_flatshoes_navy_twin_1797144469211.jpg',
    ecoImpact: {
      materialTier: 'footwear',
      rpetBottles: 7,
      rubberGrams: 180,
      waterLiters: 0,
      textileGrams: 0,
      carbonKg: 1.9,
    },
    sizes: WOMENS_SIZES,
    defaultSize: 38,
    defaultColorId: 'sage',
    colors: [
      { id: 'sage', name: 'Sage Zaitun', nameEn: 'Sage Olive', hex: '#7D9072', filterClass: '' },
      { id: 'rose', name: 'Dusty Rose Tanah', nameEn: 'Earthy Dusty Rose', hex: '#B48882', filterClass: '' },
      { id: 'ivory', name: 'Putih Tulang', nameEn: 'Warm Ivory', hex: '#E4DDD0', filterClass: '' },
      { id: 'charcoal', name: 'Hitam Arang', nameEn: 'Charcoal Black', hex: '#313330', filterClass: '' },
      { id: 'mocca', name: 'Cokelat Mocca', nameEn: 'Soft Mocca', hex: '#8A7360', filterClass: '' },
    ],
  },
  {
    id: 'loafers-nara',
    department: 'footwear',
    category: 'Sepatu Wanita',
    categoryEn: "Women's Shoes",
    styleTag: 'Smart Santai',
    styleTagEn: 'Effortless Mule',
    name: 'ReStep Nara Woven Loafers & Mules',
    nameEn: 'ReStep Nara Woven Loafers & Mules',
    material: 'Tenun Rami & rPET · Sol Karet Tipis',
    materialEn: 'Woven Hemp & rPET · Slim Natural Sole',
    description:
      'Sepatu loafers dan mules terbuka belakang untuk kuliah, kerja, hingga acara santai dengan tenunan material ramah lingkungan.',
    descriptionEn:
      'Minimalist women’s open-back woven loafers and mules tailored for campus, office, and effortless weekend wear.',
    priceIdr: 150000,
    image: '/src/assets/images/product_mules_oat_1797143116685.jpg',
    maskImage: '/src/assets/masks/loafers-nara.png',
    maskBaseImage: '/src/assets/images/product_mules_olive_base_1797144307841.jpg',
    nativeBaseColorId: 'olive',
    ecoImpact: {
      materialTier: 'footwear',
      rpetBottles: 8,
      rubberGrams: 190,
      waterLiters: 0,
      textileGrams: 0,
      carbonKg: 2.0,
    },
    sizes: WOMENS_SIZES,
    defaultSize: 38,
    defaultColorId: 'oat',
    colors: [
      { id: 'oat', name: 'Oat Krem', nameEn: 'Oat Beige', hex: '#CFC3AD', filterClass: '' },
      { id: 'olive', name: 'Olive Zaitun', nameEn: 'Olive Green', hex: '#5A6B4F', filterClass: '' },
      { id: 'terracotta', name: 'Terracotta Lembut', nameEn: 'Soft Terracotta', hex: '#A8745B', filterClass: '' },
      { id: 'pebble', name: 'Abu Batu', nameEn: 'Pebble Gray', hex: '#878780', filterClass: '' },
      { id: 'espresso', name: 'Cokelat Kopi', nameEn: 'Espresso Brown', hex: '#5A4638', filterClass: '' },
    ],
  },
  {
    id: 'maryjane-kirana',
    department: 'footwear',
    category: 'Sepatu Wanita',
    categoryEn: "Women's Shoes",
    styleTag: 'Semi-Formal Kantor',
    styleTagEn: 'Office Chic',
    name: 'ReStep Kirana Mary-Jane Knit Strap',
    nameEn: 'ReStep Kirana Mary-Jane Knit Strap',
    material: 'Rajut rPET Ujung Kotak · Tali Gesper Punggung',
    materialEn: 'Square-Toe rPET Knit · Adjustable Instep Strap',
    description:
      'Sepatu wanita siluet Mary-Jane berujung kotak ramping dengan tali gesper kuningan kecil dan hak rendah untuk tampilan kantor elegan.',
    descriptionEn:
      'Modern square-toe Mary-Jane knit flat featuring a tailored brass-buckle instep strap and subtle low block heel.',
    priceIdr: 189000,
    image: '/src/assets/images/product_maryjane_navy_1797223278810.jpg',
    autoMaskMode: 'navy-upper',
    ecoImpact: {
      materialTier: 'footwear',
      rpetBottles: 8,
      rubberGrams: 195,
      waterLiters: 0,
      textileGrams: 0,
      carbonKg: 2.1,
    },
    sizes: WOMENS_SIZES,
    defaultSize: 38,
    defaultColorId: 'navy',
    colors: [
      { id: 'navy', name: 'Biru Navy', nameEn: 'Classic Navy', hex: '#24354F', filterClass: '' },
      { id: 'choco', name: 'Cokelat Mocca', nameEn: 'Warm Mocca', hex: '#6B4A35', filterClass: '' },
      { id: 'black', name: 'Hitam Klasik', nameEn: 'Classic Black', hex: '#232522', filterClass: '' },
      { id: 'ivory', name: 'Ivory Krim', nameEn: 'Cream Ivory', hex: '#EAE3D2', filterClass: '' },
      { id: 'olive', name: 'Olive Zaitun', nameEn: 'Olive Moss', hex: '#4A5D3F', filterClass: '' },
      { id: 'rose', name: 'Dusty Rose', nameEn: 'Dusty Rose', hex: '#B48882', filterClass: '' },
    ],
  },

  // ============================================================================
  // 6. KEMEJA PRIA (3 Varied Silhouettes)
  // ============================================================================
  {
    id: 'apparel-kemeja',
    department: 'apparel',
    category: 'Kemeja',
    categoryEn: "Men's Shirt",
    styleTag: 'Harian Rapi',
    styleTagEn: 'Everyday Tailored',
    name: 'ReWear Kemeja Pria Linen-rPET',
    nameEn: "ReWear Men's Linen-rPET Shirt",
    material: 'Katun Organik & Serat rPET · Kancing Batok',
    materialEn: 'Organic Cotton & rPET · Coconut Shell Buttons',
    description:
      'Kemeja pria lengan panjang potongan reguler dengan kerah klasik dan tenunan linen-rPET bernapas lega untuk kerja maupun kasual.',
    descriptionEn:
      'Breathable men’s long-sleeve spread-collar shirt crafted from organic cotton-linen and recycled rPET yarn.',
    priceIdr: 150000,
    sizePrices: {
      S: 150000,
      M: 150000,
      L: 150000,
      XL: 179900,
      XXL: 179900,
      XXXL: 179900,
    },
    priceTierNote: 'S–L: Rp 150.000 · XL–XXXL: Rp 179.900',
    priceTierNoteEn: 'S–L: IDR 150k · XL–XXXL: IDR 179.9k',
    image: '/src/assets/images/mens_kemeja_olive_ghost_1797144739084.jpg',
    maskImage: '/src/assets/masks/apparel-kemeja.png',
    maskBaseImage: '/src/assets/images/mens_kemeja_olive_ghost_1797144739084.jpg',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 9,
      rubberGrams: 0,
      waterLiters: 680,
      textileGrams: 0,
      carbonKg: 2.4,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'M',
    defaultColorId: 'olive-green',
    colors: MENS_COLORS,
  },
  {
    id: 'apparel-kemeja-overshirt',
    department: 'apparel',
    category: 'Kemeja',
    categoryEn: "Men's Shirt",
    styleTag: 'Outdoor Saku Ganda',
    styleTagEn: 'Utility Overshirt',
    name: 'ReWear Kemeja Pria Overshirt Saku Ganda',
    nameEn: "ReWear Men's Twin-Pocket Utility Overshirt",
    material: 'Twill Katun Organik Tebal · Dua Saku Dada',
    materialEn: 'Heavyweight Organic Cotton Twill · Dual Flap Chest Pockets',
    description:
      'Kemeja overshirt pria berbahan twill katun organik tebal dengan dua saku dada berkancing tutup yang kokoh sebagai luaran kasual maupun lapangan.',
    descriptionEn:
      'Structured heavyweight organic cotton twill men’s overshirt featuring dual buttoned flap chest pockets for sharp outdoor layering.',
    priceIdr: 195000,
    sizePrices: {
      S: 195000,
      M: 195000,
      L: 195000,
      XL: 225000,
      XXL: 225000,
      XXXL: 225000,
    },
    priceTierNote: 'S–L: Rp 195.000 · XL–XXXL: Rp 225.000',
    priceTierNoteEn: 'S–L: IDR 195k · XL–XXXL: IDR 225k',
    image: '/src/assets/images/mens_overshirt_olive_ghost_1797222675215.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'natural-textile',
      rpetBottles: 0,
      rubberGrams: 0,
      waterLiters: 1200,
      textileGrams: 320,
      carbonKg: 3.1,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'L',
    defaultColorId: 'olive-green',
    colors: MENS_COLORS,
  },
  {
    id: 'apparel-kemeja-mandarin',
    department: 'apparel',
    category: 'Kemeja',
    categoryEn: "Men's Shirt",
    styleTag: 'Semi-Formal Kerah Sanghai',
    styleTagEn: 'Mandarin Collar',
    name: 'ReWear Kemeja Pria Kerah Mandarin',
    nameEn: "ReWear Men's Mandarin Collar Short Shirt",
    material: 'Poplin Rami & rPET · Kerah Sanghai Bersih',
    materialEn: 'Hemp & rPET Poplin · Stand Band Collar',
    description:
      'Kemeja pria lengan pendek berkerah Mandarin tegak yang tampil minimalis dan sejuk untuk acara semi-formal hingga pertemuan keluarga.',
    descriptionEn:
      'Crisp short-sleeve men’s band-collar shirt tailored with coconut shell buttons for clean semi-formal occasions.',
    priceIdr: 169000,
    sizePrices: {
      S: 169000,
      M: 169000,
      L: 169000,
      XL: 199000,
      XXL: 199000,
      XXXL: 199000,
    },
    priceTierNote: 'S–L: Rp 169.000 · XL–XXXL: Rp 199.000',
    priceTierNoteEn: 'S–L: IDR 169k · XL–XXXL: IDR 199k',
    image: '/src/assets/images/mens_mandarin_sage_ghost_1797223275926.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 8,
      rubberGrams: 0,
      waterLiters: 620,
      textileGrams: 0,
      carbonKg: 2.1,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'M',
    defaultColorId: 'matcha-green',
    colors: MENS_COLORS,
  },

  // ============================================================================
  // 7. BAJU BERKERAH PRIA (3 Varied Silhouettes)
  // ============================================================================
  {
    id: 'apparel-polo',
    department: 'apparel',
    category: 'Baju Berkerah',
    categoryEn: "Men's Collared Polo",
    styleTag: 'Kasual Harian',
    styleTagEn: 'Classic Pique',
    name: 'ReWear Baju Berkerah Pria Pique Eco',
    nameEn: "ReWear Men's Pique Eco Collared Shirt",
    material: 'Rajut Pique rPET & Katun Daur Ulang',
    materialEn: 'rPET & Recycled Cotton Pique Knit',
    description:
      'Baju berkerah pria bertekstur pique sejuk dengan 2 kancing klasik dan kerah kokoh, ideal untuk acara semi-formal maupun harian.',
    descriptionEn:
      'Crisp men’s breathable two-button pique polo shirt woven from recycled cotton and PET fibers.',
    priceIdr: 155000,
    image: '/src/assets/images/mens_polo_navy_ghost_1797144738812.jpg',
    maskImage: '/src/assets/masks/apparel-polo.png',
    maskBaseImage: '/src/assets/images/mens_polo_navy_ghost_1797144738812.jpg',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 8,
      rubberGrams: 0,
      waterLiters: 650,
      textileGrams: 0,
      carbonKg: 2.2,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'M',
    defaultColorId: 'navy',
    colors: MENS_COLORS,
  },
  {
    id: 'apparel-polo-zip',
    department: 'apparel',
    category: 'Baju Berkerah',
    categoryEn: "Men's Collared Polo",
    styleTag: 'Semi-Formal Rapi',
    styleTagEn: 'Quarter-Zip Knit',
    name: 'ReWear Baju Berkerah Pria Knit Quarter-Zip',
    nameEn: "ReWear Men's Quarter-Zip Knit Polo",
    material: 'Rajut Halus rPET · Ritsleting Leher Logam',
    materialEn: 'Fine rPET Gauge Knit · Matte Metal Zip Placket',
    description:
      'Polo rajut pria dengan bukaan ritsleting seperempat dan pinggang rib rapi yang memberi siluet lebih modern untuk gaya smart-casual.',
    descriptionEn:
      'Elevated knitted men’s polo featuring a sleek quarter-zip placket and ribbed waist hem for modern smart-casual wear.',
    priceIdr: 189000,
    image: '/src/assets/images/mens_zippolo_slate_ghost_1797223277693.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 10,
      rubberGrams: 0,
      waterLiters: 720,
      textileGrams: 0,
      carbonKg: 2.6,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'L',
    defaultColorId: 'navy',
    colors: MENS_COLORS,
  },

  // ============================================================================
  // 8. T-SHIRT PRIA (3 Varied Silhouettes)
  // ============================================================================
  {
    id: 'apparel-tshirt',
    department: 'apparel',
    category: 'T-Shirt',
    categoryEn: "Men's T-Shirt",
    styleTag: 'Kasual Harian',
    styleTagEn: 'Regular Crew',
    name: 'ReWear T-Shirt Pria Bahan Rayon',
    nameEn: "ReWear Men's Eco-Rayon T-Shirt",
    material: 'Kain Eco-Rayon Alami · Jatuh Lembut',
    materialEn: '100% Breathable Eco-Rayon · Soft Drape',
    description:
      'Kaos pria berbahan eco-rayon halus yang adem, ringan, dan jatuh rapi di badan dengan kerah bulat tahan cuci untuk kenyamanan sepanjang hari.',
    descriptionEn:
      'Men’s classic crew-neck tee crafted from silky, breathable eco-rayon for cool everyday drape and lasting comfort.',
    priceIdr: 75000,
    sizePrices: {
      S: 75000,
      M: 75000,
      L: 85000,
      XL: 85000,
      XXL: 85000,
      XXXL: 85000,
    },
    priceTierNote: 'S–M: Rp 75.000 · L–XXXL: Rp 85.000',
    priceTierNoteEn: 'S–M: IDR 75k · L–XXXL: IDR 85k',
    image: '/src/assets/images/mens_tshirt_olive_ghost_1797144739724.jpg',
    maskImage: '/src/assets/masks/apparel-tshirt.png',
    maskBaseImage: '/src/assets/images/mens_tshirt_olive_ghost_1797144739724.jpg',
    ecoImpact: {
      materialTier: 'natural-textile',
      rpetBottles: 0,
      rubberGrams: 0,
      waterLiters: 900,
      textileGrams: 190,
      carbonKg: 2.1,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'M',
    defaultColorId: 'olive-green',
    colors: MENS_COLORS,
  },
  {
    id: 'apparel-tshirt-boxy',
    department: 'apparel',
    category: 'T-Shirt',
    categoryEn: "Men's T-Shirt",
    styleTag: 'Streetwear Boxy',
    styleTagEn: 'Heavyweight Boxy',
    name: 'ReWear T-Shirt Pria Boxy Rayon Pocket',
    nameEn: "ReWear Men's Boxy Eco-Rayon Pocket Tee",
    material: 'Rayon Tebal 260gsm · Saku Dada Jahit',
    materialEn: '260gsm Heavy Eco-Rayon · Chest Pocket',
    description:
      'T-shirt pria potongan bahu turun (drop-shoulder) berbahan rayon tebal yang sejuk dengan saku dada fungsional serta tekstur kain halus berjatuh rapi.',
    descriptionEn:
      'Drop-shoulder boxy fit men’s tee cut from cool, structured 260gsm eco-rayon jersey with a utility chest pocket.',
    priceIdr: 95000,
    sizePrices: {
      S: 95000,
      M: 95000,
      L: 109000,
      XL: 109000,
      XXL: 109000,
      XXXL: 109000,
    },
    priceTierNote: 'S–M: Rp 95.000 · L–XXXL: Rp 109.000',
    priceTierNoteEn: 'S–M: IDR 95k · L–XXXL: IDR 109k',
    image: '/src/assets/images/mens_boxytee_olive_ghost_1797223276576.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'natural-textile',
      rpetBottles: 0,
      rubberGrams: 0,
      waterLiters: 1100,
      textileGrams: 260,
      carbonKg: 2.5,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'L',
    defaultColorId: 'olive-green',
    colors: MENS_COLORS,
  },

  // ============================================================================
  // 9. CARDIGAN LAKI-LAKI (2 Varied Silhouettes)
  // ============================================================================
  {
    id: 'apparel-cardigan-shawl',
    department: 'apparel',
    category: 'Cardigan',
    categoryEn: "Men's Cardigan",
    styleTag: 'Semi-Formal Shawl Collar',
    styleTagEn: 'Shawl Collar Knit',
    name: 'ReWear Cardigan Pria Shawl Collar Tebal',
    nameEn: "ReWear Men's Heavy Shawl-Collar Cardigan",
    material: 'Rajut Tebal Berkerah Lipat · Saku Tempel Depan',
    materialEn: 'Chunky Recycled Knit · Folded Shawl Collar',
    description:
      'Cardigan pria berkerah gulung tebal (shawl collar) lengkap dengan dua saku tempel depan yang memberi siluet hangat dan berwibawa.',
    descriptionEn:
      'Substantial men’s shawl-collar ribbed cardigan finished with twin waist patch pockets and natural horn-style buttons.',
    priceIdr: 229000,
    image: '/src/assets/images/mens_shawlcardigan_navy_ghost_1797223278723.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 14,
      rubberGrams: 0,
      waterLiters: 920,
      textileGrams: 0,
      carbonKg: 3.5,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'L',
    defaultColorId: 'navy',
    colors: MENS_COLORS,
  },
  {
    id: 'apparel-cardigan-zip',
    department: 'apparel',
    category: 'Cardigan',
    categoryEn: "Men's Cardigan",
    styleTag: 'Outdoor Bomber Zip',
    styleTagEn: 'Full-Zip Bomber',
    name: 'ReWear Cardigan Pria Bomber Zip Kerah Berdiri',
    nameEn: "ReWear Men's Mock-Neck Zip Cardigan",
    material: 'Rajut Rapat · Ritsleting Penuh & Kerah Berdiri',
    materialEn: 'Dense rPET Gauge Knit · Full Metal Zip',
    description:
      'Cardigan pria bergaya jaket bomber dengan kerah berdiri dan ritsleting penuh depan, praktis menahan angin saat berkendara atau bekerja.',
    descriptionEn:
      'Stand-collar men’s full-zip knit cardigan combining refined sweater texture with practical wind-blocking jacket structure.',
    priceIdr: 249000,
    image: '/src/assets/images/mens_cardigan_choco_ghost_1797144740571.jpg',
    maskImage: '/src/assets/masks/apparel-cardigan.png',
    maskBaseImage: '/src/assets/images/mens_cardigan_choco_ghost_1797144740571.jpg',
    basePhotoColorId: 'choco',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 13,
      rubberGrams: 0,
      waterLiters: 880,
      textileGrams: 0,
      carbonKg: 3.3,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'L',
    defaultColorId: 'black',
    colors: MENS_COLORS,
  },

  // ============================================================================
  // 10. HOODIE PRIA (3 Varied Silhouettes)
  // ============================================================================
  {
    id: 'apparel-hoodie',
    department: 'apparel',
    category: 'Hoodie',
    categoryEn: "Men's Hoodie",
    styleTag: 'Kasual Pullover',
    styleTagEn: 'Classic Pullover',
    name: 'ReWear Hoodie Pria Fleece 340gsm',
    nameEn: "ReWear Men's Heavyweight Eco Hoodie",
    material: 'Fleece Tebal 340gsm · 14 Botol rPET',
    materialEn: '340gsm Recycled Fleece · 14 rPET Bottles',
    description:
      'Hoodie pullover pria dari bahan fleece tebal halus di kulit, berstruktur kokoh pada tudung dan saku kanguru depan.',
    descriptionEn:
      'Men’s structured 340gsm fleece pullover hoodie spun from reclaimed cotton and 14 recycled bottles.',
    priceIdr: 350000,
    image: '/src/assets/images/mens_hoodie_matcha_ghost_1797144739085.jpg',
    maskImage: '/src/assets/masks/apparel-hoodie.png',
    maskBaseImage: '/src/assets/images/mens_hoodie_matcha_ghost_1797144739085.jpg',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 14,
      rubberGrams: 0,
      waterLiters: 1050,
      textileGrams: 0,
      carbonKg: 3.8,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'L',
    defaultColorId: 'matcha-green',
    colors: MENS_COLORS,
  },
  {
    id: 'apparel-hoodie-fullzip',
    department: 'apparel',
    category: 'Hoodie',
    categoryEn: "Men's Hoodie",
    styleTag: 'Outdoor Full-Zip',
    styleTagEn: 'Full-Zip Raglan',
    name: 'ReWear Hoodie Pria Full-Zip Raglan',
    nameEn: "ReWear Men's Full-Zip Raglan Eco Hoodie",
    material: 'Fleece Daur Ulang 360gsm · Ritsleting Penuh',
    materialEn: '360gsm Recycled Fleece · Raglan Full-Zip',
    description:
      'Hoodie pria model ritsleting penuh dengan potongan lengan raglan ergonomis dan saku belah depan yang mudah dilepas-pasang.',
    descriptionEn:
      'Heavyweight men’s full-zip raglan hoodie featuring matte metallic zipper hardware and split front welt pockets.',
    priceIdr: 395000,
    image: '/src/assets/images/mens_ziphoodie_navy_ghost_1797222675444.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 16,
      rubberGrams: 0,
      waterLiters: 1150,
      textileGrams: 0,
      carbonKg: 4.1,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'L',
    defaultColorId: 'navy',
    colors: MENS_COLORS,
  },

  // ============================================================================
  // 11. SWEATER PRIA (3 Varied Silhouettes)
  // ============================================================================
  {
    id: 'apparel-sweater',
    department: 'apparel',
    category: 'Sweater',
    categoryEn: "Men's Sweater",
    styleTag: 'Kasual Crewneck',
    styleTagEn: 'Classic Crewneck',
    name: 'ReWear Sweater Pria Crewneck Knit',
    nameEn: "ReWear Men's Crewneck Knit Sweater",
    material: 'Rajut Wol Daur Ulang & Benang rPET',
    materialEn: 'Reclaimed Wool-Blend & rPET Knit',
    description:
      'Sweater leher bulat pria bertekstur rajut halus dengan potongan bahu maskulin yang hangat namun tetap ringan ke kampus atau kantor.',
    descriptionEn:
      'Men’s refined crewneck knit sweater spun from reclaimed yarns for breathable warmth across casual and office looks.',
    priceIdr: 300000,
    image: '/src/assets/images/mens_sweater_navy_ghost_1797144739905.jpg',
    maskImage: '/src/assets/masks/apparel-sweater.png',
    maskBaseImage: '/src/assets/images/mens_sweater_navy_ghost_1797144739905.jpg',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 12,
      rubberGrams: 0,
      waterLiters: 860,
      textileGrams: 0,
      carbonKg: 3.2,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'L',
    defaultColorId: 'navy',
    colors: MENS_COLORS,
  },
  {
    id: 'apparel-sweater-halfzip',
    department: 'apparel',
    category: 'Sweater',
    categoryEn: "Men's Sweater",
    styleTag: 'Semi-Formal Half-Zip',
    styleTagEn: 'Half-Zip Funnel',
    name: 'ReWear Sweater Pria Half-Zip Funnel Neck',
    nameEn: "ReWear Men's Half-Zip Ribbed Funnel Sweater",
    material: 'Rajut Rib Vertikal · Kerah Corong Half-Zip',
    materialEn: 'Vertical Ribbed Knit · Funnel Half-Zip Collar',
    description:
      'Sweater pria bertekstur rajut rib vertikal dengan kerah corong tinggi dan ritsleting setengah dada untuk tampilan kantor yang berkelas.',
    descriptionEn:
      'Ribbed funnel-neck men’s half-zip pullover designed to layer effortlessly over collared shirts or stand sleekly on its own.',
    priceIdr: 345000,
    image: '/src/assets/images/mens_halfzip_choco_ghost_1797222675961.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 14,
      rubberGrams: 0,
      waterLiters: 940,
      textileGrams: 0,
      carbonKg: 3.6,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'L',
    defaultColorId: 'choco',
    colors: MENS_COLORS,
  },
  {
    id: 'apparel-sweater-cable',
    department: 'apparel',
    category: 'Sweater',
    categoryEn: "Men's Sweater",
    styleTag: 'Tekstur Kepang Cable',
    styleTagEn: 'Heritage Cable Knit',
    name: 'ReWear Sweater Pria Cable Knit Heritage',
    nameEn: "ReWear Men's Heritage Cable-Knit Sweater",
    material: 'Rajut Kepang Timbul · Benang rPET & Katun',
    materialEn: '3D Braided Cable Knit · Reclaimed Cotton-rPET',
    description:
      'Sweater rajut pria berpola kepang cable klasik tiga dimensi yang tebal, empuk, dan memberikan dimensi tekstur mewah saat dipakai.',
    descriptionEn:
      'Textured heritage cable-knit men’s sweater crafted from lofty reclaimed cotton yarns with ribbed cuffs and collar.',
    priceIdr: 359000,
    image: '/src/assets/images/mens_cablesweater_olive_ghost_1797223278562.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 15,
      rubberGrams: 0,
      waterLiters: 980,
      textileGrams: 0,
      carbonKg: 3.9,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'L',
    defaultColorId: 'olive-green',
    colors: MENS_COLORS,
  },

  // ============================================================================
  // 11B. SHORTPANTS PRIA (Men's Above-Knee Chino Shortpants)
  // ============================================================================
  {
    id: 'apparel-shortpants-men',
    department: 'apparel',
    category: 'Shortpants',
    categoryEn: "Men's Shortpants",
    styleTag: 'Celana Pendek Pria',
    styleTagEn: 'Tailored Above-Knee',
    name: 'ReWear Shortpants Chino Pria',
    nameEn: "ReWear Men's Eco-Twill Chino Shortpants",
    material: 'Twill Katun Organik · Saku Samping',
    materialEn: 'Organic Cotton Twill · Slant Pockets',
    description:
      'Celana pendek pria berpotongan lurus rapi di atas lutut berbahan twill katun organik dengan kancing depan, kolong sabuk, dan saku dalam yang nyaman untuk aktivitas luar ruang maupun santai.',
    descriptionEn:
      'Clean straight-leg men’s above-knee chino shortpants crafted from breathable organic cotton twill with classic belt loops and deep side pockets.',
    priceIdr: 149000,
    sizePrices: {
      S: 149000,
      M: 149000,
      L: 149000,
      XL: 169000,
      XXL: 169000,
      XXXL: 169000,
    },
    priceTierNote: 'S–L: Rp 149.000 · XL–XXXL: Rp 169.000',
    priceTierNoteEn: 'S–L: IDR 149k · XL–XXXL: IDR 169k',
    image: '/src/assets/images/mens_shortpants_olive_ghost_1797254644785.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'natural-textile',
      rpetBottles: 0,
      rubberGrams: 0,
      waterLiters: 850,
      textileGrams: 220,
      carbonKg: 2.2,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'L',
    defaultColorId: 'olive-green',
    colors: MENS_COLORS,
  },

  // ============================================================================
  // 11C. CELANA PANJANG PRIA BERVARIASI (Chino, Cargo, Loose Pants, Jeans, Jogger)
  // ============================================================================
  {
    id: 'apparel-chino-slim',
    department: 'apparel',
    category: 'Chino',
    categoryEn: "Men's Chino",
    styleTag: 'Slim-Straight Kerja & Harian',
    styleTagEn: 'Slim-Straight Tailored',
    name: 'ReWear Celana Chino Slim-Straight Pria',
    nameEn: "ReWear Men's Slim-Straight Eco-Chino",
    material: 'Twill Katun Organik · Pinggang Rapi',
    materialEn: 'Organic Cotton Twill · Flat-Front Waist',
    description:
      'Celana chino panjang pria potongan slim-straight yang bersih dan lentur dengan saku miring depan dan bahan twill katun organik bernapas untuk ngantor hingga akhir pekan.',
    descriptionEn:
      'Tailored slim-straight men’s chino trousers woven from breathable organic cotton twill for sharp office-to-weekend versatility.',
    priceIdr: 189000,
    sizePrices: {
      S: 189000,
      M: 189000,
      L: 189000,
      XL: 215000,
      XXL: 215000,
      XXXL: 215000,
    },
    priceTierNote: 'S–L: Rp 189.000 · XL–XXXL: Rp 215.000',
    priceTierNoteEn: 'S–L: IDR 189k · XL–XXXL: IDR 215k',
    image: '/src/assets/images/mens_chino_slim_olive_ghost_1797255260626.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'natural-textile',
      rpetBottles: 0,
      rubberGrams: 0,
      waterLiters: 1350,
      textileGrams: 310,
      carbonKg: 3.4,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'L',
    defaultColorId: 'olive-green',
    colors: MENS_COLORS,
  },
  {
    id: 'apparel-chino-ankle',
    department: 'apparel',
    category: 'Chino',
    categoryEn: "Men's Chino",
    styleTag: 'Ankle Lipit Smart-Casual',
    styleTagEn: 'Pleated Ankle Cut',
    name: 'ReWear Celana Chino Ankle Lipit Pria',
    nameEn: "ReWear Men's Pleated Ankle Chino",
    material: 'Twill Halus rPET · Lipit Depan & Lipatan Mata Kaki',
    materialEn: 'Fine rPET Twill · Single Front Pleat & Cuff',
    description:
      'Celana chino pria siluet tapered berpotongan semata kaki (ankle pants) dengan aksen satu lipit depan dan ujung lipat rapi yang tampil modern bersama sneaker atau loafers.',
    descriptionEn:
      'Modern tapered ankle-length men’s pleated chino finished with crisp cuffed hems and structured waistband for smart-casual dressing.',
    priceIdr: 195000,
    sizePrices: {
      S: 195000,
      M: 195000,
      L: 195000,
      XL: 219000,
      XXL: 219000,
      XXXL: 219000,
    },
    priceTierNote: 'S–L: Rp 195.000 · XL–XXXL: Rp 219.000',
    priceTierNoteEn: 'S–L: IDR 195k · XL–XXXL: IDR 219k',
    image: '/src/assets/images/mens_chino_ankle_choco_ghost_1797255260794.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 11,
      rubberGrams: 0,
      waterLiters: 790,
      textileGrams: 0,
      carbonKg: 2.9,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'L',
    defaultColorId: 'choco',
    colors: MENS_COLORS,
  },
  {
    id: 'apparel-cargo-utility',
    department: 'apparel',
    category: 'Cargo',
    categoryEn: "Men's Cargo",
    styleTag: '6-Saku Outdoor Utility',
    styleTagEn: '6-Pocket Ripstop',
    name: 'ReWear Celana Cargo 6-Saku Utility Pria',
    nameEn: "ReWear Men's 6-Pocket Ripstop Cargo",
    material: 'Ripstop Katun-rPET Tebal · 6 Saku Lapangan',
    materialEn: 'Heavyweight Recycled Ripstop · Gusseted Thigh Pockets',
    description:
      'Celana cargo pria potongan lurus rileks berbahan ripstop tangguh anti-sobek, dilengkapi dua saku paha berkancing tutup lega untuk mobilitas harian hingga aktivitas lapangan.',
    descriptionEn:
      'Relaxed straight-leg men’s utility cargo pants constructed from durable recycled ripstop with roomy buttoned bellows thigh pockets.',
    priceIdr: 219000,
    sizePrices: {
      S: 219000,
      M: 219000,
      L: 219000,
      XL: 245000,
      XXL: 245000,
      XXXL: 245000,
    },
    priceTierNote: 'S–L: Rp 219.000 · XL–XXXL: Rp 245.000',
    priceTierNoteEn: 'S–L: IDR 219k · XL–XXXL: IDR 245k',
    image: '/src/assets/images/mens_cargo_utility_olive_ghost_1797255260650.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 14,
      rubberGrams: 0,
      waterLiters: 950,
      textileGrams: 0,
      carbonKg: 3.7,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'L',
    defaultColorId: 'olive-green',
    colors: MENS_COLORS,
  },
  {
    id: 'apparel-loose-pants',
    department: 'apparel',
    category: 'Loose Pants Pria',
    categoryEn: "Men's Loose Pants",
    styleTag: 'Wide-Leg Lipit Rileks',
    styleTagEn: 'Wide-Leg Relaxed',
    name: 'ReWear Loose Pants Linen-rPET Pria',
    nameEn: "ReWear Men's Wide-Leg Linen Loose Pants",
    material: 'Linen Rami & Serat rPET · Jatuh Lebar Sejuk',
    materialEn: 'Hemp Linen & rPET Blend · Flowing Wide Leg',
    description:
      'Celana loose pants pria potongan lebar bernapas lega dengan lipit depan halus dan drape jatuh tegap yang sangat sejuk dipakai di iklim tropis maupun gaya santai urban.',
    descriptionEn:
      'Wide-leg pleated men’s relaxed loose trousers cut from airy hemp-linen and recycled PET fabric for effortless all-day movement.',
    priceIdr: 199000,
    sizePrices: {
      S: 199000,
      M: 199000,
      L: 199000,
      XL: 225000,
      XXL: 225000,
      XXXL: 225000,
    },
    priceTierNote: 'S–L: Rp 199.000 · XL–XXXL: Rp 225.000',
    priceTierNoteEn: 'S–L: IDR 199k · XL–XXL: IDR 225k',
    image: '/src/assets/images/mens_loose_pants_navy_ghost_1797255260904.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 12,
      rubberGrams: 0,
      waterLiters: 840,
      textileGrams: 0,
      carbonKg: 3.1,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'L',
    defaultColorId: 'navy',
    colors: MENS_COLORS,
  },
  {
    id: 'apparel-jeans-straight',
    department: 'apparel',
    category: 'Jeans',
    categoryEn: "Men's Jeans",
    styleTag: 'Straight Fit Eco-Denim',
    styleTagEn: 'Classic 5-Pocket Straight',
    name: 'ReWear Celana Jeans Straight Eco-Denim Pria',
    nameEn: "ReWear Men's Straight Eco-Denim Jeans",
    material: 'Eco-Denim Katun Daur Ulang 12.5oz · Hemat Air',
    materialEn: '12.5oz Recycled Cotton Eco-Denim · Waterless Wash',
    description:
      'Celana jeans pria potongan lurus klasik lima saku berbahan eco-denim katun daur ulang hemat air yang kokoh, tidak kaku, serta berkarakter kuat untuk padu padan kaos atau kemeja.',
    descriptionEn:
      'Classic 5-pocket straight-leg men’s jeans woven from 12.5oz recycled cotton eco-denim using a water-conserving matte wash.',
    priceIdr: 239000,
    sizePrices: {
      S: 239000,
      M: 239000,
      L: 239000,
      XL: 265000,
      XXL: 265000,
      XXXL: 265000,
    },
    priceTierNote: 'S–L: Rp 239.000 · XL–XXXL: Rp 265.000',
    priceTierNoteEn: 'S–L: IDR 239k · XL–XXXL: IDR 265k',
    image: '/src/assets/images/mens_jeans_straight_navy_ghost_1797255262377.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'natural-textile',
      rpetBottles: 0,
      rubberGrams: 0,
      waterLiters: 1500,
      textileGrams: 350,
      carbonKg: 4.2,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'L',
    defaultColorId: 'navy',
    colors: MENS_COLORS,
  },
  {
    id: 'apparel-jogger-fleece',
    department: 'apparel',
    category: 'Jogger',
    categoryEn: "Men's Jogger",
    styleTag: 'Tapered Fleece Rib Cuff',
    styleTagEn: 'Tapered Lounge Cuff',
    name: 'ReWear Celana Jogger Fleece Santai Pria',
    nameEn: "ReWear Men's Organic Fleece Jogger",
    material: 'Fleece Katun-rPET 320gsm · Karet Pergelangan Kaki',
    materialEn: '320gsm Organic Fleece · Elastic Drawstring & Rib Cuff',
    description:
      'Celana jogger pria berbahan fleece lembut dengan pinggang karet bertali serut dan manset rib pergelangan kaki yang pas untuk santai, perjalanan, hingga olahraga ringan.',
    descriptionEn:
      'Plush tapered men’s fleece joggers built with an elastic drawstring waist, welt side pockets, and snug ribbed ankle cuffs.',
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
    image: '/src/assets/images/mens_jogger_fleece_choco_ghost_1797255262781.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 13,
      rubberGrams: 0,
      waterLiters: 910,
      textileGrams: 0,
      carbonKg: 3.4,
    },
    sizes: APPAREL_SIZES,
    defaultSize: 'L',
    defaultColorId: 'choco',
    colors: MENS_COLORS,
  },

  // ============================================================================
  // 12. KOLEKSI BAJU PEREMPUAN BERKELANJUTAN (6 Variations, XS–XXL, 8 Colors)
  // ============================================================================
  {
    id: 'womens-slim-bodyshirt-short',
    department: 'womens-apparel',
    category: 'Slim Fit Body Shirt',
    categoryEn: 'Slim Fit Body Shirt',
    styleTag: 'Lengan Pendek · Pas Pinggang',
    styleTagEn: 'Short Sleeve · Waist Length',
    name: 'ReWear Slim Fit Body Shirt Lengan Pendek',
    nameEn: "ReWear Women's Short-Sleeve Slim Fit Body Shirt",
    material: 'Rajut Rib Halus Katun Organik · Panjang Pas Pinggang',
    materialEn: 'Organic Cotton Fine Rib · Neat Waist Length',
    description:
      'Atasan slim fit perempuan lengan pendek dengan potongan pas di garis pinggang (tidak terlalu panjang) dan rajut rib katun organik halus yang rapi mengikuti bentuk tubuh.',
    descriptionEn:
      'Fitted short-sleeve women’s body shirt cut to a clean natural waist length (never overly long) in breathable organic cotton rib knit.',
    priceIdr: 125000,
    sizePrices: {
      XS: 125000,
      S: 125000,
      M: 125000,
      L: 125000,
      XL: 139000,
      XXL: 139000,
    },
    priceTierNote: 'XS–L: Rp 125.000 · XL–XXL: Rp 139.000',
    priceTierNoteEn: 'XS–L: IDR 125k · XL–XXL: IDR 139k',
    image: '/src/assets/images/womens_slim_bodyshirt_short_olive_ghost_1797253149543.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'natural-textile',
      rpetBottles: 0,
      rubberGrams: 0,
      waterLiters: 750,
      textileGrams: 170,
      carbonKg: 1.9,
    },
    sizes: WOMENS_APPAREL_SIZES,
    defaultSize: 'M',
    defaultColorId: 'olive-green',
    colors: WOMENS_APPAREL_COLORS,
  },
  {
    id: 'womens-slim-bodyshirt',
    department: 'womens-apparel',
    category: 'Slim Fit Body Shirt',
    categoryEn: 'Slim Fit Body Shirt',
    styleTag: 'Lengan Panjang · Pas Pinggang',
    styleTagEn: 'Long Sleeve · Waist Length',
    name: 'ReWear Slim Fit Body Shirt Lengan Panjang',
    nameEn: "ReWear Women's Long-Sleeve Slim Fit Body Shirt",
    material: 'Rajut Rib Halus Katun Organik · Panjang Pas Pinggang',
    materialEn: 'Organic Cotton Fine Rib · Neat Waist Length',
    description:
      'Atasan slim fit perempuan lengan panjang dengan panjang baju pas di pinggang berbahan rajut rib katun organik agar tetap proporsional dan rapi tanpa menjuntai terlalu panjang.',
    descriptionEn:
      'Fitted long-sleeve women’s body shirt tailored to a crisp natural waist length in soft, stretchy organic cotton rib knit.',
    priceIdr: 139000,
    sizePrices: {
      XS: 139000,
      S: 139000,
      M: 139000,
      L: 139000,
      XL: 155000,
      XXL: 155000,
    },
    priceTierNote: 'XS–L: Rp 139.000 · XL–XXL: Rp 155.000',
    priceTierNoteEn: 'XS–L: IDR 139k · XL–XXL: IDR 155k',
    image: '/src/assets/images/womens_slim_bodyshirt_long_olive_ghost_1797253149147.jpg',
    autoMaskMode: 'garment',
    basePhotoColorId: 'olive-green',
    ecoImpact: {
      materialTier: 'natural-textile',
      rpetBottles: 0,
      rubberGrams: 0,
      waterLiters: 880,
      textileGrams: 210,
      carbonKg: 2.2,
    },
    sizes: WOMENS_APPAREL_SIZES,
    defaultSize: 'M',
    defaultColorId: 'navy',
    colors: WOMENS_APPAREL_COLORS,
  },
  {
    id: 'womens-tanktop',
    department: 'womens-apparel',
    category: 'Tanktop',
    categoryEn: 'Tanktop',
    styleTag: 'Reguler Harian',
    styleTagEn: 'Classic Scoop Rib',
    name: 'ReWear Tanktop Perempuan Rib Organik',
    nameEn: "ReWear Women's Organic Rib Tanktop",
    material: 'Katun Organik Rib · Kerah Scoop',
    materialEn: '100% Organic Cotton Rib Jersey · Scoop Neck',
    description:
      'Tanktop perempuan panjang penuh berbahan katun organik dengan tali bahu seimbang dan rajutan rib bernapas yang nyaman dipakai tunggal maupun sebagai dalaman blazer atau cardigan.',
    descriptionEn:
      'Full-length women’s organic cotton ribbed tank top with balanced shoulder straps engineered for standalone wear or breathable layering under cardigans.',
    priceIdr: 79000,
    sizePrices: {
      XS: 79000,
      S: 79000,
      M: 79000,
      L: 79000,
      XL: 89000,
      XXL: 89000,
    },
    priceTierNote: 'XS–L: Rp 79.000 · XL–XXL: Rp 89.000',
    priceTierNoteEn: 'XS–L: IDR 79k · XL–XXL: IDR 89k',
    image: '/src/assets/images/womens_tanktop_navy_ghost_1797252977196.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'natural-textile',
      rpetBottles: 0,
      rubberGrams: 0,
      waterLiters: 650,
      textileGrams: 150,
      carbonKg: 1.8,
    },
    sizes: WOMENS_APPAREL_SIZES,
    defaultSize: 'S',
    defaultColorId: 'navy',
    colors: WOMENS_APPAREL_COLORS,
  },
  {
    id: 'womens-tanktop-square',
    department: 'womens-apparel',
    category: 'Tanktop',
    categoryEn: 'Tanktop',
    styleTag: 'Kerah Kotak · Tali Tipis',
    styleTagEn: 'Square-Neck Rib',
    name: 'ReWear Tanktop Perempuan Square-Neck Camisole',
    nameEn: "ReWear Women's Square-Neck Rib Tanktop",
    material: 'Rajut Rib Halus Katun Organik · Kerah Kotak',
    materialEn: 'Organic Cotton Fine Rib · Square Neckline',
    description:
      'Tanktop perempuan berkerah kotak rapi berbahan katun organik dengan tali bahu ramping yang memberi siluet leher bersih untuk gaya harian maupun padu padan cardigan.',
    descriptionEn:
      'Clean square-neck women’s organic cotton ribbed camisole tank featuring sleek shoulder straps and a flattering natural waist hem.',
    priceIdr: 82000,
    sizePrices: {
      XS: 82000,
      S: 82000,
      M: 82000,
      L: 82000,
      XL: 92000,
      XXL: 92000,
    },
    priceTierNote: 'XS–L: Rp 82.000 · XL–XXL: Rp 92.000',
    priceTierNoteEn: 'XS–L: IDR 82k · XL–XXL: IDR 92k',
    image: '/src/assets/images/womens_tanktop_square_matcha_ghost_1797253748008.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'natural-textile',
      rpetBottles: 0,
      rubberGrams: 0,
      waterLiters: 650,
      textileGrams: 155,
      carbonKg: 1.8,
    },
    sizes: WOMENS_APPAREL_SIZES,
    defaultSize: 'M',
    defaultColorId: 'matcha-green',
    colors: WOMENS_APPAREL_COLORS,
  },
  {
    id: 'womens-tanktop-racerback',
    department: 'womens-apparel',
    category: 'Tanktop',
    categoryEn: 'Tanktop',
    styleTag: 'Racerback Aktif',
    styleTagEn: 'High-Cut Racerback',
    name: 'ReWear Tanktop Perempuan Racerback Rib',
    nameEn: "ReWear Women's High-Cut Racerback Tanktop",
    material: 'Rajut Rib Elastis rPET · Potongan Bahu Racerback',
    materialEn: 'Stretch rPET Rib Knit · Sporty Racerback Cut',
    description:
      'Tanktop perempuan berpotongan bahu melengkung (racerback) yang memberi keleluasaan gerak ekstra untuk aktivitas olahraga ringan hingga santai.',
    descriptionEn:
      'Athletic high-cut racerback women’s ribbed tank top crafted from breathable stretch recycled knit for active everyday wear.',
    priceIdr: 84000,
    sizePrices: {
      XS: 84000,
      S: 84000,
      M: 84000,
      L: 84000,
      XL: 94000,
      XXL: 94000,
    },
    priceTierNote: 'XS–L: Rp 84.000 · XL–XXL: Rp 94.000',
    priceTierNoteEn: 'XS–L: IDR 84k · XL–XXL: IDR 94k',
    image: '/src/assets/images/womens_tanktop_racerback_choco_ghost_1797253748478.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 6,
      rubberGrams: 0,
      waterLiters: 520,
      textileGrams: 0,
      carbonKg: 1.8,
    },
    sizes: WOMENS_APPAREL_SIZES,
    defaultSize: 'M',
    defaultColorId: 'choco',
    colors: WOMENS_APPAREL_COLORS,
  },
  {
    id: 'womens-tanktop-croptop',
    department: 'womens-apparel',
    category: 'Tanktop Croptop',
    categoryEn: 'Tanktop Croptop',
    styleTag: 'Crop High-Neck',
    styleTagEn: 'High-Neck Crop',
    name: 'ReWear Tanktop Croptop Perempuan High-Neck',
    nameEn: "ReWear Women's High-Neck Rib Tanktop Croptop",
    material: 'Rajut Rib Tebal rPET · Pinggang Crop Rapi',
    materialEn: 'Heavyweight rPET Rib Knit · Contoured Crop Hem',
    description:
      'Tanktop croptop perempuan berkerah tinggi modern dengan keliman rib pinggang yang pas dan tidak mudah menggulung saat bergerak aktif.',
    descriptionEn:
      'Modern high-neck sleeveless crop tank constructed from structured recycled rib knit with a stay-flat contoured waist band.',
    priceIdr: 85000,
    sizePrices: {
      XS: 85000,
      S: 85000,
      M: 85000,
      L: 85000,
      XL: 95000,
      XXL: 95000,
    },
    priceTierNote: 'XS–L: Rp 85.000 · XL–XXL: Rp 95.000',
    priceTierNoteEn: 'XS–L: IDR 85k · XL–XXL: IDR 95k',
    image: '/src/assets/images/womens_tanktop_croptop_choco_ghost_1797252978589.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 5,
      rubberGrams: 0,
      waterLiters: 480,
      textileGrams: 0,
      carbonKg: 1.7,
    },
    sizes: WOMENS_APPAREL_SIZES,
    defaultSize: 'S',
    defaultColorId: 'choco',
    colors: WOMENS_APPAREL_COLORS,
  },
  {
    id: 'womens-tanktop-croptop-button',
    department: 'womens-apparel',
    category: 'Tanktop Croptop',
    categoryEn: 'Tanktop Croptop',
    styleTag: 'Crop V-Neck Kancing',
    styleTagEn: 'Button-Front Crop',
    name: 'ReWear Tanktop Croptop V-Neck Kancing Kayu',
    nameEn: "ReWear Women's Button-Front V-Neck Crop Tank",
    material: 'Rajut Rib rPET · 4 Kancing Kayu Depan',
    materialEn: 'rPET Rib Knit · 4 Natural Wood Front Buttons',
    description:
      'Tanktop croptop perempuan berkerah V dengan deretan empat kancing kayu alami di bagian depan untuk aksen kasual yang manis sekaligus rapi.',
    descriptionEn:
      'V-neck ribbed women’s crop tank finished with four natural wood front buttons for effortless warm-weather layering.',
    priceIdr: 89000,
    sizePrices: {
      XS: 89000,
      S: 89000,
      M: 89000,
      L: 89000,
      XL: 99000,
      XXL: 99000,
    },
    priceTierNote: 'XS–L: Rp 89.000 · XL–XXL: Rp 99.000',
    priceTierNoteEn: 'XS–L: IDR 89k · XL–XXL: IDR 99k',
    image: '/src/assets/images/womens_tanktop_croptop_button_olive_ghost_1797253749986.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 6,
      rubberGrams: 0,
      waterLiters: 510,
      textileGrams: 0,
      carbonKg: 1.8,
    },
    sizes: WOMENS_APPAREL_SIZES,
    defaultSize: 'S',
    defaultColorId: 'olive-green',
    colors: WOMENS_APPAREL_COLORS,
  },
  {
    id: 'womens-tanktop-croptop-oneshoulder',
    department: 'womens-apparel',
    category: 'Tanktop Croptop',
    categoryEn: 'Tanktop Croptop',
    styleTag: 'Asimetris Satu Bahu',
    styleTagEn: 'One-Shoulder Crop',
    name: 'ReWear Tanktop Croptop Asimetris One-Shoulder',
    nameEn: "ReWear Women's One-Shoulder Asymmetric Crop Tank",
    material: 'Rajut Rib Padat rPET · Tali Satu Bahu',
    materialEn: 'Dense rPET Rib Knit · Asymmetric Strap',
    description:
      'Tanktop croptop berpotongan asimetris satu bahu (one-shoulder) dengan rajut rib padat elastis untuk tampilan modern yang ringkas dan berkarakter.',
    descriptionEn:
      'Sculpted asymmetric one-shoulder crop tank top spun from dense recycled rib knit with clean stay-put diagonal binding.',
    priceIdr: 92000,
    sizePrices: {
      XS: 92000,
      S: 92000,
      M: 92000,
      L: 92000,
      XL: 105000,
      XXL: 105000,
    },
    priceTierNote: 'XS–L: Rp 92.000 · XL–XXL: Rp 105.000',
    priceTierNoteEn: 'XS–L: IDR 92k · XL–XXL: IDR 105k',
    image: '/src/assets/images/womens_tanktop_croptop_oneshoulder_navy_ghost_1797253749805.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 5,
      rubberGrams: 0,
      waterLiters: 490,
      textileGrams: 0,
      carbonKg: 1.7,
    },
    sizes: WOMENS_APPAREL_SIZES,
    defaultSize: 'S',
    defaultColorId: 'navy',
    colors: WOMENS_APPAREL_COLORS,
  },
  {
    id: 'womens-tshirt-croptop',
    department: 'womens-apparel',
    category: 'T-Shirt Croptop',
    categoryEn: 'T-Shirt Croptop',
    styleTag: 'Boxy Crop Kasual',
    styleTagEn: 'Boxy Crop Tee',
    name: 'ReWear T-Shirt Croptop Perempuan Rayon Boxy',
    nameEn: "ReWear Women's Boxy Rayon Crop-Top T-Shirt",
    material: 'Rayon Bambu Halus 220gsm · Potongan Crop',
    materialEn: '220gsm Bamboo Eco-Rayon · Boxy Crop',
    description:
      'Kaos croptop perempuan berbahan rayon lembut yang jatuh natural dan sangat adem dengan potongan boxy pas di atas pinggang untuk gaya kasual harian.',
    descriptionEn:
      'Relaxed boxy women’s crop-top tee spun from cool, silky 220gsm bamboo eco-rayon with clean cropped proportions.',
    priceIdr: 92000,
    sizePrices: {
      XS: 92000,
      S: 92000,
      M: 92000,
      L: 92000,
      XL: 105000,
      XXL: 105000,
    },
    priceTierNote: 'XS–L: Rp 92.000 · XL–XXL: Rp 105.000',
    priceTierNoteEn: 'XS–L: IDR 92k · XL–XXL: IDR 105k',
    image: '/src/assets/images/womens_tshirt_croptop_matcha_ghost_1797252978492.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'natural-textile',
      rpetBottles: 0,
      rubberGrams: 0,
      waterLiters: 800,
      textileGrams: 180,
      carbonKg: 2.0,
    },
    sizes: WOMENS_APPAREL_SIZES,
    defaultSize: 'M',
    defaultColorId: 'matcha-green',
    colors: WOMENS_APPAREL_COLORS,
  },
  {
    id: 'womens-cardigan',
    department: 'womens-apparel',
    category: 'Cardigan Perempuan',
    categoryEn: "Women's Cardigan",
    styleTag: 'Knit V-Neck Fitted',
    styleTagEn: 'Fitted Fine-Knit',
    name: 'ReWear Cardigan Perempuan Fine-Knit',
    nameEn: "ReWear Women's Fine-Knit V-Neck Cardigan",
    material: 'Rajut Halus rPET & Katun · Kancing Kayu Alami',
    materialEn: 'Fine rPET-Cotton Knit · Natural Wood Buttons',
    description:
      'Cardigan perempuan berkerah V lembut dengan potongan pinggang rapi dan lima kancing kayu alami, ideal dipadukan dengan tanktop maupun body shirt.',
    descriptionEn:
      'Soft fine-knit women’s V-neck cardigan featuring a gently tapered silhouette and natural wood buttons built for effortless layering.',
    priceIdr: 175000,
    sizePrices: {
      XS: 175000,
      S: 175000,
      M: 175000,
      L: 175000,
      XL: 195000,
      XXL: 195000,
    },
    priceTierNote: 'XS–L: Rp 175.000 · XL–XXL: Rp 195.000',
    priceTierNoteEn: 'XS–L: IDR 175k · XL–XXL: IDR 195k',
    image: '/src/assets/images/womens_cardigan_choco_ghost_1797252977546.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'rpet-blend',
      rpetBottles: 10,
      rubberGrams: 0,
      waterLiters: 760,
      textileGrams: 0,
      carbonKg: 2.7,
    },
    sizes: WOMENS_APPAREL_SIZES,
    defaultSize: 'M',
    defaultColorId: 'choco',
    colors: WOMENS_APPAREL_COLORS,
  },

  // ============================================================================
  // 13. KOLEKSI CELANA & ROK PEREMPUAN BERKELANJUTAN ERKAJA (5 Models, XS–XXL, 8 Colors)
  // ============================================================================
  {
    id: 'womens-bottom-hotpants',
    department: 'womens-bottoms',
    category: 'Hotpants',
    categoryEn: 'Hotpants',
    styleTag: 'Micro High-Waist',
    styleTagEn: 'Ultra-Short High-Waist',
    name: 'ERKAJA Hotpants Twill Ultra-Pendek Perempuan',
    nameEn: "ERKAJA Women's Ultra-Short Eco-Twill Hotpants",
    material: 'Twill Katun Organik · Potongan Lebih Pendek',
    materialEn: 'Organic Cotton Twill · Ultra-Short Cut',
    description:
      'Hotpants perempuan ERKAJA berpotongan lebih pendek (ultra-short) di atas pangkal paha dengan pinggang tinggi rapi dan bahan twill katun organik yang ringan serta sejuk.',
    descriptionEn:
      'ERKAJA high-waisted women’s micro hotpants cut cleanly at the upper thigh from crisp, breathable organic cotton twill.',
    priceIdr: 109000,
    sizePrices: {
      XS: 109000,
      S: 109000,
      M: 109000,
      L: 109000,
      XL: 122000,
      XXL: 122000,
    },
    priceTierNote: 'XS–L: Rp 109.000 · XL–XXL: Rp 122.000',
    priceTierNoteEn: 'XS–L: IDR 109k · XL–XXL: IDR 122k',
    image: '/src/assets/images/womens_hotpants_short_navy_ghost_1797254643551.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'natural-textile',
      rpetBottles: 0,
      rubberGrams: 0,
      waterLiters: 720,
      textileGrams: 175,
      carbonKg: 1.9,
    },
    sizes: WOMENS_APPAREL_SIZES,
    defaultSize: 'S',
    defaultColorId: 'navy',
    colors: WOMENS_BOTTOM_COLORS,
  },
  {
    id: 'womens-bottom-hotpants-lounge',
    department: 'womens-bottoms',
    category: 'Hotpants',
    categoryEn: 'Hotpants',
    styleTag: 'Hotpants Rumahan Santai',
    styleTagEn: 'Cozy Lounge Hotpants',
    name: 'ERKAJA Hotpants Rumahan Katun-Rayon',
    nameEn: "ERKAJA Women's Cozy Home Lounge Hotpants",
    material: 'Kaos Katun-Rayon Halus · Pinggang Karet Tali Serut',
    materialEn: 'Soft Organic Cotton-Rayon Jersey · Elastic Drawstring',
    description:
      'Hotpants rumahan perempuan ERKAJA berpotongan pendek dengan keliman lengkung dolphin-hem, pinggang karet elastis bertali serut nyaman, dan kain katun-rayon yang super adem.',
    descriptionEn:
      'ERKAJA ultra-short cozy women’s homewear lounge hotpants crafted from silky organic cotton-rayon jersey with an elastic drawstring waist and rounded dolphin hem.',
    priceIdr: 89000,
    sizePrices: {
      XS: 89000,
      S: 89000,
      M: 89000,
      L: 89000,
      XL: 99000,
      XXL: 99000,
    },
    priceTierNote: 'XS–L: Rp 89.000 · XL–XXL: Rp 99.000',
    priceTierNoteEn: 'XS–L: IDR 89k · XL–XXL: IDR 99k',
    image: '/src/assets/images/womens_hotpants_lounge_erkaja_1797257640177.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'natural-textile',
      rpetBottles: 0,
      rubberGrams: 0,
      waterLiters: 850,
      textileGrams: 180,
      carbonKg: 2.1,
    },
    sizes: WOMENS_APPAREL_SIZES,
    defaultSize: 'S',
    defaultColorId: 'choco',
    colors: WOMENS_BOTTOM_COLORS,
  },
  {
    id: 'womens-bottom-rok-pendek',
    department: 'womens-bottoms',
    category: 'Rok Pendek',
    categoryEn: 'Mini Skirt',
    styleTag: 'A-Line Di Atas Lutut',
    styleTagEn: 'A-Line Above-Knee',
    name: 'ERKAJA Rok Pendek A-Line Perempuan',
    nameEn: "ERKAJA Women's Structured A-Line Mini Skirt",
    material: 'Twill Katun Organik Tebal · Pinggang Tinggi',
    materialEn: 'Structured Organic Cotton Twill · High Waistband',
    description:
      'Rok pendek perempuan ERKAJA siluet A-line di atas lutut yang berstruktur rapi dari kain twill katun organik tebal, mudah dipadukan dengan body shirt, tanktop, maupun cardigan.',
    descriptionEn:
      'ERKAJA clean above-knee A-line mini skirt cut from crisp organic cotton twill designed to pair effortlessly with fitted tops or knitwear.',
    priceIdr: 139000,
    sizePrices: {
      XS: 139000,
      S: 139000,
      M: 139000,
      L: 139000,
      XL: 155000,
      XXL: 155000,
    },
    priceTierNote: 'XS–L: Rp 139.000 · XL–XXL: Rp 155.000',
    priceTierNoteEn: 'XS–L: IDR 139k · XL–XXL: IDR 155k',
    image: '/src/assets/images/womens_rok_pendek_choco_ghost_1797254180473.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'natural-textile',
      rpetBottles: 0,
      rubberGrams: 0,
      waterLiters: 950,
      textileGrams: 230,
      carbonKg: 2.4,
    },
    sizes: WOMENS_APPAREL_SIZES,
    defaultSize: 'M',
    defaultColorId: 'choco',
    colors: WOMENS_BOTTOM_COLORS,
  },
  {
    id: 'womens-bottom-loose-pants',
    department: 'womens-bottoms',
    category: 'Loose Pants',
    categoryEn: 'Loose Pants',
    styleTag: 'Wide-Leg High-Waist',
    styleTagEn: 'Wide-Leg Pleated',
    name: 'ERKAJA Loose Pants Lipit Lebar Perempuan',
    nameEn: "ERKAJA Women's Wide-Leg Pleated Loose Pants",
    material: 'Linen Rami & Katun Organik · Siluet Rileks',
    materialEn: 'Hemp Linen & Organic Cotton · Flowing Wide Leg',
    description:
      'Celana panjang loose pants perempuan ERKAJA berpotongan lebar (wide-leg) berbahan linen rami dan katun organik dengan lipit depan rapi dan pinggang tinggi yang jenjang serta adem seharian.',
    descriptionEn:
      'ERKAJA high-waisted wide-leg pleated women’s loose trousers crafted from breathable hemp-linen and organic cotton for an elongated drape from office to weekend.',
    priceIdr: 189000,
    sizePrices: {
      XS: 189000,
      S: 189000,
      M: 189000,
      L: 189000,
      XL: 209000,
      XXL: 209000,
    },
    priceTierNote: 'XS–L: Rp 189.000 · XL–XXL: Rp 209.000',
    priceTierNoteEn: 'XS–L: IDR 189k · XL–XXL: IDR 209k',
    image: '/src/assets/images/womens_loose_pants_olive_ghost_1797254183470.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'natural-textile',
      rpetBottles: 0,
      rubberGrams: 0,
      waterLiters: 1300,
      textileGrams: 310,
      carbonKg: 3.3,
    },
    sizes: WOMENS_APPAREL_SIZES,
    defaultSize: 'M',
    defaultColorId: 'olive-green',
    colors: WOMENS_BOTTOM_COLORS,
  },
  {
    id: 'womens-bottom-rok-panjang',
    department: 'womens-bottoms',
    category: 'Rok Panjang',
    categoryEn: 'Maxi Skirt',
    styleTag: 'Maxi Semata Kaki',
    styleTagEn: 'Flowing Ankle-Length',
    name: 'ERKAJA Rok Panjang Flare Eco-Rayon',
    nameEn: "ERKAJA Women's Flowing A-Line Maxi Skirt",
    material: 'Eco-Rayon Alami · Jatuh Mengalun Anggun',
    materialEn: '100% Eco-Rayon · Flowing A-Line Drape',
    description:
      'Rok panjang semata kaki ERKAJA berbahan eco-rayon alami yang jatuh lembut mengembang elegan, dengan ban pinggang tinggi yang nyaman untuk gaya harian maupun formal.',
    descriptionEn:
      'ERKAJA ankle-length flowing A-line maxi skirt woven from silky natural eco-rayon with a comfortable tailored high waistband.',
    priceIdr: 179000,
    sizePrices: {
      XS: 179000,
      S: 179000,
      M: 179000,
      L: 179000,
      XL: 199000,
      XXL: 199000,
    },
    priceTierNote: 'XS–L: Rp 179.000 · XL–XXL: Rp 199.000',
    priceTierNoteEn: 'XS–L: IDR 179k · XL–XXL: IDR 199k',
    image: '/src/assets/images/womens_rok_panjang_navy_ghost_1797254180671.jpg',
    autoMaskMode: 'garment',
    ecoImpact: {
      materialTier: 'natural-textile',
      rpetBottles: 0,
      rubberGrams: 0,
      waterLiters: 1250,
      textileGrams: 290,
      carbonKg: 3.0,
    },
    sizes: WOMENS_APPAREL_SIZES,
    defaultSize: 'M',
    defaultColorId: 'navy',
    colors: WOMENS_BOTTOM_COLORS,
  },
];

export const TRANSLATIONS = {
  id: {
    nav: {
      home: 'Beranda',
      about: 'Tentang Kami',
      products: 'Produk',
      mixMatch: 'Mix & Match',
      impact: 'Dampak Kami',
      business: 'Kasus Bisnis',
      feedback: 'Nilai & Saran',
    },
    controls: {
      readAloud: 'Bacakan',
      stopReading: 'Hentikan',
      bag: 'Tas',
      menu: 'Menu',
      close: 'Tutup',
    },
    hero: {
      kicker: 'Fesyen Sirkular Terintegrasi · Karya Pengrajin & Penjahit UMKM Indonesia',
      headline: 'Berpakaian Nyaman, Melangkah Lestari.',
      tagline: 'Langkah Hijau, Jejak Bermakna',
      description:
        'ERKAJA ReStep menghadirkan koleksi fesyen berkelanjutan lengkap—mulai dari alas kaki sirkular hingga atasan dan bawahan pria maupun perempuan—menggunakan benang botol plastik daur ulang (rPET), katun organik, eco-rayon, dan karet sisa industri yang dirancang tahan lama untuk keseharian Anda.',
      ctaPrimary: 'Jelajahi Koleksi Kami',
      ctaSecondary: 'Lihat Dampak Kami',
      caption: 'Koleksi Fesyen Sirkular · Material rPET, Eco-Rayon & Katun Organik',
    },
    about: {
      kicker: 'Tentang Kami',
      title: 'Arsitektur Bisnis Fesyen Berkelanjutan Berbasis UMKM',
      lead: 'ERKAJA ReStep lahir dari keyakinan bahwa industri fesyen lokal—dari ujung kepala hingga ujung kaki—mampu tumbuh beriringan dengan pemulihan ekosistem dan kesejahteraan pengrajin maupun penjahit UMKM.',
      visionTitle: 'Visi Perusahaan',
      visionBody:
        'Menjadi pelopor merek fesyen sirkular terintegrasi terpercaya di Asia Tenggara yang mengubah limbah pascakonsumsi dan material ramah lingkungan menjadi koleksi gaya hidup berkelanjutan berdaya saing global bersama UMKM Indonesia.',
      missionTitle: 'Misi Kami',
      missionBody:
        'Mengintegrasikan inovasi tekstil serta material daur ulang (rPET, katun organik, eco-rayon, dan karet reklamasi) dengan keahlian pengrajin serta penjahit UMKM lokal, menekan limbah plastik dan tekstil, serta mendorong konsumsi sadar lingkungan.',
      umkmTitle: 'Struktur Kepemilikan UMKM',
      umkmBody:
        'Dikelola sebagai badan usaha UMKM berbentuk Perseroan Terbatas (PT) skala UMKM dengan kepemilikan saham mayoritas oleh pendiri muda lokal dan skema bagi hasil transparan bersama 3 bengkel alas kaki & konveksi garmen mitra di Jawa Barat.',
      governancePoints: [
        '100% Kepemilikan Domestik & Independen',
        'Kemitraan Adil dengan 38 Pengrajin & Penjahit Lokal',
        'Transparansi Jejak Material per Produk',
      ],
      locationTitle: 'Lokasi Perusahaan',
      locationOffice: 'Kantor Pusat ERKAJA ReStep',
      locationAddressLabel: 'Alamat lengkap:',
      locationAddress:
        'Jl. Rawamangun Muka Raya No. 11, RT.11/RW.14, Rawamangun, Kec. Pulo Gadung, Kota Jakarta Timur, DKI Jakarta 13220',
      copyAddress: 'Salin Alamat',
      copiedAddress: 'Alamat Tersalin',
      orgChartTitle: 'Struktur Organisasi & Tim Kepemimpinan',
      orgChartSubtitle:
        'Pembagian peran inti ERKAJA ReStep yang terkoordinasi langsung di bawah kepemimpinan CEO.',
      managementTabs: {
        sectionTitle: 'Sistem Manajemen & Tata Kelola ERKAJA',
        tabManagers: 'Tingkatan & Keterampilan Manajer',
        tabPoac: 'Contoh POAC di ERKAJA',
        tabTargets: 'Target & Evaluasi',
        managers: [
          {
            tier: 'Top Manager (Puncak)',
            role: 'Direktur Utama & Strategi Bisnis',
            primarySkill: 'Dominan Conceptual Skill (60%) · Human (30%) · Technical (10%)',
            skills: { conceptual: 60, human: 30, technical: 10 },
            description:
              'Merumuskan visi jangka panjang fesyen sirkular, ekspansi kemitraan B2B korporat, penetapan struktur harga terjangkau Rp 75rb–350rb, serta mitigasi risiko ekonomi makro.',
          },
          {
            tier: 'Middle Manager (Menengah)',
            role: 'Manajer Operasi, Desain & Pemasaran',
            primarySkill: 'Dominan Human Skill (45%) · Conceptual (30%) · Technical (25%)',
            skills: { conceptual: 30, human: 45, technical: 25 },
            description:
              'Menerjemahkan target direksi ke jadwal produksi bulanan lini alas kaki dan busana, membina komunikasi dengan 12 bank sampah & 3 mitra produksi UMKM, serta mengorkestrasi kampanye digital.',
          },
          {
            tier: 'First-Line Manager (Lini Pertama)',
            role: 'Kepala Produksi & Supervisor QC',
            primarySkill: 'Dominan Technical Skill (55%) · Human (35%) · Conceptual (10%)',
            skills: { conceptual: 10, human: 35, technical: 55 },
            description:
              'Mengawasi langsung pemotongan pola rPET, katun organik, dan eco-rayon, teknik penjahitan garmen, perakitan sol karet reklamasi dengan lem water-based, serta uji mutu harian di bengkel.',
          },
        ],
        poac: [
          {
            code: 'P',
            title: 'Planning (Perencanaan)',
            example:
              'Menetapkan rencana produksi 2.000 unit produk fesyen per bulan (alas kaki, atasan, serta celana & rok pria/perempuan) dengan kebutuhan pasokan 15.000+ botol plastik setara serat rPET bersih dan menjaga efisiensi HPP per lini.',
          },
          {
            code: 'O',
            title: 'Organizing (Pengorganisasian)',
            example:
              'Membagi tugas 38 tenaga kerja ke 3 mitra UMKM sesuai spesialisasi: Bengkel A fokus Alas Kaki Sirkular; Konveksi B fokus Atasan & Rajut; Konveksi C fokus Celana & Rok; serta tim QC terpisah untuk verifikasi akhir.',
          },
          {
            code: 'A',
            title: 'Actuating (Pengarahan & Pelaksanaan)',
            example:
              'Menyelenggarakan pelatihan vokasi jahit tekstil berkelanjutan & perakitan 48 jam/tahun, menerapkan standar keselamatan kerja (K3), dan memberikan bonus produktivitas bagi pengrajin & penjahit yang mencapai nol cacat bulanan.',
          },
          {
            code: 'C',
            title: 'Controlling (Pengendalian)',
            example:
              'Melakukan inspeksi mutu mingguan (uji kekuatan jahitan, kerapatan rajut, dan daya lentur sol) agar tingkat cacat tetap < 1,5%, serta memantau arus kas dan perputaran persediaan bahan daur ulang secara berkala.',
          },
        ],
        targets: [
          {
            area: 'Kapasitas Produksi Fesyen Sirkular',
            target: '2.000 Unit / Bulan (15.000+ Botol PET)',
            evaluation:
              'Evaluasi mingguan pencapaian output per bengkel/konveksi dan audit nota pasokan bank sampah serta pemasok kain lokal.',
            action:
              'Penyeimbangan beban kerja antar-mitra produksi jika terjadi lonjakan pesanan B2B atau rilisan musiman.',
          },
          {
            area: 'Kualitas & Kepuasan Pelanggan',
            target: 'Tingkat Cacat < 1,5% · Rating ≥ 4,7 / 5,0',
            evaluation:
              'Tinjauan laporan QC produksi serta analisis rutin masukan di kolom Nilai, Kritik & Saran.',
            action:
              'Penyempurnaan panduan ukuran (S–XXXL, XS–XXL, EU) dan pelatihan ulang pada lini dengan tingkat keluhan tertinggi.',
          },
          {
            area: 'Efisiensi Biaya & Harga Jual',
            target: 'Margin Kontribusi ≥ 38% di Harga Rp 75rb–350rb',
            evaluation:
              'Audit laporan laba-rugi bulanan, realisasi BEP (420 unit), dan pemantauan harga benang rPET serta katun organik.',
            action:
              'Kontrak pasokan jangka panjang dengan pemasok tekstil & bank sampah lokal untuk menjaga stabilitas HPP.',
          },
          {
            area: 'Pemberdayaan SDM UMKM',
            target: '38 Pengrajin & Penjahit · 0 Kecelakaan Kerja',
            evaluation:
              'Forum musyawarah bipartit bulanan dan evaluasi jam pelatihan vokasi tiap kuartal.',
            action:
              'Pembaruan alat pelindung kerja dan penyesuaian skema bonus berbasis kualitas lintas divisi.',
          },
        ],
      },
    },
    shop: {
      kicker: 'Katalog Produk',
      title: 'Koleksi Alas Kaki, Pakaian Pria & Koleksi Perempuan Berkelanjutan',
      subtitle:
        'Jelajahi koleksi alas kaki sirkular, baju & aneka celana pria (Shortpants, Chino, Cargo, Loose Pants, Jeans, Jogger), atasan perempuan, serta bawahan perempuan dalam ukuran dan warna lengkap.',
      deptAll: 'Semua Produk',
      deptFootwear: 'Alas Kaki',
      deptApparel: 'Baju & Celana Pria',
      deptWomensApparel: 'Baju Perempuan',
      deptWomensBottoms: 'Celana & Rok Perempuan',
      filterAll: 'Semua Model',
      buyNow: 'Beli Sekarang',
      sizeLabel: 'Ukuran (EU)',
      apparelSizeLabel: 'Pilih Ukuran (S–XXXL)',
      womensApparelSizeLabel: 'Pilih Ukuran (XS–XXL)',
      womensBottomsSizeLabel: 'Pilih Ukuran (XS–XXL)',
      impactNote: 'Menyelamatkan',
      bottlesUnit: 'botol plastik',
    },
    impact: {
      kicker: 'Pelacak Dampak Lingkungan',
      title: 'Dampak Terukur di Setiap Pilihan Fesyen',
      subtitle:
        'Setiap produk fesyen ERKAJA ReStep—baik alas kaki, atasan, maupun bawahan—mencatat pengurangan limbah plastik dan efisiensi air bersih secara nyata dalam rantai produksi kami.',
      metrics: [
        {
          value: 15000,
          suffix: '+',
          unit: 'Botol',
          label: 'Botol Plastik Didaur Ulang',
          detail: 'Limbah PET pascakonsumsi diubah menjadi benang rajut, serat tekstil, dan tali webbing.',
        },
        {
          value: 2450,
          suffix: '+',
          unit: 'Unit',
          label: 'Produk Fesyen Sirkular Terdistribusi',
          detail: 'Alas kaki dan busana harian berbahan rPET, eco-rayon, katun organik & karet reklamasi.',
        },
        {
          value: 38,
          suffix: '',
          unit: 'Pengrajin & Penjahit',
          label: 'Tenaga Kerja UMKM Terberdayakan',
          detail: 'Pelatihan keahlian produksi garmen & alas kaki ramah lingkungan dengan upah layak.',
        },
      ],
      simulatorTitle: 'Simulasi Kontribusi Pembelian Anda',
      simulatorDesc:
        'Geser jumlah produk fesyen untuk melihat estimasi kontribusi lingkungan langsung dari pesanan individu maupun pengadaan korporat.',
      pairsLabel: 'Jumlah Produk Fesyen',
      pairsUnit: 'Unit',
      bottlesDiverted: 'Botol Plastik Terselamatkan',
      waterSaved: 'Air Bersih Dihemat',
    },
    business: {
      kicker: 'Dashboard Bisnis & Ekonomi',
      title: 'Kerangka Analisis Ekonomi & Operasional',
      subtitle:
        'Ruang terstruktur untuk menyajikan kajian ekonomi mikro, ekonomi makro, rantai pasok sirkular, serta tata kelola sumber daya manusia UMKM fesyen berkelanjutan ERKAJA ReStep.',
      editHint: 'Mode Pratinjau · Siap Diisi Data Riset Lengkap',
      pillars: [
        {
          id: 'micro',
          code: '01',
          title: 'Analisis Ekonomi Mikro',
          summary:
            'Struktur biaya produksi per unit alas kaki & garmen, efisiensi skala bengkel/konveksi UMKM, elastisitas harga konsumen hijau, dan titik impas (BEP).',
          highlights: [
            { label: 'Estimasi Margin Kontribusi', value: '38,5%' },
            { label: 'Titik Impas Bulanan', value: '420 Unit' },
            { label: 'Porsi Biaya Bahan Daur Ulang', value: '41,2%' },
          ],
          placeholderNote:
            'Area ini disiapkan untuk penjabaran kurva biaya marginal, struktur penetapan harga kompetitif di segmen Rp 75rb–Rp 350rb, serta analisis sensitivitas profitabilitas UMKM.',
          chartTitle: 'Komposisi Struktur Biaya per Unit (%)',
          chartBars: [
            { label: 'Material Daur Ulang', pct: 41 },
            { label: 'Upah Pengrajin & Penjahit', pct: 28 },
            { label: 'Operasional & Logistik', pct: 16 },
            { label: 'Riset & Pemasaran', pct: 15 },
          ],
        },
        {
          id: 'macro',
          code: '02',
          title: 'Analisis Ekonomi Makro',
          summary:
            'Daya serap pasar fesyen berkelanjutan nasional, pergeseran preferensi Gen-Z/Milenial, dan dukungan kebijakan ekonomi sirkular.',
          highlights: [
            { label: 'Pertumbuhan Segmen Eco-Fashion', value: '+14,2% / thn' },
            { label: 'Potensi Pasar Domestik', value: 'Rp 1,8 T' },
            { label: 'Insentif UMKM Hijau', value: 'KUR & ESG' },
          ],
          placeholderNote:
            'Area ini disiapkan untuk analisis faktor makroekonomi: tingkat inflasi bahan baku tekstil & sol, substitusi bahan daur ulang lokal vs impor, serta kontribusi terhadap pengurangan sampah plastik dan limbah mode.',
          chartTitle: 'Proyeksi Pertumbuhan Permintaan Koleksi (Indeks)',
          chartBars: [
            { label: 'Tahun 1 (Validasi)', pct: 32 },
            { label: 'Tahun 2 (Ekspansi)', pct: 56 },
            { label: 'Tahun 3 (Skala B2B)', pct: 78 },
            { label: 'Tahun 4 (Ekspor Regional)', pct: 94 },
          ],
        },
        {
          id: 'supply-chain',
          code: '03',
          title: 'Rantai Pasok Sirkular',
          summary:
            'Integrasi hulu ke hilir dari bank sampah komunitas, pemintalan benang rPET & tenun kain ramah lingkungan, perakitan bengkel/konveksi, hingga pengiriman langsung.',
          highlights: [
            { label: 'Pemasok Limbah Lokal', value: '12 Bank Sampah' },
            { label: 'Waktu Siklus Produksi', value: '14 Hari Kerja' },
            { label: 'Tingkat Cacat Produksi', value: '< 1,5%' },
          ],
          placeholderNote:
            'Area ini disiapkan untuk pemetaan alur logistik terbalik (reverse logistics), perjanjian pasokan bahan baku jangka panjang, dan pengurangan jejak transportasi antarfasilitas di Pulau Jawa.',
          chartTitle: 'Tahapan Efisiensi Serapan Material Sirkular (%)',
          chartBars: [
            { label: 'Sortir & Pencucian PET', pct: 92 },
            { label: 'Ekstrusi Benang & Kain', pct: 86 },
            { label: 'Potong Pola & Sol', pct: 89 },
            { label: 'Jahit, Rakit & QC Akhir', pct: 96 },
          ],
        },
        {
          id: 'hrm',
          code: '04',
          title: 'Manajemen SDM & UMKM',
          summary:
            'Pengelolaan tim inti manajemen, pelatihan pengrajin & penjahit fesyen berkelanjutan, standar keselamatan kerja (K3), dan skema retensi.',
          highlights: [
            { label: 'Total Tenaga Kerja Aktif', value: '38 Orang' },
            { label: 'Porsi Pekerja Lokal', value: '100%' },
            { label: 'Jam Pelatihan Vokasi/Thn', value: '48 Jam' },
          ],
          placeholderNote:
            'Area ini disiapkan untuk bagan struktur organisasi UMKM, sistem kompensasi berbasis produktivitas & kualitas, serta program sertifikasi keahlian pengrajin & penjahit muda.',
          chartTitle: 'Distribusi Fungsi Sumber Daya Manusia (%)',
          chartBars: [
            { label: 'Produksi Garmen & Alas Kaki', pct: 64 },
            { label: 'Desain & Kontrol Mutu', pct: 16 },
            { label: 'Pemasaran & E-Commerce', pct: 12 },
            { label: 'Keuangan & Kemitraan', pct: 8 },
          ],
        },
      ],
    },
    cart: {
      title: 'Tas Belanja',
      empty: 'Tas belanja Anda masih kosong.',
      emptyHint: 'Pilih produk fesyen berkelanjutan kami untuk melihat ringkasan pesanan dan dampak lingkungannya.',
      size: 'Ukuran',
      subtotal: 'Subtotal',
      total: 'Total',
      bundleDiscountLabel: 'Hemat 10% Bundle Mix & Match',
      totalAfterDiscount: 'Total Setelah Diskon',
      shipping: 'Pengiriman Ramah Lingkungan',
      freeShipping: 'Gratis (Kemasan Kardus Daur Ulang)',
      impactSummary: 'Dampak Pesanan Ini',
      checkoutBtn: 'Proses Pesanan Simulasi',
      customerName: 'Nama Lengkap',
      customerPhone: 'Nomor WhatsApp / Telepon',
      customerAddress: 'Alamat Pengiriman',
      confirmOrder: 'Konfirmasi Pesanan',
      backToCart: 'Kembali ke Tas',
      orderSuccessTitle: 'Pesanan Simulasi Diterima',
      orderSuccessDesc: 'Terima kasih telah memilih gaya hidup berkelanjutan bersama ERKAJA ReStep.',
      orderCodeLabel: 'Nomor Referensi',
      continueShopping: 'Lanjutkan Jelajah',
      shippingSectionTitle: 'Detail Pengiriman',
      paymentSectionTitle: 'Metode Pembayaran',
      paymentQris: 'QRIS',
      paymentQrisHint: 'Scan QR dari m-banking & dompet digital',
      paymentQrisMerchant: 'ERKAJA ReStep Official',
      paymentQrisInstruction:
        'Pindai kode QRIS di atas dengan kamera ponsel atau klik tombol di bawah untuk melihat hasil scan.',
      paymentQrisScanBtn: 'Simulasi Scan QRIS',
      paymentQrisPreviewTitle: 'Hasil Scan QRIS',
      paymentCreditCard: 'Kartu Kredit',
      paymentCreditCardHint: 'Visa · Mastercard · JCB',
      cardHolderLabel: 'Nama Pemilik Kartu',
      cardNumberLabel: 'Nomor Kartu',
      cardExpiryLabel: 'Masa Berlaku (BB/TT)',
      cardCvvLabel: 'CVV',
      paymentCardSecurityNote:
        'Simulasi transaksi terenkripsi — data kartu tidak disimpan.',
      paymentVa: 'Virtual Account',
      paymentVaHint: 'Transfer otomatis via BCA, Mandiri, BNI, BRI',
      vaSelectBank: 'Pilih Bank Virtual Account',
      vaNumberLabel: 'Nomor Virtual Account',
      vaInstruction:
        'Transfer sesuai nominal total dalam 24 jam. Pesanan diproses otomatis setelah dana terkonfirmasi.',
      paymentEwallet: 'E-Wallet',
      paymentEwalletHint: 'GoPay · OVO · DANA · ShopeePay',
      ewalletSelectProvider: 'Pilih Penyedia E-Wallet',
      ewalletPhoneLabel: 'Nomor HP Terdaftar di E-Wallet',
      ewalletInstruction:
        'Permintaan otorisasi pembayaran akan dikirim langsung ke aplikasi e-wallet pilihan Anda.',
      copyCode: 'Salin',
      copiedCode: 'Tersalin',
      paymentMethodLabel: 'Metode Pembayaran',
      paymentStatusLabel: 'Status Pembayaran',
      paymentStatusPaid: 'Terverifikasi (Simulasi)',
      paymentStatusPendingVa: 'Menunggu Transfer VA (Simulasi)',
      totalPaidLabel: 'Total Pembayaran',
      validationCardNumber: 'Masukkan 16 digit nomor kartu yang valid.',
      validationCardHolder: 'Masukkan nama pemilik kartu.',
      validationCardExpiry:
        'Masukkan masa berlaku kartu dengan format BB/TT (contoh 08/28).',
      validationCardCvv: 'Masukkan 3–4 digit kode CVV.',
      validationEwalletPhone:
        'Masukkan nomor HP e-wallet yang valid (minimal 10 digit).',
      confirmPayBtn: 'Bayar & Konfirmasi Pesanan',
    },
    feedback: {
      kicker: 'Suara Pelanggan & Evaluasi',
      title: 'Nilai, Kritik & Saran',
      subtitle:
        'Bantu kami bertumbuh lebih baik. Berikan penilaian bintang, kritik membangun, serta saran Anda untuk produk fesyen berkelanjutan dan pengalaman situs ERKAJA ReStep.',
      ratingLabel: 'Beri Nilai (1–5 Bintang)',
      ratingScale: ['Kurang', 'Cukup', 'Baik', 'Sangat Baik', 'Istimewa'],
      nameLabel: 'Nama Anda',
      namePlaceholder: 'Contoh: Alya Putri',
      topicLabel: 'Topik Masukan',
      topics: ['Produk Fesyen', 'Harga & Pemesanan', 'Tampilan Website', 'Lainnya'],
      critiqueLabel: 'Kritik (Apa yang perlu diperbaiki?)',
      critiquePlaceholder: 'Tuliskan kritik atau kendala yang Anda temui...',
      suggestionLabel: 'Saran (Ide pengembangan ke depan)',
      suggestionPlaceholder: 'Tuliskan saran Anda untuk koleksi atau layanan kami...',
      submitBtn: 'Kirim Nilai & Masukan',
      validationError: 'Harap isi nama serta minimal salah satu kolom Kritik atau Saran.',
      successMsg: 'Terima kasih! Penilaian, kritik, dan saran Anda telah tersimpan.',
      averageLabel: 'Rata-Rata Penilaian',
      totalReviewsSuffix: 'ulasan tersimpan',
      filterAll: 'Semua',
      filterHigh: '4–5 Bintang',
      filterConstructive: '1–3 Bintang',
      critiquePrefix: 'Kritik:',
      suggestionPrefix: 'Saran:',
      deleteBtn: 'Hapus',
      emptyFiltered: 'Belum ada ulasan pada kategori nilai ini.',
    },
    footer: {
      tagline: 'Langkah Hijau, Jejak Bermakna. Fesyen sirkular terintegrasi karya UMKM Indonesia.',
      linksTitle: 'Tata Kelola & Profil',
      ethics: 'Kode Etik',
      team: 'Tim Pengurus',
      sectionsTitle: 'Navigasi',
      socialTitle: 'Terhubung',
      copyright: '© 2026 ERKAJA ReStep. Hak cipta dilindungi.',
    },
    modals: {
      ethicsTitle: 'Kode Etik Usaha ERKAJA ReStep',
      ethicsSubtitle: 'Prinsip tata kelola fesyen berkelanjutan yang mengikat seluruh pendiri, mitra UMKM, dan pemasok.',
      ethicsItems: [
        {
          heading: '1. Integritas Material & Anti-Greenwashing',
          body: 'Setiap klaim kandungan daur ulang harus terverifikasi dari nota pasokan bank sampah, pabrik pemintalan benang rPET, dan pemasok kain lokal mitra. Kami tidak menggunakan pewarna tekstil beracun.',
        },
        {
          heading: '2. Keadilan Upah & Keselamatan Kerja (K3)',
          body: 'Seluruh bengkel dan konveksi mitra UMKM menerima upah di atas standar minimum regional dengan jam kerja manusiawi, ventilasi kerja yang aman, dan nol keterlibatan pekerja anak.',
        },
        {
          heading: '3. Transparansi Harga & Kemitraan UMKM',
          body: 'Pembagian margin antara merek dan mitra produksi disepakati secara tertulis di awal musim produksi tanpa pemotongan sepihak.',
        },
      ],
      teamTitle: 'Tim Pengurus & Struktur UMKM',
      teamSubtitle: 'Lima pimpinan inti ERKAJA ReStep yang mengelola strategi, keuangan, operasi ESG, mutu produksi alas kaki & garmen, serta pemasaran digital.',
      teamMembers: [
        {
          name: 'Muhammad Azka Putra Erlangga',
          role: 'CEO (Chief Executive Officer)',
          focus: 'Memimpin arah strategis perusahaan, pengembangan kemitraan B2B korporat, serta pengawasan tata kelola fesyen sirkular ERKAJA ReStep.',
        },
        {
          name: 'Muhammad Arthur Savero',
          role: 'Finance Manager',
          focus: 'Mengelola perencanaan anggaran, pengendalian HPP alas kaki & garmen serta arus kas, dan pelaporan keuangan UMKM yang transparan.',
        },
        {
          name: 'Mohammad Keanu Rafathaya S',
          role: 'Operations & ESG Manager',
          focus: 'Mengorkestrasi rantai pasok bank sampah, koordinasi 3 mitra bengkel & konveksi UMKM, serta kepatuhan indikator dampak ESG.',
        },
        {
          name: 'Jordan Binsar Tuahta',
          role: 'Production & Quality Supervisor',
          focus: 'Mengawasi ketepatan pemotongan pola rPET dan kain ramah lingkungan, proses penjahitan harian, dan audit kualitas QC sebelum distribusi.',
        },
        {
          name: 'Angelie Devany Putri',
          role: 'Digital Marketing Lead',
          focus: 'Merancang kampanye digital, narasi merek fesyen berkelanjutan terintegrasi, dan pertumbuhan penjualan kanal e-commerce D2C.',
        },
      ],
    },
    tts: {
      intro:
        'Selamat datang di ERKAJA ReStep. Langkah Hijau, Jejak Bermakna. Kami menghadirkan fesyen berkelanjutan terintegrasi dari bahan daur ulang dan serat ramah lingkungan, meliputi alas kaki, pakaian pria, pakaian perempuan, serta celana dan rok yang diproduksi bersama pengrajin dan penjahit UMKM Indonesia.',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      products: 'Products',
      mixMatch: 'Mix & Match',
      impact: 'Our Impact',
      business: 'Business Case',
      feedback: 'Reviews & Feedback',
    },
    controls: {
      readAloud: 'Read Aloud',
      stopReading: 'Stop',
      bag: 'Bag',
      menu: 'Menu',
      close: 'Close',
    },
    hero: {
      kicker: 'Integrated Circular Fashion · Crafted with Indonesian MSMEs',
      headline: 'Dress Mindfully, Tread Lightly on the Earth.',
      tagline: 'Green Steps, Meaningful Footprint',
      description:
        'ERKAJA ReStep creates complete sustainable fashion collections—from circular footwear to men’s and women’s tops and bottoms—crafted from recycled PET yarn, organic cotton, eco-rayon, and reclaimed industrial rubber.',
      ctaPrimary: 'Explore Our Collection',
      ctaSecondary: 'See Our Impact',
      caption: 'Circular Fashion Collection · rPET, Eco-Rayon & Organic Cotton',
    },
    about: {
      kicker: 'About Us',
      title: 'Sustainable Fashion MSME Business Architecture',
      lead: 'ERKAJA ReStep was founded on a clear premise: local fashion craftsmanship—from apparel to footwear—can grow alongside ecosystem restoration and fair artisan livelihoods.',
      visionTitle: 'Company Vision',
      visionBody:
        'To become Southeast Asia’s trusted integrated circular fashion pioneer, turning post-consumer waste and eco-conscious textiles into globally competitive sustainable lifestyle collections alongside Indonesian MSMEs.',
      missionTitle: 'Our Mission',
      missionBody:
        'Integrate recycled material innovation (rPET, organic cotton, eco-rayon, and reclaimed rubber) with local MSME artisan and tailoring mastery, curb plastic and textile waste, and champion conscious everyday consumption.',
      umkmTitle: 'MSME Ownership Structure',
      umkmBody:
        'Structured as an independent Indonesian MSME limited-liability partnership (PT UMKM) with majority domestic founder equity and transparent revenue-sharing across 3 partner footwear & garment workshops in West Java.',
      governancePoints: [
        '100% Independent Domestic Ownership',
        'Equitable Partnership with 38 Artisans & Tailors',
        'Verified Material Traceability per Item',
      ],
      locationTitle: 'Company Location',
      locationOffice: 'ERKAJA ReStep Headquarters',
      locationAddressLabel: 'Full address:',
      locationAddress:
        'Jl. Rawamangun Muka Raya No. 11, RT.11/RW.14, Rawamangun, Kec. Pulo Gadung, Kota Jakarta Timur, DKI Jakarta 13220',
      copyAddress: 'Copy Address',
      copiedAddress: 'Address Copied',
      orgChartTitle: 'Leadership & Organization Structure',
      orgChartSubtitle:
        'Core role distribution across ERKAJA ReStep reporting directly beneath the CEO.',
      managementTabs: {
        sectionTitle: 'ERKAJA Management System & Governance',
        tabManagers: 'Manager Levels & Skills',
        tabPoac: 'POAC at ERKAJA',
        tabTargets: 'Targets & Evaluation',
        managers: [
          {
            tier: 'Top Manager',
            role: 'Managing Director & Business Strategy',
            primarySkill: 'Conceptual (60%) · Human (30%) · Technical (10%)',
            skills: { conceptual: 60, human: 30, technical: 10 },
            description:
              'Sets long-term circular fashion direction, corporate B2B partnerships, accessible IDR 75k–350k pricing architecture, and macroeconomic risk mitigation.',
          },
          {
            tier: 'Middle Manager',
            role: 'Operations, Design & Marketing Leads',
            primarySkill: 'Human (45%) · Conceptual (30%) · Technical (25%)',
            skills: { conceptual: 30, human: 45, technical: 25 },
            description:
              'Translates executive targets into monthly footwear and apparel schedules, coordinates 12 waste banks & 3 MSME production partners, and leads digital campaigns.',
          },
          {
            tier: 'First-Line Manager',
            role: 'Production Leads & QC Supervisors',
            primarySkill: 'Technical (55%) · Human (35%) · Conceptual (10%)',
            skills: { conceptual: 10, human: 35, technical: 55 },
            description:
              'Supervises rPET, organic cotton, and eco-rayon pattern cutting, garment tailoring, reclaimed rubber sole pressing with water-based adhesives, and daily QC tests.',
          },
        ],
        poac: [
          {
            code: 'P',
            title: 'Planning',
            example:
              'Scheduling 2,000 circular fashion units/month across footwear, tops, and trousers/skirts with 15,000+ clean PET bottles equivalent secured and strict unit COGS efficiency.',
          },
          {
            code: 'O',
            title: 'Organizing',
            example:
              'Allocating 38 team members across 3 specialized MSME partners: Workshop A for Circular Footwear; Apparel Unit B for Tops & Knitwear; Apparel Unit C for Trousers & Skirts; plus dedicated QC inspectors.',
          },
          {
            code: 'A',
            title: 'Actuating',
            example:
              'Delivering 48 hours/year of sustainable garment & footwear vocational training, enforcing workshop safety (OHS), and awarding zero-defect monthly quality bonuses.',
          },
          {
            code: 'C',
            title: 'Controlling',
            example:
              'Running weekly quality audits (seam pull, knit density & sole flex tests) to keep defect rates < 1.5%, alongside monthly cashflow and recycled material stock checks.',
          },
        ],
        targets: [
          {
            area: 'Circular Fashion Output',
            target: '2,000 Units / Month (15,000+ PET Bottles)',
            evaluation:
              'Weekly partner workshop output tracking and batch-level waste bank & textile mill invoice audits.',
            action:
              'Rebalance production loads across partner ateliers during B2B or seasonal demand spikes.',
          },
          {
            area: 'Quality & Customer Satisfaction',
            target: 'Defect Rate < 1.5% · Rating ≥ 4.7 / 5.0',
            evaluation:
              'Reviewing weekly QC logs and analyzing Ratings, Critiques & Suggestions submissions.',
            action:
              'Refine sizing guides (S–XXXL, XS–XXL, EU) and conduct targeted artisan/tailor retraining.',
          },
          {
            area: 'Cost & Pricing Efficiency',
            target: 'Contribution Margin ≥ 38% at IDR 75k–350k',
            evaluation:
              'Monthly P&L review, BEP realization (420 units), and rPET yarn & organic textile tracking.',
            action:
              'Lock multi-month local supply contracts to stabilize unit production costs.',
          },
          {
            area: 'MSME Workforce Welfare',
            target: '38 Active Workers · Zero Workplace Accidents',
            evaluation:
              'Monthly bipartite workshop forums and quarterly vocational training hours review.',
            action:
              'Upgrade protective gear and calibrate quality-linked bonus tiers across all workshops.',
          },
        ],
      },
    },
    shop: {
      kicker: 'Product Catalog',
      title: "Sustainable Footwear, Men's & Women's Collections",
      subtitle:
        'Explore circular footwear alongside men’s tops & trousers (Shortpants, Chino, Cargo, Loose Pants, Jeans & Jogger), women’s tops, and women’s bottoms in curated shades.',
      deptAll: 'All Products',
      deptFootwear: 'Footwear',
      deptApparel: "Men's Clothing & Pants",
      deptWomensApparel: "Women's Clothing",
      deptWomensBottoms: "Women's Pants & Skirts",
      filterAll: 'All Models',
      buyNow: 'Buy Now',
      sizeLabel: 'Size (EU)',
      apparelSizeLabel: 'Select Size (S–XXXL)',
      womensApparelSizeLabel: 'Select Size (XS–XXL)',
      womensBottomsSizeLabel: 'Select Size (XS–XXL)',
      impactNote: 'Diverts',
      bottlesUnit: 'plastic bottles',
    },
    impact: {
      kicker: 'Eco-Impact Tracker',
      title: 'Measurable Footprint in Every Garment & Pair',
      subtitle:
        'Every ERKAJA ReStep circular fashion item—footwear, tops, and bottoms—accounts for verified plastic waste diversion and clean water savings across our local supply chain.',
      metrics: [
        {
          value: 15000,
          suffix: '+',
          unit: 'Bottles',
          label: 'Plastic Bottles Recycled',
          detail: 'Post-consumer PET waste spun into breathable knit uppers, textile fibers, and straps.',
        },
        {
          value: 2450,
          suffix: '+',
          unit: 'Units',
          label: 'Circular Fashion Units Delivered',
          detail: 'Footwear and everyday apparel crafted from rPET, eco-rayon, organic cotton & reclaimed rubber.',
        },
        {
          value: 38,
          suffix: '',
          unit: 'Artisans & Tailors',
          label: 'MSME Workforce Empowered',
          detail: 'Continuous sustainable footwear & garment training and regional living-wage standards.',
        },
      ],
      simulatorTitle: 'Interactive Impact Estimator',
      simulatorDesc:
        'Adjust the product unit count below to project the direct environmental savings of personal orders or corporate gifting batches.',
      pairsLabel: 'Fashion Product Quantity',
      pairsUnit: 'Units',
      bottlesDiverted: 'Plastic Bottles Diverted',
      waterSaved: 'Clean Water Conserved',
    },
    business: {
      kicker: 'Business & Economics Dashboard',
      title: 'Economic & Operational Analysis Framework',
      subtitle:
        'A structured executive workspace tailored to showcase microeconomic unit viability, macroeconomic trends, circular supply chain flows, and MSME HR governance across sustainable fashion.',
      editHint: 'Structured Preview · Ready for Full Research Copy',
      pillars: [
        {
          id: 'micro',
          code: '01',
          title: 'Microeconomic Analysis',
          summary:
            'Unit production cost structure across footwear & garments, MSME workshop economies of scale, green consumer price elasticity, and monthly break-even volume.',
          highlights: [
            { label: 'Est. Contribution Margin', value: '38.5%' },
            { label: 'Monthly Break-Even', value: '420 Units' },
            { label: 'Recycled Material Cost Share', value: '41.2%' },
          ],
          placeholderNote:
            'Dedicated slot for marginal cost curves, competitive pricing strategy across the IDR 75k–350k range, and MSME profitability sensitivity analysis.',
          chartTitle: 'Unit Cost Structure Breakdown (%)',
          chartBars: [
            { label: 'Recycled & Eco Materials', pct: 41 },
            { label: 'Artisan & Tailor Labor', pct: 28 },
            { label: 'Operations & Logistics', pct: 16 },
            { label: 'R&D & Marketing', pct: 15 },
          ],
        },
        {
          id: 'macro',
          code: '02',
          title: 'Macroeconomic Analysis',
          summary:
            'Domestic sustainable fashion demand growth, Gen-Z and Millennial value shifts, and alignment with national circular economy policy.',
          highlights: [
            { label: 'Eco-Fashion Growth Rate', value: '+14.2% / yr' },
            { label: 'Domestic Addressable Market', value: 'IDR 1.8 T' },
            { label: 'Green MSME Financing', value: 'KUR & ESG' },
          ],
          placeholderNote:
            'Dedicated slot for macroeconomic indicators: raw textile & sole inflation resilience, local recycled fiber substitution vs. imports, and plastic/textile waste reduction targets.',
          chartTitle: 'Multi-Year Demand Index Projection',
          chartBars: [
            { label: 'Year 1 (Validation)', pct: 32 },
            { label: 'Year 2 (Expansion)', pct: 56 },
            { label: 'Year 3 (B2B Scale)', pct: 78 },
            { label: 'Year 4 (Regional Export)', pct: 94 },
          ],
        },
        {
          id: 'supply-chain',
          code: '03',
          title: 'Circular Supply Chain',
          summary:
            'End-to-end integration from community waste banks, rPET yarn & eco-textile mills, partner workshops, to direct-to-consumer fulfillment.',
          highlights: [
            { label: 'Local Waste Bank Partners', value: '12 Hubs' },
            { label: 'Production Lead Time', value: '14 Days' },
            { label: 'Defect Rate', value: '< 1.5%' },
          ],
          placeholderNote:
            'Dedicated slot for reverse logistics mapping, long-term material feedstock contracts, and transport emission reduction across Java production clusters.',
          chartTitle: 'Circular Material Yield by Stage (%)',
          chartBars: [
            { label: 'PET Sorting & Washing', pct: 92 },
            { label: 'rPET Yarn & Textile Mills', pct: 86 },
            { label: 'Pattern Cut & Sole Molding', pct: 89 },
            { label: 'Tailoring, Assembly & QC', pct: 96 },
          ],
        },
        {
          id: 'hrm',
          code: '04',
          title: 'HR & MSME Management',
          summary:
            'Core leadership organization, sustainable fashion & footwear upskilling, workshop occupational safety (OHS), and fair retention models.',
          highlights: [
            { label: 'Active Workforce', value: '38 People' },
            { label: 'Local Hiring Share', value: '100%' },
            { label: 'Vocational Training/Yr', value: '48 Hours' },
          ],
          placeholderNote:
            'Dedicated slot for MSME organizational charts, productivity-linked fair compensation models, and young artisan & tailor certification programs.',
          chartTitle: 'Workforce Allocation by Function (%)',
          chartBars: [
            { label: 'Apparel & Footwear Production', pct: 64 },
            { label: 'Design & Quality Control', pct: 16 },
            { label: 'Marketing & E-Commerce', pct: 12 },
            { label: 'Finance & Partnerships', pct: 8 },
          ],
        },
      ],
    },
    cart: {
      title: 'Shopping Bag',
      empty: 'Your shopping bag is currently empty.',
      emptyHint: 'Select any sustainable fashion piece to review your order summary and environmental impact.',
      size: 'Size',
      subtotal: 'Subtotal',
      total: 'Total',
      bundleDiscountLabel: '10% Mix & Match Bundle Saving',
      totalAfterDiscount: 'Total After Discount',
      shipping: 'Eco-Conscious Delivery',
      freeShipping: 'Complimentary (Recycled Kraft Box)',
      impactSummary: 'Order Environmental Impact',
      checkoutBtn: 'Proceed to Simulated Checkout',
      customerName: 'Full Name',
      customerPhone: 'Phone / WhatsApp Number',
      customerAddress: 'Shipping Address',
      confirmOrder: 'Confirm Order',
      backToCart: 'Back to Bag',
      orderSuccessTitle: 'Simulated Order Confirmed',
      orderSuccessDesc: 'Thank you for choosing circular fashion with ERKAJA ReStep.',
      orderCodeLabel: 'Reference Number',
      continueShopping: 'Continue Browsing',
      shippingSectionTitle: 'Shipping Details',
      paymentSectionTitle: 'Payment Method',
      paymentQris: 'QRIS',
      paymentQrisHint: 'Scan QR from any mobile banking or e-wallet',
      paymentQrisMerchant: 'ERKAJA ReStep Official',
      paymentQrisInstruction:
        'Scan the QRIS code above with your phone camera or click below to preview the scan result.',
      paymentQrisScanBtn: 'Simulate QRIS Scan',
      paymentQrisPreviewTitle: 'QRIS Scan Result',
      paymentCreditCard: 'Credit Card',
      paymentCreditCardHint: 'Visa · Mastercard · JCB',
      cardHolderLabel: 'Cardholder Name',
      cardNumberLabel: 'Card Number',
      cardExpiryLabel: 'Expiry (MM/YY)',
      cardCvvLabel: 'CVV',
      paymentCardSecurityNote:
        'Encrypted checkout simulation — card details are never stored.',
      paymentVa: 'Virtual Account',
      paymentVaHint: 'Automatic bank transfer via BCA, Mandiri, BNI, BRI',
      vaSelectBank: 'Select Virtual Account Bank',
      vaNumberLabel: 'Virtual Account Number',
      vaInstruction:
        'Transfer the exact total within 24 hours. Your order is processed automatically once received.',
      paymentEwallet: 'E-Wallet',
      paymentEwalletHint: 'GoPay · OVO · DANA · ShopeePay',
      ewalletSelectProvider: 'Select E-Wallet Provider',
      ewalletPhoneLabel: 'Registered E-Wallet Mobile Number',
      ewalletInstruction:
        'A payment authorization prompt will be sent directly to your selected e-wallet app.',
      copyCode: 'Copy',
      copiedCode: 'Copied',
      paymentMethodLabel: 'Payment Method',
      paymentStatusLabel: 'Payment Status',
      paymentStatusPaid: 'Verified (Simulated)',
      paymentStatusPendingVa: 'Awaiting VA Transfer (Simulated)',
      totalPaidLabel: 'Total Payment',
      validationCardNumber: 'Please enter a valid 16-digit card number.',
      validationCardHolder: 'Please enter the cardholder name.',
      validationCardExpiry:
        'Please enter a valid expiry date in MM/YY format (e.g. 08/28).',
      validationCardCvv: 'Please enter a valid 3–4 digit CVV code.',
      validationEwalletPhone:
        'Please enter a valid e-wallet mobile number (at least 10 digits).',
      confirmPayBtn: 'Pay & Confirm Order',
    },
    feedback: {
      kicker: 'Customer Voice & Evaluation',
      title: 'Ratings, Critiques & Suggestions',
      subtitle:
        'Help us improve continuously. Share your star rating, constructive critique, and suggestions for ERKAJA ReStep sustainable fashion collections and our website.',
      ratingLabel: 'Your Rating (1–5 Stars)',
      ratingScale: ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'],
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Alya Putri',
      topicLabel: 'Feedback Topic',
      topics: ['Fashion Products', 'Pricing & Checkout', 'Website Experience', 'Other'],
      critiqueLabel: 'Critique (What needs improvement?)',
      critiquePlaceholder: 'Share any issues or areas we should fix...',
      suggestionLabel: 'Suggestion (Ideas for improvement)',
      suggestionPlaceholder: 'Share your ideas for our products or services...',
      submitBtn: 'Submit Rating & Feedback',
      validationError: 'Please enter your name and at least a Critique or Suggestion.',
      successMsg: 'Thank you! Your rating, critique, and suggestion have been saved.',
      averageLabel: 'Average Rating',
      totalReviewsSuffix: 'saved reviews',
      filterAll: 'All',
      filterHigh: '4–5 Stars',
      filterConstructive: '1–3 Stars',
      critiquePrefix: 'Critique:',
      suggestionPrefix: 'Suggestion:',
      deleteBtn: 'Delete',
      emptyFiltered: 'No feedback entries match this rating filter yet.',
    },
    footer: {
      tagline: 'Green Steps, Meaningful Footprint. Integrated circular fashion crafted by Indonesian MSMEs.',
      linksTitle: 'Governance & Profile',
      ethics: 'Code of Ethics',
      team: 'Management Team',
      sectionsTitle: 'Navigation',
      socialTitle: 'Connect',
      copyright: '© 2026 ERKAJA ReStep. All rights reserved.',
    },
    modals: {
      ethicsTitle: 'ERKAJA ReStep Code of Ethics',
      ethicsSubtitle: 'Binding sustainability and governance principles across founders, MSME partners, and suppliers.',
      ethicsItems: [
        {
          heading: '1. Material Integrity & Zero Greenwashing',
          body: 'Every recycled content claim is backed by verifiable batch invoices from partner waste banks, yarn mills, and local eco-fabric suppliers. Zero toxic textile dyes are permitted.',
        },
        {
          heading: '2. Fair Wages & Occupational Safety',
          body: 'All partner MSME footwear workshops and garment ateliers receive above-regional-minimum compensation, humane hours, safe ventilation, and strictly zero child labor.',
        },
        {
          heading: '3. Pricing & Partnership Transparency',
          body: 'Margin distribution between brand operations and production partners is documented transparently prior to every production batch.',
        },
      ],
      teamTitle: 'Management Team & MSME Structure',
      teamSubtitle: 'Five core leads steering ERKAJA ReStep across executive strategy, finance, ESG operations, footwear & garment QC, and digital marketing.',
      teamMembers: [
        {
          name: 'Muhammad Azka Putra Erlangga',
          role: 'CEO (Chief Executive Officer)',
          focus: 'Leads corporate strategy, B2B sustainability partnerships, and overall circular fashion governance for ERKAJA ReStep.',
        },
        {
          name: 'Muhammad Arthur Savero',
          role: 'Finance Manager',
          focus: 'Manages financial planning, unit COGS across footwear & apparel, cashflow control, and transparent MSME reporting.',
        },
        {
          name: 'Mohammad Keanu Rafathaya S',
          role: 'Operations & ESG Manager',
          focus: 'Orchestrates waste bank supply chains, 3 partner MSME workshops & ateliers, and verified ESG impact tracking.',
        },
        {
          name: 'Jordan Binsar Tuahta',
          role: 'Production & Quality Supervisor',
          focus: 'Supervises rPET and eco-fabric pattern cutting, daily workshop craftsmanship, and strict pre-shipment QC inspections.',
        },
        {
          name: 'Angelie Devany Putri',
          role: 'Digital Marketing Lead',
          focus: 'Drives digital brand campaigns, integrated sustainable fashion storytelling, and D2C e-commerce channel growth.',
        },
      ],
    },
    tts: {
      intro:
        'Welcome to ERKAJA ReStep. Green Steps, Meaningful Footprint. We create integrated sustainable fashion from recycled and eco-conscious materials—covering circular footwear, men’s apparel, and women’s tops and bottoms crafted with Indonesian MSME artisans and tailors.',
    },
  },
} as const;

export function formatIdr(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
