export function OperationsModule() {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-4">
          1. Alur Produksi Sirkular (Hulu ke Hilir)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              step: 'Tahap 01',
              title: 'Pengumpulan & Sortir Limbah',
              desc: 'Botol PET dikumpulkan dari 12 bank sampah komunitas dan disortir berdasarkan warna serta kebersihan.',
            },
            {
              step: 'Tahap 02',
              title: 'Pemintalan Benang & Kain Sirkular',
              desc: 'Serpihan PET dicuci steril dan dipintal menjadi benang rPET, lalu dipadukan dengan tenun katun organik & eco-rayon ramah lingkungan.',
            },
            {
              step: 'Tahap 03',
              title: 'Potong Pola & Molding Sol',
              desc: 'Pola pakaian (XS–XXXL) dipotong minim sisa kain (zero-waste pattern), sementara karet reklamasi dicetak menjadi sol alas kaki antiselip.',
            },
            {
              step: 'Tahap 04',
              title: 'Penjahitan & Perakitan UMKM',
              desc: '38 pengrajin dan penjahit mitra menjahit garmen serta merakit upper rPET dengan lem water-based bebas pelarut beracun.',
            },
            {
              step: 'Tahap 05',
              title: 'Pengendalian Kualitas (QC)',
              desc: 'Uji kekuatan tarik jahitan garmen, kerapatan rajut, daya lentur sol 10.000 tekukan, dan presisi ukuran sebelum pengiriman.',
            },
            {
              step: 'Tahap 06',
              title: 'Pengemasan & Distribusi',
              desc: 'Dikemas dalam kotak kardus kraft daur ulang dan kantong kertas bebas plastik sekali pakai langsung ke pelanggan.',
            },
          ].map((op) => (
            <div
              key={op.step}
              className="p-4 rounded-xl bg-[#F9F8F4] border border-[#E2DDD0]"
            >
              <p className="font-mono text-xs text-[#4A5D3F] mb-1">{op.step}</p>
              <p className="font-semibold text-sm text-[#1E201D] mb-1">{op.title}</p>
              <p className="text-xs text-[#5C5E58] leading-relaxed">{op.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#EFECE3]">
        <div>
          <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-2">
            2. Manajemen Pemasok & Persediaan
          </h3>
          <p className="text-sm text-[#5C5E58] leading-relaxed">
            Kami menerapkan kontrak pasokan multi-sumber dengan 12 bank sampah agar tidak
            tergantung pada satu pemasok. Untuk persediaan, bahan rPET menggunakan
            sistem <strong>Safety Stock 3 minggu</strong> sedangkan perakitan produk
            jadi memakai sistem <strong>Just-In-Time (JIT) terkelola</strong> guna
            menekan biaya gudang.
          </p>
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-2">
            3. Pengendalian Kualitas & Indikator Efisiensi
          </h3>
          <div className="grid grid-cols-3 gap-3 mt-3">
            <div className="p-3 rounded-lg bg-[#E9EDE4] border border-[#D4DEC9]">
              <p className="text-[11px] text-[#38482F]">Lead Time</p>
              <p className="font-mono text-base font-semibold text-[#1E201D] tabular-nums">
                14 Hari
              </p>
            </div>
            <div className="p-3 rounded-lg bg-[#E9EDE4] border border-[#D4DEC9]">
              <p className="text-[11px] text-[#38482F]">Defect Rate</p>
              <p className="font-mono text-base font-semibold text-[#1E201D] tabular-nums">
                &lt; 1,5%
              </p>
            </div>
            <div className="p-3 rounded-lg bg-[#E9EDE4] border border-[#D4DEC9]">
              <p className="text-[11px] text-[#38482F]">OEE Bengkel</p>
              <p className="font-mono text-base font-semibold text-[#1E201D] tabular-nums">
                88,4%
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
