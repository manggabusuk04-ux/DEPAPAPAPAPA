/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AccessibilityWidget } from './components/AccessibilityWidget';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { CompanyPortal } from './components/CompanyPortal';
import { EcoImpactSection } from './components/EcoImpactSection';
import { FeedbackSection } from './components/FeedbackSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MixMatchSection } from './components/MixMatchSection';
import { Navbar } from './components/Navbar';
import { ProductCatalog } from './components/ProductCatalog';
import { AccessibilityProvider, useAccessibility } from './context/AccessibilityContext';
import { CompanyMenuId, getCompanyTtsText } from './data/companyDossier';
import { Language, Product, ProductColorVariant, ProductSize, TRANSLATIONS } from './data/content';
import { MixMatchSlot } from './data/mixMatch';

interface AppShellProps {
  lang: Language;
  onChangeLang: (nextLang: Language) => void;
}

function AppShell({ lang, onChangeLang }: AppShellProps) {
  const { speechStatus, playPageNarration, stopSpeech } = useAccessibility();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeView, setActiveView] = useState<'storefront' | 'company'>('storefront');
  const [activeCompanyMenu, setActiveCompanyMenu] = useState<CompanyMenuId>('profile');

  const isSpeaking = speechStatus !== 'idle';
  const t = TRANSLATIONS[lang];
  const spokenSummary =
    activeView === 'company'
      ? getCompanyTtsText(activeCompanyMenu, lang)
      : `${t.tts.intro} ${t.about.visionTitle}: ${t.about.visionBody}`;

  const handleToggleLang = useCallback(
    (nextLang: Language) => {
      if (nextLang !== lang) {
        stopSpeech();
        onChangeLang(nextLang);
      }
    },
    [lang, onChangeLang, stopSpeech]
  );

  const handleToggleSpeech = useCallback(() => {
    if (isSpeaking) {
      stopSpeech();
    } else {
      playPageNarration(spokenSummary);
    }
  }, [isSpeaking, playPageNarration, spokenSummary, stopSpeech]);

  const handleSelectCompanyMenu = useCallback(
    (menuId: CompanyMenuId = 'profile') => {
      stopSpeech();
      setActiveCompanyMenu(menuId);
      setActiveView('company');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [stopSpeech]
  );

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      stopSpeech();
      if (activeView !== 'storefront') {
        setActiveView('storefront');
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          el?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [activeView, stopSpeech]
  );

  const handleBuyProduct = useCallback(
    (
      product: Product,
      size: ProductSize,
      color: ProductColorVariant,
      unitPrice: number
    ) => {
      setCartItems((prev) => {
        const existing = prev.find(
          (item) =>
            item.product.id === product.id &&
            item.size === size &&
            item.color.id === color.id
        );
        if (existing) {
          return prev.map((item) =>
            item.product.id === product.id &&
            item.size === size &&
            item.color.id === color.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        return [...prev, { product, size, color, unitPrice, quantity: 1 }];
      });
      setIsCartOpen(true);
    },
    []
  );

  const handleAddOutfitToCart = useCallback(
    (
      entries: Array<{
        product: Product;
        size: ProductSize;
        color: ProductColorVariant;
        unitPrice: number;
        mixMatchSlot?: MixMatchSlot;
      }>
    ) => {
      if (entries.length === 0) return;
      setCartItems((prev) => {
        const next = [...prev];
        entries.forEach(({ product, size, color, unitPrice, mixMatchSlot }) => {
          const idx = next.findIndex(
            (item) =>
              item.product.id === product.id &&
              item.size === size &&
              item.color.id === color.id
          );
          if (idx >= 0) {
            next[idx] = {
              ...next[idx],
              quantity: next[idx].quantity + 1,
              mixMatchSlot: next[idx].mixMatchSlot ?? mixMatchSlot,
            };
          } else {
            next.push({ product, size, color, unitPrice, quantity: 1, mixMatchSlot });
          }
        });
        return next;
      });
    },
    []
  );

  const handleUpdateQty = useCallback(
    (productId: string, size: ProductSize, colorId: string, delta: number) => {
      setCartItems((prev) =>
        prev
          .map((item) =>
            item.product.id === productId &&
            item.size === size &&
            item.color.id === colorId
              ? { ...item, quantity: item.quantity + delta }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const handleRemoveItem = useCallback(
    (productId: string, size: ProductSize, colorId: string) => {
      setCartItems((prev) =>
        prev.filter(
          (item) =>
            !(
              item.product.id === productId &&
              item.size === size &&
              item.color.id === colorId
            )
        )
      );
    },
    []
  );

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F4] text-[#1E201D]">
      <Navbar
        lang={lang}
        onToggleLang={handleToggleLang}
        isSpeaking={isSpeaking}
        onToggleSpeech={handleToggleSpeech}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        activeView={activeView}
        activeCompanyMenu={activeCompanyMenu}
        onSelectCompanyMenu={handleSelectCompanyMenu}
        onNavigateSection={handleNavigateSection}
      />

      <main className="flex-1">
        {activeView === 'company' ? (
          <CompanyPortal
            lang={lang}
            activeMenu={activeCompanyMenu}
            onSelectMenu={(menuId) => {
              stopSpeech();
              setActiveCompanyMenu(menuId);
            }}
            onBackToStorefront={() => handleNavigateSection('beranda')}
          />
        ) : (
          <>
            <HeroSection lang={lang} />
            <AboutSection lang={lang} />
            <ProductCatalog lang={lang} onBuyProduct={handleBuyProduct} />
            <MixMatchSection
              lang={lang}
              onAddOutfitToCart={handleAddOutfitToCart}
              onOpenCart={() => setIsCartOpen(true)}
            />
            <EcoImpactSection lang={lang} />
            <FeedbackSection lang={lang} />
          </>
        )}
      </main>

      <Footer
        lang={lang}
        onNavigateSection={handleNavigateSection}
        onSelectCompanyMenu={() => handleSelectCompanyMenu('profile')}
      />

      <CartDrawer
        lang={lang}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <AccessibilityWidget fallbackSpeechText={spokenSummary} />
    </div>
  );
}

const QRIS_TARGET_IMAGE =
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_21.49.55_686097b8.jpeg';

export default function App() {
  const [lang, setLang] = useState<Language>('id');
  const [isQrisView, setIsQrisView] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('qris') === '1';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  if (isQrisView) {
    return (
      <div className="min-h-screen bg-[#111210] text-[#F9F8F4] flex flex-col items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-md flex flex-col items-center gap-4">
          <div className="w-full overflow-hidden rounded-2xl border border-[#2F332D] bg-[#1A1C19] shadow-2xl">
            <img
              src={QRIS_TARGET_IMAGE}
              alt="ERKAJA ReStep QRIS"
              className="w-full max-h-[82vh] object-contain mx-auto"
            />
          </div>
          <button
            type="button"
            onClick={() => {
              const url = new URL(window.location.href);
              url.searchParams.delete('qris');
              window.history.replaceState({}, '', url.pathname + url.search + url.hash);
              setIsQrisView(false);
            }}
            className="px-5 py-2.5 rounded-lg bg-[#4A5D3F] text-[#F9F8F4] text-sm font-semibold hover:bg-[#38482F] transition-colors"
          >
            {lang === 'id' ? 'Kembali ke ERKAJA ReStep' : 'Back to ERKAJA ReStep'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <AccessibilityProvider lang={lang}>
      <AppShell lang={lang} onChangeLang={setLang} />
    </AccessibilityProvider>
  );
}
