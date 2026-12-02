import React, { useState } from 'react';
import {
  Layers,
  Bot,
  BookmarkCheck,
  Volume2,
  PenTool,
  Database,
  Plus,
  CheckCircle2,
  Trash2,
} from 'lucide-react';
import { useStudio } from '../../context/StudioContext';

const SAMPLE_PHASE1_WORDS = [
  {
    id: 'ephemeral-01',
    term: 'ephemeral',
    traditionalChineseMeaning: '轉瞬即逝的；短暫的',
    category: 'Vocabulary',
    ipa: '/ɪˈfem.ər.əl/',
  },
  {
    id: 'read-between-lines-02',
    term: 'read between the lines',
    traditionalChineseMeaning: '體會言外之意；讀出弦外之音',
    category: 'Idioms & Phrasal',
    ipa: '/riːd bɪˈtwiːn ðə laɪnz/',
  },
  {
    id: 'subjunctive-were-03',
    term: 'were it not for',
    traditionalChineseMeaning: '若非；要不是（假設語氣倒裝）',
    category: 'Grammar Nuance',
    ipa: '/wɜːr ɪt nɒt fɔːr/',
  },
];

export default function StudioStudyPlaceholder() {
  const {
    locale,
    t,
    savedWords,
    streakDays,
    reviewedCount,
    incrementReviewed,
    upsertSavedWord,
    toggleSavedWordStatus,
    removeSavedWord,
  } = useStudio();

  const [penDraft, setPenDraft] = useState(
    'Were it not for meticulous daily practice, subtle register shifts would remain elusive.'
  );
  const [penNotes, setPenNotes] = useState('');

  const isZh = locale === 'zh-TW';
  const learningCount = savedWords.filter((w) => w.status === 'learning').length;
  const masteredCount = savedWords.filter((w) => w.status === 'mastered').length;

  const handleSeedSampleWord = () => {
    const nextSample =
      SAMPLE_PHASE1_WORDS.find((sample) => !savedWords.some((w) => w.id === sample.id)) ||
      SAMPLE_PHASE1_WORDS[0];
    upsertSavedWord(nextSample, 'learning');
  };

  return (
    <section id="studio-workspace" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[rgba(248,250,252,0.12)] pb-6 md:flex-row md:items-end">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-mint uppercase">
            <span>{t.studio.zoneBadge}</span>
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-ivory sm:text-4xl">
            {t.studio.headingMain}
            <span className={`font-serif text-mint ${isZh ? 'font-medium' : 'italic font-normal'}`}>
              {t.studio.headingItalic}
            </span>
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-slateMuted">{t.studio.headingDesc}</p>
      </div>

      {/* Live localStorage Telemetry & State Verification Strip */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="editorial-card rounded-xl p-5">
          <span className="font-mono text-[11px] tracking-[0.14em] text-slateMuted uppercase">
            {t.studio.cardStreakLabel}
          </span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-mono text-3xl font-bold text-ivory">{streakDays}</span>
            <span className="font-mono text-xs text-mint">{t.studio.cardStreakStatus}</span>
          </div>
          <p className="mt-2 text-xs text-slateMuted">{t.studio.cardStreakNote}</p>
        </div>

        <div className="editorial-card rounded-xl p-5">
          <span className="font-mono text-[11px] tracking-[0.14em] text-slateMuted uppercase">
            {t.studio.cardReviewedLabel}
          </span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-mono text-3xl font-bold text-ivory">{reviewedCount}</span>
            <button
              type="button"
              onClick={() => incrementReviewed(1)}
              className="inline-flex items-center gap-1 rounded border border-mint/40 bg-mint/10 px-2 py-0.5 font-mono text-[11px] text-mint transition hover:bg-mint hover:text-midnight"
            >
              <Plus className="h-3 w-3" />
              <span>{t.studio.cardReviewedBtn}</span>
            </button>
          </div>
          <p className="mt-2 text-xs text-slateMuted">{t.studio.cardReviewedNote}</p>
        </div>

        <div className="editorial-card rounded-xl p-5">
          <span className="font-mono text-[11px] tracking-[0.14em] text-slateMuted uppercase">
            {t.studio.cardSavedLabel}
          </span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-mono text-3xl font-bold text-mint">{savedWords.length}</span>
            <button
              type="button"
              onClick={handleSeedSampleWord}
              className="inline-flex items-center gap-1 rounded border border-mint/40 bg-mint/10 px-2 py-0.5 font-mono text-[11px] text-mint transition hover:bg-mint hover:text-midnight"
            >
              <Plus className="h-3 w-3" />
              <span>{t.studio.cardSavedBtn}</span>
            </button>
          </div>
          <p className="mt-2 font-mono text-[11px] text-slateMuted">
            {learningCount} {t.studio.learningLabel} · {masteredCount} {t.studio.masteredLabel}
          </p>
        </div>

        <div className="editorial-card rounded-xl p-5">
          <span className="font-mono text-[11px] tracking-[0.14em] text-slateMuted uppercase">
            {t.studio.cardJsonLabel}
          </span>
          <div className="mt-2 flex items-center gap-2">
            <Database className="h-6 w-6 text-mint" />
            <span className="font-mono text-sm font-semibold text-ivory">
              {t.studio.cardJsonStatus}
            </span>
          </div>
          <p className="mt-2 text-xs text-slateMuted">{t.studio.cardJsonNote}</p>
        </div>
      </div>

      {/* Saved Words Live Preview List */}
      {savedWords.length > 0 && (
        <div className="editorial-card mb-8 rounded-xl p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs tracking-[0.14em] text-mint uppercase">
              {t.studio.savedListTitle} ({savedWords.length})
            </span>
            <span className="font-mono text-[11px] text-slateMuted">{t.studio.savedListHint}</span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {savedWords.map((item) => {
              const zhMeaning =
                item.traditionalChineseMeaning ||
                SAMPLE_PHASE1_WORDS.find((s) => s.id === item.id)?.traditionalChineseMeaning;
              const statusText =
                item.status === 'mastered' ? t.studio.masteredLabel : t.studio.learningLabel;

              return (
                <div
                  key={item.id}
                  className="inline-flex items-center gap-2 rounded-lg border border-[rgba(248,250,252,0.12)] bg-midnight/80 px-3 py-1.5"
                >
                  <span className="text-sm font-medium text-ivory">{item.term || item.id}</span>
                  {zhMeaning && (
                    <span className="text-xs text-slateMuted">· {zhMeaning}</span>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleSavedWordStatus(item.id)}
                    className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[10px] uppercase transition ${
                      item.status === 'mastered'
                        ? 'bg-mint/20 text-mint'
                        : 'bg-ivory/10 text-slateMuted hover:text-ivory'
                    }`}
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    <span>{statusText}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSavedWord(item.id)}
                    aria-label={`Remove ${item.term || item.id}`}
                    className="text-slateMuted transition hover:text-coral"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Phase 2 & Phase 3 Clean Architectural Placeholders + Fountain-Pen Cursor Sandbox */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Phase 2 Placeholder: 3D Tilt Flashcards & Saved Deck */}
        <div className="editorial-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-7">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-mint/35 bg-mint/10 px-3 py-1 font-mono text-[11px] text-mint">
                <Layers className="h-3.5 w-3.5" />
                <span>{t.studio.phase2Badge}</span>
              </span>
              <span className="font-mono text-xs text-slateMuted">{t.studio.phase2Count}</span>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-semibold text-ivory">
                {t.studio.phase2TitleMain}
                <span
                  className={`font-serif text-mint ${isZh ? 'font-medium' : 'italic font-normal'}`}
                >
                  {t.studio.phase2TitleItalic}
                </span>
              </h3>
              <p className="text-sm leading-relaxed text-slateMuted">
                {t.studio.phase2Desc1}
                <span className="text-ivory">{t.studio.catVocab}</span>
                {isZh ? '、' : ', '}
                <span className="text-ivory">{t.studio.catIdioms}</span>
                {isZh ? ' 與 ' : ', and '}
                <span className="text-ivory">{t.studio.catGrammar}</span>
                {t.studio.phase2Desc2}
              </p>
            </div>

            {/* Architectural Blueprint Preview Specs */}
            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
              <div className="rounded-xl border border-[rgba(248,250,252,0.12)] bg-midnight/65 p-3.5">
                <div className="mb-1.5 flex items-center gap-2 font-mono text-xs text-mint">
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>{t.studio.specSpeechTitle}</span>
                </div>
                <p className="text-xs leading-relaxed text-slateMuted">
                  {t.studio.specSpeechDesc}
                </p>
              </div>

              <div className="rounded-xl border border-[rgba(248,250,252,0.12)] bg-midnight/65 p-3.5">
                <div className="mb-1.5 flex items-center gap-2 font-mono text-xs text-mint">
                  <Layers className="h-3.5 w-3.5" />
                  <span>{t.studio.specShortcutsTitle}</span>
                </div>
                <p className="text-xs leading-relaxed text-slateMuted">
                  {t.studio.specShortcutsDesc}
                </p>
              </div>

              <div className="rounded-xl border border-[rgba(248,250,252,0.12)] bg-midnight/65 p-3.5">
                <div className="mb-1.5 flex items-center gap-2 font-mono text-xs text-mint">
                  <BookmarkCheck className="h-3.5 w-3.5" />
                  <span>{t.studio.specDrawerTitle}</span>
                </div>
                <p className="text-xs leading-relaxed text-slateMuted">
                  {t.studio.specDrawerDesc}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[rgba(248,250,252,0.12)] pt-4 font-mono text-xs text-slateMuted">
            <span>{t.studio.phase2FooterLeft}</span>
            <span className="text-mint">{t.studio.phase2FooterRight}</span>
          </div>
        </div>

        {/* Phase 3 Placeholder + Live Fountain-Pen Cursor Sandbox */}
        <div
          data-ai-tutor-drawer="true"
          className="editorial-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5"
        >
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-mint/35 bg-mint/10 px-3 py-1 font-mono text-[11px] text-mint">
                <Bot className="h-3.5 w-3.5" />
                <span>{t.studio.phase3Badge}</span>
              </span>
              <PenTool className="h-4 w-4 text-mint" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-semibold text-ivory">
                {t.studio.phase3TitleMain}
                <span
                  className={`font-serif text-mint ${isZh ? 'font-medium' : 'italic font-normal'}`}
                >
                  {t.studio.phase3TitleItalic}
                </span>
              </h3>
              <p className="text-sm leading-relaxed text-slateMuted">
                {t.studio.phase3Desc1}
                <span className="text-ivory">{t.studio.phase3DescHighlight}</span>
                {t.studio.phase3Desc2}
              </p>
            </div>

            {/* Interactive Text Inputs for Immediate Fountain-Pen Cursor Verification */}
            <div className="space-y-3 pt-1">
              <label className="block space-y-1.5">
                <span className="font-mono text-[11px] tracking-[0.12em] text-slateMuted uppercase">
                  {t.studio.inputSentenceLabel}
                </span>
                <input
                  type="text"
                  value={penDraft}
                  onChange={(e) => setPenDraft(e.target.value)}
                  placeholder={t.studio.inputSentencePlaceholder}
                  className="w-full rounded-lg border border-[rgba(248,250,252,0.16)] bg-midnight px-3.5 py-2.5 text-sm text-ivory placeholder:text-slateMuted/50 focus:border-mint focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="font-mono text-[11px] tracking-[0.12em] text-slateMuted uppercase">
                  {t.studio.inputNotesLabel}
                </span>
                <textarea
                  rows={2}
                  value={penNotes}
                  onChange={(e) => setPenNotes(e.target.value)}
                  placeholder={t.studio.inputNotesPlaceholder}
                  className="w-full resize-none rounded-lg border border-[rgba(248,250,252,0.16)] bg-midnight px-3.5 py-2 text-sm text-ivory placeholder:text-slateMuted/50 focus:border-mint focus:outline-none"
                />
              </label>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[rgba(248,250,252,0.12)] pt-4 font-mono text-xs text-slateMuted">
            <span>{t.studio.phase3FooterLeft}</span>
            <span className="text-mint">{t.studio.phase3FooterRight}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
