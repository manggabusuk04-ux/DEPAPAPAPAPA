import { useEffect, useState } from 'react';
import { CheckCircle2, MessageSquarePlus, Star, Trash2 } from 'lucide-react';
import { Language, TRANSLATIONS } from '../data/content';

interface FeedbackEntry {
  id: string;
  name: string;
  rating: number;
  topic: string;
  critique: string;
  suggestion: string;
  createdAt: string;
  isUserCreated?: boolean;
}

interface FeedbackSectionProps {
  lang: Language;
}

const STORAGE_KEY = 'erkaja_restep_feedback_v1';

const INITIAL_FEEDBACKS: FeedbackEntry[] = [
  {
    id: 'seed-1',
    name: 'Nabila Kusuma',
    rating: 5,
    topic: 'Produk Fesyen',
    critique:
      'Kaos rayon dan slim fit body shirt sangat adem, semoga stok warna earth-tone tambahan untuk ukuran XS–XXL terus diperbanyak.',
    suggestion:
      'Pertahankan panduan ukuran detail di setiap produk agar pembeli makin yakin sebelum check out.',
    createdAt: '2026-12-08',
  },
  {
    id: 'seed-2',
    name: 'Bagas Prakoso',
    rating: 4,
    topic: 'Harga & Pemesanan',
    critique:
      'Beberapa model celana chino dan slip-on ukuran populernya cepat habis saat akhir pekan.',
    suggestion:
      'Sediakan opsi tukar ukuran gratis dalam 7 hari selama tag dan kondisi produk fesyen masih baru.',
    createdAt: '2026-12-10',
  },
  {
    id: 'seed-3',
    name: 'Rina Handayani',
    rating: 5,
    topic: 'Tampilan Website',
    critique: 'Belum ada kolom khusus testimoni foto pemakaian mix-and-match dari pembeli sebelumnya.',
    suggestion:
      'Pertahankan tombol aksesibilitas Bacakan dan kisaran harga fesyen sirkular Rp 75rb–350rb yang terjangkau.',
    createdAt: '2026-12-11',
  },
];

export function FeedbackSection({ lang }: FeedbackSectionProps) {
  const t = TRANSLATIONS[lang].feedback;

  const [entries, setEntries] = useState<FeedbackEntry[]>(() => {
    if (typeof window === 'undefined') return INITIAL_FEEDBACKS;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as FeedbackEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage read failures
    }
    return INITIAL_FEEDBACKS;
  });

  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [name, setName] = useState('');
  const [topic, setTopic] = useState<string>(t.topics[0]);
  const [critique, setCritique] = useState('');
  const [suggestion, setSuggestion] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [filterMode, setFilterMode] = useState<'all' | 'high' | 'low'>('all');

  useEffect(() => {
    setTopic(TRANSLATIONS[lang].feedback.topics[0]);
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage write failures
    }
  }, [entries]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedCritique = critique.trim();
    const trimmedSuggestion = suggestion.trim();

    if (!trimmedName || (!trimmedCritique && !trimmedSuggestion)) {
      setErrorMsg(t.validationError);
      setShowSuccess(false);
      return;
    }

    const newEntry: FeedbackEntry = {
      id: `fb-${Date.now()}`,
      name: trimmedName,
      rating,
      topic,
      critique: trimmedCritique,
      suggestion: trimmedSuggestion,
      createdAt: new Date().toISOString().slice(0, 10),
      isUserCreated: true,
    };

    setEntries((prev) => [newEntry, ...prev]);
    setName('');
    setCritique('');
    setSuggestion('');
    setRating(5);
    setErrorMsg('');
    setShowSuccess(true);
    setFilterMode('all');
  };

  const handleDelete = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
  };

  const averageRating =
    entries.length > 0
      ? entries.reduce((sum, item) => sum + item.rating, 0) / entries.length
      : 0;

  const filteredEntries = entries.filter((item) => {
    if (filterMode === 'high') return item.rating >= 4;
    if (filterMode === 'low') return item.rating <= 3;
    return true;
  });

  const activeStarValue = hoverRating || rating;

  return (
    <section id="ulasan" className="border-b border-[#E2DDD0] bg-[#F2EFE7]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
        {/* Header */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#4A5D3F] mb-2">
            {t.kicker}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#1E201D] [text-wrap:balance] mb-3">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-[#5C5E58] leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Interactive Form */}
          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E2DDD0] rounded-xl p-6 sm:p-7">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Star Rating Picker */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-[#1E201D]">
                    {t.ratingLabel}
                  </span>
                  <span className="text-xs font-medium text-[#4A5D3F] tabular-nums">
                    {activeStarValue}/5 · {t.ratingScale[activeStarValue - 1]}
                  </span>
                </div>
                <div
                  role="radiogroup"
                  aria-label={t.ratingLabel}
                  className="flex items-center gap-1.5"
                >
                  {[1, 2, 3, 4, 5].map((starValue) => {
                    const filled = starValue <= activeStarValue;
                    return (
                      <button
                        key={starValue}
                        type="button"
                        role="radio"
                        aria-checked={rating === starValue}
                        aria-label={`${starValue} / 5`}
                        onMouseEnter={() => setHoverRating(starValue)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setRating(starValue)}
                        className="p-2 rounded-lg border border-[#E2DDD0] bg-[#F9F8F4] hover:border-[#4A5D3F] transition-colors min-w-[42px] min-h-[42px] inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
                      >
                        <Star
                          className={`w-5 h-5 transition-colors ${
                            filled
                              ? 'fill-[#4A5D3F] text-[#4A5D3F]'
                              : 'text-[#B5B0A3]'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name */}
              <div>
                <label
                  htmlFor="feedback-name"
                  className="block text-xs font-semibold text-[#1E201D] mb-1.5"
                >
                  {t.nameLabel}
                </label>
                <input
                  id="feedback-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder={t.namePlaceholder}
                  maxLength={60}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F9F8F4] border border-[#D4CFC2] rounded-lg text-[#1E201D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
                />
              </div>

              {/* Topic */}
              <div>
                <span className="block text-xs font-semibold text-[#1E201D] mb-2">
                  {t.topicLabel}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {t.topics.map((itemTopic) => {
                    const active = topic === itemTopic;
                    return (
                      <button
                        key={itemTopic}
                        type="button"
                        onClick={() => setTopic(itemTopic)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-[#4A5D3F] text-[#F9F8F4] border-[#4A5D3F]'
                            : 'bg-[#F9F8F4] text-[#5C5E58] border-[#E2DDD0] hover:text-[#1E201D]'
                        }`}
                      >
                        {itemTopic}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Critique */}
              <div>
                <label
                  htmlFor="feedback-critique"
                  className="block text-xs font-semibold text-[#1E201D] mb-1.5"
                >
                  {t.critiqueLabel}
                </label>
                <textarea
                  id="feedback-critique"
                  rows={2}
                  value={critique}
                  onChange={(e) => {
                    setCritique(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder={t.critiquePlaceholder}
                  maxLength={400}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F9F8F4] border border-[#D4CFC2] rounded-lg text-[#1E201D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
                />
              </div>

              {/* Suggestion */}
              <div>
                <label
                  htmlFor="feedback-suggestion"
                  className="block text-xs font-semibold text-[#1E201D] mb-1.5"
                >
                  {t.suggestionLabel}
                </label>
                <textarea
                  id="feedback-suggestion"
                  rows={2}
                  value={suggestion}
                  onChange={(e) => {
                    setSuggestion(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder={t.suggestionPlaceholder}
                  maxLength={400}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F9F8F4] border border-[#D4CFC2] rounded-lg text-[#1E201D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D3F]"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-medium text-[#9B2C2C]">
                  {errorMsg}
                </p>
              )}

              {showSuccess && (
                <div
                  role="status"
                  className="flex items-center gap-2 p-3 rounded-lg bg-[#E9EDE4] border border-[#D4DEC9] text-xs font-medium text-[#38482F]"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.successMsg}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-[#4A5D3F] text-[#F9F8F4] hover:bg-[#38482F] transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#4A5D3F]"
              >
                <MessageSquarePlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.submitBtn}</span>
              </button>
            </form>
          </div>

          {/* Right Column: Rating Summary & Submitted Feedback Feed */}
          <div className="lg:col-span-7 space-y-6">
            {/* Summary Bar */}
            <div className="bg-[#FFFFFF] border border-[#E2DDD0] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="px-4 py-3 rounded-xl bg-[#E9EDE4] border border-[#D4DEC9] text-center">
                  <p className="font-mono text-3xl font-semibold text-[#1E201D] tabular-nums">
                    {averageRating.toFixed(1)}
                  </p>
                  <p className="text-[11px] font-medium text-[#38482F]">/ 5.0</p>
                </div>
                <div>
                  <p className="font-display text-lg font-semibold text-[#1E201D]">
                    {t.averageLabel}
                  </p>
                  <div className="flex items-center gap-1 my-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${
                          s <= Math.round(averageRating)
                            ? 'fill-[#4A5D3F] text-[#4A5D3F]'
                            : 'text-[#D4CFC2]'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-[#5C5E58] tabular-nums">
                    {entries.length} {t.totalReviewsSuffix}
                  </p>
                </div>
              </div>

              {/* Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter feedback"
                className="flex items-center gap-1 p-1 bg-[#EFECE3] border border-[#E2DDD0] rounded-lg self-start sm:self-auto"
              >
                {[
                  { id: 'all' as const, label: t.filterAll },
                  { id: 'high' as const, label: t.filterHigh },
                  { id: 'low' as const, label: t.filterConstructive },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={filterMode === tab.id}
                    onClick={() => setFilterMode(tab.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      filterMode === tab.id
                        ? 'bg-[#FFFFFF] text-[#1E201D] shadow-xs'
                        : 'text-[#5C5E58] hover:text-[#1E201D]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Feedback List */}
            {filteredEntries.length === 0 ? (
              <div className="bg-[#FFFFFF] border border-[#E2DDD0] rounded-xl p-10 text-center text-sm text-[#5C5E58]">
                {t.emptyFiltered}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredEntries.map((entry) => (
                  <article
                    key={entry.id}
                    className="bg-[#FFFFFF] border border-[#E2DDD0] rounded-xl p-5 sm:p-6 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm sm:text-base font-semibold text-[#1E201D]">
                            {entry.name}
                          </h3>
                          <span aria-hidden="true" className="text-[#C8C2B4]">
                            ·
                          </span>
                          <span className="text-xs font-medium text-[#4A5D3F]">
                            {entry.topic}
                          </span>
                          <span aria-hidden="true" className="text-[#C8C2B4]">
                            ·
                          </span>
                          <span className="font-mono text-xs text-[#5C5E58] tabular-nums">
                            {entry.createdAt}
                          </span>
                        </div>

                        <div className="flex items-center gap-1 mt-1.5">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className={`w-3.5 h-3.5 ${
                                s <= entry.rating
                                  ? 'fill-[#4A5D3F] text-[#4A5D3F]'
                                  : 'text-[#D4CFC2]'
                              }`}
                            />
                          ))}
                          <span className="ml-1.5 font-mono text-xs text-[#5C5E58] tabular-nums">
                            {entry.rating}/5
                          </span>
                        </div>
                      </div>

                      {entry.isUserCreated && (
                        <button
                          type="button"
                          onClick={() => handleDelete(entry.id)}
                          aria-label={`${t.deleteBtn} ${entry.name}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs text-[#5C5E58] hover:text-[#9B2C2C] rounded-lg hover:bg-[#F9F8F4] transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.deleteBtn}</span>
                        </button>
                      )}
                    </div>

                    {entry.critique && (
                      <p className="text-xs sm:text-sm text-[#5C5E58] leading-relaxed">
                        <strong className="text-[#1E201D]">{t.critiquePrefix}</strong>{' '}
                        {entry.critique}
                      </p>
                    )}

                    {entry.suggestion && (
                      <p className="text-xs sm:text-sm text-[#38482F] leading-relaxed bg-[#F9F8F4] px-3.5 py-2.5 rounded-lg border border-[#EFECE3]">
                        <strong className="text-[#1E201D]">{t.suggestionPrefix}</strong>{' '}
                        {entry.suggestion}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
