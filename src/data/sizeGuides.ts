import { Language, Product, ProductSize } from './content';

export interface SizeGuideRow {
  sizeValue: ProductSize;
  sizeLabel: string;
  cells: string[];
}

export interface ProductSizeGuide {
  fitTitle: string;
  fitSummary: string;
  columns: string[];
  rows: SizeGuideRow[];
  measureTips: string[];
}

const FOOTWEAR_MEN_ROWS: SizeGuideRow[] = [
  { sizeValue: 38, sizeLabel: 'EU 38', cells: ['24,0 cm', '9,2 cm', 'US 6 / UK 5'] },
  { sizeValue: 39, sizeLabel: 'EU 39', cells: ['24,7 cm', '9,4 cm', 'US 6.5 / UK 5.5'] },
  { sizeValue: 40, sizeLabel: 'EU 40', cells: ['25,3 cm', '9,6 cm', 'US 7.5 / UK 6.5'] },
  { sizeValue: 41, sizeLabel: 'EU 41', cells: ['26,0 cm', '9,8 cm', 'US 8 / UK 7'] },
  { sizeValue: 42, sizeLabel: 'EU 42', cells: ['26,7 cm', '10,0 cm', 'US 9 / UK 8'] },
  { sizeValue: 43, sizeLabel: 'EU 43', cells: ['27,3 cm', '10,2 cm', 'US 9.5 / UK 8.5'] },
  { sizeValue: 44, sizeLabel: 'EU 44', cells: ['28,0 cm', '10,4 cm', 'US 10.5 / UK 9.5'] },
];

const FOOTWEAR_MEN_ROWS_EN: SizeGuideRow[] = [
  { sizeValue: 38, sizeLabel: 'EU 38', cells: ['24.0 cm', '9.2 cm', 'US 6 / UK 5'] },
  { sizeValue: 39, sizeLabel: 'EU 39', cells: ['24.7 cm', '9.4 cm', 'US 6.5 / UK 5.5'] },
  { sizeValue: 40, sizeLabel: 'EU 40', cells: ['25.3 cm', '9.6 cm', 'US 7.5 / UK 6.5'] },
  { sizeValue: 41, sizeLabel: 'EU 41', cells: ['26.0 cm', '9.8 cm', 'US 8 / UK 7'] },
  { sizeValue: 42, sizeLabel: 'EU 42', cells: ['26.7 cm', '10.0 cm', 'US 9 / UK 8'] },
  { sizeValue: 43, sizeLabel: 'EU 43', cells: ['27.3 cm', '10.2 cm', 'US 9.5 / UK 8.5'] },
  { sizeValue: 44, sizeLabel: 'EU 44', cells: ['28.0 cm', '10.4 cm', 'US 10.5 / UK 9.5'] },
];

const FOOTWEAR_WOMEN_ROWS_ID: SizeGuideRow[] = [
  { sizeValue: 36, sizeLabel: 'EU 36', cells: ['22,8 cm', '8,4 cm', 'US 5.5'] },
  { sizeValue: 37, sizeLabel: 'EU 37', cells: ['23,4 cm', '8,6 cm', 'US 6.5'] },
  { sizeValue: 38, sizeLabel: 'EU 38', cells: ['24,0 cm', '8,8 cm', 'US 7.5'] },
  { sizeValue: 39, sizeLabel: 'EU 39', cells: ['24,7 cm', '9,0 cm', 'US 8'] },
  { sizeValue: 40, sizeLabel: 'EU 40', cells: ['25,3 cm', '9,2 cm', 'US 9'] },
  { sizeValue: 41, sizeLabel: 'EU 41', cells: ['26,0 cm', '9,4 cm', 'US 9.5'] },
];

const FOOTWEAR_WOMEN_ROWS_EN: SizeGuideRow[] = [
  { sizeValue: 36, sizeLabel: 'EU 36', cells: ['22.8 cm', '8.4 cm', 'US 5.5'] },
  { sizeValue: 37, sizeLabel: 'EU 37', cells: ['23.4 cm', '8.6 cm', 'US 6.5'] },
  { sizeValue: 38, sizeLabel: 'EU 38', cells: ['24.0 cm', '8.8 cm', 'US 7.5'] },
  { sizeValue: 39, sizeLabel: 'EU 39', cells: ['24.7 cm', '9.0 cm', 'US 8'] },
  { sizeValue: 40, sizeLabel: 'EU 40', cells: ['25.3 cm', '9.2 cm', 'US 9'] },
  { sizeValue: 41, sizeLabel: 'EU 41', cells: ['26.0 cm', '9.4 cm', 'US 9.5'] },
];

export function getSizeGuideForProduct(product: Product, lang: Language): ProductSizeGuide {
  const isId = lang === 'id';

  // 1. FOOTWEAR
  if (product.department === 'footwear') {
    const isWomensShoes = product.category === 'Sepatu Wanita';
    const isOpenShoe = product.category === 'Sendal' || product.category === 'Slides';

    if (isWomensShoes) {
      return {
        fitTitle: isId ? 'Standar Alas Kaki Wanita (EU 36–41)' : "Women's Footwear Chart (EU 36–41)",
        fitSummary: isId
          ? 'Potongan ujung kaki ergonomis standar Indonesia · Untuk kaki lebar, pertimbangkan naik 1 ukuran.'
          : 'True-to-size Indonesian women’s ergonomic fit · Size up 1 EU size for wider feet.',
        columns: isId
          ? ['Ukuran', 'Panjang Insole', 'Lebar Kaki', 'Setara US']
          : ['Size', 'Insole Length', 'Foot Width', 'US Equiv.'],
        rows: isId ? FOOTWEAR_WOMEN_ROWS_ID : FOOTWEAR_WOMEN_ROWS_EN,
        measureTips: isId
          ? [
              'Berdirilah di atas selembar kertas dengan tumit menempel dinding, lalu tandai ujung jari kaki terpanjang.',
              'Ukur panjang dari tumit hingga tanda garis ujung jari dalam sentimeter.',
              'Jika berada di antara dua ukuran atau punggung kaki tinggi, pilih ukuran yang lebih besar.',
            ]
          : [
              'Stand flat on paper with your heel lightly touching a wall and mark your longest toe.',
              'Measure the distance from heel edge to the toe mark in centimeters.',
              'If between sizes or wearing thick socks, choose one EU size larger.',
            ],
      };
    }

    return {
      fitTitle: isId ? 'Standar Alas Kaki Sirkular (EU 38–44)' : 'Circular Footwear Chart (EU 38–44)',
      fitSummary: isOpenShoe
        ? isId
          ? 'True-to-size dengan tali/alas berkontur · Nyaman mengikuti telapak kaki normal hingga sedikit lebar.'
          : 'True-to-size contoured footbed · Accommodates normal to slightly wide feet comfortably.'
        : isId
          ? 'True-to-size untuk kaki reguler · Naik 1 ukuran jika memakai kaus kaki tebal atau tipe kaki lebar.'
          : 'True-to-size regular fit · Size up 1 EU size if you have wide feet or prefer thick socks.',
      columns: isId
        ? ['Ukuran', 'Panjang Kaki', 'Lebar Kaki', 'Setara US / UK']
        : ['Size', 'Foot Length', 'Foot Width', 'US / UK Equiv.'],
      rows: isId ? FOOTWEAR_MEN_ROWS : FOOTWEAR_MEN_ROWS_EN,
      measureTips: isId
        ? [
            'Lakukan pengukuran di sore hari saat ukuran kaki berada pada kondisi optimal.',
            'Tambahkan ruang gerak 0,5 cm untuk sepatu tertutup (Sepatu & Slip on) agar jari leluasa.',
            'Pastikan kedua kaki diukur dan gunakan ukuran kaki yang sedikit lebih panjang.',
          ]
        : [
            'Measure feet in the late afternoon when your feet are naturally slightly expanded.',
            'Allow 0.5 cm of toe room for closed sneakers and slip-ons.',
            'Measure both feet and select your size based on the longer foot.',
          ],
    };
  }

  // 2. MEN'S PANTS & SHORTPANTS
  if (
    product.department === 'apparel' &&
    (product.category === 'Shortpants' ||
      product.category === 'Chino' ||
      product.category === 'Cargo' ||
      product.category === 'Loose Pants Pria' ||
      product.category === 'Jeans' ||
      product.category === 'Jogger')
  ) {
    const pantSpecs: Record<
      string,
      {
        titleId: string;
        titleEn: string;
        summaryId: string;
        summaryEn: string;
        rows: SizeGuideRow[];
      }
    > = {
      'apparel-shortpants-men': {
        titleId: 'Celana Pendek Chino Pria (S–XXXL)',
        titleEn: "Men's Chino Shortpants (S–XXXL)",
        summaryId: 'Potongan lurus di atas lutut · Toleransi jahit ±1–2 cm.',
        summaryEn: 'Clean straight-leg above-knee cut · ±1–2 cm tailoring tolerance.',
        rows: [
          { sizeValue: 'S', sizeLabel: 'S', cells: ['72–76 cm', '96 cm', '44 cm', '28–29'] },
          { sizeValue: 'M', sizeLabel: 'M', cells: ['77–81 cm', '100 cm', '45 cm', '30–31'] },
          { sizeValue: 'L', sizeLabel: 'L', cells: ['82–86 cm', '104 cm', '46 cm', '32–33'] },
          { sizeValue: 'XL', sizeLabel: 'XL', cells: ['87–91 cm', '108 cm', '47 cm', '34–35'] },
          { sizeValue: 'XXL', sizeLabel: 'XXL', cells: ['92–97 cm', '112 cm', '48 cm', '36–37'] },
          { sizeValue: 'XXXL', sizeLabel: 'XXXL', cells: ['98–103 cm', '116 cm', '49 cm', '38–39'] },
        ],
      },
      'apparel-chino-ankle': {
        titleId: 'Celana Chino Ankle Lipit Pria (S–XXXL)',
        titleEn: "Men's Pleated Ankle Chino (S–XXXL)",
        summaryId: 'Potongan tapered semata kaki (cropped ankle) dengan lipit depan · Toleransi ±1–2 cm.',
        summaryEn: 'Tapered cropped ankle length with front pleat · ±1–2 cm tolerance.',
        rows: [
          { sizeValue: 'S', sizeLabel: 'S', cells: ['74–77 cm', '97 cm', '89 cm', '28–29'] },
          { sizeValue: 'M', sizeLabel: 'M', cells: ['78–82 cm', '101 cm', '90 cm', '30–31'] },
          { sizeValue: 'L', sizeLabel: 'L', cells: ['83–87 cm', '105 cm', '91 cm', '32–33'] },
          { sizeValue: 'XL', sizeLabel: 'XL', cells: ['88–92 cm', '109 cm', '92 cm', '34–35'] },
          { sizeValue: 'XXL', sizeLabel: 'XXL', cells: ['93–97 cm', '113 cm', '93 cm', '36–37'] },
          { sizeValue: 'XXXL', sizeLabel: 'XXXL', cells: ['98–103 cm', '117 cm', '94 cm', '38–39'] },
        ],
      },
      'apparel-cargo-utility': {
        titleId: 'Celana Cargo 6-Saku Pria (S–XXXL)',
        titleEn: "Men's Ripstop Cargo Pants (S–XXXL)",
        summaryId: 'Potongan lurus rileks dengan ruang paha ekstra untuk gerak lapangan · Toleransi ±1–2 cm.',
        summaryEn: 'Relaxed straight fit with roomy thigh gussets · ±1–2 cm tolerance.',
        rows: [
          { sizeValue: 'S', sizeLabel: 'S', cells: ['74–78 cm', '100 cm', '99 cm', '28–29'] },
          { sizeValue: 'M', sizeLabel: 'M', cells: ['79–83 cm', '104 cm', '100 cm', '30–31'] },
          { sizeValue: 'L', sizeLabel: 'L', cells: ['84–88 cm', '108 cm', '101 cm', '32–33'] },
          { sizeValue: 'XL', sizeLabel: 'XL', cells: ['89–93 cm', '112 cm', '102 cm', '34–35'] },
          { sizeValue: 'XXL', sizeLabel: 'XXL', cells: ['94–98 cm', '116 cm', '103 cm', '36–37'] },
          { sizeValue: 'XXXL', sizeLabel: 'XXXL', cells: ['99–104 cm', '120 cm', '104 cm', '38–39'] },
        ],
      },
      'apparel-loose-pants': {
        titleId: 'Loose Pants Linen-rPET Pria (S–XXXL)',
        titleEn: "Men's Wide-Leg Loose Pants (S–XXXL)",
        summaryId: 'Potongan wide-leg lebar dan lega dari pinggul hingga ujung kaki · Toleransi ±1–2 cm.',
        summaryEn: 'Generous wide-leg silhouette from hip to hem · ±1–2 cm tolerance.',
        rows: [
          { sizeValue: 'S', sizeLabel: 'S', cells: ['74–78 cm', '102 cm', '100 cm', '28–29'] },
          { sizeValue: 'M', sizeLabel: 'M', cells: ['79–83 cm', '106 cm', '101 cm', '30–31'] },
          { sizeValue: 'L', sizeLabel: 'L', cells: ['84–88 cm', '110 cm', '102 cm', '32–33'] },
          { sizeValue: 'XL', sizeLabel: 'XL', cells: ['89–93 cm', '114 cm', '103 cm', '34–35'] },
          { sizeValue: 'XXL', sizeLabel: 'XXL', cells: ['94–98 cm', '118 cm', '104 cm', '36–37'] },
          { sizeValue: 'XXXL', sizeLabel: 'XXXL', cells: ['99–104 cm', '122 cm', '105 cm', '38–39'] },
        ],
      },
      'apparel-jogger-fleece': {
        titleId: 'Celana Jogger Fleece Pria (S–XXXL)',
        titleEn: "Men's Organic Fleece Jogger (S–XXXL)",
        summaryId: 'Pinggang karet elastis bertali serut + rib pergelangan kaki · Fleksibel ±4 cm.',
        summaryEn: 'Stretch drawstring waistband + ribbed ankle cuffs · ±4 cm waist flex.',
        rows: [
          { sizeValue: 'S', sizeLabel: 'S', cells: ['70–78 cm', '98 cm', '96 cm', '28–29'] },
          { sizeValue: 'M', sizeLabel: 'M', cells: ['76–84 cm', '102 cm', '97 cm', '30–31'] },
          { sizeValue: 'L', sizeLabel: 'L', cells: ['82–90 cm', '106 cm', '98 cm', '32–33'] },
          { sizeValue: 'XL', sizeLabel: 'XL', cells: ['88–96 cm', '110 cm', '99 cm', '34–35'] },
          { sizeValue: 'XXL', sizeLabel: 'XXL', cells: ['92–100 cm', '114 cm', '100 cm', '36–37'] },
          { sizeValue: 'XXXL', sizeLabel: 'XXXL', cells: ['96–106 cm', '118 cm', '101 cm', '38–39'] },
        ],
      },
    };

    const defaultTrousers = {
      titleId:
        product.category === 'Jeans'
          ? 'Celana Jeans Straight Eco-Denim Pria (S–XXXL)'
          : 'Celana Chino Slim-Straight Pria (S–XXXL)',
      titleEn:
        product.category === 'Jeans'
          ? "Men's Straight Eco-Denim Jeans (S–XXXL)"
          : "Men's Slim-Straight Chino (S–XXXL)",
      summaryId: 'Potongan lurus reguler / slim-straight standar Asia · Toleransi jahit ±1–2 cm.',
      summaryEn: 'Standard slim-straight cut · ±1–2 cm tailoring tolerance.',
      rows: [
        { sizeValue: 'S', sizeLabel: 'S', cells: ['74–77 cm', '96 cm', '98 cm', '28–29'] },
        { sizeValue: 'M', sizeLabel: 'M', cells: ['78–82 cm', '100 cm', '99 cm', '30–31'] },
        { sizeValue: 'L', sizeLabel: 'L', cells: ['83–87 cm', '104 cm', '100 cm', '32–33'] },
        { sizeValue: 'XL', sizeLabel: 'XL', cells: ['88–92 cm', '108 cm', '101 cm', '34–35'] },
        { sizeValue: 'XXL', sizeLabel: 'XXL', cells: ['93–97 cm', '112 cm', '102 cm', '36–37'] },
        { sizeValue: 'XXXL', sizeLabel: 'XXXL', cells: ['98–103 cm', '116 cm', '103 cm', '38–39'] },
      ],
    };

    const spec = pantSpecs[product.id] ?? defaultTrousers;

    return {
      fitTitle: isId ? spec.titleId : spec.titleEn,
      fitSummary: isId ? spec.summaryId : spec.summaryEn,
      columns: isId
        ? ['Ukuran', 'Pinggang', 'Pinggul', 'Panjang', 'Inci']
        : ['Size', 'Waist', 'Hip', 'Length', 'Jeans In.'],
      rows: spec.rows,
      measureTips: isId
        ? [
            'Lingkar Pinggang diukur melingkar pada posisi ban pinggang celana biasa Anda.',
            'Lingkar Pinggul diukur pada bagian pinggul terlebar sekitar 18 cm di bawah garis pinggang.',
            'Panjang Celana (Outseam) diukur dari bagian atas ban pinggang hingga ujung bawah kaki.',
          ]
        : [
            'Measure Waist circumferentially along your natural belt line.',
            'Measure Hip around the fullest part of your hips roughly 18 cm below the waist.',
            'Measure Length (outseam) straight from the top of the waistband down to the hem.',
          ],
    };
  }

  // 3. MEN'S TOPS (Kemeja, Baju Berkerah, T-Shirt, Cardigan, Hoodie, Sweater)
  if (product.department === 'apparel') {
    const isBoxy = product.id === 'apparel-tshirt-boxy';
    const isOuterwear =
      product.category === 'Cardigan' ||
      product.category === 'Hoodie' ||
      product.category === 'Sweater';

    const rows: SizeGuideRow[] = isBoxy
      ? [
          { sizeValue: 'S', sizeLabel: 'S', cells: ['54 cm', '68 cm', '49 cm'] },
          { sizeValue: 'M', sizeLabel: 'M', cells: ['57 cm', '70 cm', '51 cm'] },
          { sizeValue: 'L', sizeLabel: 'L', cells: ['60 cm', '72 cm', '53 cm'] },
          { sizeValue: 'XL', sizeLabel: 'XL', cells: ['63 cm', '74 cm', '55 cm'] },
          { sizeValue: 'XXL', sizeLabel: 'XXL', cells: ['66 cm', '76 cm', '57 cm'] },
          { sizeValue: 'XXXL', sizeLabel: 'XXXL', cells: ['69 cm', '78 cm', '59 cm'] },
        ]
      : isOuterwear
        ? [
            { sizeValue: 'S', sizeLabel: 'S', cells: ['53 cm', '67 cm', '46 cm'] },
            { sizeValue: 'M', sizeLabel: 'M', cells: ['56 cm', '69 cm', '48 cm'] },
            { sizeValue: 'L', sizeLabel: 'L', cells: ['59 cm', '71 cm', '50 cm'] },
            { sizeValue: 'XL', sizeLabel: 'XL', cells: ['62 cm', '73 cm', '52 cm'] },
            { sizeValue: 'XXL', sizeLabel: 'XXL', cells: ['65 cm', '75 cm', '54 cm'] },
            { sizeValue: 'XXXL', sizeLabel: 'XXXL', cells: ['68 cm', '77 cm', '56 cm'] },
          ]
        : [
            { sizeValue: 'S', sizeLabel: 'S', cells: ['50 cm', '70 cm', '44 cm'] },
            { sizeValue: 'M', sizeLabel: 'M', cells: ['53 cm', '72 cm', '46 cm'] },
            { sizeValue: 'L', sizeLabel: 'L', cells: ['56 cm', '74 cm', '48 cm'] },
            { sizeValue: 'XL', sizeLabel: 'XL', cells: ['59 cm', '76 cm', '50 cm'] },
            { sizeValue: 'XXL', sizeLabel: 'XXL', cells: ['62 cm', '78 cm', '52 cm'] },
            { sizeValue: 'XXXL', sizeLabel: 'XXXL', cells: ['65 cm', '80 cm', '54 cm'] },
          ];

    return {
      fitTitle: isBoxy
        ? isId
          ? 'Potongan Boxy Drop-Shoulder Pria (S–XXXL)'
          : "Men's Boxy Drop-Shoulder Cut (S–XXXL)"
        : isOuterwear
          ? isId
            ? 'Rajut & Luaran Pria Layering Fit (S–XXXL)'
            : "Men's Layering Knit & Fleece Fit (S–XXXL)"
          : isId
            ? 'Potongan Reguler Atasan Pria (S–XXXL)'
            : "Men's Regular Tailored Fit (S–XXXL)",
      fitSummary: isBoxy
        ? isId
          ? 'Bahu turun lebih lebar dengan panjang sedikit crop-reguler · Lingkar dada = 2 × Lebar Dada.'
          : 'Relaxed drop-shoulder silhouette · Chest circumference = 2 × Chest Width.'
        : isId
          ? 'Nyaman dipakai harian (tidak terlalu ketat) · Lingkar dada = 2 × Lebar Dada · Toleransi ±1–2 cm.'
          : 'Comfortable everyday cut · Chest circumference = 2 × Chest Width · ±1–2 cm tolerance.',
      columns: isId
        ? ['Ukuran', 'Lebar Dada', 'Panjang Baju', 'Lebar Bahu']
        : ['Size', 'Chest Width', 'Body Length', 'Shoulder'],
      rows,
      measureTips: isId
        ? [
            'Lebar Dada diukur mendatar dari ketiak kiri ke ketiak kanan (kalikan 2 untuk lingkar dada penuh).',
            'Panjang Baju diukur tegak dari titik jahitan bahu tertinggi dekat leher sampai keliman bawah.',
            'Bandingkan dengan kemeja atau kaos favorit Anda yang diletakkan rata di meja.',
          ]
        : [
            'Chest Width is measured flat armpit-to-armpit (multiply by 2 for full chest circumference).',
            'Body Length is measured vertically from the highest shoulder point down to the bottom hem.',
            'Compare numbers against a well-fitting shirt laid flat on a table.',
          ],
    };
  }

  // 4. WOMEN'S TOPS (womens-apparel — XS–XXL)
  if (product.department === 'womens-apparel') {
    const isBodyShirt = product.category === 'Slim Fit Body Shirt';
    const isTankCrop = product.category === 'Tanktop Croptop';
    const isTeeCrop = product.category === 'T-Shirt Croptop';
    const isCardigan = product.category === 'Cardigan Perempuan';

    let fitTitle = isId ? 'Tanktop Reguler Perempuan (XS–XXL)' : "Women's Regular Tanktop (XS–XXL)";
    let fitSummary = isId
      ? 'Rajut elastis pas badan namun tetap adem · Melar nyaman ±4–6 cm.'
      : 'Breathable stretch rib knit · Comfortably stretches ±4–6 cm.';
    let columns = isId
      ? ['Ukuran', 'Lingkar Dada', 'Lingkar Pinggang', 'Panjang Baju']
      : ['Size', 'Bust', 'Waist', 'Length'];
    let rows: SizeGuideRow[] = [
      { sizeValue: 'XS', sizeLabel: 'XS', cells: ['76–82 cm', '62–66 cm', '50 cm'] },
      { sizeValue: 'S', sizeLabel: 'S', cells: ['82–86 cm', '66–70 cm', '51 cm'] },
      { sizeValue: 'M', sizeLabel: 'M', cells: ['86–90 cm', '70–74 cm', '52 cm'] },
      { sizeValue: 'L', sizeLabel: 'L', cells: ['90–96 cm', '74–80 cm', '53 cm'] },
      { sizeValue: 'XL', sizeLabel: 'XL', cells: ['96–102 cm', '80–86 cm', '54 cm'] },
      { sizeValue: 'XXL', sizeLabel: 'XXL', cells: ['102–108 cm', '86–92 cm', '56 cm'] },
    ];

    if (isBodyShirt) {
      const isLongSleeve = product.id === 'womens-slim-bodyshirt';
      fitTitle = isLongSleeve
        ? isId
          ? 'Slim Fit Body Shirt Lengan Panjang (XS–XXL)'
          : 'Long-Sleeve Slim Fit Body Shirt (XS–XXL)'
        : isId
          ? 'Slim Fit Body Shirt Lengan Pendek (XS–XXL)'
          : 'Short-Sleeve Slim Fit Body Shirt (XS–XXL)';
      fitSummary = isId
        ? 'Potongan slim fit pas di garis pinggang (tidak terlalu panjang) dengan rajut rib elastis.'
        : 'Slim fitted cut finishing neatly at the natural waist (never overly long) in stretch rib knit.';
      columns = isId
        ? ['Ukuran', 'Lingkar Dada', 'Pinggang', 'Panjang Baju']
        : ['Size', 'Bust', 'Waist', 'Body Length'];
      rows = isLongSleeve
        ? [
            { sizeValue: 'XS', sizeLabel: 'XS', cells: ['76–82 cm', '62–66 cm', '49 cm'] },
            { sizeValue: 'S', sizeLabel: 'S', cells: ['82–86 cm', '66–70 cm', '50 cm'] },
            { sizeValue: 'M', sizeLabel: 'M', cells: ['86–90 cm', '70–74 cm', '51 cm'] },
            { sizeValue: 'L', sizeLabel: 'L', cells: ['90–96 cm', '74–80 cm', '52 cm'] },
            { sizeValue: 'XL', sizeLabel: 'XL', cells: ['96–102 cm', '80–86 cm', '53 cm'] },
            { sizeValue: 'XXL', sizeLabel: 'XXL', cells: ['102–108 cm', '86–92 cm', '54 cm'] },
          ]
        : [
            { sizeValue: 'XS', sizeLabel: 'XS', cells: ['76–82 cm', '62–66 cm', '47 cm'] },
            { sizeValue: 'S', sizeLabel: 'S', cells: ['82–86 cm', '66–70 cm', '48 cm'] },
            { sizeValue: 'M', sizeLabel: 'M', cells: ['86–90 cm', '70–74 cm', '49 cm'] },
            { sizeValue: 'L', sizeLabel: 'L', cells: ['90–96 cm', '74–80 cm', '50 cm'] },
            { sizeValue: 'XL', sizeLabel: 'XL', cells: ['96–102 cm', '80–86 cm', '51 cm'] },
            { sizeValue: 'XXL', sizeLabel: 'XXL', cells: ['102–108 cm', '86–92 cm', '52 cm'] },
          ];
    } else if (isTankCrop) {
      fitTitle = isId ? 'Tanktop Croptop Perempuan (XS–XXL)' : "Women's Crop Tanktop (XS–XXL)";
      fitSummary = isId
        ? 'Potongan crop rapi di atas pinggul dengan rajut rib padat antilorot.'
        : 'Contoured waist-cropped tank in structured stretch recycled rib knit.';
      rows = [
        { sizeValue: 'XS', sizeLabel: 'XS', cells: ['76–82 cm', '62–66 cm', '39 cm'] },
        { sizeValue: 'S', sizeLabel: 'S', cells: ['82–86 cm', '66–70 cm', '40 cm'] },
        { sizeValue: 'M', sizeLabel: 'M', cells: ['86–90 cm', '70–74 cm', '41 cm'] },
        { sizeValue: 'L', sizeLabel: 'L', cells: ['90–96 cm', '74–80 cm', '42 cm'] },
        { sizeValue: 'XL', sizeLabel: 'XL', cells: ['96–102 cm', '80–86 cm', '43 cm'] },
        { sizeValue: 'XXL', sizeLabel: 'XXL', cells: ['102–108 cm', '86–92 cm', '45 cm'] },
      ];
    } else if (isTeeCrop) {
      fitTitle = isId ? 'T-Shirt Croptop Rayon Boxy (XS–XXL)' : "Women's Boxy Rayon Crop Tee (XS–XXL)";
      fitSummary = isId
        ? 'Potongan boxy santai berbahan rayon adem yang jatuh ringan di atas garis pinggang.'
        : 'Relaxed boxy crop cut in cool silky eco-rayon falling just above the waist.';
      rows = [
        { sizeValue: 'XS', sizeLabel: 'XS', cells: ['88 cm', '84 cm', '42 cm'] },
        { sizeValue: 'S', sizeLabel: 'S', cells: ['92 cm', '88 cm', '43 cm'] },
        { sizeValue: 'M', sizeLabel: 'M', cells: ['96 cm', '92 cm', '44 cm'] },
        { sizeValue: 'L', sizeLabel: 'L', cells: ['102 cm', '98 cm', '45 cm'] },
        { sizeValue: 'XL', sizeLabel: 'XL', cells: ['108 cm', '104 cm', '47 cm'] },
        { sizeValue: 'XXL', sizeLabel: 'XXL', cells: ['114 cm', '110 cm', '48 cm'] },
      ];
    } else if (isCardigan) {
      fitTitle = isId ? 'Cardigan Perempuan Fine-Knit (XS–XXL)' : "Women's Fine-Knit Cardigan (XS–XXL)";
      fitSummary = isId
        ? 'Rajut halus fleksibel dengan potongan pinggang rapi sebagai luaran.'
        : 'Soft fine-knit V-neck cut shaped cleanly for layering over fitted tops.';
      columns = isId
        ? ['Ukuran', 'Lingkar Dada', 'Panjang Baju', 'Panjang Lengan']
        : ['Size', 'Bust', 'Body Length', 'Sleeve'];
      rows = [
        { sizeValue: 'XS', sizeLabel: 'XS', cells: ['84–88 cm', '47 cm', '54 cm'] },
        { sizeValue: 'S', sizeLabel: 'S', cells: ['88–92 cm', '48 cm', '55 cm'] },
        { sizeValue: 'M', sizeLabel: 'M', cells: ['92–96 cm', '49 cm', '56 cm'] },
        { sizeValue: 'L', sizeLabel: 'L', cells: ['98–102 cm', '51 cm', '57 cm'] },
        { sizeValue: 'XL', sizeLabel: 'XL', cells: ['104–108 cm', '52 cm', '58 cm'] },
        { sizeValue: 'XXL', sizeLabel: 'XXL', cells: ['110–114 cm', '53 cm', '59 cm'] },
      ];
    }

    return {
      fitTitle,
      fitSummary,
      columns,
      rows,
      measureTips: isId
        ? [
            'Lingkar Dada diukur melingkar tepat di bagian dada paling penuh.',
            'Lingkar Pinggang diukur pada bagian terkecil pinggang di atas pusar.',
            'Untuk gaya yang lebih longgar pada model slim fit, disarankan memilih 1 ukuran lebih besar.',
          ]
        : [
            'Measure Bust horizontally around the fullest part of your chest.',
            'Measure Waist at the narrowest natural crease above your navel.',
            'If you prefer a slightly looser drape on slim-fit cuts, size up one level.',
          ],
    };
  }

  // 5. WOMEN'S BOTTOMS (Hotpants, Rok Pendek, Loose Pants, Rok Panjang — XS–XXL)
  const isLoungeHotpants = product.id === 'womens-bottom-hotpants-lounge';
  const isTwillHotpants = product.id === 'womens-bottom-hotpants';
  const isMiniSkirt = product.category === 'Rok Pendek';
  const isMaxiSkirt = product.category === 'Rok Panjang';

  if (isTwillHotpants || isLoungeHotpants) {
    return {
      fitTitle: isLoungeHotpants
        ? isId
          ? 'ERKAJA Hotpants Rumahan Katun-Rayon (XS–XXL)'
          : 'ERKAJA Cozy Home Lounge Hotpants (XS–XXL)'
        : isId
          ? 'ERKAJA Hotpants Twill Ultra-Pendek (XS–XXL)'
          : 'ERKAJA Ultra-Short Eco-Twill Hotpants (XS–XXL)',
      fitSummary: isLoungeHotpants
        ? isId
          ? 'Pinggang karet elastis + tali serut dengan potongan pendek melengkung nyaman di rumah.'
          : 'Elastic drawstring waistband with ultra-short curved dolphin hem for home comfort.'
        : isId
          ? 'Potongan high-waist ultra-pendek pas di pangkal paha · Toleransi jahit ±1 cm.'
          : 'High-rise ultra-short upper-thigh fit · ±1 cm tailoring tolerance.',
      columns: isId
        ? ['Ukuran', 'Pinggang', 'Pinggul', 'Panjang', 'Setara']
        : ['Size', 'Waist', 'Hip', 'Length', 'Jeans Eq.'],
      rows: isLoungeHotpants
        ? [
            { sizeValue: 'XS', sizeLabel: 'XS', cells: ['60–70 cm', '88 cm', '27 cm', '25–26'] },
            { sizeValue: 'S', sizeLabel: 'S', cells: ['64–74 cm', '92 cm', '28 cm', '27'] },
            { sizeValue: 'M', sizeLabel: 'M', cells: ['68–78 cm', '96 cm', '29 cm', '28–29'] },
            { sizeValue: 'L', sizeLabel: 'L', cells: ['73–83 cm', '102 cm', '30 cm', '30–31'] },
            { sizeValue: 'XL', sizeLabel: 'XL', cells: ['79–90 cm', '108 cm', '31 cm', '32–33'] },
            { sizeValue: 'XXL', sizeLabel: 'XXL', cells: ['85–96 cm', '114 cm', '32 cm', '34–35'] },
          ]
        : [
            { sizeValue: 'XS', sizeLabel: 'XS', cells: ['62–65 cm', '86 cm', '26 cm', '25–26'] },
            { sizeValue: 'S', sizeLabel: 'S', cells: ['66–69 cm', '90 cm', '27 cm', '27'] },
            { sizeValue: 'M', sizeLabel: 'M', cells: ['70–74 cm', '94 cm', '28 cm', '28–29'] },
            { sizeValue: 'L', sizeLabel: 'L', cells: ['75–80 cm', '100 cm', '29 cm', '30–31'] },
            { sizeValue: 'XL', sizeLabel: 'XL', cells: ['81–87 cm', '106 cm', '30 cm', '32–33'] },
            { sizeValue: 'XXL', sizeLabel: 'XXL', cells: ['88–94 cm', '112 cm', '31 cm', '34–35'] },
          ],
      measureTips: isId
        ? [
            'Lingkar Pinggang diukur pada posisi high-waist (sekitar 2–3 cm di atas pusar).',
            'Panjang Celana diukur dari ban pinggang atas hingga ujung celana sisi luar.',
            'Untuk potongan yang tidak ketat di pinggul, pilih ukuran sesuai angka pinggul terbesar.',
          ]
        : [
            'Measure Waist at your high-rise position roughly 2–3 cm above the navel.',
            'Measure Length along the outer side seam from waistband top to hem.',
            'If between sizes on structured twill, select according to your hip measurement.',
          ],
    };
  }

  if (isMiniSkirt || isMaxiSkirt) {
    return {
      fitTitle: isMiniSkirt
        ? isId
          ? 'ERKAJA Rok Pendek A-Line Perempuan (XS–XXL)'
          : "ERKAJA Women's A-Line Mini Skirt (XS–XXL)"
        : isId
          ? 'ERKAJA Rok Panjang Flare Rayon-rPET (XS–XXL)'
          : "ERKAJA Women's Flowing Maxi Skirt (XS–XXL)",
      fitSummary: isMiniSkirt
        ? isId
          ? 'Siluet A-line di atas lutut dengan ban pinggang tinggi rapi · Toleransi ±1–2 cm.'
          : 'Structured above-knee A-line silhouette with high waistband · ±1–2 cm tolerance.'
        : isId
          ? 'Rok panjang semata kaki dengan potongan flare lega di bagian pinggul.'
          : 'Ankle-length flowing flare silhouette with generous hip ease.',
      columns: isId
        ? ['Ukuran', 'Pinggang', 'Pinggul', 'Panjang Rok', 'Setara']
        : ['Size', 'Waist', 'Hip', 'Skirt Length', 'Jeans Eq.'],
      rows: isMiniSkirt
        ? [
            { sizeValue: 'XS', sizeLabel: 'XS', cells: ['62–65 cm', '86 cm', '38 cm', '25–26'] },
            { sizeValue: 'S', sizeLabel: 'S', cells: ['66–69 cm', '90 cm', '39 cm', '27'] },
            { sizeValue: 'M', sizeLabel: 'M', cells: ['70–74 cm', '94 cm', '40 cm', '28–29'] },
            { sizeValue: 'L', sizeLabel: 'L', cells: ['75–80 cm', '100 cm', '41 cm', '30–31'] },
            { sizeValue: 'XL', sizeLabel: 'XL', cells: ['81–87 cm', '106 cm', '42 cm', '32–33'] },
            { sizeValue: 'XXL', sizeLabel: 'XXL', cells: ['88–94 cm', '112 cm', '43 cm', '34–35'] },
          ]
        : [
            { sizeValue: 'XS', sizeLabel: 'XS', cells: ['62–66 cm', isId ? 'Flare Bebas' : 'Free Flare', '88 cm', '25–26'] },
            { sizeValue: 'S', sizeLabel: 'S', cells: ['66–70 cm', isId ? 'Flare Bebas' : 'Free Flare', '89 cm', '27'] },
            { sizeValue: 'M', sizeLabel: 'M', cells: ['70–75 cm', isId ? 'Flare Bebas' : 'Free Flare', '90 cm', '28–29'] },
            { sizeValue: 'L', sizeLabel: 'L', cells: ['76–81 cm', isId ? 'Flare Bebas' : 'Free Flare', '91 cm', '30–31'] },
            { sizeValue: 'XL', sizeLabel: 'XL', cells: ['82–88 cm', isId ? 'Flare Bebas' : 'Free Flare', '92 cm', '32–33'] },
            { sizeValue: 'XXL', sizeLabel: 'XXL', cells: ['89–95 cm', isId ? 'Flare Bebas' : 'Free Flare', '93 cm', '34–35'] },
          ],
      measureTips: isId
        ? [
            'Lingkar Pinggang menjadi patokan utama agar ban rok nyaman dan tidak turun.',
            'Panjang Rok diukur lurus dari bagian atas pinggang ke ujung keliman bawah.',
          ]
        : [
            'Waist circumference is the primary fit reference for high-waisted skirts.',
            'Skirt length is measured vertically from top of waistband to bottom hem.',
          ],
    };
  }

  // Women's Loose Pants
  return {
    fitTitle: isId ? 'ERKAJA Loose Pants Lipit Lebar Perempuan (XS–XXL)' : "ERKAJA Women's Wide-Leg Loose Pants (XS–XXL)",
    fitSummary: isId
      ? 'Potongan high-waist lebar dengan lipit depan agar siluet kaki tampak jenjang.'
      : 'High-waisted pleated wide-leg cut designed for an elongated silhouette.',
    columns: isId
      ? ['Ukuran', 'Pinggang', 'Pinggul', 'Panjang', 'Setara']
      : ['Size', 'Waist', 'Hip', 'Length', 'Jeans Eq.'],
    rows: [
      { sizeValue: 'XS', sizeLabel: 'XS', cells: ['62–66 cm', '92 cm', '98 cm', '25–26'] },
      { sizeValue: 'S', sizeLabel: 'S', cells: ['66–70 cm', '96 cm', '99 cm', '27'] },
      { sizeValue: 'M', sizeLabel: 'M', cells: ['70–74 cm', '100 cm', '100 cm', '28–29'] },
      { sizeValue: 'L', sizeLabel: 'L', cells: ['75–80 cm', '106 cm', '101 cm', '30–31'] },
      { sizeValue: 'XL', sizeLabel: 'XL', cells: ['81–87 cm', '112 cm', '102 cm', '32–33'] },
      { sizeValue: 'XXL', sizeLabel: 'XXL', cells: ['88–94 cm', '118 cm', '103 cm', '34–35'] },
    ],
    measureTips: isId
      ? [
          'Potongan high-waist jatuh tepat di garis pinggang atas pusar.',
          'Jika tinggi badan > 168 cm atau suka menyentuh tumit sepatu, pertimbangkan ukuran M–XXL.',
        ]
      : [
          'High-rise waistband sits cleanly above the navel.',
          'Wide-leg cut offers generous ease through the hips and thighs.',
        ],
  };
}
