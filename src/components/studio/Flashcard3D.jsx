import React, { useEffect, useRef, useState } from 'react';
import {
  Volume2,
  RotateCw,
  Bookmark,
  CheckCircle2,
  Sparkles,
  Bot,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useStudio } from '../../context/StudioContext';
import { getSpokenTerm, speakEnglish } from '../../utils/speech';

export default function Flashcard3D({
  card,
  cardIndex,
  totalCards,
  isFlipped,
  onFlip,
  onPrev,
  onNext,
  onOpenAiTutor,
}) {
  const { locale, t, savedWords, upsertSavedWord, removeSavedWord, showToast } = useStudio();
  const isZh = locale === 'zh-TW';

  const stageRef = useRef(null);
  const tiltRef = useRef(null);
  const targetTilt = useRef({ rx: 0, ry: 0, gx: 50, gy: 50, opacity: 0 });
  const currentTilt = useRef({ rx: 0, ry: 0, gx: 50, gy: 50, opacity: 0 });

  const [speakingTarget, setSpeakingTarget] = useState(null); // 'term' | 'example' | null

  // Reset speaking state when card changes
  useEffect(() => {
    setSpeakingTarget(null);
  }, [card?.id]);

  // Smooth 60-144Hz 3D perspective tilt + specular glare interpolation
  useEffect(() => {
    let rafId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const alpha = 1 - Math.exp(-dt * 16);

      currentTilt.current.rx += (targetTilt.current.rx - currentTilt.current.rx) * alpha;
      currentTilt.current.ry += (targetTilt.current.ry - currentTilt.current.ry) * alpha;
      currentTilt.current.gx += (targetTilt.current.gx - currentTilt.current.gx) * alpha;
      currentTilt.current.gy += (targetTilt.current.gy - currentTilt.current.gy) * alpha;
      currentTilt.current.opacity +=
        (targetTilt.current.opacity - currentTilt.current.opacity) * alpha;

      if (tiltRef.current) {
        tiltRef.current.style.transform = `rotateX(${currentTilt.current.rx.toFixed(
          2
        )}deg) rotateY(${currentTilt.current.ry.toFixed(2)}deg)`;
        tiltRef.current.style.setProperty('--glare-x', `${currentTilt.current.gx.toFixed(1)}%`);
        tiltRef.current.style.setProperty('--glare-y', `${currentTilt.current.gy.toFixed(1)}%`);
        tiltRef.current.style.setProperty(
          '--glare-alpha',
          currentTilt.current.opacity.toFixed(3)
        );
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePointerMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width; // 0..1
    const ny = (e.clientY - rect.top) / rect.height; // 0..1

    const centeredX = nx - 0.5;
    const centeredY = ny - 0.5;

    targetTilt.current.rx = -centeredY * 11;
    targetTilt.current.ry = centeredX * 13;
    targetTilt.current.gx = nx * 100;
    targetTilt.current.gy = ny * 100;
    targetTilt.current.opacity = 1;
  };

  const handlePointerLeave = () => {
    targetTilt.current.rx = 0;
    targetTilt.current.ry = 0;
    targetTilt.current.opacity = 0;
  };

  if (!card) return null;

  const savedEntry = savedWords.find((w) => String(w.id) === String(card.id));
  const savedStatus = savedEntry?.status || null; // 'learning' | 'mastered' | null

  const categoryDisplay =
    card.category === 'Vocabulary'
      ? t.studio.catVocab
      : card.category === 'Idioms & Phrasal'
        ? t.studio.catIdioms
        : t.studio.catGrammar;

  const posDisplay = isZh && card.partOfSpeechZh ? `${card.partOfSpeech} · ${card.partOfSpeechZh}` : card.partOfSpeech;

  const handleSpeak = (e, mode = 'term') => {
    e.stopPropagation();
    const text = mode === 'example' ? card.exampleEn : getSpokenTerm(card);
    const ok = speakEnglish(text, {
      onStart: () => setSpeakingTarget(mode),
      onEnd: () => setSpeakingTarget(null),
      onError: () => {
        setSpeakingTarget(null);
        showToast(t.studio.speechUnsupported, 'coral');
      },
    });
    if (!ok) {
      showToast(t.studio.speechUnsupported, 'coral');
    }
  };

  const handleSetSavedStatus = (e, targetStatus) => {
    e.stopPropagation();
    if (savedStatus === targetStatus) {
      removeSavedWord(card.id);
    } else {
      upsertSavedWord(
        {
          id: card.id,
          term: card.term,
          ipa: card.ipa,
          partOfSpeech: card.partOfSpeech,
          category: card.category,
          traditionalChineseMeaning: card.traditionalChineseMeaning,
        },
        targetStatus
      );
    }
  };

  return (
    <div className="space-y-4">
      {/* 3D Perspective Stage */}
      <div
        ref={stageRef}
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        style={{ perspective: '1400px' }}
        className="w-full select-none"
      >
        <div
          ref={tiltRef}
          style={{
            transformStyle: 'preserve-3d',
            '--glare-x': '50%',
            '--glare-y': '50%',
            '--glare-alpha': '0',
          }}
          className="relative w-full will-change-transform"
        >
          {/* Y-Axis 180deg Flip Container */}
          <div
            onClick={onFlip}
            role="button"
            tabIndex={0}
            data-cursor="interactive"
            aria-label={`${card.term} — ${t.studio.flipCardAria}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                onFlip();
              }
            }}
            style={{
              transformStyle: 'preserve-3d',
              transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            }}
            className="relative min-h-[480px] w-full rounded-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none sm:min-h-[460px]"
          >
            {/* ===================================== */}
            {/* FRONT FACE                            */}
            {/* ===================================== */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(0deg) translateZ(1px)',
              }}
              className={`editorial-card absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl p-6 shadow-surfaceCard sm:p-8 ${
                isFlipped ? 'pointer-events-none' : 'pointer-events-auto'
              }`}
            >
              {/* Specular Glare Overlay */}
              <div
                aria-hidden="true"
                style={{
                  opacity: 'var(--glare-alpha)',
                  background:
                    'radial-gradient(circle 320px at var(--glare-x) var(--glare-y), rgba(46,229,157,0.16), rgba(248,250,252,0.05) 42%, transparent 72%)',
                }}
                className="pointer-events-none absolute inset-0 transition-opacity duration-150"
              />

              {/* Top Metadata Bar */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="whitespace-nowrap rounded-full border border-mint/35 bg-mint/10 px-3 py-1 font-mono text-[11px] font-medium text-mint">
                    {categoryDisplay}
                  </span>
                  <span className="whitespace-nowrap font-mono text-xs text-slateMuted">
                    {String(cardIndex + 1).padStart(2, '0')} / {String(totalCards).padStart(2, '0')}
                  </span>
                </div>

                {/* Pronunciation Button */}
                <button
                  type="button"
                  onClick={(e) => handleSpeak(e, 'term')}
                  title={t.studio.speakTermTitle}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                    speakingTarget === 'term'
                      ? 'border-mint bg-mint text-midnight shadow-mintGlow'
                      : 'border-[rgba(248,250,252,0.14)] bg-midnight/80 text-ivory hover:border-mint/60 hover:text-mint'
                  }`}
                >
                  <Volume2 className="h-3.5 w-3.5 shrink-0" />
                  <span>en-US</span>
                </button>
              </div>

              {/* Center Headword Showcase */}
              <div className="relative z-10 my-auto py-6 text-center sm:py-8">
                <span className="inline-block whitespace-nowrap rounded border border-[rgba(248,250,252,0.1)] bg-midnight/70 px-2.5 py-0.5 font-mono text-[11px] text-slateMuted">
                  {posDisplay}
                </span>
                <h3 className="mt-4 break-words text-2xl font-semibold tracking-tight text-ivory sm:text-5xl">
                  {card.term}
                </h3>
                <p className="mt-3 font-mono text-sm tracking-wide text-mint sm:text-base">
                  {card.ipa}
                </p>

                <div className="mt-6 inline-flex max-w-full items-center gap-2 rounded-2xl border border-[rgba(248,250,252,0.1)] bg-midnight/60 px-3.5 py-1.5 text-center font-mono text-[11px] leading-snug text-slateMuted sm:mt-7 sm:rounded-full sm:px-4">
                  <RotateCw className="h-3.5 w-3.5 shrink-0 text-mint" />
                  <span>{t.studio.frontFlipPrompt}</span>
                </div>
              </div>

              {/* Bottom Save Status Controls */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(248,250,252,0.12)] pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => handleSetSavedStatus(e, 'learning')}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                      savedStatus === 'learning'
                        ? 'border-ivory/50 bg-ivory/15 font-semibold text-ivory'
                        : 'border-[rgba(248,250,252,0.12)] bg-midnight/75 text-slateMuted hover:border-ivory/30 hover:text-ivory'
                    }`}
                  >
                    <Bookmark className="h-3.5 w-3.5 shrink-0" />
                    <span>{t.studio.learningLabel}</span>
                  </button>

                  <button
                    type="button"
                    onClick={(e) => handleSetSavedStatus(e, 'mastered')}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                      savedStatus === 'mastered'
                        ? 'border-mint bg-mint/20 font-semibold text-mint'
                        : 'border-[rgba(248,250,252,0.12)] bg-midnight/75 text-slateMuted hover:border-mint/45 hover:text-mint'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    <span>{t.studio.masteredLabel}</span>
                  </button>

                  {onOpenAiTutor && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenAiTutor('nuance');
                      }}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-mint/40 bg-mint/10 px-3 py-1.5 font-mono text-xs text-mint transition hover:bg-mint hover:text-midnight"
                    >
                      <Bot className="h-3.5 w-3.5 shrink-0" />
                      <span>{t.studio.openAiTutorBtn}</span>
                    </button>
                  )}
                </div>

                <span className="whitespace-nowrap font-mono text-[11px] text-slateMuted">
                  [SPACE] {t.studio.flipShort}
                </span>
              </div>
            </div>

            {/* ===================================== */}
            {/* BACK FACE (Rotated 180deg on Y-Axis)  */}
            {/* ===================================== */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg) translateZ(1px)',
              }}
              className={`editorial-card absolute inset-0 flex flex-col justify-between overflow-y-auto rounded-2xl border-mint/35 p-6 shadow-surfaceCard sm:p-8 ${
                isFlipped ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              {/* Specular Glare Overlay */}
              <div
                aria-hidden="true"
                style={{
                  opacity: 'var(--glare-alpha)',
                  background:
                    'radial-gradient(circle 320px at var(--glare-x) var(--glare-y), rgba(46,229,157,0.14), rgba(248,250,252,0.04) 42%, transparent 72%)',
                }}
                className="pointer-events-none absolute inset-0 transition-opacity duration-150"
              />

              {/* Back Header */}
              <div className="relative z-10 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[rgba(248,250,252,0.12)] pb-3.5">
                  <div>
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <h3 className="text-xl font-semibold text-ivory sm:text-2xl">{card.term}</h3>
                      <span className="font-mono text-xs text-mint">{card.ipa}</span>
                    </div>
                    <p className="mt-1 text-lg font-semibold text-mint sm:text-xl">
                      {card.traditionalChineseMeaning}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => handleSpeak(e, 'term')}
                    title={t.studio.speakTermTitle}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-xs transition ${
                      speakingTarget === 'term'
                        ? 'border-mint bg-mint text-midnight'
                        : 'border-[rgba(248,250,252,0.14)] bg-midnight text-ivory hover:border-mint/60 hover:text-mint'
                    }`}
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>{t.studio.listenTermBtn}</span>
                  </button>
                </div>

                {/* Bilingual Nuance Note */}
                <div className="rounded-xl border border-mint/20 bg-midnight/75 p-3.5">
                  <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.15em] text-mint uppercase">
                    <Sparkles className="h-3 w-3" />
                    <span>{t.studio.nuanceHeader}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-ivory sm:text-sm">
                    {isZh ? card.nuanceNoteZh : card.nuanceNoteEn}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slateMuted">
                    {isZh ? card.nuanceNoteEn : card.nuanceNoteZh}
                  </p>
                </div>

                {/* Example Sentence (EN + 繁體中文) */}
                <div className="rounded-xl border border-[rgba(248,250,252,0.12)] bg-midnight/60 p-3.5">
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.15em] text-slateMuted uppercase">
                      {t.studio.exampleHeader}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => handleSpeak(e, 'example')}
                      className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[10px] transition ${
                        speakingTarget === 'example'
                          ? 'border-mint bg-mint text-midnight'
                          : 'border-[rgba(248,250,252,0.14)] text-slateMuted hover:border-mint/50 hover:text-mint'
                      }`}
                    >
                      <Volume2 className="h-3 w-3" />
                      <span>{t.studio.listenSentenceBtn}</span>
                    </button>
                  </div>
                  <p className="text-xs font-medium leading-relaxed text-ivory sm:text-sm">
                    &ldquo;{card.exampleEn}&rdquo;
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slateMuted">{card.exampleZh}</p>
                </div>
              </div>

              {/* Back Footer: Near-Synonyms + Save Pills */}
              <div className="relative z-10 mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(248,250,252,0.12)] pt-3.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 font-mono text-[10px] tracking-[0.12em] text-slateMuted uppercase">
                    {t.studio.synonymsShort}:
                  </span>
                  {card.nearSynonyms.map((syn) => (
                    <span
                      key={syn}
                      className="rounded-md border border-[rgba(248,250,252,0.12)] bg-midnight px-2 py-0.5 font-mono text-[11px] text-mint"
                    >
                      {syn}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={(e) => handleSetSavedStatus(e, 'learning')}
                    className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition ${
                      savedStatus === 'learning'
                        ? 'border-ivory/50 bg-ivory/15 text-ivory font-semibold'
                        : 'border-[rgba(248,250,252,0.12)] bg-midnight text-slateMuted hover:text-ivory'
                    }`}
                  >
                    {t.studio.learningLabel}
                  </button>
                  <button
                    type="button"
                    onClick={(e) => handleSetSavedStatus(e, 'mastered')}
                    className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition ${
                      savedStatus === 'mastered'
                        ? 'border-mint bg-mint/20 text-mint font-semibold'
                        : 'border-[rgba(248,250,252,0.12)] bg-midnight text-slateMuted hover:text-mint'
                    }`}
                  >
                    {t.studio.masteredLabel}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Deck Navigation Controls + Keyboard Hint */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[rgba(248,250,252,0.12)] bg-surface px-4 py-3">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[rgba(248,250,252,0.12)] bg-midnight px-3.5 py-2 font-mono text-xs text-ivory transition hover:border-mint/60 hover:text-mint"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>{t.studio.prevBtn}</span>
        </button>

        <div className="hidden items-center gap-3 font-mono text-[11px] text-slateMuted sm:flex">
          <span>
            <kbd className="rounded border border-[rgba(248,250,252,0.16)] bg-midnight px-1.5 py-0.5 text-mint">
              Space
            </kbd>{' '}
            {t.studio.flipShort}
          </span>
          <span>·</span>
          <span>
            <kbd className="rounded border border-[rgba(248,250,252,0.16)] bg-midnight px-1.5 py-0.5 text-mint">
              ←
            </kbd>{' '}
            <kbd className="rounded border border-[rgba(248,250,252,0.16)] bg-midnight px-1.5 py-0.5 text-mint">
              →
            </kbd>{' '}
            {t.studio.navShort}
          </span>
        </div>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[rgba(248,250,252,0.12)] bg-midnight px-3.5 py-2 font-mono text-xs text-ivory transition hover:border-mint/60 hover:text-mint"
        >
          <span>{t.studio.nextBtn}</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
