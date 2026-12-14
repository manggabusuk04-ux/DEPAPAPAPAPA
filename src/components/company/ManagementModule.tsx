import { OrganizationStructure } from '../OrganizationStructure';

export function ManagementModule() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 rounded-xl bg-[#F9F8F4] border border-[#E2DDD0]">
          <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-1.5">
            Visi
          </h3>
          <p className="text-sm text-[#5C5E58] leading-relaxed">
            Menjadi pelopor merek fesyen sirkular terintegrasi terpercaya di Asia Tenggara
            yang mengubah limbah pascakonsumsi dan material ramah lingkungan menjadi
            koleksi gaya hidup berkelanjutan berdaya saing global bersama UMKM Indonesia.
          </p>
        </div>
        <div className="p-5 rounded-xl bg-[#F9F8F4] border border-[#E2DDD0]">
          <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-1.5">
            Misi
          </h3>
          <p className="text-sm text-[#5C5E58] leading-relaxed">
            Mengintegrasikan inovasi tekstil serta material daur ulang (rPET, katun
            organik, eco-rayon, dan karet reklamasi) dengan keahlian pengrajin serta
            penjahit UMKM lokal, menekan limbah plastik dan tekstil, serta mendorong
            konsumsi sadar lingkungan.
          </p>
        </div>
      </div>

      {/* Clean Organizational Chart */}
      <div className="pt-4 border-t border-[#EFECE3]">
        <OrganizationStructure
          lang="id"
          title="Struktur Organisasi Fungsional ERKAJA ReStep"
          subtitle="Bagan hierarki kepemimpinan dari CEO yang bercabang kepada empat penanggung jawab divisi."
        />
      </div>

      {/* Manager Levels & Skills */}
      <div className="pt-4 border-t border-[#EFECE3]">
        <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-3">
          Tingkatan & Keterampilan Manajer
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="p-4 rounded-xl bg-[#F2EFE7] border border-[#E2DDD0]">
            <p className="font-semibold text-[#1E201D] mb-1">
              Top Manager (Conceptual Skill)
            </p>
            <p className="text-xs text-[#5C5E58] leading-relaxed">
              Menetapkan arah strategi jangka panjang, kemitraan ESG, dan ketahanan
              ekonomi makro perusahaan.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#F2EFE7] border border-[#E2DDD0]">
            <p className="font-semibold text-[#1E201D] mb-1">
              Middle Manager (Human Skill)
            </p>
            <p className="text-xs text-[#5C5E58] leading-relaxed">
              Menghubungkan target direksi dengan bengkel alas kaki &amp; konveksi garmen
              mitra, membina komunikasi lintas divisi &amp; pemasok.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#F2EFE7] border border-[#E2DDD0]">
            <p className="font-semibold text-[#1E201D] mb-1">
              First-Line Supervisor (Technical Skill)
            </p>
            <p className="text-xs text-[#5C5E58] leading-relaxed">
              Menguasai teknik pemotongan pola rPET, eco-rayon &amp; katun organik,
              penjahitan garmen, perakitan sol karet, serta standar QC harian.
            </p>
          </div>
        </div>
      </div>

      {/* POAC, Target & Evaluation */}
      <div className="pt-4 border-t border-[#EFECE3]">
        <h3 className="font-display text-lg font-semibold text-[#1E201D] mb-4">
          Implementasi POAC, Target & Evaluasi
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E2DDD0]">
            <p className="font-mono text-xs text-[#4A5D3F] mb-1">P — Planning</p>
            <p className="text-[#5C5E58]">
              Merencanakan target produksi 2.000 unit produk fesyen/bulan dengan
              kebutuhan pasokan 15.000+ botol PET setara serat rPET serta efisiensi HPP
              di setiap lini.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E2DDD0]">
            <p className="font-mono text-xs text-[#4A5D3F] mb-1">O — Organizing</p>
            <p className="text-[#5C5E58]">
              Membagi beban kerja 3 mitra UMKM berdasarkan spesialisasi (Bengkel A:
              Alas Kaki; Konveksi B: Atasan &amp; Rajut; Konveksi C: Celana &amp; Rok).
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E2DDD0]">
            <p className="font-mono text-xs text-[#4A5D3F] mb-1">A — Actuating</p>
            <p className="text-[#5C5E58]">
              Memberikan pelatihan teknik jahit ramah lingkungan dan insentif bonus
              kualitas bagi pengrajin &amp; penjahit yang mencapai nol cacat.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E2DDD0]">
            <p className="font-mono text-xs text-[#4A5D3F] mb-1">
              C — Controlling & Evaluasi
            </p>
            <p className="text-[#5C5E58]">
              Audit mutu mingguan (target tingkat cacat &lt; 1,5%) serta evaluasi
              penyerapan stok bulanan untuk menyesuaikan jadwal produksi berikutnya.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
