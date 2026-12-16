import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, ShoppingBag, Volume2, VolumeX, X } from 'lucide-react';
import { COMPANY_MENUS, CompanyMenuId } from '../data/companyDossier';
import { Language, TRANSLATIONS } from '../data/content';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  isSpeaking: boolean;
  onToggleSpeech: () => void;
  cartCount: number;
  onOpenCart: () => void;
  activeView: 'storefront' | 'company';
  activeCompanyMenu: CompanyMenuId;
  onSelectCompanyMenu: (menuId: CompanyMenuId) => void;
  onNavigateSection: (sectionId: string) => void;
}

export function Navbar({
  lang,
  onToggleLang,
  isSpeaking,
  onToggleSpeech,
  cartCount,
  onOpenCart,
  activeView,
  activeCompanyMenu,
  onSelectCompanyMenu,
  onNavigateSection,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [companyDropdownOpen, setCompanyDropdownOpen] = useState(false);
  const [mobileCompanyExpanded, setMobileCompanyExpanded] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setCompanyDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCompanyDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navLinks = [
    { id: 'beranda', label: t.nav.home },
    { id: 'tentang-kami', label: t.nav.about },
    { id: 'produk', label: t.nav.products },
    { id: 'mix-match', label: t.nav.mixMatch },
    { id: 'dampak', label: t.nav.impact },
    { id: 'ulasan', label: t.nav.feedback },
  ];

  const companyLabel = lang === 'id' ? 'Perusahaan' : 'Company';

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    setCompanyDropdownOpen(false);
    onNavigateSection(sectionId);
  };

  const handlePickCompanyItem = (menuId: CompanyMenuId) => {
    setCompanyDropdownOpen(false);
    setMobileMenuOpen(false);
    onSelectCompanyMenu(menuId);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F9F8F4]/95 backdrop-blur-md border-b border-[#E2DDD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand logo + wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('beranda')}
          className="group inline-flex items-center gap-2.5 font-display text-lg sm:text-xl font-semibold tracking-tight text-[#1E201D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F] rounded-lg py-0.5 pr-1"
        >
          <svg
            viewBox="0 0 36 36"
            aria-hidden="true"
            className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 text-[#4A5D3F] group-hover:text-[#38482F] transition-colors duration-200"
          >
            <rect width="36" height="36" rx="9.5" fill="currentColor" />
            <path
              d="M24.8 10.6 C16.0 10.4 10.8 16.0 12.1 24.4 C12.2 24.9 12.7 25.1 13.1 25.1 C20.4 26.2 25.3 20.4 24.8 10.6 Z"
              fill="#F9F8F4"
            />
            <path
              d="M11.6 25.5 C13.5 21.4 16.6 18.0 21.4 15.4 C17.6 18.6 14.9 21.8 13.4 25.9 Z"
              fill="currentColor"
            />
          </svg>
          <span>ERKAJA ReStep</span>
        </button>

        {/* Zone 2: Center navigation links + Perusahaan Dropdown */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center justify-center gap-4 xl:gap-6"
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLinkClick(link.id)}
              className="text-sm font-medium text-[#5C5E58] hover:text-[#1E201D] transition-colors duration-200 whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F] rounded-sm py-1"
            >
              {link.label}
            </button>
          ))}

          {/* Perusahaan Dropdown Trigger */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={companyDropdownOpen}
              aria-haspopup="menu"
              onClick={() => setCompanyDropdownOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 underline-offset-4 py-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F] ${
                activeView === 'company' || companyDropdownOpen
                  ? 'text-[#4A5D3F] underline'
                  : 'text-[#1E201D] hover:text-[#4A5D3F] hover:underline'
              }`}
            >
              <span>{companyLabel}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  companyDropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {companyDropdownOpen && (
              <div
                role="menu"
                aria-label={companyLabel}
                className="absolute left-1/2 -translate-x-1/2 mt-3 w-80 bg-[#FFFFFF] border border-[#E2DDD0] rounded-xl shadow-xl p-2 z-50 max-h-[75vh] overflow-y-auto"
              >
                <div className="px-3 py-2 border-b border-[#EFECE3] mb-1">
                  <p className="text-[11px] font-semibold text-[#4A5D3F]">
                    {lang === 'id'
                      ? 'Pilih Menu Perusahaan (Terpisah 1–11)'
                      : 'Select Company Section (1–11)'}
                  </p>
                </div>
                {COMPANY_MENUS.map((item) => {
                  const isSelected =
                    activeView === 'company' && activeCompanyMenu === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitem"
                      onClick={() => handlePickCompanyItem(item.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-start gap-2.5 ${
                        isSelected
                          ? 'bg-[#4A5D3F] text-[#F9F8F4]'
                          : 'text-[#1E201D] hover:bg-[#F2EFE7]'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs pt-0.5 tabular-nums shrink-0 ${
                          isSelected ? 'text-[#DCE5D5]' : 'text-[#4A5D3F]'
                        }`}
                      >
                        {item.number}
                      </span>
                      <span className="text-xs font-medium leading-snug">
                        {lang === 'id' ? item.title : item.titleEn}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Interactive right controls (Language Toggle, TTS Bacakan, Bag) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* ID / EN Toggle */}
          <div
            role="group"
            aria-label="Language switch"
            className="flex items-center p-0.5 bg-[#EFECE3] border border-[#E2DDD0] rounded-lg"
          >
            <button
              type="button"
              onClick={() => onToggleLang('id')}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[32px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F] ${
                lang === 'id'
                  ? 'bg-[#4A5D3F] text-[#F9F8F4]'
                  : 'text-[#5C5E58] hover:text-[#1E201D]'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[32px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F] ${
                lang === 'en'
                  ? 'bg-[#4A5D3F] text-[#F9F8F4]'
                  : 'text-[#5C5E58] hover:text-[#1E201D]'
              }`}
            >
              EN
            </button>
          </div>

          {/* Accessibility Read Aloud ("Bacakan") */}
          <button
            type="button"
            onClick={onToggleSpeech}
            aria-pressed={isSpeaking}
            title={isSpeaking ? t.controls.stopReading : t.controls.readAloud}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F] ${
              isSpeaking
                ? 'bg-[#4A5D3F] text-[#F9F8F4] border-[#4A5D3F]'
                : 'bg-[#FFFFFF] text-[#1E201D] border-[#E2DDD0] hover:border-[#4A5D3F]'
            }`}
          >
            {isSpeaking ? (
              <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {isSpeaking ? t.controls.stopReading : t.controls.readAloud}
            </span>
          </button>

          {/* Shopping Bag */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={t.controls.bag}
            className="relative inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-[#1E201D] text-[#F9F8F4] hover:bg-[#38482F] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="tabular-nums font-mono">{cartCount}</span>
          </button>

          {/* Mobile Nav Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.controls.close : t.controls.menu}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2DDD0] bg-[#FFFFFF] text-[#1E201D] hover:bg-[#F2EFE7] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-[#E2DDD0] bg-[#F9F8F4] px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto"
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLinkClick(link.id)}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium text-[#1E201D] hover:bg-[#F2EFE7] rounded-lg transition-colors"
            >
              {link.label}
            </button>
          ))}

          <div className="pt-1 border-t border-[#E2DDD0]">
            <button
              type="button"
              onClick={() => setMobileCompanyExpanded((prev) => !prev)}
              className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#4A5D3F] hover:bg-[#F2EFE7] rounded-lg transition-colors"
            >
              <span>{companyLabel}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileCompanyExpanded ? 'rotate-180' : ''
                }`}
              />
            </button>

            {mobileCompanyExpanded && (
              <div className="mt-1 pl-3 space-y-1">
                {COMPANY_MENUS.map((item) => {
                  const isSelected =
                    activeView === 'company' && activeCompanyMenu === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handlePickCompanyItem(item.id)}
                      className={`w-full text-left px-3 py-2 text-xs rounded-lg flex items-center gap-2 ${
                        isSelected
                          ? 'bg-[#4A5D3F] text-[#F9F8F4] font-semibold'
                          : 'text-[#5C5E58] hover:bg-[#F2EFE7] hover:text-[#1E201D]'
                      }`}
                    >
                      <span className="font-mono">{item.number}.</span>
                      <span>{lang === 'id' ? item.title : item.titleEn}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
