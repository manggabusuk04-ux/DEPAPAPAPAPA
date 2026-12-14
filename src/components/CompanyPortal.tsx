import { ArrowLeft, ArrowRight } from 'lucide-react';
import { COMPANY_MENUS, CompanyMenuId } from '../data/companyDossier';
import { Language } from '../data/content';
import { EnvironmentModule } from './company/EnvironmentModule';
import { EsgModule } from './company/EsgModule';
import { HrmModule } from './company/HrmModule';
import { MacroModule } from './company/MacroModule';
import { ManagementModule } from './company/ManagementModule';
import { MarketingModule } from './company/MarketingModule';
import { MicroModule } from './company/MicroModule';
import { OperationsModule } from './company/OperationsModule';
import { OwnershipModule } from './company/OwnershipModule';
import { ProfileModule } from './company/ProfileModule';
import { UmkmModule } from './company/UmkmModule';

interface CompanyPortalProps {
  lang: Language;
  activeMenu: CompanyMenuId;
  onSelectMenu: (id: CompanyMenuId) => void;
  onBackToStorefront: () => void;
}

function renderActiveModule(activeMenu: CompanyMenuId) {
  switch (activeMenu) {
    case 'profile':
      return <ProfileModule />;
    case 'environment':
      return <EnvironmentModule />;
    case 'ownership':
      return <OwnershipModule />;
    case 'umkm':
      return <UmkmModule />;
    case 'micro':
      return <MicroModule />;
    case 'macro':
      return <MacroModule />;
    case 'management':
      return <ManagementModule />;
    case 'marketing':
      return <MarketingModule />;
    case 'operations':
      return <OperationsModule />;
    case 'hrm':
      return <HrmModule />;
    case 'esg':
      return <EsgModule />;
  }
}

export function CompanyPortal({
  lang,
  activeMenu,
  onSelectMenu,
  onBackToStorefront,
}: CompanyPortalProps) {
  const activeIndex = COMPANY_MENUS.findIndex((m) => m.id === activeMenu);
  const currentMeta = COMPANY_MENUS[activeIndex] ?? COMPANY_MENUS[0];
  const prevMenu = activeIndex > 0 ? COMPANY_MENUS[activeIndex - 1] : null;
  const nextMenu = activeIndex < COMPANY_MENUS.length - 1 ? COMPANY_MENUS[activeIndex + 1] : null;

  const handleChangeMenu = (id: CompanyMenuId) => {
    onSelectMenu(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="bg-[#F9F8F4] min-h-screen border-b border-[#E2DDD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
        {/* Top Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E2DDD0]">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#4A5D3F] mb-1">
              {lang === 'id'
                ? `Menu Perusahaan · Bagian ${currentMeta.number} dari 11`
                : `Company Menu · Section ${currentMeta.number} of 11`}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E201D]">
              {lang === 'id' ? currentMeta.title : currentMeta.titleEn}
            </h1>
          </div>

          <button
            type="button"
            onClick={onBackToStorefront}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg border border-[#D4CFC2] bg-[#FFFFFF] text-[#1E201D] hover:bg-[#F2EFE7] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{lang === 'id' ? 'Kembali ke Beranda Toko' : 'Back to Storefront'}</span>
          </button>
        </div>

        {/* Mobile Quick Switcher */}
        <div className="lg:hidden mb-6 -mx-4 px-4 overflow-x-auto pb-2">
          <div className="flex items-center gap-2 w-max">
            {COMPANY_MENUS.map((item) => {
              const isActive = item.id === activeMenu;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleChangeMenu(item.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#4A5D3F] text-[#F9F8F4] border-[#4A5D3F]'
                      : 'bg-[#FFFFFF] text-[#5C5E58] border-[#E2DDD0] hover:text-[#1E201D]'
                  }`}
                >
                  <span className="font-mono mr-1.5">{item.number}.</span>
                  {lang === 'id' ? item.title : item.titleEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Layout: Sticky Left Menu + Active Isolated Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Desktop Left Sidebar */}
          <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-24 bg-[#FFFFFF] border border-[#E2DDD0] rounded-xl p-3">
            <p className="px-3 pt-2 pb-3 text-xs font-semibold text-[#5C5E58] border-b border-[#EFECE3] mb-2">
              {lang === 'id' ? 'Daftar Menu Perusahaan' : 'Company Directory'}
            </p>
            <nav aria-label="Menu Perusahaan" className="space-y-1">
              {COMPANY_MENUS.map((item) => {
                const isActive = item.id === activeMenu;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleChangeMenu(item.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors flex items-start gap-2.5 ${
                      isActive
                        ? 'bg-[#4A5D3F] text-[#F9F8F4]'
                        : 'text-[#1E201D] hover:bg-[#F2EFE7]'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs pt-0.5 tabular-nums shrink-0 ${
                        isActive ? 'text-[#DCE5D5]' : 'text-[#4A5D3F]'
                      }`}
                    >
                      {item.number}
                    </span>
                    <span className="text-xs sm:text-sm font-medium leading-snug">
                      {lang === 'id' ? item.title : item.titleEn}
                    </span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Active Separated Module Container */}
          <div className="lg:col-span-8 xl:col-span-9">
            <div className="bg-[#FFFFFF] border border-[#E2DDD0] rounded-xl p-6 sm:p-8 lg:p-10">
              {/* Module Subheader */}
              <div className="pb-6 mb-8 border-b border-[#EFECE3]">
                <span className="font-mono text-xs font-semibold text-[#4A5D3F] tabular-nums">
                  {lang === 'id' ? `MENU ${currentMeta.number}` : `MODULE ${currentMeta.number}`}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E201D] mt-1">
                  {lang === 'id' ? currentMeta.title : currentMeta.titleEn}
                </h2>
                <p className="text-sm text-[#5C5E58] mt-1.5">
                  {lang === 'id' ? currentMeta.subtitle : currentMeta.subtitleEn}
                </p>
              </div>

              {/* Render ONLY the currently selected isolated module */}
              {renderActiveModule(activeMenu)}

              {/* Bottom Prev / Next Navigation */}
              <div className="mt-10 pt-6 border-t border-[#EFECE3] flex flex-wrap items-center justify-between gap-4">
                {prevMenu ? (
                  <button
                    type="button"
                    onClick={() => handleChangeMenu(prevMenu.id)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg border border-[#D4CFC2] text-[#1E201D] hover:bg-[#F2EFE7] transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>
                      {prevMenu.number}. {lang === 'id' ? prevMenu.title : prevMenu.titleEn}
                    </span>
                  </button>
                ) : (
                  <div />
                )}

                {nextMenu && (
                  <button
                    type="button"
                    onClick={() => handleChangeMenu(nextMenu.id)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg bg-[#4A5D3F] text-[#F9F8F4] hover:bg-[#38482F] transition-colors"
                  >
                    <span>
                      {nextMenu.number}. {lang === 'id' ? nextMenu.title : nextMenu.titleEn}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
