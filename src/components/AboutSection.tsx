import { useState } from 'react';
import { Check, Copy, MapPin } from 'lucide-react';
import { Language, TRANSLATIONS } from '../data/content';
import { OrganizationStructure } from './OrganizationStructure';

interface AboutSectionProps {
  lang: Language;
}

type ManagementTab = 'managers' | 'poac' | 'targets';

export function AboutSection({ lang }: AboutSectionProps) {
  const [activeTab, setActiveTab] = useState<ManagementTab>('managers');
  const [addressCopied, setAddressCopied] = useState(false);
  const t = TRANSLATIONS[lang].about;
  const m = t.managementTabs;

  const handleCopyAddress = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(t.locationAddress).catch(() => {});
    }
    setAddressCopied(true);
    window.setTimeout(() => setAddressCopied(false), 1800);
  };

  const pillars = [
    {
      index: '01',
      title: t.visionTitle,
      body: t.visionBody,
    },
    {
      index: '02',
      title: t.missionTitle,
      body: t.missionBody,
    },
    {
      index: '03',
      title: t.umkmTitle,
      body: t.umkmBody,
    },
  ];

  return (
    <section id="tentang-kami" className="border-b border-[#E2DDD0] bg-[#F2EFE7]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 lg:mb-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#4A5D3F] mb-3">
              {t.kicker}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight text-[#1E201D] [text-wrap:balance]">
              {t.title}
            </h2>
          </div>
          <div className="lg:col-span-7 flex items-end">
            <p className="text-base sm:text-lg leading-relaxed text-[#5C5E58] max-w-[65ch]">
              {t.lead}
            </p>
          </div>
        </div>

        {/* Clean 3-column typographic pillars separated by hairline top rules */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {pillars.map((item) => (
            <article key={item.index} className="pt-6 border-t border-[#D4CFC2]">
              <p className="font-mono text-xs text-[#4A5D3F] mb-2 tabular-nums">{item.index}</p>
              <h3 className="font-display text-xl font-semibold text-[#1E201D] mb-3">
                {item.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#5C5E58]">
                {item.body}
              </p>
            </article>
          ))}
        </div>

        {/* Clean inline governance summary */}
        <div className="mt-10 pt-6 border-t border-[#E2DDD0] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-[#4A5D3F]">
          {t.governancePoints.map((point, idx) => (
            <span key={point} className="inline-flex items-center gap-6">
              <span>{point}</span>
              {idx < t.governancePoints.length - 1 && (
                <span aria-hidden="true" className="hidden sm:inline text-[#C8C2B4]">
                  /
                </span>
              )}
            </span>
          ))}
        </div>

        {/* Company Location Card */}
        <div className="mt-8 p-5 sm:p-6 rounded-xl bg-[#FFFFFF] border border-[#E2DDD0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-[#E9EDE4] text-[#4A5D3F] flex items-center justify-center shrink-0 mt-0.5">
              <MapPin className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-wider text-[#4A5D3F]">
                {t.locationTitle}
              </p>
              <h3 className="font-display text-base sm:text-lg font-semibold text-[#1E201D]">
                {t.locationOffice}
              </h3>
              <p className="text-xs sm:text-sm text-[#5C5E58] leading-relaxed">
                <strong className="font-semibold text-[#1E201D]">
                  {t.locationAddressLabel}
                </strong>{' '}
                {t.locationAddress}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyAddress}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D4CFC2] bg-[#F9F8F4] text-xs font-semibold text-[#1E201D] hover:bg-[#EFECE3] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
          >
            {addressCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#4A5D3F]" aria-hidden="true" />
                <span className="text-[#4A5D3F]">{t.copiedAddress}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#5C5E58]" aria-hidden="true" />
                <span>{t.copyAddress}</span>
              </>
            )}
          </button>
        </div>

        {/* Organizational Chart Branching Below Vision & Mission */}
        <div className="mt-12 pt-10 border-t border-[#D4CFC2]">
          <OrganizationStructure
            lang={lang}
            title={t.orgChartTitle}
            subtitle={t.orgChartSubtitle}
          />
        </div>

        {/* Interactive Management Governance Block: Manager Levels & Skills, POAC, Targets & Evaluation */}
        <div className="mt-12 pt-10 border-t border-[#D4CFC2]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1E201D]">
              {m.sectionTitle}
            </h3>

            <div
              role="tablist"
              aria-label={m.sectionTitle}
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#E7E2D6] border border-[#D4CFC2] rounded-lg self-start lg:self-auto"
            >
              {[
                { id: 'managers' as const, label: m.tabManagers },
                { id: 'poac' as const, label: m.tabPoac },
                { id: 'targets' as const, label: m.tabTargets },
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F] ${
                      isActive
                        ? 'bg-[#FFFFFF] text-[#1E201D] shadow-xs'
                        : 'text-[#5C5E58] hover:text-[#1E201D]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab 1: Tingkatan & Keterampilan Manajer */}
          {activeTab === 'managers' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {m.managers.map((mgr) => (
                <article
                  key={mgr.tier}
                  className="bg-[#FFFFFF] border border-[#E2DDD0] rounded-xl p-6 flex flex-col justify-between space-y-5"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#4A5D3F] mb-1">{mgr.tier}</p>
                    <h4 className="font-display text-lg font-semibold text-[#1E201D] mb-2">
                      {mgr.role}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#5C5E58] leading-relaxed">
                      {mgr.description}
                    </p>
                  </div>

                  {/* Managerial Skills Breakdown */}
                  <div className="pt-4 border-t border-[#EFECE3] space-y-2.5">
                    {[
                      {
                        label: 'Conceptual Skill',
                        pct: mgr.skills.conceptual,
                      },
                      {
                        label: 'Human Skill',
                        pct: mgr.skills.human,
                      },
                      {
                        label: 'Technical Skill',
                        pct: mgr.skills.technical,
                      },
                    ].map((sk) => (
                      <div key={sk.label} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-[#5C5E58]">{sk.label}</span>
                          <span className="font-mono font-medium text-[#1E201D] tabular-nums">
                            {sk.pct}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-[#F2EFE7] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#4A5D3F] rounded-full"
                            style={{ width: `${sk.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Tab 2: Contoh POAC di Perusahaan ERKAJA */}
          {activeTab === 'poac' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {m.poac.map((item) => (
                <article
                  key={item.code}
                  className="bg-[#FFFFFF] border border-[#E2DDD0] rounded-xl p-6 space-y-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-md bg-[#4A5D3F] text-[#F9F8F4] font-mono text-xs font-semibold inline-flex items-center justify-center shrink-0">
                      {item.code}
                    </span>
                    <h4 className="font-display text-lg font-semibold text-[#1E201D]">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-sm text-[#5C5E58] leading-relaxed">{item.example}</p>
                </article>
              ))}
            </div>
          )}

          {/* Tab 3: Target & Evaluasi */}
          {activeTab === 'targets' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {m.targets.map((row) => (
                <article
                  key={row.area}
                  className="bg-[#FFFFFF] border border-[#E2DDD0] rounded-xl p-6 space-y-3"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-[#EFECE3]">
                    <h4 className="font-display text-lg font-semibold text-[#1E201D]">
                      {row.area}
                    </h4>
                    <span className="font-mono text-xs font-semibold text-[#4A5D3F] tabular-nums">
                      {row.target}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#5C5E58] leading-relaxed">
                    <strong className="text-[#1E201D]">
                      {lang === 'id' ? 'Evaluasi:' : 'Evaluation:'}
                    </strong>{' '}
                    {row.evaluation}
                  </p>
                  <p className="text-xs sm:text-sm text-[#38482F] leading-relaxed bg-[#F9F8F4] p-3 rounded-lg border border-[#EFECE3]">
                    <strong className="text-[#1E201D]">
                      {lang === 'id' ? 'Tindak Lanjut:' : 'Action Plan:'}
                    </strong>{' '}
                    {row.action}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
