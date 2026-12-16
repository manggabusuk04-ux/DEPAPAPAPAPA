import { useEffect, useRef } from 'react';
import {
  Accessibility,
  ALargeSmall,
  Check,
  Contrast,
  Eye,
  Link2,
  Minus,
  MousePointer,
  MousePointerClick,
  Pause,
  Play,
  Plus,
  RotateCcw,
  ScanLine,
  Square,
  Type,
  Volume2,
  X,
  ZapOff,
} from 'lucide-react';
import {
  ColorFilterMode,
  useAccessibility,
} from '../context/AccessibilityContext';

interface AccessibilityWidgetProps {
  fallbackSpeechText: string;
}

const COLOR_FILTER_OPTIONS: {
  id: ColorFilterMode;
  labelId: string;
  labelEn: string;
  descId: string;
  descEn: string;
  swatchClass: string;
}[] = [
  {
    id: 'normal',
    labelId: 'Normal',
    labelEn: 'Normal',
    descId: 'Warna asli tampilan situs',
    descEn: 'Original site colors',
    swatchClass: 'bg-[#4A5D3F]',
  },
  {
    id: 'protanopia',
    labelId: 'Protanopia (Buta Merah)',
    labelEn: 'Protanopia (Red-Blind)',
    descId: 'Penyesuaian spektrum merah',
    descEn: 'Red spectrum compensation',
    swatchClass: 'bg-[#7A7735]',
  },
  {
    id: 'deuteranopia',
    labelId: 'Deuteranopia (Buta Hijau)',
    labelEn: 'Deuteranopia (Green-Blind)',
    descId: 'Penyesuaian spektrum hijau',
    descEn: 'Green spectrum compensation',
    swatchClass: 'bg-[#8D743B]',
  },
  {
    id: 'tritanopia',
    labelId: 'Tritanopia (Buta Biru)',
    labelEn: 'Tritanopia (Blue-Blind)',
    descId: 'Penyesuaian spektrum biru-kuning',
    descEn: 'Blue-yellow compensation',
    swatchClass: 'bg-[#3C6C6E]',
  },
  {
    id: 'grayscale',
    labelId: 'Monokrom / Grayscale',
    labelEn: 'Monochrome / Grayscale',
    descId: 'Tampilan hitam-putih penuh',
    descEn: 'Full black-and-white view',
    swatchClass: 'bg-[#5C5E58]',
  },
];

export function AccessibilityWidget({ fallbackSpeechText }: AccessibilityWidgetProps) {
  const {
    lang,
    settings,
    activeCount,
    speechSupported,
    speechStatus,
    clickToRead,
    isDrawerOpen,
    setIsDrawerOpen,
    setColorFilter,
    toggleSetting,
    stepFontScale,
    playPageNarration,
    pausePageNarration,
    resumePageNarration,
    stopSpeech,
    toggleClickToRead,
    resetAll,
  } = useAccessibility();

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const guideRef = useRef<HTMLDivElement | null>(null);
  const wasDrawerOpenRef = useRef(false);

  const isId = lang === 'id';

  // Reading Guide horizontal ruler tracking
  useEffect(() => {
    if (!settings.readingGuide) return;

    const updatePosition = (clientY: number) => {
      if (!guideRef.current) return;
      const clampedY = Math.max(0, Math.min(window.innerHeight - 6, clientY));
      guideRef.current.style.transform = `translate3d(0, ${clampedY}px, 0)`;
    };

    updatePosition(Math.round(window.innerHeight * 0.42));

    const handlePointerMove = (event: PointerEvent) => {
      updatePosition(event.clientY);
    };

    const handleMouseMove = (event: MouseEvent) => {
      updatePosition(event.clientY);
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        updatePosition(event.touches[0].clientY);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [settings.readingGuide]);

  // Keyboard Tab focus trap, Escape-to-close, and focus restoration
  useEffect(() => {
    if (isDrawerOpen) {
      wasDrawerOpenRef.current = true;
      const focusTimer = window.setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 20);

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          setIsDrawerOpen(false);
          return;
        }

        if (event.key === 'Tab' && drawerRef.current) {
          const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          );
          if (focusables.length === 0) return;

          const first = focusables[0];
          const last = focusables[focusables.length - 1];

          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => {
        window.clearTimeout(focusTimer);
        document.removeEventListener('keydown', handleKeyDown);
      };
    } else if (wasDrawerOpenRef.current) {
      wasDrawerOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [isDrawerOpen, setIsDrawerOpen]);

  const toggleItems: {
    key:
      | 'highContrast'
      | 'dyslexiaFont'
      | 'highlightLinks'
      | 'pauseAnimations'
      | 'readingGuide'
      | 'bigCursor';
    active: boolean;
    labelId: string;
    labelEn: string;
    descId: string;
    descEn: string;
    icon: typeof Contrast;
  }[] = [
    {
      key: 'highContrast',
      active: settings.highContrast,
      labelId: 'Mode Kontras Tinggi',
      labelEn: 'High Contrast Mode',
      descId: 'Latar gelap & teks kontras tinggi untuk low vision',
      descEn: 'Dark surface & high-contrast text for low vision',
      icon: Contrast,
    },
    {
      key: 'dyslexiaFont',
      active: settings.dyslexiaFont,
      labelId: 'Font Ramah Disleksia',
      labelEn: 'Dyslexia-Friendly Font',
      descId: 'Gunakan font Lexend tanpa cetak miring dengan jarak lega',
      descEn: 'Switch to upright Lexend font with open letterforms',
      icon: Type,
    },
    {
      key: 'highlightLinks',
      active: settings.highlightLinks,
      labelId: 'Sorot Tautan & Tombol',
      labelEn: 'Highlight Links & Buttons',
      descId: 'Garis bawah tebal dan bingkai jelas pada elemen klik',
      descEn: 'Thick underlines and bold outlines on interactive items',
      icon: Link2,
    },
    {
      key: 'pauseAnimations',
      active: settings.pauseAnimations,
      labelId: 'Hentikan Animasi',
      labelEn: 'Pause Animations',
      descId: 'Matikan seluruh transisi dan gerak otomatis di halaman',
      descEn: 'Disable all motion transitions and smooth scroll effects',
      icon: ZapOff,
    },
    {
      key: 'readingGuide',
      active: settings.readingGuide,
      labelId: 'Panduan Baca',
      labelEn: 'Reading Guide',
      descId: 'Garis bantu horizontal mengikuti posisi vertikal kursor',
      descEn: 'Horizontal focus line following vertical cursor position',
      icon: ScanLine,
    },
    {
      key: 'bigCursor',
      active: settings.bigCursor,
      labelId: 'Kursor Besar',
      labelEn: 'Big Cursor',
      descId: 'Perbesar ukuran penunjuk mouse agar mudah terlihat',
      descEn: 'Enlarge mouse pointer for quicker visual tracking',
      icon: MousePointer,
    },
  ];

  return (
    <div id="a11y-widget-root">
      {/* Hidden SVG Color Matrix Filters for Protanopia, Deuteranopia, Tritanopia */}
      <svg
        aria-hidden="true"
        className="sr-only pointer-events-none fixed w-0 h-0 overflow-hidden"
      >
        <defs>
          <filter id="a11y-protanopia-filter">
            <feColorMatrix
              type="matrix"
              values="0.567 0.433 0 0 0  0.558 0.442 0 0 0  0 0.242 0.758 0 0  0 0 0 1 0"
            />
          </filter>
          <filter id="a11y-deuteranopia-filter">
            <feColorMatrix
              type="matrix"
              values="0.625 0.375 0 0 0  0.7 0.3 0 0 0  0 0.3 0.7 0 0  0 0 0 1 0"
            />
          </filter>
          <filter id="a11y-tritanopia-filter">
            <feColorMatrix
              type="matrix"
              values="0.95 0.05 0 0 0  0 0.433 0.567 0 0  0 0.475 0.525 0 0  0 0 0 1 0"
            />
          </filter>
        </defs>
      </svg>

      {/* Reading Guide Overlay */}
      {settings.readingGuide && (
        <div
          ref={guideRef}
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 z-40 pointer-events-none select-none"
        >
          <div className="w-full h-[6px] bg-[#38482F]/80 border-y border-[#F9F8F4] shadow-md" />
        </div>
      )}

      {/* Quick status chips above floating button when active speech / click-to-read runs */}
      <div className="fixed bottom-[76px] right-[20px] z-40 flex flex-col items-end gap-[8px]">
        {(clickToRead || speechStatus !== 'idle') && !isDrawerOpen && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center gap-[8px] px-[12px] py-[8px] rounded-[10px] bg-[#1E201D] text-[#F9F8F4] border border-[#4A5D3F] shadow-lg text-[12px]"
          >
            <Volume2 className="w-[15px] h-[15px] text-[#DCE5D5] shrink-0" aria-hidden="true" />
            <span className="font-medium">
              {clickToRead
                ? isId
                  ? 'Mode Klik-untuk-Membaca aktif'
                  : 'Click-to-Read active'
                : speechStatus === 'paused'
                  ? isId
                    ? 'Pembacaan dijeda'
                    : 'Reading paused'
                  : isId
                    ? 'Sedang membacakan...'
                    : 'Reading aloud...'}
            </span>
            {speechStatus !== 'idle' && (
              <button
                type="button"
                onClick={stopSpeech}
                aria-label={isId ? 'Hentikan pembacaan suara' : 'Stop speech'}
                className="px-[8px] py-[4px] rounded-[6px] bg-[#38482F] hover:bg-[#4A5D3F] text-[#F9F8F4] font-semibold text-[11px]"
              >
                {isId ? 'Stop' : 'Stop'}
              </button>
            )}
            {clickToRead && (
              <button
                type="button"
                onClick={toggleClickToRead}
                aria-label={
                  isId ? 'Matikan mode klik untuk membaca' : 'Disable click-to-read'
                }
                className="px-[8px] py-[4px] rounded-[6px] bg-[#343732] hover:bg-[#4A5D3F] text-[#F9F8F4] font-semibold text-[11px]"
              >
                {isId ? 'Tutup' : 'Off'}
              </button>
            )}
          </div>
        )}

        {/* Bottom-Right Olive Green Floating Accessibility Button */}
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsDrawerOpen((prev) => !prev)}
          aria-expanded={isDrawerOpen}
          aria-controls="a11y-drawer-panel"
          aria-label={
            isId
              ? `Buka Menu Aksesibilitas (${activeCount} fitur aktif)`
              : `Open Accessibility Menu (${activeCount} active features)`
          }
          className="inline-flex items-center gap-[10px] px-[16px] py-[12px] min-h-[48px] rounded-[14px] bg-[#38482F] hover:bg-[#2B3824] text-[#F9F8F4] border-2 border-[#DCE5D5]/30 shadow-xl transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#1E201D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F8F4]"
        >
          <Accessibility className="w-[22px] h-[22px] shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline text-[14px] font-semibold tracking-tight whitespace-nowrap">
            {isId ? 'Aksesibilitas' : 'Accessibility'}
          </span>
          {activeCount > 0 && (
            <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-[6px] rounded-[6px] bg-[#F9F8F4] text-[#1E201D] font-mono text-[12px] font-bold tabular-nums">
              {activeCount}
            </span>
          )}
        </button>
      </div>

      {/* Right-Side Slide-Over Accessibility Drawer */}
      {isDrawerOpen && (
        <div
          id="a11y-drawer-panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="a11y-drawer-title"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop */}
          <div
            onClick={() => setIsDrawerOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
          />

          {/* Drawer Card (Immune to 115%/130% HTML font scaling via explicit px sizing) */}
          <div
            ref={drawerRef}
            className="relative z-10 w-[420px] max-w-[100vw] h-full bg-[#F9F8F4] text-[#1E201D] border-l border-[#D4CFC2] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="shrink-0 flex items-center justify-between gap-[12px] px-[20px] py-[16px] bg-[#FFFFFF] border-b border-[#E2DDD0]">
              <div className="flex items-center gap-[10px]">
                <span className="w-[36px] h-[36px] rounded-[10px] bg-[#38482F] text-[#F9F8F4] inline-flex items-center justify-center shrink-0">
                  <Accessibility className="w-[20px] h-[20px]" aria-hidden="true" />
                </span>
                <div>
                  <h2
                    id="a11y-drawer-title"
                    className="text-[17px] font-bold text-[#1E201D] leading-tight"
                  >
                    {isId ? 'Menu Aksesibilitas' : 'Accessibility Menu'}
                  </h2>
                  <p className="text-[12px] text-[#5C5E58] mt-[2px]">
                    {isId
                      ? 'Pengaturan tersimpan otomatis · Esc untuk tutup'
                      : 'Saved automatically · Press Esc to close'}
                  </p>
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                aria-label={isId ? 'Tutup Menu Aksesibilitas' : 'Close Accessibility Menu'}
                className="w-[38px] h-[38px] rounded-[10px] inline-flex items-center justify-center text-[#5C5E58] hover:text-[#1E201D] hover:bg-[#EFECE3] border border-transparent hover:border-[#D4CFC2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38482F]"
              >
                <X className="w-[20px] h-[20px]" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Controls Body */}
            <div className="flex-1 overflow-y-auto px-[20px] py-[18px] space-y-[22px]">
              {/* 1. Pembaca Suara (Text-to-Speech) */}
              <section aria-labelledby="a11y-tts-heading" className="space-y-[10px]">
                <div className="flex items-center justify-between gap-[8px]">
                  <h3
                    id="a11y-tts-heading"
                    className="text-[13px] font-bold uppercase tracking-wider text-[#38482F] flex items-center gap-[6px]"
                  >
                    <Volume2 className="w-[15px] h-[15px]" aria-hidden="true" />
                    <span>
                      {isId ? 'Pembaca Suara (Text-to-Speech)' : 'Voice Reader (Text-to-Speech)'}
                    </span>
                  </h3>
                  <span className="text-[11px] font-mono text-[#5C5E58]">
                    {isId ? 'id-ID' : 'en-US'}
                  </span>
                </div>

                {!speechSupported ? (
                  <p className="p-[12px] rounded-[10px] bg-[#FFFFFF] border border-[#E2DDD0] text-[12px] text-[#5C5E58]">
                    {isId
                      ? 'Browser Anda belum mendukung Web Speech API untuk pembacaan suara.'
                      : 'Your browser does not support Web Speech API audio narration.'}
                  </p>
                ) : (
                  <div className="p-[14px] rounded-[12px] bg-[#FFFFFF] border border-[#E2DDD0] space-y-[12px]">
                    {/* Option A: Auto Page Narration Play / Pause / Stop */}
                    <div className="space-y-[8px]">
                      <p className="text-[13px] font-semibold text-[#1E201D]">
                        {isId ? 'Baca Seluruh Halaman' : 'Read Full Page'}
                      </p>
                      <div className="grid grid-cols-3 gap-[8px]">
                        <button
                          type="button"
                          onClick={() => {
                            if (speechStatus === 'paused') {
                              resumePageNarration();
                            } else {
                              playPageNarration(fallbackSpeechText);
                            }
                          }}
                          disabled={speechStatus === 'playing'}
                          aria-label={
                            speechStatus === 'paused'
                              ? isId
                                ? 'Lanjutkan pembacaan suara'
                                : 'Resume reading'
                              : isId
                                ? 'Putar pembacaan halaman'
                                : 'Play page reading'
                          }
                          className={`flex items-center justify-center gap-[6px] px-[10px] py-[9px] rounded-[8px] text-[12px] font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38482F] ${
                            speechStatus === 'playing'
                              ? 'bg-[#38482F] text-[#F9F8F4] border-[#38482F]'
                              : 'bg-[#F9F8F4] text-[#1E201D] border-[#D4CFC2] hover:border-[#38482F]'
                          }`}
                        >
                          <Play className="w-[14px] h-[14px] shrink-0" aria-hidden="true" />
                          <span>
                            {speechStatus === 'paused'
                              ? isId
                                ? 'Lanjut'
                                : 'Resume'
                              : isId
                                ? 'Putar'
                                : 'Play'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={pausePageNarration}
                          disabled={speechStatus !== 'playing'}
                          aria-label={isId ? 'Jeda pembacaan suara' : 'Pause reading'}
                          className={`flex items-center justify-center gap-[6px] px-[10px] py-[9px] rounded-[8px] text-[12px] font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38482F] ${
                            speechStatus === 'paused'
                              ? 'bg-[#E9EDE4] text-[#38482F] border-[#4A5D3F]'
                              : speechStatus === 'playing'
                                ? 'bg-[#F9F8F4] text-[#1E201D] border-[#D4CFC2] hover:border-[#38482F]'
                                : 'bg-[#F2EFE7] text-[#8C8A82] border-[#E2DDD0] cursor-not-allowed'
                          }`}
                        >
                          <Pause className="w-[14px] h-[14px] shrink-0" aria-hidden="true" />
                          <span>{isId ? 'Jeda' : 'Pause'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={stopSpeech}
                          disabled={speechStatus === 'idle'}
                          aria-label={isId ? 'Hentikan pembacaan suara' : 'Stop reading'}
                          className={`flex items-center justify-center gap-[6px] px-[10px] py-[9px] rounded-[8px] text-[12px] font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38482F] ${
                            speechStatus !== 'idle'
                              ? 'bg-[#F9F8F4] text-[#1E201D] border-[#D4CFC2] hover:border-[#38482F]'
                              : 'bg-[#F2EFE7] text-[#8C8A82] border-[#E2DDD0] cursor-not-allowed'
                          }`}
                        >
                          <Square className="w-[13px] h-[13px] shrink-0" aria-hidden="true" />
                          <span>{isId ? 'Stop' : 'Stop'}</span>
                        </button>
                      </div>
                    </div>

                    {/* Option B: Click-to-Read */}
                    <button
                      type="button"
                      onClick={toggleClickToRead}
                      aria-pressed={clickToRead}
                      aria-label={
                        isId
                          ? 'Aktifkan mode Klik untuk Membaca teks atau paragraf'
                          : 'Toggle Click-to-Read mode for paragraphs and text'
                      }
                      className={`w-full flex items-center justify-between gap-[12px] p-[12px] rounded-[10px] border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38482F] ${
                        clickToRead
                          ? 'bg-[#38482F] text-[#F9F8F4] border-[#38482F]'
                          : 'bg-[#F9F8F4] text-[#1E201D] border-[#D4CFC2] hover:border-[#38482F]'
                      }`}
                    >
                      <div className="flex items-start gap-[10px]">
                        <MousePointerClick
                          className={`w-[18px] h-[18px] mt-[2px] shrink-0 ${
                            clickToRead ? 'text-[#DCE5D5]' : 'text-[#4A5D3F]'
                          }`}
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-[13px] font-semibold leading-snug">
                            {isId ? 'Mode Klik untuk Membaca' : 'Click-to-Read Mode'}
                          </p>
                          <p
                            className={`text-[11px] mt-[2px] leading-snug ${
                              clickToRead ? 'text-[#DCE5D5]' : 'text-[#5C5E58]'
                            }`}
                          >
                            {isId
                              ? 'Klik paragraf atau teks mana saja di halaman untuk disorot & dibacakan'
                              : 'Click any paragraph or heading on the page to highlight & speak it'}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`px-[8px] py-[4px] rounded-[6px] text-[11px] font-bold shrink-0 ${
                          clickToRead
                            ? 'bg-[#F9F8F4] text-[#1E201D]'
                            : 'bg-[#EFECE3] text-[#5C5E58]'
                        }`}
                      >
                        {clickToRead ? (isId ? 'Aktif' : 'On') : isId ? 'Mati' : 'Off'}
                      </span>
                    </button>
                  </div>
                )}
              </section>

              {/* 2. Ukuran Teks & Spasi */}
              <section aria-labelledby="a11y-text-heading" className="space-y-[10px]">
                <h3
                  id="a11y-text-heading"
                  className="text-[13px] font-bold uppercase tracking-wider text-[#38482F] flex items-center gap-[6px]"
                >
                  <ALargeSmall className="w-[16px] h-[16px]" aria-hidden="true" />
                  <span>{isId ? 'Ukuran Teks & Spasi' : 'Text Size & Spacing'}</span>
                </h3>

                <div className="p-[14px] rounded-[12px] bg-[#FFFFFF] border border-[#E2DDD0] space-y-[12px]">
                  <div className="flex items-center justify-between gap-[12px]">
                    <div>
                      <p className="text-[13px] font-semibold text-[#1E201D]">
                        {isId ? 'Skala Ukuran Huruf' : 'Font Size Scale'}
                      </p>
                      <p className="text-[11px] text-[#5C5E58]">
                        {isId ? 'Tahap bertingkat: 100%, 115%, 130%' : 'Steps: 100%, 115%, 130%'}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-[6px]">
                      <button
                        type="button"
                        onClick={() => stepFontScale('down')}
                        disabled={settings.fontScale === 100}
                        aria-label={isId ? 'Perkecil ukuran teks' : 'Decrease text size'}
                        className={`w-[34px] h-[34px] rounded-[8px] border inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38482F] ${
                          settings.fontScale === 100
                            ? 'bg-[#F2EFE7] text-[#8C8A82] border-[#E2DDD0] cursor-not-allowed'
                            : 'bg-[#F9F8F4] text-[#1E201D] border-[#D4CFC2] hover:border-[#38482F]'
                        }`}
                      >
                        <Minus className="w-[15px] h-[15px]" aria-hidden="true" />
                      </button>

                      <span className="min-w-[52px] text-center font-mono text-[13px] font-bold text-[#1E201D] tabular-nums">
                        {settings.fontScale}%
                      </span>

                      <button
                        type="button"
                        onClick={() => stepFontScale('up')}
                        disabled={settings.fontScale === 130}
                        aria-label={isId ? 'Perbesar ukuran teks' : 'Increase text size'}
                        className={`w-[34px] h-[34px] rounded-[8px] border inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38482F] ${
                          settings.fontScale === 130
                            ? 'bg-[#F2EFE7] text-[#8C8A82] border-[#E2DDD0] cursor-not-allowed'
                            : 'bg-[#F9F8F4] text-[#1E201D] border-[#D4CFC2] hover:border-[#38482F]'
                        }`}
                      >
                        <Plus className="w-[15px] h-[15px]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Text Spacing Toggle */}
                  <button
                    type="button"
                    onClick={() => toggleSetting('textSpacing')}
                    aria-pressed={settings.textSpacing}
                    aria-label={
                      isId
                        ? 'Perlebar jarak antar huruf dan baris teks'
                        : 'Toggle expanded letter and line spacing'
                    }
                    className={`w-full flex items-center justify-between gap-[10px] p-[11px] rounded-[10px] border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38482F] ${
                      settings.textSpacing
                        ? 'bg-[#38482F] text-[#F9F8F4] border-[#38482F]'
                        : 'bg-[#F9F8F4] text-[#1E201D] border-[#D4CFC2] hover:border-[#38482F]'
                    }`}
                  >
                    <div>
                      <p className="text-[13px] font-semibold">
                        {isId ? 'Spasi Teks & Baris Lega' : 'Expanded Text Spacing'}
                      </p>
                      <p
                        className={`text-[11px] mt-[2px] ${
                          settings.textSpacing ? 'text-[#DCE5D5]' : 'text-[#5C5E58]'
                        }`}
                      >
                        {isId
                          ? 'Memperlebar jarak huruf, kata, dan tinggi baris'
                          : 'Widens letter, word, and line spacing'}
                      </p>
                    </div>
                    <span
                      className={`px-[8px] py-[4px] rounded-[6px] text-[11px] font-bold shrink-0 ${
                        settings.textSpacing
                          ? 'bg-[#F9F8F4] text-[#1E201D]'
                          : 'bg-[#EFECE3] text-[#5C5E58]'
                      }`}
                    >
                      {settings.textSpacing ? (isId ? 'Aktif' : 'On') : isId ? 'Mati' : 'Off'}
                    </span>
                  </button>
                </div>
              </section>

              {/* 3. Mode Buta Warna (Colorblind SVG/CSS Filters) */}
              <section aria-labelledby="a11y-color-heading" className="space-y-[10px]">
                <h3
                  id="a11y-color-heading"
                  className="text-[13px] font-bold uppercase tracking-wider text-[#38482F] flex items-center gap-[6px]"
                >
                  <Eye className="w-[15px] h-[15px]" aria-hidden="true" />
                  <span>{isId ? 'Mode Buta Warna' : 'Colorblind Vision Filters'}</span>
                </h3>

                <div
                  role="radiogroup"
                  aria-label={isId ? 'Pilihan filter buta warna' : 'Colorblind filter selection'}
                  className="space-y-[8px]"
                >
                  {COLOR_FILTER_OPTIONS.map((option) => {
                    const selected = settings.colorFilter === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        aria-label={isId ? option.labelId : option.labelEn}
                        onClick={() => setColorFilter(option.id)}
                        className={`w-full flex items-center justify-between gap-[10px] p-[11px] rounded-[10px] border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38482F] ${
                          selected
                            ? 'bg-[#38482F] text-[#F9F8F4] border-[#38482F]'
                            : 'bg-[#FFFFFF] text-[#1E201D] border-[#E2DDD0] hover:border-[#38482F]'
                        }`}
                      >
                        <div className="flex items-center gap-[10px] min-w-0">
                          <span
                            aria-hidden="true"
                            className={`w-[16px] h-[16px] rounded-[4px] border border-white/40 shrink-0 ${option.swatchClass}`}
                          />
                          <div className="min-w-0">
                            <p className="text-[13px] font-semibold truncate">
                              {isId ? option.labelId : option.labelEn}
                            </p>
                            <p
                              className={`text-[11px] truncate ${
                                selected ? 'text-[#DCE5D5]' : 'text-[#5C5E58]'
                              }`}
                            >
                              {isId ? option.descId : option.descEn}
                            </p>
                          </div>
                        </div>
                        {selected && (
                          <Check className="w-[16px] h-[16px] text-[#DCE5D5] shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* 4. Penyesuaian Tampilan & Fokus */}
              <section aria-labelledby="a11y-visual-heading" className="space-y-[10px]">
                <h3
                  id="a11y-visual-heading"
                  className="text-[13px] font-bold uppercase tracking-wider text-[#38482F]"
                >
                  {isId ? 'Penyesuaian Tampilan & Navigasi' : 'Visual & Navigation Tools'}
                </h3>

                <div className="space-y-[8px]">
                  {toggleItems.map((item) => {
                    const Icon = item.icon;
                    const label = isId ? item.labelId : item.labelEn;
                    const desc = isId ? item.descId : item.descEn;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => toggleSetting(item.key)}
                        aria-pressed={item.active}
                        aria-label={label}
                        className={`w-full flex items-center justify-between gap-[10px] p-[12px] rounded-[10px] border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38482F] ${
                          item.active
                            ? 'bg-[#38482F] text-[#F9F8F4] border-[#38482F]'
                            : 'bg-[#FFFFFF] text-[#1E201D] border-[#E2DDD0] hover:border-[#38482F]'
                        }`}
                      >
                        <div className="flex items-start gap-[10px]">
                          <Icon
                            className={`w-[17px] h-[17px] mt-[2px] shrink-0 ${
                              item.active ? 'text-[#DCE5D5]' : 'text-[#4A5D3F]'
                            }`}
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-[13px] font-semibold leading-snug">{label}</p>
                            <p
                              className={`text-[11px] mt-[2px] leading-snug ${
                                item.active ? 'text-[#DCE5D5]' : 'text-[#5C5E58]'
                              }`}
                            >
                              {desc}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`px-[8px] py-[4px] rounded-[6px] text-[11px] font-bold shrink-0 ${
                            item.active
                              ? 'bg-[#F9F8F4] text-[#1E201D]'
                              : 'bg-[#EFECE3] text-[#5C5E58]'
                          }`}
                        >
                          {item.active ? (isId ? 'Aktif' : 'On') : isId ? 'Mati' : 'Off'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>

            {/* Footer Reset Action */}
            <div className="shrink-0 px-[20px] py-[14px] bg-[#FFFFFF] border-t border-[#E2DDD0]">
              <button
                type="button"
                onClick={resetAll}
                aria-label={
                  isId ? 'Reset semua pengaturan aksesibilitas' : 'Reset all accessibility settings'
                }
                className="w-full inline-flex items-center justify-center gap-[8px] px-[16px] py-[11px] rounded-[10px] bg-[#EFECE3] hover:bg-[#E2DDD0] text-[#1E201D] border border-[#D4CFC2] text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38482F]"
              >
                <RotateCcw className="w-[15px] h-[15px]" aria-hidden="true" />
                <span>{isId ? 'Reset Semua Pengaturan' : 'Reset All Settings'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
