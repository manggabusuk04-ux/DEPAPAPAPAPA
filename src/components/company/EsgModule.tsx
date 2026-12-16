export function EsgModule() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 rounded-xl bg-[#F9F8F4] border border-[#E2DDD0]">
          <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-2">
            1. Kode Etik Perusahaan
          </h3>
          <p className="text-sm text-[#5C5E58] leading-relaxed">
            Menjamin integritas klaim material daur ulang (zero greenwashing),
            larangan penggunaan bahan kimia berbahaya, kesetaraan upah layak bagi
            seluruh pengrajin UMKM, serta keterbukaan laporan dampak kepada publik.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[#E9EDE4] border border-[#D4DEC9]">
          <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-2">
            2. Dilema Etika & Solusi Nyata
          </h3>
          <p className="text-sm text-[#38482F] leading-relaxed">
            <strong>Dilema:</strong> Saat pesanan korporat melonjak, pemasok menawarkan
            kain poliester baru (non-daur ulang) yang 25% lebih murah dan siap kirim
            cepat. <strong>Solusi:</strong> Kami menolak bahan baku virgin tersebut,
            mengaktifkan bank sampah cadangan, dan menegosiasikan jadwal pengiriman
            bertahap secara jujur kepada klien.
          </p>
        </div>
      </div>

      <div className="pt-4 border-t border-[#EFECE3]">
        <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-2">
          3. Program CSR & Praktik Keberlanjutan
        </h3>
        <p className="text-sm text-[#5C5E58] leading-relaxed mb-4">
          Program unggulan{' '}
          <strong>“Beasiswa ERKAJA Green Scholars (Environmental Sustainability)”</strong>{' '}
          yang menyisihkan sebagian hasil penjualan untuk mendukung biaya kuliah
          mahasiswa di jurusan terkait keberlanjutan lingkungan (seperti Ilmu
          Lingkungan, Teknik Lingkungan, Kehutanan, dan Ekonomi Sumber Daya &amp;
          Lingkungan), disertai dukungan riset ekonomi sirkular serta program{' '}
          <strong>ReStep Circular Take-Back</strong> (pelanggan mendapat voucher diskon
          15% saat mengembalikan pakaian atau sepatu lama untuk didaur ulang).
        </p>
      </div>

      <div className="pt-4 border-t border-[#EFECE3]">
        <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-4">
          4. Indikator ESG (Environmental, Social & Governance)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#E2DDD0]">
            <p className="font-mono text-xs font-semibold text-[#4A5D3F] mb-2">
              E — Environmental
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#5C5E58]">
              <li>• 15.000+ botol PET didaur ulang</li>
              <li>• 44.000+ liter air bersih dihemat</li>
              <li>• 100% kemasan kardus kraft bebas plastik</li>
            </ul>
          </div>
          <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#E2DDD0]">
            <p className="font-mono text-xs font-semibold text-[#4A5D3F] mb-2">
              S — Social
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#5C5E58]">
              <li>• 38 pengrajin &amp; penjahit lokal dengan upah &gt; UMK</li>
              <li>• 48 jam pelatihan vokasi/tahun</li>
              <li>• 0 kecelakaan kerja fatal (K3 aktif)</li>
            </ul>
          </div>
          <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#E2DDD0]">
            <p className="font-mono text-xs font-semibold text-[#4A5D3F] mb-2">
              G — Governance
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#5C5E58]">
              <li>• Audit nota bahan daur ulang per batch</li>
              <li>• Perjanjian bagi hasil tertulis UMKM</li>
              <li>• Pelaporan pajak & NIB patuh regulasi</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
