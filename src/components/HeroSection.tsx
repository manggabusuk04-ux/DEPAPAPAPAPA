import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, Language, TRANSLATIONS } from '../data/content';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  lang: Language;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const t = TRANSLATIONS[lang].hero;

  return (
    <section
      id="beranda"
      className="relative border-b border-[#E2DDD0] bg-[#F9F8F4] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#4A5D3F] mb-5">
                {t.kicker}
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.08] font-semibold tracking-tight text-[#1E201D] [text-wrap:balance] mb-5">
                {t.headline}
              </h1>

              <p className="font-display italic text-xl sm:text-2xl text-[#4A5D3F] mb-6">
                “{t.tagline}”
              </p>

              <p className="text-base sm:text-lg leading-relaxed text-[#5C5E58] max-w-[58ch] mb-8">
                {t.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <a
                href="#produk"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold rounded-lg bg-[#4A5D3F] text-[#F9F8F4] hover:bg-[#38482F] transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#4A5D3F]"
              >
                <span>{t.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#mix-match"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold rounded-lg border border-[#4A5D3F] bg-[#E9EDE4] text-[#38482F] hover:bg-[#DCE5D5] transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
              >
                <span>{lang === 'id' ? 'Mix & Match Outfit' : 'Mix & Match Outfit'}</span>
              </a>

              <a
                href="#dampak"
                className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-medium rounded-lg border border-[#D4CFC2] text-[#1E201D] hover:bg-[#F2EFE7] transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
              >
                {t.ctaSecondary}
              </a>
            </div>
          </div>

          {/* Right Media Showcase */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] aspect-[4/3] lg:aspect-auto rounded-xl overflow-hidden border border-[#E2DDD0] bg-[#EFECE3]">
              <SafeImage
                src={HERO_IMAGE}
                alt={
                  lang === 'id'
                    ? 'Dua model pria dan perempuan berpegangan tangan penuh keceriaan mengenakan Sweater Cable Knit Heritage, Chino Ankle Lipit, Square-Neck Camisole, Cardigan Fine-Knit, dan ERKAJA Loose Pants Lipit Lebar'
                    : 'Two joyful Indonesian models holding hands wearing the Cable Knit Heritage Sweater, Pleated Ankle Chino, Square-Neck Camisole, Fine-Knit Cardigan, and ERKAJA Wide-Leg Loose Pants'
                }
                fallbackLabel="ERKAJA ReStep — Circular Fashion"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
