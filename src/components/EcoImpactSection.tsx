import { useEffect, useRef, useState } from 'react';
import { Language, TRANSLATIONS } from '../data/content';

interface EcoImpactSectionProps {
  lang: Language;
}

function AnimatedCounter({
  target,
  suffix,
  trigger,
  locale,
}: {
  target: number;
  suffix: string;
  trigger: boolean;
  locale: string;
}) {
  const [displayValue, setDisplayValue] = useState(target);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!trigger || hasAnimated.current) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayValue(target);
      hasAnimated.current = true;
      return;
    }

    hasAnimated.current = true;
    const duration = 1200;
    const startTime = performance.now();
    let frameId = 0;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setDisplayValue(target);
      }
    };

    setDisplayValue(0);
    frameId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frameId);
  }, [trigger, target]);

  const formatted = new Intl.NumberFormat(locale).format(displayValue);

  return (
    <span className="font-mono text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-tight text-[#F9F8F4] tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

export function EcoImpactSection({ lang }: EcoImpactSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [pairsCount, setPairsCount] = useState(3);

  const t = TRANSLATIONS[lang].impact;
  const locale = lang === 'id' ? 'id-ID' : 'en-US';

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Average eco impact per pair: ~9 plastic bottles, ~18 L water
  const estimatedBottles = pairsCount * 9;
  const estimatedWater = pairsCount * 18;

  return (
    <section
      id="dampak"
      ref={sectionRef}
      className="border-b border-[#38482F] bg-[#2D3926] text-[#F9F8F4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-12 sm:mb-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#C7D2BE] mb-2">
              {t.kicker}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight text-[#F9F8F4] [text-wrap:balance]">
              {t.title}
            </h2>
          </div>
          <div className="lg:col-span-7 flex items-end">
            <p className="text-sm sm:text-base leading-relaxed text-[#D7DEC9] max-w-[65ch]">
              {t.subtitle}
            </p>
          </div>
        </div>

        {/* 3-Column Animated Impact Counters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 pb-12 border-b border-[#46573C]">
          {t.metrics.map((metric) => (
            <div
              key={metric.label}
              className="p-6 rounded-xl bg-[#36442E] border border-[#495B3E]"
            >
              <p className="text-xs font-medium tracking-wide text-[#C7D2BE] mb-3">
                {metric.unit}
              </p>
              <div className="mb-2">
                <AnimatedCounter
                  target={metric.value}
                  suffix={metric.suffix}
                  trigger={inView}
                  locale={locale}
                />
              </div>
              <h3 className="text-sm sm:text-base font-semibold text-[#F9F8F4] mb-2">
                {metric.label}
              </h3>
              <p className="text-xs leading-relaxed text-[#D7DEC9]/90">{metric.detail}</p>
            </div>
          ))}
        </div>

        {/* Interactive Step Impact Simulator */}
        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F9F8F4]">
              {t.simulatorTitle}
            </h3>
            <p className="text-xs sm:text-sm text-[#D7DEC9] leading-relaxed">
              {t.simulatorDesc}
            </p>

            <div className="pt-2 space-y-3">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <label htmlFor="pairs-range" className="font-medium text-[#F9F8F4]">
                  {t.pairsLabel}
                </label>
                <span className="font-mono font-semibold text-[#F9F8F4] tabular-nums">
                  {pairsCount} {t.pairsUnit}
                </span>
              </div>

              <input
                id="pairs-range"
                type="range"
                min={1}
                max={25}
                value={pairsCount}
                onChange={(e) => setPairsCount(Number(e.target.value))}
                className="w-full accent-[#EAE4D7] cursor-pointer h-2 bg-[#495B3E] rounded-lg"
              />

              <div className="flex flex-wrap gap-2 pt-1">
                {[1, 3, 10, 25].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setPairsCount(preset)}
                    className={`px-3 py-1.5 text-xs font-mono rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                      pairsCount === preset
                        ? 'bg-[#EAE4D7] text-[#1E201D] border-[#EAE4D7] font-semibold'
                        : 'bg-transparent text-[#D7DEC9] border-[#526547] hover:border-[#EAE4D7]'
                    }`}
                  >
                    {preset} {t.pairsUnit}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-[#25301F] border border-[#425238]">
              <p className="text-xs text-[#C7D2BE] mb-2">{t.bottlesDiverted}</p>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#F9F8F4] tabular-nums">
                {new Intl.NumberFormat(locale).format(estimatedBottles)}
              </p>
            </div>
            <div className="p-5 rounded-xl bg-[#25301F] border border-[#425238]">
              <p className="text-xs text-[#C7D2BE] mb-2">{t.waterSaved}</p>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#F9F8F4] tabular-nums">
                {new Intl.NumberFormat(locale).format(estimatedWater)} L
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
