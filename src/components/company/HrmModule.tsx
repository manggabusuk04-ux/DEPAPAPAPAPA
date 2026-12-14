export function HrmModule() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 rounded-xl bg-[#F9F8F4] border border-[#E2DDD0]">
          <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-2">
            1. Perencanaan SDM (Workforce Planning)
          </h3>
          <p className="text-sm text-[#5C5E58] leading-relaxed">
            Menyelaraskan kapasitas 38 tenaga kerja (24 pengrajin &amp; penjahit
            produksi, 6 tim desain &amp; QC, 5 pemasaran digital, 3 keuangan &amp; rantai
            pasok) dengan target output 2.000 unit/bulan serta rencana ekspansi mitra
            UMKM baru setiap tahun.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[#F9F8F4] border border-[#E2DDD0]">
          <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-2">
            2. Pelatihan & Pengembangan
          </h3>
          <p className="text-sm text-[#5C5E58] leading-relaxed">
            Setiap anggota tim mendapatkan <strong>48 jam pelatihan vokasi/tahun</strong>{' '}
            meliputi teknik pengolahan benang daur ulang, penggunaan lem ramah
            lingkungan bebas pelarut beracun, serta literasi keuangan dan digital
            marketing bagi staf muda.
          </p>
        </div>
      </div>

      {/* Example Job Posting & Selection */}
      <div className="p-6 rounded-xl bg-[#FFFFFF] border border-[#D4CFC2] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EFECE3]">
          <div>
            <p className="text-xs font-semibold text-[#4A5D3F]">
              3. Contoh Lowongan Kerja & Tahapan Seleksi
            </p>
            <h3 className="font-display text-lg font-semibold text-[#1E201D]">
              Posisi: Staf Penjahit Garmen, Pengrajin &amp; Kontrol Mutu Fesyen Sirkular (Penuh Waktu)
            </h3>
          </div>
          <span className="font-mono text-xs text-[#5C5E58]">Penempatan: Bandung</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm text-[#5C5E58]">
          <div>
            <p className="font-semibold text-[#1E201D] mb-1.5">Kualifikasi Utama</p>
            <ul className="space-y-1 list-disc list-inside text-xs sm:text-sm">
              <li>Lulusan SMK Tata Busana/D3/S1 atau berpengalaman menjahit garmen &amp; alas kaki.</li>
              <li>Teliti terhadap kerapian jahitan, presisi ukuran (XS–XXXL &amp; EU 36–44), dan kebersihan.</li>
              <li>Memiliki kepedulian terhadap prinsip produksi fesyen ramah lingkungan.</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-[#1E201D] mb-1.5">Tahapan Seleksi</p>
            <ol className="space-y-1 list-decimal list-inside text-xs sm:text-sm">
              <li>Seleksi berkas &amp; portofolio keterampilan (3 hari).</li>
              <li>Uji praktik bengkel/konveksi (penjahitan bahan rPET/eco-rayon &amp; inspeksi QC).</li>
              <li>Wawancara budaya kerja, K3, dan kesepakatan kontrak adil.</li>
            </ol>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#EFECE3]">
        <div>
          <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-2">
            4. Sistem Kompensasi
          </h3>
          <p className="text-sm text-[#5C5E58] leading-relaxed">
            Menggabungkan gaji pokok di atas standar UMK regional, jaminan BPJS
            Kesehatan & Ketenagakerjaan, tunjangan makan/transport, serta{' '}
            <strong>bonus produktivitas & bagi hasil kualitas</strong> jika tingkat
            cacat bulanan di bawah 1,5%.
          </p>
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-2">
            5. Hubungan Kerja & K3
          </h3>
          <p className="text-sm text-[#5C5E58] leading-relaxed">
            Membangun forum musyawarah bipartit bulanan antara manajemen dan kepala
            bengkel, jam kerja 40 jam/minggu dengan lembur sukarela berbayar, ventilasi
            udara bengkel berstandar K3, serta kebijakan nol toleransi terhadap
            diskriminasi.
          </p>
        </div>
      </div>
    </div>
  );
}
