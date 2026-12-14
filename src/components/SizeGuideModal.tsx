import { useEffect } from 'react';
import { Check, Ruler, X } from 'lucide-react';
import { formatProductSize, Language, Product, ProductSize } from '../data/content';
import { getSizeGuideForProduct } from '../data/sizeGuides';

interface SizeGuideModalProps {
  lang: Language;
  product: Product | null;
  selectedSize: ProductSize;
  onSelectSize: (productId: string, size: ProductSize) => void;
  onClose: () => void;
}

export function SizeGuideModal({
  lang,
  product,
  selectedSize,
  onSelectSize,
  onClose,
}: SizeGuideModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const isId = lang === 'id';
  const guide = getSizeGuideForProduct(product, lang);
  const productTitle = isId ? product.name : product.nameEn;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${isId ? 'Panduan Ukuran' : 'Size Guide'} - ${productTitle}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-xs"
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div
        data-a11y-filter-target="true"
        className="relative z-10 w-full max-w-2xl max-h-[90vh] flex flex-col bg-[#F9F8F4] border border-[#E2DDD0] rounded-2xl shadow-2xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 bg-[#FFFFFF] border-b border-[#E2DDD0] flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A5D3F] mb-1">
              <Ruler className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{isId ? 'Panduan Ukuran Resmi' : 'Official Size Guide'}</span>
            </div>
            <h2 className="font-display text-lg sm:text-xl font-semibold text-[#1E201D] leading-snug">
              {productTitle}
            </h2>
            <p className="text-xs text-[#5C5E58] mt-0.5">{guide.fitTitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isId ? 'Tutup panduan ukuran' : 'Close size guide'}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#5C5E58] hover:text-[#1E201D] hover:bg-[#F2EFE7] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Fit Summary */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E2DDD0]">
            <p className="text-xs sm:text-sm text-[#3F413D] leading-relaxed">
              {guide.fitSummary}
            </p>
            <span className="text-xs font-mono font-semibold text-[#4A5D3F] whitespace-nowrap shrink-0">
              {isId ? 'Dipilih:' : 'Selected:'} {formatProductSize(selectedSize)}
            </span>
          </div>

          {/* Interactive Size Table */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <h3 className="text-xs font-semibold tracking-wider text-[#1E201D]">
                {isId ? 'Tabel Pengukuran (cm)' : 'Measurement Chart (cm)'}
              </h3>
              <span className="text-[11px] text-[#5C5E58]">
                {isId ? 'Klik baris untuk langsung memilih ukuran' : 'Click any row to apply size'}
              </span>
            </div>

            <div className="overflow-x-auto rounded-xl border border-[#E2DDD0] bg-[#FFFFFF]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E2DDD0] bg-[#F5F2EB]">
                    {guide.columns.map((col, idx) => (
                      <th
                        key={col}
                        className={`py-2.5 px-3.5 text-[11px] font-semibold text-[#4A5D3F] whitespace-nowrap ${
                          idx === 0 ? 'text-left' : 'text-right'
                        }`}
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFECE3]">
                  {guide.rows.map((row) => {
                    const isSelected = String(row.sizeValue) === String(selectedSize);
                    return (
                      <tr
                        key={row.sizeLabel}
                        onClick={() => onSelectSize(product.id, row.sizeValue)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-[#E9EDE4] text-[#1E201D] font-semibold'
                            : 'hover:bg-[#F9F8F4] text-[#3F413D]'
                        }`}
                      >
                        <td className="py-2.5 px-3.5 text-xs font-mono whitespace-nowrap">
                          <span className="inline-flex items-center gap-1.5">
                            {isSelected && (
                              <Check className="w-3.5 h-3.5 text-[#4A5D3F] shrink-0" aria-hidden="true" />
                            )}
                            <span>{row.sizeLabel}</span>
                          </span>
                        </td>
                        {row.cells.map((cellVal, cellIdx) => (
                          <td
                            key={`${row.sizeLabel}-${cellIdx}`}
                            className="py-2.5 px-3.5 text-xs font-mono tabular-nums text-right whitespace-nowrap"
                          >
                            {cellVal}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* How To Measure Notes */}
          <div className="pt-2 space-y-2.5">
            <h3 className="text-xs font-semibold tracking-wider text-[#1E201D]">
              {isId ? 'Cara Mengukur yang Tepat' : 'How to Measure'}
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#5C5E58] leading-relaxed list-disc pl-4">
              {guide.measureTips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Action */}
        <div className="px-6 py-3.5 bg-[#FFFFFF] border-t border-[#E2DDD0] flex items-center justify-between gap-4">
          <p className="text-[11px] text-[#5C5E58]">
            {isId
              ? 'Semua ukuran diproduksi mengikuti standar UMKM Indonesia.'
              : 'All measurements follow standardized Indonesian MSME sizing.'}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[#4A5D3F] hover:bg-[#38482F] text-[#F9F8F4] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
          >
            {isId ? 'Gunakan Ukuran Ini' : 'Done'}
          </button>
        </div>
      </div>
    </div>
  );
}
