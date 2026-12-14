export function EnvironmentModule() {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-4">
          A. Analisis Lingkungan Internal & Eksternal
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 rounded-xl bg-[#F9F8F4] border border-[#E2DDD0] space-y-3">
            <p className="text-xs font-semibold text-[#4A5D3F]">
              Lingkungan Internal (Kekuatan & Kelemahan)
            </p>
            <ul className="space-y-2 text-sm text-[#5C5E58]">
              <li>
                <strong className="text-[#1E201D]">Kekuatan (Strengths):</strong> Harga
                kompetitif Rp 75rb–399rb, desain estetik ramah lingkungan lintas lini
                (alas kaki hingga busana), kemitraan dengan 3 bengkel &amp; konveksi
                UMKM terampil, dan transparansi asal-usul material.
              </li>
              <li>
                <strong className="text-[#1E201D]">Kelemahan (Weaknesses):</strong>{' '}
                Kapasitas mesin pencacah PET internal masih terbatas, ketergantungan pada
                supplier pemintal benang rPET &amp; kain eco-rayon eksternal, dan anggaran
                promosi masih ramping.
              </li>
            </ul>
          </div>

          <div className="p-5 rounded-xl bg-[#F9F8F4] border border-[#E2DDD0] space-y-3">
            <p className="text-xs font-semibold text-[#4A5D3F]">
              Lingkungan Eksternal (PESTEL — Peluang & Ancaman)
            </p>
            <ul className="space-y-2 text-sm text-[#5C5E58]">
              <li>
                <strong className="text-[#1E201D]">Politik & Hukum:</strong> Dukungan
                program Bangga Buatan Indonesia, UU Pengelolaan Sampah, dan tarif PPh
                Final UMKM 0,5%.
              </li>
              <li>
                <strong className="text-[#1E201D]">Ekonomi & Sosial:</strong> Naiknya
                kesadaran konsumen muda (Gen-Z/Milenial) terhadap produk berkelanjutan
                berharga terjangkau.
              </li>
              <li>
                <strong className="text-[#1E201D]">Teknologi & Ekologi:</strong> Inovasi
                ekstrusi benang botol PET lokal & urgensi pengurangan sampah plastik di
                TPA.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-[#EFECE3]">
        <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-4">
          B. Sistem Ekonomi (Pasar, Komando, Campuran) & Pengaruhnya terhadap Keputusan
          Usaha
        </h3>
        <div className="overflow-x-auto border border-[#E2DDD0] rounded-xl">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F2EFE7] text-[#1E201D] border-b border-[#E2DDD0]">
                <th className="py-3 px-4 font-semibold">Sistem Ekonomi</th>
                <th className="py-3 px-4 font-semibold">Mekanisme Utama</th>
                <th className="py-3 px-4 font-semibold">
                  Pengaruh terhadap Keputusan Usaha ERKAJA ReStep
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE3] text-[#5C5E58]">
              <tr>
                <td className="py-3.5 px-4 font-semibold text-[#1E201D]">
                  Ekonomi Pasar (Kapitalis)
                </td>
                <td className="py-3.5 px-4">
                  Harga & alokasi sumber daya ditentukan bebas oleh mekanisme permintaan
                  dan penawaran swasta.
                </td>
                <td className="py-3.5 px-4">
                  Mendorong efisiensi biaya, inovasi model (alas kaki, atasan &amp;
                  bawahan), dan strategi harga bersaing Rp 75rb–399rb agar tetap dipilih
                  pasar.
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-[#1E201D]">
                  Ekonomi Komando (Terpusat)
                </td>
                <td className="py-3.5 px-4">
                  Seluruh keputusan produksi, kuota, dan harga ditetapkan oleh negara.
                </td>
                <td className="py-3.5 px-4">
                  Tidak dianut di Indonesia; jika diterapkan penuh, fleksibilitas
                  desain kreatif UMKM akan terbatas oleh kuota pusat.
                </td>
              </tr>
              <tr className="bg-[#F9F8F4]">
                <td className="py-3.5 px-4 font-semibold text-[#4A5D3F]">
                  Ekonomi Campuran (Dianut Indonesia)
                </td>
                <td className="py-3.5 px-4">
                  Kebebasan mekanisme pasar beriringan dengan regulasi, proteksi UMKM,
                  dan standar lingkungan negara.
                </td>
                <td className="py-3.5 px-4">
                  <strong className="text-[#1E201D]">Keputusan Utama:</strong> Kami
                  bebas berinovasi & menetapkan harga pasar, sekaligus memanfaatkan
                  insentif KUR UMKM, mematuhi UMR/K3, serta standar SNI & pengelolaan
                  limbah.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
