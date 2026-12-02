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
    <header className="sticky top-0 z-50 border-b border-[rgba(248,250,252,0.12)] bg-[#0B0F19]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        {/* Brand + Mascot + Mobile Quick Controls */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <EyeTrackingMascot size="sm" accent={isArcade ? 'coral' : 'mint'} />
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold tracking-tight text-ivory">GAZE</span>
                <span className="font-serif text-base italic text-mint">{t.nav.edition}</span>
              </div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-slateMuted uppercase">
                {t.nav.subtitle}
              </p>
            </div>
          </div>

          {/* Mobile Streak Badge */}
          <div className="flex items-center gap-1.5 rounded-full border border-[rgba(248,250,252,0.12)] bg-surface px-2.5 py-1 font-mono text-xs text-ivory lg:hidden">
            <Flame className="h-3.5 w-3.5 text-coral" />
            <span>
              {streakDays}
              {t.nav.dayUnitShort}
            </span>
          </div>
        </div>

        {/* Center: Strict Dual-Zone Switcher (01. STUDIO STUDY vs 02. 3-GAME ARCADE) */}
        <nav
          aria-label={t.nav.switcherAria}
          className="grid grid-cols-2 gap-1.5 rounded-xl border border-[rgba(248,250,252,0.12)] bg-surface p-1"
        >
          <button
            type="button"
            onClick={() => selectZone('studio')}
            aria-current={isStudio ? 'page' : undefined}
            className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2 font-mono text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-150 ${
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
            className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2 font-mono text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-150 ${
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

        {/* Right: Language Toggle (EN / 繁中) + Telemetry + Export/Import JSON */}
        <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
          {/* Sleek EN / 繁中 Language Toggle Pill */}
          <div
            role="group"
            aria-label={t.nav.langToggleTitle}
            title={t.nav.langToggleTitle}
            className="inline-flex items-center gap-1 rounded-lg border border-[rgba(248,250,252,0.12)] bg-surface p-1"
          >
            <Globe className="ml-1.5 mr-0.5 h-3.5 w-3.5 text-mint" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={!isZh}
              className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.06em] transition-colors duration-150 ${
                !isZh
                  ? 'bg-mint text-midnight'
                  : 'text-slateMuted hover:text-ivory'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale('zh-TW')}
              aria-pressed={isZh}
              className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.06em] transition-colors duration-150 ${
                isZh
                  ? 'bg-mint text-midnight'
                  : 'text-slateMuted hover:text-ivory'
              }`}
            >
              繁中
            </button>
          </div>

          {/* Desktop Telemetry Strip */}
          <div className="hidden items-center gap-2 rounded-lg border border-[rgba(248,250,252,0.12)] bg-surface px-3 py-1.5 font-mono text-[11px] 2xl:flex">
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

          {/* Export JSON / Import JSON Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={exportBackupJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[rgba(248,250,252,0.12)] bg-surface px-3 py-2 font-mono text-[11px] font-medium tracking-[0.06em] text-ivory transition-colors duration-150 hover:border-mint/60 hover:text-mint"
              title={t.nav.exportTitle}
            >
              <Download className="h-3.5 w-3.5 text-mint" />
              <span>{t.nav.exportJson}</span>
            </button>

            <button
              type="button"
              onClick={handleImportClick}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[rgba(248,250,252,0.12)] bg-surface px-3 py-2 font-mono text-[11px] font-medium tracking-[0.06em] text-ivory transition-colors duration-150 hover:border-mint/60 hover:text-mint"
              title={t.nav.importTitle}
            >
              <Upload className="h-3.5 w-3.5 text-mint" />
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
      </div>
    </header>
  );
}
