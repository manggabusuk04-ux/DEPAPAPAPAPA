import { Language, PRODUCTS } from './content';

export type CompanyMenuId =
  | 'profile'
  | 'environment'
  | 'ownership'
  | 'umkm'
  | 'micro'
  | 'macro'
  | 'management'
  | 'marketing'
  | 'operations'
  | 'hrm'
  | 'esg';

export interface CompanyMenuItem {
  id: CompanyMenuId;
  number: string;
  title: string;
  titleEn: string;
  subtitle: string;
  subtitleEn: string;
}

export const COMPANY_MENUS: CompanyMenuItem[] = [
  {
    id: 'profile',
    number: '01',
    title: 'Home & Profil Perusahaan',
    titleEn: 'Home & Company Profile',
    subtitle: 'Identitas, Produk, Tujuan, Klasifikasi & Peran Ekonomi',
    subtitleEn: 'Identity, Products, Purpose, Classification & Economic Role',
  },
  {
    id: 'environment',
    number: '02',
    title: 'Lingkungan Bisnis',
    titleEn: 'Business Environment',
    subtitle: 'Analisis Internal-Eksternal & Sistem Ekonomi',
    subtitleEn: 'Internal-External Analysis & Economic Systems',
  },
  {
    id: 'ownership',
    number: '03',
    title: 'Kepemilikan & Bentuk Hukum',
    titleEn: 'Ownership & Legal Form',
    subtitle: 'Matriks 6 Badan Usaha & Pilihan Legalitas',
    subtitleEn: '6 Business Entities Matrix & Chosen Legal Form',
  },
  {
    id: 'umkm',
    number: '04',
    title: 'Kewirausahaan & UMKM',
    titleEn: 'Entrepreneurship & MSMEs',
    subtitle: 'Peluang, Tahapan Pendirian & Kontribusi Lulusan Ekonomi',
    subtitleEn: 'Opportunities, Founding Stages & Economist Contribution',
  },
  {
    id: 'micro',
    number: '05',
    title: 'Analisis Ekonomi Mikro',
    titleEn: 'Microeconomic Analysis',
    subtitle: 'Permintaan-Penawaran, Elastisitas Harga & Biaya-Manfaat',
    subtitleEn: 'Supply-Demand, Price Elasticity & Cost-Benefit',
  },
  {
    id: 'macro',
    number: '06',
    title: 'Analisis Ekonomi Makro',
    titleEn: 'Macroeconomic Analysis',
    subtitle: 'Inflasi, Kurs, Kebijakan Fiskal-Moneter & Strategi',
    subtitleEn: 'Inflation, FX, Fiscal-Monetary Policy & Strategy',
  },
  {
    id: 'management',
    number: '07',
    title: 'Manajemen & Organisasi',
    titleEn: 'Management & Organization',
    subtitle: 'Struktur, Tingkatan Manajer, POAC & Evaluasi',
    subtitleEn: 'Structure, Manager Levels, POAC & Evaluation',
  },
  {
    id: 'marketing',
    number: '08',
    title: 'Pemasaran & Pelanggan',
    titleEn: 'Marketing & Customer',
    subtitle: 'Katalog, Bauran 7P, STP & Perilaku Konsumen',
    subtitleEn: 'Catalog, 7P Mix, STP & Consumer Behavior',
  },
  {
    id: 'operations',
    number: '09',
    title: 'Operasi & Rantai Pasok',
    titleEn: 'Operations & Supply Chain',
    subtitle: 'Alur Produksi, Pemasok, Persediaan, QC & Efisiensi',
    subtitleEn: 'Production Flow, Suppliers, Inventory, QC & KPIs',
  },
  {
    id: 'hrm',
    number: '10',
    title: 'Manajemen SDM (HR)',
    titleEn: 'Human Resource Management',
    subtitle: 'Perencanaan, Lowongan, Seleksi, Pelatihan & Kompensasi',
    subtitleEn: 'Planning, Recruitment, Training, Compensation & Relations',
  },
  {
    id: 'esg',
    number: '11',
    title: 'Etika, CSR & ESG',
    titleEn: 'Ethics, CSR & ESG',
    subtitle: 'Kode Etik, Dilema Etika, CSR & Indikator Keberlanjutan',
    subtitleEn: 'Code of Ethics, Dilemmas, CSR & ESG Indicators',
  },
];

export const LEGAL_ENTITY_MATRIX = [
  {
    entity: 'Perseorangan (UD / PO)',
    capital: 'Modal pribadi pemilik, relatif kecil dan fleksibel.',
    liability: 'Tidak terbatas (harta pribadi ikut menanggung utang usaha).',
    governance: 'Keputusan penuh di tangan satu pemilik; sangat cepat.',
    profitTax: 'Laba milik sendiri; PPh Orang Pribadi / PPh Final UMKM 0,5%.',
    suitability: 'Cocok untuk rintisan mikro sangat awal, namun berisiko saat ekspansi kredit.',
  },
  {
    entity: 'Firma (Fa)',
    capital: 'Gabungan modal beberapa sekutu aktif.',
    liability: 'Tanggung jawab renteng (tidak terbatas bagi semua sekutu).',
    governance: 'Dikelola bersama oleh para sekutu berdasarkan akta persekutuan.',
    profitTax: 'Dibagi sesuai porsi modal/perjanjian; pajak badan/sekutu.',
    suitability: 'Umum untuk jasa profesional (konsultan/hukum), kurang ideal untuk manufaktur padat aset.',
  },
  {
    entity: 'CV (Persekutuan Komanditer)',
    capital: 'Terdiri dari sekutu aktif (pengelola) & sekutu pasif (komanditer).',
    liability: 'Sekutu aktif tidak terbatas; sekutu pasif terbatas sebesar modal setor.',
    governance: 'Sekutu aktif menjalankan operasi; sekutu pasif mengawasi.',
    profitTax: 'Laba dibagi sesuai akta; PPh Badan (tarif UMKM 0,5% hingga omzet Rp 4,8 M).',
    suitability: 'Efisien di fase awal UMKM manufaktur dengan biaya pendirian terjangkau.',
  },
  {
    entity: 'PT (Perseroan Terbatas)',
    capital: 'Terbagi atas saham (termasuk skema PT Perorangan/UMKM atau PT Umum).',
    liability: 'Terbatas sebesar nilai saham yang disetor (harta pribadi terlindungi).',
    governance: 'RUPS, Direksi, dan Dewan Komisaris; akuntabilitas tinggi.',
    profitTax: 'Dividen & PPh Badan (berhak fasilitas PPh Final UMKM 0,5% pada tahun awal).',
    suitability: 'Paling kredibel untuk kontrak B2B, pembiayaan ESG, dan skalabilitas jangka panjang.',
  },
  {
    entity: 'BUMN / BUMD',
    capital: 'Mayoritas/seluruh modal dimiliki negara atau pemerintah daerah.',
    liability: 'Terbatas pada kekayaan negara/daerah yang dipisahkan.',
    governance: 'Diatur ketat oleh UU BUMN, kementerian/pemda, dan audit BPK.',
    profitTax: 'Menyetor dividen ke kas negara/daerah & membayar PPh Badan.',
    suitability: 'Fokus pada hajat hidup orang banyak dan infrastruktur publik, bukan UMKM swasta.',
  },
  {
    entity: 'Koperasi',
    capital: 'Simpanan pokok, simpanan wajib anggota, dan cadangan usaha.',
    liability: 'Terbatas sesuai ketentuan anggaran dasar koperasi.',
    governance: 'RAT (Rapat Anggota Tahunan), Pengurus, Pengawas (asas kekeluargaan).',
    profitTax: 'SHU (Sisa Hasil Usaha) dibagikan berdasarkan jasa/partisipasi anggota.',
    suitability: 'Baik untuk wadah kolektif pengrajin, namun proses pengambilan keputusan komersial lebih lambat.',
  },
];

const catalogCount = PRODUCTS.length;
const avgCatalogPrice =
  Math.round(
    PRODUCTS.reduce((sum, item) => sum + item.priceIdr, 0) / catalogCount / 1000
  ) * 1000;

export const MICRO_AGGREGATE_BENCHMARK = {
  productCount: catalogCount,
  avgBasePrice: avgCatalogPrice,
  minSimPrice: 110000,
  maxSimPrice: 320000,
  baseDemand: 2000,
  unitVariableCost: 118000,
  fixedCostMonthly: 33600000,
  demandElasticity: -1.25,
  supplyElasticity: 0.85,
};

export function getCompanyTtsText(menuId: CompanyMenuId, lang: Language): string {
  const item = COMPANY_MENUS.find((m) => m.id === menuId);
  if (!item) return '';
  if (lang === 'en') {
    return `Company Dossier Module ${item.number}: ${item.titleEn}. ${item.subtitleEn}. ERKAJA ReStep operates as an integrated sustainable Indonesian MSME fashion brand covering footwear, men's apparel, and women's tops and bottoms priced between 75 thousand and 350 thousand rupiah, integrating circular supply chains, disciplined micro and macroeconomic governance, and measurable ESG impact.`;
  }
  return `Modul Perusahaan ${item.number}: ${item.title}. ${item.subtitle}. ERKAJA ReStep adalah perusahaan fesyen berkelanjutan terintegrasi karya UMKM Indonesia yang mencakup lini alas kaki, pakaian pria, dan busana perempuan dengan harga terjangkau tujuh puluh lima ribu hingga tiga ratus lima puluh ribu rupiah, mengintegrasikan rantai pasok sirkular, analisis ekonomi mikro dan makro, manajemen SDM, serta tata kelola ESG.`;
}
