import React, { useRef } from 'react';
import { Download, Upload, Flame, BookOpen, Gamepad2, Globe } from 'lucide-react';
import { useStudio } from '../../context/StudioContext';
import EyeTrackingMascot from '../motifs/EyeTrackingMascot';

export default function TopNavigation({ onSwitchZone }) {
  const {
    locale,
    setLocale,
    t,
    activeZone,
    setActiveZone,
    streakDays,
    savedWords,
    reviewedCount,
    exportBackupJson,
    importBackupJson,
  } = useStudio();

  const fileInputRef = useRef(null);

  const selectZone = (zone) => {
    if (onSwitchZone) {
      onSwitchZone(zone);
    } else {
      setActiveZone(zone);
    }
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (file) {
      await importBackupJson(file);
    }
    event.target.value = '';
  };

  const isStudio = activeZone === 'studio';
  const isArcade = activeZone === 'arcade';
  const isZh = locale === 'zh-TW';

  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(248,250,252,0.12)] bg-[#0B0F19]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-2.5 gap-y-2.5 px-3.5 py-2.5 sm:px-6 sm:py-3 xl:flex-nowrap lg:px-8">
        {/* 1. Brand + Mascot (Left on all viewports) */}
        <div className="order-1 flex shrink-0 items-center gap-2.5 sm:gap-3">
          <EyeTrackingMascot size="sm" accent={isArcade ? 'coral' : 'mint'} />
          <div className="min-w-0">
            <div className="flex items-baseline gap-1.5 whitespace-nowrap sm:gap-2">
              <span className="text-base font-bold tracking-tight text-ivory sm:text-lg">
                GAZE
              </span>
              <span className="font-serif text-sm italic text-mint sm:text-base">
                {t.nav.edition}
              </span>
            </div>
            <p className="hidden whitespace-nowrap font-mono text-[10px] tracking-[0.14em] text-slateMuted uppercase sm:block">
              {t.nav.subtitle}
            </p>
          </div>
        </div>

        {/* 2. Language Pill + Streak/Telemetry (Row 1 Right on Mobile/Tablet; Right group on Desktop) */}
        <div className="order-2 ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2 xl:order-3 xl:ml-0">
          {/* Sleek EN / 繁中 Language Toggle Pill */}
          <div
            role="group"
            aria-label={t.nav.langToggleTitle}
            title={t.nav.langToggleTitle}
            className="inline-flex shrink-0 items-center gap-0.5 rounded-lg border border-[rgba(248,250,252,0.12)] bg-surface p-0.5 sm:p-1"
          >
            <Globe className="ml-1.5 mr-0.5 hidden h-3.5 w-3.5 text-mint sm:block" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={!isZh}
              className={`whitespace-nowrap rounded-md px-2 py-1 font-mono text-[11px] font-semibold tracking-[0.04em] transition-colors duration-150 sm:px-2.5 ${
                !isZh ? 'bg-mint text-midnight' : 'text-slateMuted hover:text-ivory'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale('zh-TW')}
              aria-pressed={isZh}
              className={`whitespace-nowrap rounded-md px-2 py-1 font-mono text-[11px] font-semibold tracking-[0.04em] transition-colors duration-150 sm:px-2.5 ${
                isZh ? 'bg-mint text-midnight' : 'text-slateMuted hover:text-ivory'
              }`}
            >
              繁中
            </button>
          </div>

          {/* Compact Streak Badge (Mobile & Tablet; upgraded to full telemetry on 2xl) */}
          <div
            title={t.nav.streakTitle}
            className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-[rgba(248,250,252,0.12)] bg-surface px-2.5 py-1.5 font-mono text-[11px] text-ivory 2xl:hidden"
          >
            <Flame className="h-3.5 w-3.5 shrink-0 text-coral" />
            <span>
              {streakDays}
              {t.nav.dayUnitShort}
            </span>
          </div>

          {/* Wide Desktop Telemetry Strip (2xl+) */}
          <div className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[rgba(248,250,252,0.12)] bg-surface px-3 py-1.5 font-mono text-[11px] 2xl:flex">
            <span className="inline-flex items-center gap-1 text-ivory" title={t.nav.streakTitle}>
              <Flame className="h-3.5 w-3.5 text-coral" />
              <span>
                {streakDays}
                {t.nav.dayUnitShort}
              </span>
            </span>
            <span className="text-slateMuted/40">·</span>
            <span className="text-slateMuted">
              {t.nav.savedShort} <strong className="text-mint">{savedWords.length}</strong>
            </span>
            <span className="text-slateMuted/40">·</span>
            <span className="text-slateMuted">
              {t.nav.reviewedShort} <strong className="text-ivory">{reviewedCount}</strong>
            </span>
          </div>
        </div>

        {/* 3. Dual-Zone Switcher (Full-width Row 2 on Mobile & Tablet; Centered on Desktop xl+) */}
        <nav
          aria-label={t.nav.switcherAria}
          className="order-3 grid w-full grid-cols-2 gap-1 rounded-xl border border-[rgba(248,250,252,0.12)] bg-surface p-1 md:order-4 xl:order-2 xl:mx-auto xl:w-auto xl:shrink-0 sm:gap-1.5"
        >
          <button
            type="button"
            onClick={() => selectZone('studio')}
            aria-current={isStudio ? 'page' : undefined}
            className={`flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-2 font-mono text-[11px] font-semibold tracking-tight uppercase transition-colors duration-150 sm:gap-2 sm:px-4 sm:text-xs sm:tracking-[0.08em] ${
              isStudio
                ? 'bg-mint text-midnight shadow-mintGlow'
                : 'text-slateMuted hover:bg-ivory/5 hover:text-ivory'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0" />
            <span>{t.nav.tabStudio}</span>
          </button>

          <button
            type="button"
            onClick={() => selectZone('arcade')}
            aria-current={isArcade ? 'page' : undefined}
            className={`flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-2 font-mono text-[11px] font-semibold tracking-tight uppercase transition-colors duration-150 sm:gap-2 sm:px-4 sm:text-xs sm:tracking-[0.08em] ${
              isArcade
                ? 'bg-coral text-midnight shadow-coralGlow'
                : 'text-slateMuted hover:bg-ivory/5 hover:text-ivory'
            }`}
          >
            <Gamepad2 className="h-3.5 w-3.5 shrink-0" />
            <span>{t.nav.tabArcade}</span>
            <span
              className={`hidden rounded px-1.5 py-0.5 text-[10px] sm:inline-block ${
                isArcade ? 'bg-midnight/20 text-midnight' : 'bg-coral/15 text-coral'
              }`}
            >
              2X
            </span>
          </button>
        </nav>

        {/* 4. Export JSON / Import JSON Backup Controls (2-col symmetric bar on Mobile; inline Row 1 on Tablet & Desktop) */}
        <div className="order-4 grid w-full grid-cols-2 gap-2 md:order-3 md:flex md:w-auto md:shrink-0 xl:order-4">
          <button
            type="button"
            onClick={exportBackupJson}
            className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[rgba(248,250,252,0.12)] bg-surface px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.04em] text-ivory transition-colors duration-150 hover:border-mint/60 hover:text-mint sm:py-2"
            title={t.nav.exportTitle}
          >
            <Download className="h-3.5 w-3.5 shrink-0 text-mint" />
            <span>{t.nav.exportJson}</span>
          </button>

          <button
            type="button"
            onClick={handleImportClick}
            className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[rgba(248,250,252,0.12)] bg-surface px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.04em] text-ivory transition-colors duration-150 hover:border-mint/60 hover:text-mint sm:py-2"
            title={t.nav.importTitle}
          >
            <Upload className="h-3.5 w-3.5 shrink-0 text-mint" />
            <span>{t.nav.importJson}</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
            aria-label={t.nav.importAria}
          />
        </div>
      </div>
    </header>
  );
}
