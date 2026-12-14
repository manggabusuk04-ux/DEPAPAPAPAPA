import { useState } from 'react';
import { Instagram, Linkedin, Mail, Youtube, X } from 'lucide-react';
import { Language, TRANSLATIONS } from '../data/content';

interface FooterProps {
  lang: Language;
  onNavigateSection: (sectionId: string) => void;
  onSelectCompanyMenu: () => void;
}

export function Footer({ lang, onNavigateSection, onSelectCompanyMenu }: FooterProps) {
  const [activeModal, setActiveModal] = useState<'ethics' | 'team' | null>(null);
  const t = TRANSLATIONS[lang];

  return (
    <>
      <footer className="bg-[#1E201D] text-[#EAE4D7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#343732]">
            {/* Brand Column */}
            <div className="md:col-span-5 space-y-3">
              <p className="font-display text-xl font-semibold text-[#F9F8F4]">
                ERKAJA ReStep
              </p>
              <p className="text-sm text-[#B7B4AA] max-w-sm leading-relaxed">
                {t.footer.tagline}
              </p>
            </div>

            {/* Navigation Column */}
            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold tracking-wider text-[#F9F8F4]">
                {t.footer.sectionsTitle}
              </h3>
              <ul className="space-y-2 text-sm text-[#B7B4AA]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateSection('beranda')}
                    className="hover:text-[#F9F8F4] transition-colors text-left"
                  >
                    {t.nav.home}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateSection('tentang-kami')}
                    className="hover:text-[#F9F8F4] transition-colors text-left"
                  >
                    {t.nav.about}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateSection('produk')}
                    className="hover:text-[#F9F8F4] transition-colors text-left"
                  >
                    {t.nav.products}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateSection('dampak')}
                    className="hover:text-[#F9F8F4] transition-colors text-left"
                  >
                    {t.nav.impact}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateSection('ulasan')}
                    className="hover:text-[#F9F8F4] transition-colors text-left"
                  >
                    {t.nav.feedback}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onSelectCompanyMenu}
                    className="hover:text-[#F9F8F4] transition-colors text-left"
                  >
                    {lang === 'id' ? 'Perusahaan (11 Menu)' : 'Company (11 Menus)'}
                  </button>
                </li>
              </ul>
            </div>

            {/* Governance Links ("Kode Etik", "Tim Pengurus") */}
            <div className="md:col-span-2 space-y-3">
              <h3 className="text-xs font-semibold tracking-wider text-[#F9F8F4]">
                {t.footer.linksTitle}
              </h3>
              <ul className="space-y-2 text-sm text-[#B7B4AA]">
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('ethics')}
                    className="hover:text-[#F9F8F4] transition-colors text-left underline-offset-4 hover:underline"
                  >
                    {t.footer.ethics}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('team')}
                    className="hover:text-[#F9F8F4] transition-colors text-left underline-offset-4 hover:underline"
                  >
                    {t.footer.team}
                  </button>
                </li>
              </ul>
            </div>

            {/* Social Media Icons */}
            <div className="md:col-span-2 space-y-3">
              <h3 className="text-xs font-semibold tracking-wider text-[#F9F8F4]">
                {t.footer.socialTitle}
              </h3>
              <div className="flex items-center gap-3">
                <a
                  href="#beranda"
                  aria-label="Instagram ERKAJA ReStep"
                  className="w-10 h-10 rounded-lg border border-[#3B3E38] inline-flex items-center justify-center text-[#D7D4CA] hover:text-[#F9F8F4] hover:border-[#8BA07E] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#beranda"
                  aria-label="LinkedIn ERKAJA ReStep"
                  className="w-10 h-10 rounded-lg border border-[#3B3E38] inline-flex items-center justify-center text-[#D7D4CA] hover:text-[#F9F8F4] hover:border-[#8BA07E] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="#beranda"
                  aria-label="YouTube ERKAJA ReStep"
                  className="w-10 h-10 rounded-lg border border-[#3B3E38] inline-flex items-center justify-center text-[#D7D4CA] hover:text-[#F9F8F4] hover:border-[#8BA07E] transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href="mailto:halo@erkajarestep.id"
                  aria-label="Email ERKAJA ReStep"
                  className="w-10 h-10 rounded-lg border border-[#3B3E38] inline-flex items-center justify-center text-[#D7D4CA] hover:text-[#F9F8F4] hover:border-[#8BA07E] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9C998F]">
            <p>{t.footer.copyright}</p>
            <p>Bandung · Jawa Barat, Indonesia</p>
          </div>
        </div>
      </footer>

      {/* Modal for Kode Etik / Tim Pengurus */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            activeModal === 'ethics' ? t.modals.ethicsTitle : t.modals.teamTitle
          }
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={() => setActiveModal(null)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />
          <div
            data-a11y-filter-target="true"
            className="relative z-10 w-full max-w-2xl bg-[#F9F8F4] border border-[#E2DDD0] rounded-xl p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#1E201D]">
                  {activeModal === 'ethics' ? t.modals.ethicsTitle : t.modals.teamTitle}
                </h2>
                <p className="text-sm text-[#5C5E58] mt-1">
                  {activeModal === 'ethics' ? t.modals.ethicsSubtitle : t.modals.teamSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label={t.controls.close}
                className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-[#5C5E58] hover:text-[#1E201D] hover:bg-[#EFECE3]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeModal === 'ethics' ? (
              <div className="space-y-5">
                {t.modals.ethicsItems.map((item) => (
                  <div
                    key={item.heading}
                    className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E2DDD0]"
                  >
                    <h3 className="font-display text-base font-semibold text-[#1E201D] mb-1.5">
                      {item.heading}
                    </h3>
                    <p className="text-sm text-[#5C5E58] leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {t.modals.teamMembers.map((member) => (
                  <div
                    key={member.name}
                    className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E2DDD0]"
                  >
                    <p className="text-xs font-medium text-[#4A5D3F] mb-1">{member.role}</p>
                    <h3 className="font-display text-base font-semibold text-[#1E201D] mb-1.5">
                      {member.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C5E58] leading-relaxed">
                      {member.focus}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
