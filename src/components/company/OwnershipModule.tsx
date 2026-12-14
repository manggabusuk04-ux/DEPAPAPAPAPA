import { CheckCircle2 } from 'lucide-react';
import { LEGAL_ENTITY_MATRIX } from '../../data/companyDossier';

export function OwnershipModule() {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-4">
          A. Matriks Perbandingan 6 Bentuk Kepemilikan & Badan Usaha
        </h3>
        <div className="overflow-x-auto border border-[#E2DDD0] rounded-xl">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#F2EFE7] text-[#1E201D] border-b border-[#E2DDD0]">
                <th className="py-3 px-3.5 font-semibold whitespace-nowrap">
                  Bentuk Usaha
                </th>
                <th className="py-3 px-3.5 font-semibold">Modal</th>
                <th className="py-3 px-3.5 font-semibold">Tanggung Jawab</th>
                <th className="py-3 px-3.5 font-semibold">Tata Kelola</th>
                <th className="py-3 px-3.5 font-semibold">Laba & Pajak</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE3] text-[#5C5E58]">
              {LEGAL_ENTITY_MATRIX.map((row) => (
                <tr
                  key={row.entity}
                  className={
                    row.entity.startsWith('PT ') ? 'bg-[#E9EDE4]/55' : 'bg-[#FFFFFF]'
                  }
                >
                  <td className="py-3.5 px-3.5 font-semibold text-[#1E201D] whitespace-nowrap">
                    {row.entity}
                  </td>
                  <td className="py-3.5 px-3.5">{row.capital}</td>
                  <td className="py-3.5 px-3.5">{row.liability}</td>
                  <td className="py-3.5 px-3.5">{row.governance}</td>
                  <td className="py-3.5 px-3.5">{row.profitTax}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="p-6 rounded-xl bg-[#E9EDE4] border border-[#D4DEC9] space-y-3">
        <p className="text-xs font-semibold text-[#38482F]">
          B. Bentuk Usaha Pilihan ERKAJA ReStep & Alasan Pemilihan
        </p>
        <h3 className="font-display text-xl font-semibold text-[#1E201D]">
          Pilihan: PT (Perseroan Terbatas — Kategori UMKM)
        </h3>
        <p className="text-sm leading-relaxed text-[#38482F]">
          Setelah fase rintisan awal, ERKAJA ReStep memilih bentuk badan hukum{' '}
          <strong>PT (Perseroan Terbatas) skala UMKM</strong> dibandingkan Perseorangan
          maupun Firma dengan empat alasan strategis:
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm text-[#1E201D]">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#4A5D3F] shrink-0 mt-0.5" />
            <span>
              <strong>Perlindungan Aset (Limited Liability):</strong> Pemisahan tegas
              antara kekayaan pribadi pendiri dan kewajiban hukum perusahaan.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#4A5D3F] shrink-0 mt-0.5" />
            <span>
              <strong>Akses Permodalan & Investor ESG:</strong> Saham memudahkan
              masuknya pendanaan hijau (impact investing) dan fasilitas kredit bank.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#4A5D3F] shrink-0 mt-0.5" />
            <span>
              <strong>Kredibilitas B2B & Ekspor:</strong> Korporasi besar dan
              marketplace mensyaratkan legalitas PT untuk kontrak pengadaan resmi.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#4A5D3F] shrink-0 mt-0.5" />
            <span>
              <strong>Keberlanjutan Usaha:</strong> Kepemilikan mudah dialihkan tanpa
              membubarkan entitas, berbeda dengan Perseorangan atau Firma.
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
