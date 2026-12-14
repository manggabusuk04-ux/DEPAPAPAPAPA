import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Language } from '../data/content';

export type ColorFilterMode =
  | 'normal'
  | 'protanopia'
  | 'deuteranopia'
  | 'tritanopia'
  | 'grayscale';

export type FontScaleStep = 100 | 115 | 130;

export type SpeechStatus = 'idle' | 'playing' | 'paused';

export interface AccessibilitySettings {
  colorFilter: ColorFilterMode;
  highContrast: boolean;
  fontScale: FontScaleStep;
  textSpacing: boolean;
  dyslexiaFont: boolean;
  highlightLinks: boolean;
  pauseAnimations: boolean;
  readingGuide: boolean;
  bigCursor: boolean;
}

export const DEFAULT_A11Y_SETTINGS: AccessibilitySettings = {
  colorFilter: 'normal',
  highContrast: false,
  fontScale: 100,
  textSpacing: false,
  dyslexiaFont: false,
  highlightLinks: false,
  pauseAnimations: false,
  readingGuide: false,
  bigCursor: false,
};

const STORAGE_KEY = 'erkaja_restep_a11y_v1';

function loadStoredSettings(): AccessibilitySettings {
  if (typeof window === 'undefined') return DEFAULT_A11Y_SETTINGS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_A11Y_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AccessibilitySettings>;
    const validFilters: ColorFilterMode[] = [
      'normal',
      'protanopia',
      'deuteranopia',
      'tritanopia',
      'grayscale',
    ];
    const validScales: FontScaleStep[] = [100, 115, 130];
    return {
      colorFilter: validFilters.includes(parsed.colorFilter as ColorFilterMode)
        ? (parsed.colorFilter as ColorFilterMode)
        : 'normal',
      highContrast: Boolean(parsed.highContrast),
      fontScale: validScales.includes(parsed.fontScale as FontScaleStep)
        ? (parsed.fontScale as FontScaleStep)
        : 100,
      textSpacing: Boolean(parsed.textSpacing),
      dyslexiaFont: Boolean(parsed.dyslexiaFont),
      highlightLinks: Boolean(parsed.highlightLinks),
      pauseAnimations: Boolean(parsed.pauseAnimations),
      readingGuide: Boolean(parsed.readingGuide),
      bigCursor: Boolean(parsed.bigCursor),
    };
  } catch {
    return DEFAULT_A11Y_SETTINGS;
  }
}

interface AccessibilityContextValue {
  lang: Language;
  settings: AccessibilitySettings;
  activeCount: number;
  speechSupported: boolean;
  speechStatus: SpeechStatus;
  clickToRead: boolean;
  isDrawerOpen: boolean;
  setIsDrawerOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  setColorFilter: (mode: ColorFilterMode) => void;
  toggleSetting: (
    key: Exclude<keyof AccessibilitySettings, 'colorFilter' | 'fontScale'>
  ) => void;
  stepFontScale: (direction: 'up' | 'down') => void;
  playPageNarration: (fallbackText?: string) => void;
  pausePageNarration: () => void;
  resumePageNarration: () => void;
  stopSpeech: () => void;
  toggleClickToRead: () => void;
  resetAll: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

interface AccessibilityProviderProps {
  lang: Language;
  children: ReactNode;
}

export function AccessibilityProvider({ lang, children }: AccessibilityProviderProps) {
  const [settings, setSettings] = useState<AccessibilitySettings>(loadStoredSettings);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [speechStatus, setSpeechStatus] = useState<SpeechStatus>('idle');
  const [clickToRead, setClickToRead] = useState(false);

  const highlightedElRef = useRef<HTMLElement | null>(null);
  const queueRef = useRef<string[]>([]);
  const queueIndexRef = useRef(0);
  const speechSessionRef = useRef(0);

  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const clearHighlight = useCallback(() => {
    if (highlightedElRef.current) {
      highlightedElRef.current.classList.remove('a11y-reading-highlight');
      highlightedElRef.current = null;
    }
  }, []);

  const stopSpeech = useCallback(() => {
    speechSessionRef.current += 1;
    queueRef.current = [];
    queueIndexRef.current = 0;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    clearHighlight();
    setSpeechStatus('idle');
  }, [clearHighlight]);

  // Persist accessibility preferences to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [settings]);

  // Sync visual accommodation classes and SVG filter attributes to <html>
  useEffect(() => {
    const root = document.documentElement;

    root.classList.toggle('a11y-scale-115', settings.fontScale === 115);
    root.classList.toggle('a11y-scale-130', settings.fontScale === 130);
    root.classList.toggle('a11y-spacing', settings.textSpacing);
    root.classList.toggle('a11y-dyslexia', settings.dyslexiaFont);
    root.classList.toggle('a11y-high-contrast', settings.highContrast);
    root.classList.toggle('a11y-highlight-links', settings.highlightLinks);
    root.classList.toggle('a11y-pause-motion', settings.pauseAnimations);
    root.classList.toggle('a11y-big-cursor', settings.bigCursor);
    root.classList.toggle('a11y-click-read', clickToRead);

    if (settings.colorFilter === 'normal') {
      root.removeAttribute('data-a11y-filter');
    } else {
      root.setAttribute('data-a11y-filter', settings.colorFilter);
    }
  }, [settings, clickToRead]);

  // Cancel speech cleanly when language changes or component unmounts
  useEffect(() => {
    stopSpeech();
  }, [lang, stopSpeech]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      clearHighlight();
    };
  }, [clearHighlight]);

  const speakUtterance = useCallback(
    (text: string, onComplete?: () => void) => {
      if (!speechSupported) return;
      const targetLocale = lang === 'id' ? 'id-ID' : 'en-US';
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = targetLocale;
      utterance.rate = 0.96;

      const voices = window.speechSynthesis.getVoices();
      const matchedVoice =
        voices.find((v) => v.lang.toLowerCase() === targetLocale.toLowerCase()) ||
        voices.find((v) =>
          v.lang.toLowerCase().startsWith(lang === 'id' ? 'id' : 'en')
        );
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      const session = speechSessionRef.current;
      utterance.onend = () => {
        if (speechSessionRef.current !== session) return;
        onComplete?.();
      };
      utterance.onerror = () => {
        if (speechSessionRef.current !== session) return;
        clearHighlight();
        setSpeechStatus('idle');
      };

      window.speechSynthesis.speak(utterance);
    },
    [clearHighlight, lang, speechSupported]
  );

  const speakNextChunk = useCallback(() => {
    const idx = queueIndexRef.current;
    if (idx >= queueRef.current.length) {
      setSpeechStatus('idle');
      return;
    }
    const text = queueRef.current[idx];
    speakUtterance(text, () => {
      queueIndexRef.current += 1;
      speakNextChunk();
    });
  }, [speakUtterance]);

  const extractReadableChunks = useCallback((): string[] => {
    const mainEl = document.querySelector('main');
    if (!mainEl) return [];
    const nodes = mainEl.querySelectorAll('h1, h2, h3, h4, p, li, blockquote, th, td');
    const chunks: string[] = [];
    const seen = new Set<string>();

    nodes.forEach((node) => {
      const el = node as HTMLElement;
      // Skip hidden elements
      if (el.offsetParent === null && window.getComputedStyle(el).position !== 'fixed') {
        return;
      }
      // Avoid reading child elements twice if parent block already covers them
      if (
        (el.tagName === 'P' || el.tagName === 'LI') &&
        el.closest('li') &&
        el.closest('li') !== el
      ) {
        return;
      }
      const raw = (el.innerText || '').replace(/\s+/g, ' ').trim();
      if (raw.length >= 3 && !seen.has(raw)) {
        seen.add(raw);
        chunks.push(raw);
      }
    });

    return chunks;
  }, []);

  const playPageNarration = useCallback(
    (fallbackText?: string) => {
      if (!speechSupported) return;
      stopSpeech();
      const session = speechSessionRef.current;
      const chunks = extractReadableChunks();
      const finalChunks =
        chunks.length > 0
          ? chunks
          : fallbackText
            ? [fallbackText]
            : [];
      if (finalChunks.length === 0) return;

      queueRef.current = finalChunks;
      queueIndexRef.current = 0;
      speechSessionRef.current = session;
      setSpeechStatus('playing');
      speakNextChunk();
    },
    [extractReadableChunks, speakNextChunk, speechSupported, stopSpeech]
  );

  const pausePageNarration = useCallback(() => {
    if (!speechSupported || speechStatus !== 'playing') return;
    window.speechSynthesis.pause();
    setSpeechStatus('paused');
  }, [speechStatus, speechSupported]);

  const resumePageNarration = useCallback(() => {
    if (!speechSupported || speechStatus !== 'paused') return;
    window.speechSynthesis.resume();
    setSpeechStatus('playing');
  }, [speechStatus, speechSupported]);

  const toggleClickToRead = useCallback(() => {
    setClickToRead((prev) => {
      const next = !prev;
      if (!next) {
        stopSpeech();
      }
      return next;
    });
  }, [stopSpeech]);

  // Global Click-to-Read capture handler across page content
  useEffect(() => {
    if (!clickToRead || !speechSupported) return;

    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      // Never hijack clicks inside the Accessibility Widget itself
      if (target.closest('#a11y-widget-root')) {
        return;
      }

      const readable = target.closest(
        'h1, h2, h3, h4, h5, h6, p, li, blockquote, td, th, dt, dd, figcaption, label, a, button'
      ) as HTMLElement | null;

      if (!readable) return;
      const text = (readable.innerText || readable.getAttribute('aria-label') || '')
        .replace(/\s+/g, ' ')
        .trim();

      if (!text) return;

      event.preventDefault();
      event.stopPropagation();

      stopSpeech();
      highlightedElRef.current = readable;
      readable.classList.add('a11y-reading-highlight');
      setSpeechStatus('playing');

      speakUtterance(text, () => {
        clearHighlight();
        setSpeechStatus('idle');
      });
    };

    document.addEventListener('click', handleDocumentClick, true);
    return () => {
      document.removeEventListener('click', handleDocumentClick, true);
    };
  }, [clearHighlight, clickToRead, speakUtterance, speechSupported, stopSpeech]);

  const setColorFilter = useCallback((mode: ColorFilterMode) => {
    setSettings((prev) => ({ ...prev, colorFilter: mode }));
  }, []);

  const toggleSetting = useCallback(
    (key: Exclude<keyof AccessibilitySettings, 'colorFilter' | 'fontScale'>) => {
      setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
    },
    []
  );

  const stepFontScale = useCallback((direction: 'up' | 'down') => {
    const steps: FontScaleStep[] = [100, 115, 130];
    setSettings((prev) => {
      const idx = steps.indexOf(prev.fontScale);
      const nextIdx =
        direction === 'up'
          ? Math.min(steps.length - 1, idx + 1)
          : Math.max(0, idx - 1);
      return { ...prev, fontScale: steps[nextIdx] };
    });
  }, []);

  const resetAll = useCallback(() => {
    stopSpeech();
    setClickToRead(false);
    setSettings(DEFAULT_A11Y_SETTINGS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, [stopSpeech]);

  const activeCount = useMemo(() => {
    let count = 0;
    if (settings.colorFilter !== 'normal') count += 1;
    if (settings.highContrast) count += 1;
    if (settings.fontScale !== 100) count += 1;
    if (settings.textSpacing) count += 1;
    if (settings.dyslexiaFont) count += 1;
    if (settings.highlightLinks) count += 1;
    if (settings.pauseAnimations) count += 1;
    if (settings.readingGuide) count += 1;
    if (settings.bigCursor) count += 1;
    if (clickToRead) count += 1;
    return count;
  }, [clickToRead, settings]);

  const value: AccessibilityContextValue = {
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
  };

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return ctx;
}
