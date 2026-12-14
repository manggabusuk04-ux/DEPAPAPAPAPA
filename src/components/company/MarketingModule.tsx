import { formatIdr, PRODUCTS } from '../../data/content';

export function MarketingModule() {
  return (
    <div className="space-y-8">
      {/* Product Catalog Summary */}
      <div>
        <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-3">
          1. Ringkasan Katalog Produk & Layanan
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PRODUCTS.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-xl bg-[#F9F8F4] border border-[#E2DDD0]"
            >
              <p className="text-xs font-semibold text-[#4A5D3F]">
                {item.category === 'Cardigan' ? 'Cardigan Laki-Laki' : item.category}
              </p>
              <p className="font-display text-base font-semibold text-[#1E201D] mt-0.5">
                {item.name}
              </p>
              <p className="font-mono text-sm font-semibold text-[#1E201D] mt-2 tabular-nums">
                {item.priceTierNote ?? formatIdr(item.priceIdr)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* STP */}
      <div className="pt-4 border-t border-[#EFECE3]">
        <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-3">
          2. Segmenting, Targeting & Positioning (STP)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="p-4 rounded-xl bg-[#F2EFE7] border border-[#E2DDD0]">
            <p className="font-semibold text-[#1E201D] mb-1">Segmenting</p>
            <p className="text-xs text-[#5C5E58] leading-relaxed">
              Demografis usia 18–38 tahun, mahasiswa & profesional muda perkotaan;
              psikografis peduli keberlanjutan namun selektif terhadap harga.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#F2EFE7] border border-[#E2DDD0]">
            <p className="font-semibold text-[#1E201D] mb-1">Targeting</p>
            <p className="text-xs text-[#5C5E58] leading-relaxed">
              Segmen komuter aktif & pekerja kreatif di kota besar Indonesia serta
              perusahaan yang mencari merchandise ESG.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#F2EFE7] border border-[#E2DDD0]">
            <p className="font-semibold text-[#1E201D] mb-1">Positioning</p>
            <p className="text-xs text-[#5C5E58] leading-relaxed">
              “Fesyen sirkular minimalis berkelas premium yang tetap terjangkau
              (Rp 75rb–399rb) dengan ragam variasi model serta warna dan berdampak nyata
              bagi pengrajin serta penjahit UMKM lokal.”
            </p>
          </div>
        </div>
      </div>

      {/* 7P Marketing Mix */}
      <div className="pt-4 border-t border-[#EFECE3]">
        <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-3">
          3. Bauran Pemasaran 7P
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs sm:text-sm">
          {[
            {
              p: 'Product',
              desc: 'Lini alas kaki (Sendal, Slides, Sepatu, Slip on, Sepatu Wanita), atasan & celana pria (Kemeja, Baju Berkerah, T-Shirt, Cardigan, Hoodie, Sweater, Shortpants, Chino, Cargo, Loose Pants, Jeans, Jogger), serta koleksi atasan dan bawahan perempuan.',
            },
            {
              p: 'Price',
              desc: 'Value-based pricing terjangkau Rp 75.000 – Rp 399.000 dengan pilihan ukuran lengkap (XS–XXXL & EU 36–44) serta diskon bundling korporat.',
            },
            {
              p: 'Place',
              desc: 'Website resmi D2C, marketplace kurasi lokal, dan pop-up store komunitas hijau.',
            },
            {
              p: 'Promotion',
              desc: 'Kampanye fesyen sirkular & daur ulang botol plastik di media sosial, kolaborasi eco-creator, & edukasi kampus.',
            },
            {
              p: 'People',
              desc: 'Tim layanan pelanggan edukatif serta pengrajin & penjahit UMKM terlatih dan bersertifikat.',
            },
            {
              p: 'Process',
              desc: 'Pemesanan transparan dengan panduan ukuran per produk, pelacakan dampak botol plastik, serta layanan perbaikan & resole mudah.',
            },
            {
              p: 'Physical Evidence',
              desc: 'Kemasan kardus kraft daur ulang tanpa plastik sekali pakai & kartu jejak material.',
            },
          ].map((item) => (
            <div
              key={item.p}
              className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E2DDD0]"
            >
              <p className="font-semibold text-[#4A5D3F] mb-1">{item.p}</p>
              <p className="text-xs text-[#5C5E58] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Consumer Behavior */}
      <div className="pt-4 border-t border-[#EFECE3]">
        <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-2">
          4. Analisis Perilaku Konsumen
        </h3>
        <p className="text-sm text-[#5C5E58] leading-relaxed">
          Konsumen modern melewati kesadaran masalah (green guilt), pencarian
          informasi kredibel (memastikan bukan greenwashing), evaluasi alternatif
          antara kenyamanan dan harga (di mana rentang Rp 75rb–399rb mengatasi hambatan
          “fesyen hijau terlalu mahal”), keputusan pembelian, hingga advokasi organik saat
          mereka membagikan dampak botol yang diselamatkan.
        </p>
      </div>
    </div>
  );
}
