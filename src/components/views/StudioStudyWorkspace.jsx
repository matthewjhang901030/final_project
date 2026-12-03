import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Bookmark, PenTool, Bot, Sparkles, MessageSquare } from 'lucide-react';
import { useStudio } from '../../context/StudioContext';
import { STUDY_CATEGORIES, STUDY_DECK_DATA } from '../../data/studyDeckData';
import Flashcard3D from '../studio/Flashcard3D';
import LexicalConstellation from '../studio/LexicalConstellation';
import SavedDeckDrawer from '../studio/SavedDeckDrawer';
import AiTutorDrawer from '../studio/AiTutorDrawer';

export default function StudioStudyWorkspace() {
  const { locale, t, savedWords, incrementReviewed } = useStudio();
  const isZh = locale === 'zh-TW';

  const [activeCategory, setActiveCategory] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);
  const [isAiTutorOpen, setIsAiTutorOpen] = useState(false);
  const [aiInitialAction, setAiInitialAction] = useState('nuance');
  const [sentenceDrafts, setSentenceDrafts] = useState({});

  const reviewedInSessionRef = useRef(new Set());

  const filteredDeck = useMemo(() => {
    if (activeCategory === 'All') return STUDY_DECK_DATA;
    return STUDY_DECK_DATA.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const safeIndex = filteredDeck.length > 0 ? Math.min(currentIndex, filteredDeck.length - 1) : 0;
  const activeCard = filteredDeck[safeIndex] || STUDY_DECK_DATA[0];

  const categoryCounts = useMemo(() => {
    const counts = { All: STUDY_DECK_DATA.length };
    STUDY_DECK_DATA.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, []);

  const learningCount = savedWords.filter((w) => w.status === 'learning').length;
  const masteredCount = savedWords.filter((w) => w.status === 'mastered').length;

  const openAiTutor = useCallback((action = 'nuance') => {
    setAiInitialAction(action);
    setIsAiTutorOpen(true);
  }, []);

  const handleSelectCategory = (catId) => {
    setActiveCategory(catId);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleFlip = useCallback(() => {
    setIsFlipped((prev) => {
      const next = !prev;
      if (next && activeCard && !reviewedInSessionRef.current.has(activeCard.id)) {
        reviewedInSessionRef.current.add(activeCard.id);
        incrementReviewed(1);
      }
      return next;
    });
  }, [activeCard, incrementReviewed]);

  const handlePrev = useCallback(() => {
    if (filteredDeck.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + filteredDeck.length) % filteredDeck.length);
  }, [filteredDeck.length]);

  const handleNext = useCallback(() => {
    if (filteredDeck.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % filteredDeck.length);
  }, [filteredDeck.length]);

  const handleJumpToCard = useCallback(
    (cardId) => {
      const idxInFiltered = filteredDeck.findIndex((c) => c.id === cardId);
      if (idxInFiltered >= 0) {
        setCurrentIndex(idxInFiltered);
        setIsFlipped(false);
        return;
      }
      const idxInAll = STUDY_DECK_DATA.findIndex((c) => c.id === cardId);
      if (idxInAll >= 0) {
        setActiveCategory('All');
        setCurrentIndex(idxInAll);
        setIsFlipped(false);
      }
    },
    [filteredDeck]
  );

  // Keyboard shortcuts: Space to flip, ArrowLeft / ArrowRight to navigate
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isSavedDrawerOpen || isAiTutorOpen) return;
      const target = e.target;
      if (
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        handleFlip();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleFlip, handleNext, handlePrev, isSavedDrawerOpen, isAiTutorOpen]);

  const getCategoryLabel = (catId) => {
    if (catId === 'All') return t.studio.catAll;
    if (catId === 'Vocabulary') return t.studio.catVocab;
    if (catId === 'Idioms & Phrasal') return t.studio.catIdioms;
    return t.studio.catGrammar;
  };

  const currentDraft = sentenceDrafts[activeCard?.id] || '';
  const handleUpdateDraft = useCallback(
    (nextVal) => {
      if (!activeCard) return;
      setSentenceDrafts((prev) => ({
        ...prev,
        [activeCard.id]: nextVal,
      }));
    },
    [activeCard]
  );

  return (
    <section
      id="studio-workspace"
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
    >
      {/* Workspace Header + AI Tutor & Saved Deck Action Bar */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[rgba(248,250,252,0.12)] pb-6 sm:mb-7 xl:flex-row xl:items-end">
        <div className="min-w-0">
          <div className="mb-2 inline-flex items-center gap-2 whitespace-nowrap font-mono text-xs tracking-[0.14em] text-mint uppercase">
            <span>{t.studio.zoneBadge}</span>
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-ivory sm:text-4xl">
            {t.studio.headingMain}
            <span className={`font-serif text-mint ${isZh ? 'font-medium' : 'italic font-normal'}`}>
              {t.studio.headingItalic}
            </span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slateMuted">
            {t.studio.headingDesc}
          </p>
        </div>

        {/* Dual Action Controls: AI Study Tutor + Personal Saved Deck */}
        <div className="flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center xl:shrink-0">
          <button
            type="button"
            onClick={() => openAiTutor('nuance')}
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-mint px-4 py-3 font-mono text-xs font-semibold tracking-[0.08em] text-midnight uppercase shadow-mintGlow transition hover:brightness-110"
          >
            <Bot className="h-4 w-4 shrink-0" />
            <span>{t.studio.openAiTutorBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsSavedDrawerOpen(true)}
            className="inline-flex items-center justify-between gap-3 whitespace-nowrap rounded-xl border border-mint/40 bg-surface px-4 py-3 font-mono text-xs text-ivory shadow-surfaceCard transition hover:border-mint hover:bg-mint/10"
          >
            <span className="inline-flex items-center gap-2 font-semibold text-mint">
              <Bookmark className="h-4 w-4 shrink-0" />
              <span>{t.studio.openSavedBtn}</span>
            </span>
            <span className="whitespace-nowrap rounded-md bg-midnight px-2.5 py-1 text-[11px] text-slateMuted">
              {learningCount} {t.studio.learningLabel} · {masteredCount} {t.studio.masteredLabel}
            </span>
          </button>
        </div>
      </div>

      {/* Category Filter Pills + Card Stepper Dots */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-7 lg:flex-row lg:items-center">
        <div
          role="tablist"
          aria-label="Study Categories"
          className="flex flex-wrap items-center gap-2"
        >
          {STUDY_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 font-mono text-xs transition sm:gap-2 sm:px-4 ${
                  isSelected
                    ? 'border-mint bg-mint font-semibold text-midnight shadow-mintGlow'
                    : 'border-[rgba(248,250,252,0.12)] bg-surface text-slateMuted hover:border-mint/40 hover:text-ivory'
                }`}
              >
                <span>{getCategoryLabel(cat.id)}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    isSelected ? 'bg-midnight/20 text-midnight' : 'bg-midnight text-slateMuted'
                  }`}
                >
                  {categoryCounts[cat.id] || 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Quick Card Progress Dots */}
        <div className="flex flex-wrap items-center gap-1.5">
          {filteredDeck.map((item, idx) => {
            const isCurrent = idx === safeIndex;
            const isSaved = savedWords.some((w) => w.id === item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setCurrentIndex(idx);
                  setIsFlipped(false);
                }}
                title={`${idx + 1}. ${item.term}`}
                aria-label={`Card ${idx + 1}: ${item.term}`}
                className={`h-2.5 rounded-full transition-all ${
                  isCurrent
                    ? 'w-7 bg-mint'
                    : isSaved
                      ? 'w-2.5 bg-mint/45 hover:bg-mint/75'
                      : 'w-2.5 bg-ivory/15 hover:bg-ivory/35'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Main Studio Grid:
          - Mobile (390px): 1-col stack
          - Tablet (768px): Full-width 3D Flashcard on top + 2-col grid below (Constellation | AI Workbench)
          - Desktop (1440px / xl+): 12-col asymmetric grid (7-col Flashcard | 5-col Constellation + AI Workbench) */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <Flashcard3D
            card={activeCard}
            cardIndex={safeIndex}
            totalCards={filteredDeck.length}
            isFlipped={isFlipped}
            onFlip={handleFlip}
            onPrev={handlePrev}
            onNext={handleNext}
            onOpenAiTutor={openAiTutor}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:col-span-5 xl:grid-cols-1">
          <LexicalConstellation
            card={activeCard}
            allCards={STUDY_DECK_DATA}
            onSelectDeckCard={handleJumpToCard}
          />

          {/* Interactive Sentence Draft & One-Click AI Tutor Launcher */}
          <div className="editorial-card flex flex-col justify-between rounded-2xl p-5 shadow-surfaceCard sm:p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-mint/35 bg-mint/10 px-3 py-1 font-mono text-[10px] text-mint">
                  <Bot className="h-3.5 w-3.5 shrink-0" />
                  <span>{t.studio.penZoneBadge}</span>
                </span>
                <PenTool className="h-4 w-4 shrink-0 text-mint" />
              </div>

              <h3 className="mt-3 text-base font-semibold text-ivory">{t.studio.penZoneTitle}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slateMuted">{t.studio.penZoneSub}</p>

              {/* Quick 2-pill launcher for Nuance & Real Context */}
              <div className="mt-3.5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => openAiTutor('nuance')}
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[rgba(248,250,252,0.12)] bg-midnight px-2.5 py-2 font-mono text-[11px] text-ivory transition hover:border-mint/50 hover:text-mint"
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-mint" />
                  <span>{t.studio.aiTutor.actionNuance}</span>
                </button>

                <button
                  type="button"
                  onClick={() => openAiTutor('context')}
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[rgba(248,250,252,0.12)] bg-midnight px-2.5 py-2 font-mono text-[11px] text-ivory transition hover:border-mint/50 hover:text-mint"
                >
                  <MessageSquare className="h-3.5 w-3.5 shrink-0 text-mint" />
                  <span>{t.studio.aiTutor.actionContext}</span>
                </button>
              </div>
            </div>

            <div className="mt-3.5 space-y-2.5">
              <textarea
                data-cursor="pen"
                rows={2}
                value={currentDraft}
                onChange={(e) => handleUpdateDraft(e.target.value)}
                placeholder={t.studio.penInputPlaceholder(activeCard?.term || '')}
                className="w-full resize-none rounded-xl border border-[rgba(248,250,252,0.16)] bg-midnight px-3.5 py-2.5 text-sm text-ivory placeholder:text-slateMuted/50 focus:border-mint focus:outline-none"
              />

              <button
                type="button"
                onClick={() => openAiTutor('check')}
                className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-mint/45 bg-mint/10 px-4 py-2.5 font-mono text-xs font-semibold text-mint transition hover:bg-mint hover:text-midnight"
              >
                <PenTool className="h-3.5 w-3.5 shrink-0" />
                <span>{t.studio.checkWithAiBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Toggleable Personal Saved Deck Slide-Over Drawer */}
      <SavedDeckDrawer
        isOpen={isSavedDrawerOpen}
        onClose={() => setIsSavedDrawerOpen(false)}
        onJumpToCard={handleJumpToCard}
      />

      {/* Local AI Study Tutor Slide-Over Drawer */}
      <AiTutorDrawer
        isOpen={isAiTutorOpen}
        onClose={() => setIsAiTutorOpen(false)}
        card={activeCard}
        initialAction={aiInitialAction}
        draftValue={currentDraft}
        onDraftChange={handleUpdateDraft}
        onPrevCard={handlePrev}
        onNextCard={handleNext}
      />
    </section>
  );
}
