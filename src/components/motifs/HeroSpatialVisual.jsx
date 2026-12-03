import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Sparkles, Gamepad2, Flame, Bookmark, CheckCircle2 } from 'lucide-react';
import { useStudio } from '../../context/StudioContext';
import EyeTrackingMascot from './EyeTrackingMascot';

export default function HeroSpatialVisual({ onSwitchToArcade, onScrollToWorkspace }) {
  const { locale, t, streakDays, savedWords, reviewedCount } = useStudio();
  const [slideIndex, setSlideIndex] = useState(0);

  const slidingKeywords = t.hero.slidingKeywords;
  const marqueeItems = t.hero.marquee;
  const isZh = locale === 'zh-TW';

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slidingKeywords.length);
    }, 3100);
    return () => window.clearInterval(timer);
  }, [slidingKeywords.length]);

  const cycleHeadline = () => {
    setSlideIndex((prev) => (prev + 1) % slidingKeywords.length);
  };

  return (
    <section className="relative overflow-hidden border-b border-[rgba(248,250,252,0.12)] editorial-grid-bg">
      {/* Spacious Single-Column Editorial Hero */}
      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 py-10 text-center sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Enlarged Interactive Eye-Tracking Gaze Orb Centerpiece */}
        <div className="mb-6 flex flex-col items-center gap-3 sm:mb-7">
          <EyeTrackingMascot size="xl" accent="mint" />
          <div className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-2xl border border-[rgba(248,250,252,0.12)] bg-surface/90 px-3.5 py-1.5 backdrop-blur-sm sm:rounded-full sm:px-4">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <span className="h-2 w-2 shrink-0 rounded-full bg-mint animate-pulse" />
              <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-mint uppercase sm:text-[11px]">
                {t.hero.eyebrowEdition}
              </span>
            </span>
            <span className="hidden text-slateMuted/40 sm:inline">·</span>
            <span className="whitespace-nowrap font-mono text-[10px] text-slateMuted sm:text-[11px]">
              {t.hero.eyebrowOrb}
            </span>
          </div>
        </div>

        {/* Vertically Sliding Editorial Headline (1.3em viewport, zero bleed, zero descender clip) */}
        <div className="w-full space-y-3">
          <h1 className="text-[1.72rem] font-semibold leading-[1.2] tracking-tight text-ivory sm:text-5xl lg:text-[3.75rem] lg:leading-[1.15]">
            <span className="block">{t.hero.headlineLead}</span>
            <span className="mt-1 inline-flex max-w-full items-center justify-center">
              <button
                type="button"
                onClick={cycleHeadline}
                data-cursor="interactive"
                title={t.hero.headlineButtonTitle}
                className="group relative inline-flex max-w-full flex-col items-center border-b border-mint/35 pb-0.5 focus:outline-none"
              >
                <span
                  className="relative block overflow-hidden font-serif"
                  style={{ height: '1.3em' }}
                >
                  <span
                    className="flex flex-col will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      transform: `translate3d(0, -${slideIndex * 1.3}em, 0)`,
                    }}
                  >
                    {slidingKeywords.map((phrase, idx) => {
                      const isActive = idx === slideIndex;
                      return (
                        <span
                          key={phrase}
                          aria-hidden={!isActive}
                          style={{ height: '1.3em', lineHeight: 1.15 }}
                          className={`flex shrink-0 items-center justify-center whitespace-nowrap px-1.5 text-mint transition-opacity duration-300 sm:px-2 ${
                            isZh ? 'font-medium tracking-wide' : 'italic font-normal'
                          } ${isActive ? 'opacity-100' : 'opacity-0'}`}
                        >
                          {phrase}
                        </span>
                      );
                    })}
                  </span>
                </span>
              </button>
            </span>
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] text-slateMuted">
            <span className="whitespace-nowrap rounded border border-[rgba(248,250,252,0.12)] bg-surface px-2 py-0.5 text-mint">
              0{slideIndex + 1} / 0{slidingKeywords.length}
            </span>
            <span className="whitespace-nowrap">{t.hero.stepHint}</span>
          </div>
        </div>

        {/* Editorial Subcopy */}
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slateMuted sm:mt-6 sm:text-lg">
          {t.hero.subcopy1}
          <span className={`font-serif text-mint ${isZh ? 'font-medium' : 'italic'}`}>
            {t.hero.subcopyHighlight}
          </span>
          {t.hero.subcopy2}
          <span className="whitespace-nowrap font-mono text-xs text-coral sm:text-sm">
            {t.hero.subcopyBadge}
          </span>
          {t.hero.subcopy3}
        </p>

        {/* Primary Action Controls (Stacked full-width on 390px Mobile, inline on Tablet/Desktop) */}
        <div className="mt-7 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:items-center sm:gap-4">
          <button
            type="button"
            onClick={onScrollToWorkspace}
            className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-mint px-5 py-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-midnight uppercase shadow-mintGlow transition hover:brightness-110 sm:px-6"
          >
            <Sparkles className="h-4 w-4 shrink-0" />
            <span>{t.hero.ctaStudio}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" />
          </button>

          <button
            type="button"
            onClick={onSwitchToArcade}
            className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-xl border border-coral/45 bg-surface px-5 py-3.5 font-mono text-xs font-semibold tracking-[0.1em] text-ivory uppercase transition hover:border-coral hover:bg-coral/10 sm:px-6"
          >
            <Gamepad2 className="h-4 w-4 shrink-0 text-coral" />
            <span>{t.hero.ctaArcade}</span>
            <span className="rounded bg-coral/20 px-1.5 py-0.5 text-[10px] text-coral">2X</span>
          </button>
        </div>

        {/* Sleek Inline Telemetry Bar (Streak · Saved · Reviewed — whitespace-nowrap across all 3 viewports) */}
        <div
          aria-label={t.hero.telemetryAria}
          className="mt-8 grid w-full max-w-xl grid-cols-3 divide-x divide-[rgba(248,250,252,0.12)] overflow-hidden rounded-2xl border border-[rgba(248,250,252,0.12)] bg-surface/90 shadow-surfaceCard backdrop-blur-md sm:mt-10"
        >
          <div className="flex flex-col items-center justify-center px-2 py-3 sm:px-6 sm:py-3.5">
            <div className="flex items-center gap-1 whitespace-nowrap font-mono text-[10px] tracking-[0.08em] text-slateMuted uppercase sm:gap-1.5 sm:text-[11px]">
              <Flame className="h-3.5 w-3.5 shrink-0 text-coral" />
              <span>{t.hero.telemetryStreak}</span>
            </div>
            <span className="mt-1 whitespace-nowrap font-mono text-lg font-bold text-ivory sm:text-2xl">
              {streakDays}
              <span className="ml-0.5 text-xs font-normal text-slateMuted">
                {t.hero.telemetryDaySuffix}
              </span>
            </span>
          </div>

          <div className="flex flex-col items-center justify-center px-2 py-3 sm:px-6 sm:py-3.5">
            <div className="flex items-center gap-1 whitespace-nowrap font-mono text-[10px] tracking-[0.08em] text-slateMuted uppercase sm:gap-1.5 sm:text-[11px]">
              <Bookmark className="h-3.5 w-3.5 shrink-0 text-mint" />
              <span>{t.hero.telemetrySaved}</span>
            </div>
            <span className="mt-1 whitespace-nowrap font-mono text-lg font-bold text-mint sm:text-2xl">
              {savedWords.length}
            </span>
          </div>

          <div className="flex flex-col items-center justify-center px-2 py-3 sm:px-6 sm:py-3.5">
            <div className="flex items-center gap-1 whitespace-nowrap font-mono text-[10px] tracking-[0.08em] text-slateMuted uppercase sm:gap-1.5 sm:text-[11px]">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-ivory/80" />
              <span>{t.hero.telemetryReviewed}</span>
            </div>
            <span className="mt-1 whitespace-nowrap font-mono text-lg font-bold text-ivory sm:text-2xl">
              {reviewedCount}
            </span>
          </div>
        </div>
      </div>

      {/* Outlined Horizontal Marquee Banner */}
      <div className="relative overflow-hidden border-t border-[rgba(248,250,252,0.12)] bg-surface/80 py-3 select-none sm:py-3.5">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[0, 1].map((trackIdx) => (
            <div key={trackIdx} className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8">
              {marqueeItems.map((item) => (
                <div key={`${trackIdx}-${item.code}`} className="flex items-center gap-4 sm:gap-5">
                  <span className="font-mono text-xs tracking-[0.2em] text-mint/80">
                    [{item.code}]
                  </span>
                  <span className="marquee-outline-text whitespace-nowrap text-xl font-bold tracking-[0.08em] uppercase sm:text-3xl">
                    {item.label}
                  </span>
                  <span className="whitespace-nowrap font-serif text-xl italic text-mint sm:text-3xl">
                    {item.italic}
                  </span>
                  <span className="text-slateMuted/40">✦</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
