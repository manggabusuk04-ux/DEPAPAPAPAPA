export function UmkmModule() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 rounded-xl bg-[#F9F8F4] border border-[#E2DDD0]">
          <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-2">
            1. Peluang Usaha
          </h3>
          <p className="text-sm text-[#5C5E58] leading-relaxed">
            Tingginya timbulan sampah botol plastik dan limbah tekstil di Indonesia
            bertemu dengan lonjakan minat konsumen urban terhadap produk lokal ramah
            lingkungan (eco-conscious lifestyle). Belum banyak merek lokal yang
            menawarkan koleksi fesyen sirkular lengkap—alas kaki hingga pakaian
            harian—di kelas harga terjangkau Rp 75rb–399rb.
          </p>
        </div>
        <div className="p-5 rounded-xl bg-[#F9F8F4] border border-[#E2DDD0]">
          <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-2">
            2. Karakteristik Wirausaha ERKAJA
          </h3>
          <p className="text-sm text-[#5C5E58] leading-relaxed">
            Berorientasi pada inovasi material sirkular, berani mengambil risiko bisnis
            yang terhitung (calculated risk), bervisi jangka panjang (eco-preneurship),
            proaktif membangun jejaring bank sampah, serta adaptif terhadap tren digital.
          </p>
        </div>
      </div>

      <div className="pt-4 border-t border-[#EFECE3]">
        <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-4">
          3. Tahapan Pendirian Usaha
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {[
            '01. Ideasi & Riset Limbah',
            '02. Prototipe & Uji Tekstil/Sol',
            '03. Legalitas NIB & PT',
            '04. Produksi Batch UMKM',
            '05. Peluncuran D2C & B2B',
          ].map((stage) => (
            <div
              key={stage}
              className="p-3.5 rounded-lg bg-[#F2EFE7] border border-[#E2DDD0] text-xs font-semibold text-[#1E201D]"
            >
              {stage}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#EFECE3]">
        <div>
          <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-2">
            4. Peran & Tantangan UMKM
          </h3>
          <p className="text-sm text-[#5C5E58] leading-relaxed mb-2">
            <strong className="text-[#1E201D]">Peran Strategis:</strong> UMKM menyerap
            lebih dari 97% tenaga kerja nasional dan menjadi tulang punggung pemerataan
            ekonomi daerah melalui bengkel alas kaki &amp; konveksi penjahit lokal.
          </p>
          <p className="text-sm text-[#5C5E58] leading-relaxed">
            <strong className="text-[#1E201D]">Tantangan Utama:</strong> Keterbatasan
            modal kerja awal, standardisasi kontrol kualitas antar-pengrajin, fluktuasi
            pasokan bahan daur ulang bersih, dan persaingan produk impor murah.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[#E9EDE4] border border-[#D4DEC9]">
          <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-2">
            5. Kontribusi Lulusan Ekonomi dalam Wirausaha
          </h3>
          <p className="text-sm text-[#38482F] leading-relaxed">
            Lulusan ilmu ekonomi berperan penting sebagai pengambil keputusan berbasis
            data: menyusun proyeksi arus kas &amp; titik impas (BEP), menghitung elastisitas
            harga agar produk Rp 75rb–399rb tetap untung, memitigasi risiko inflasi
            bahan baku, serta merancang model kemitraan ekonomi sirkular yang layak
            dibiayai (bankable).
          </p>
        </div>
      </div>
    </div>
  );
}
