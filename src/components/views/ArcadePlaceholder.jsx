import React from 'react';
import { Radar, Cpu, MessageSquareCode, Lock, Unlock, Trophy, Zap, ArrowLeft } from 'lucide-react';
import { useStudio } from '../../context/StudioContext';
import EyeTrackingMascot from '../motifs/EyeTrackingMascot';

const CABINET_KEYS = [
  { key: 'synonymRadar', icon: Radar },
  { key: 'syntaxArchitect', icon: Cpu },
  { key: 'contextDecryptor', icon: MessageSquareCode },
];

export default function ArcadePlaceholder({ onReturnToStudio }) {
  const { locale, t, arcadeStats, setActiveZone } = useStudio();
  const handleBack = onReturnToStudio || (() => setActiveZone('studio'));
  const isZh = locale === 'zh-TW';

  const unlockedCount = [
    arcadeStats.synonymRadar?.round2Unlocked,
    arcadeStats.syntaxArchitect?.round2Unlocked,
    arcadeStats.contextDecryptor?.round2Unlocked,
  ].filter(Boolean).length;

  return (
    <section className="min-h-[calc(100vh-5rem)] arcade-grid-bg">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
        {/* Arcade Arena Header: 1-col on Mobile/Tablet, 12-col split on Desktop (xl+) */}
        <div className="editorial-card mb-8 rounded-2xl p-5 shadow-surfaceCard sm:mb-10 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-12 xl:items-center xl:gap-8">
            {/* Left Copy Column */}
            <div className="min-w-0 space-y-4 xl:col-span-7">
              <div className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-coral/40 bg-coral/10 px-3.5 py-1 font-mono text-[11px] tracking-[0.12em] text-coral uppercase">
                <Zap className="h-3.5 w-3.5 shrink-0" />
                <span>{t.arcade.zoneBadge}</span>
              </div>

              <h1 className="text-2xl font-semibold tracking-tight text-ivory sm:text-4xl lg:text-5xl lg:leading-[1.15]">
                {t.arcade.headingMain}
                <span
                  className={`font-serif text-mint ${isZh ? 'font-medium' : 'italic font-normal'}`}
                >
                  {t.arcade.headingItalic}
                </span>{' '}
                <span className="text-coral">{t.arcade.headingHighlight}</span>
              </h1>

              <p className="max-w-2xl text-sm leading-relaxed text-slateMuted sm:text-base">
                {t.arcade.rulePart1}
                <strong className="font-mono text-ivory">{t.arcade.ruleStrong1}</strong>
                {t.arcade.rulePart2}
                <strong className="font-mono text-coral">{t.arcade.ruleStrong2}</strong>
                {t.arcade.rulePart3}
                <code className="whitespace-nowrap rounded border border-[rgba(248,250,252,0.14)] bg-midnight px-1.5 py-0.5 font-mono text-xs text-mint">
                  1–4
                </code>
                {t.arcade.rulePart4}
              </p>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[rgba(248,250,252,0.12)] bg-midnight px-4 py-2.5 font-mono text-xs text-slateMuted transition-colors duration-150 hover:border-mint/50 hover:text-mint"
                >
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                  <span>{t.arcade.backToStudio}</span>
                </button>
              </div>
            </div>

            {/* Right Telemetry Panel: Mascot header + full-width 3-column stat bar (zero vertical character squeeze) */}
            <div className="w-full min-w-0 rounded-xl border border-[rgba(248,250,252,0.12)] bg-midnight/85 p-4 sm:p-5 xl:col-span-5">
              <div className="flex items-center gap-3.5">
                <EyeTrackingMascot size="md" accent="coral" />
                <div className="min-w-0">
                  <div className="whitespace-nowrap font-mono text-xs font-semibold tracking-[0.12em] text-coral uppercase">
                    {t.arcade.telemetryTitle}
                  </div>
                  <p className="mt-0.5 whitespace-nowrap font-mono text-[11px] text-slateMuted">
                    LOCALSTORAGE · 2X CORAL MODE
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 divide-x divide-[rgba(248,250,252,0.12)] overflow-hidden rounded-xl border border-[rgba(248,250,252,0.1)] bg-surface/70">
                <div className="flex flex-col items-center justify-center px-2 py-3 text-center sm:px-3">
                  <div className="whitespace-nowrap font-mono text-xl font-bold text-ivory sm:text-2xl">
                    {arcadeStats.totalScore || 0}
                  </div>
                  <div className="mt-1 whitespace-nowrap font-mono text-[10px] tracking-[0.06em] text-slateMuted uppercase sm:text-[11px]">
                    {t.arcade.statHighTotal}
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center px-2 py-3 text-center sm:px-3">
                  <div className="whitespace-nowrap font-mono text-xl font-bold text-coral sm:text-2xl">
                    {unlockedCount}/3
                  </div>
                  <div className="mt-1 whitespace-nowrap font-mono text-[10px] tracking-[0.06em] text-slateMuted uppercase sm:text-[11px]">
                    {t.arcade.statR2Unlocked}
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center px-2 py-3 text-center sm:px-3">
                  <div className="whitespace-nowrap font-mono text-xl font-bold text-mint sm:text-2xl">
                    {arcadeStats.totalPlays || 0}
                  </div>
                  <div className="mt-1 whitespace-nowrap font-mono text-[10px] tracking-[0.06em] text-slateMuted uppercase sm:text-[11px]">
                    {t.arcade.statRuns}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Arcade Cabinet Placeholders: 1-col Mobile, 2-col Tablet (768px), 3-col Desktop (1280px+) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {CABINET_KEYS.map(({ key, icon: Icon }, idx) => {
            const copy = t.arcade.cabinets[key];
            const stats = arcadeStats[key] || {
              highScore: 0,
              bestAccuracy: 0,
              round2Unlocked: false,
              plays: 0,
            };

            return (
              <article
                key={key}
                className={`editorial-card group flex flex-col justify-between rounded-2xl p-5 transition hover:border-coral/45 sm:p-6 ${
                  idx === 2 ? 'md:col-span-2 xl:col-span-1' : ''
                }`}
              >
                <div className="space-y-4 sm:space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="whitespace-nowrap font-mono text-xs tracking-[0.14em] text-coral">
                      {copy.code}
                    </span>
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-coral/35 bg-coral/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-coral">
                      <span>{t.arcade.round2Pill}</span>
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="text-lg font-semibold text-ivory sm:text-xl">{copy.title}</h2>
                      <p
                        className={`mt-0.5 font-serif text-sm text-mint ${
                          isZh ? 'font-medium' : 'italic'
                        }`}
                      >
                        {copy.accentWord}
                      </p>
                    </div>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[rgba(248,250,252,0.12)] bg-midnight text-coral">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Round 1 & Round 2 Progression Blueprint */}
                  <div className="space-y-2.5 pt-1">
                    <div className="rounded-xl border border-[rgba(248,250,252,0.12)] bg-midnight/75 p-3.5">
                      <div className="mb-1 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="whitespace-nowrap text-mint">{t.arcade.round1Header}</span>
                        <span className="whitespace-nowrap text-slateMuted">
                          {t.arcade.round1ScoreTag}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-slateMuted">{copy.round1Spec}</p>
                    </div>

                    <div className="rounded-xl border border-coral/25 bg-coral/[0.04] p-3.5">
                      <div className="mb-1 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="inline-flex items-center gap-1 whitespace-nowrap text-coral">
                          {stats.round2Unlocked ? (
                            <Unlock className="h-3 w-3 shrink-0" />
                          ) : (
                            <Lock className="h-3 w-3 shrink-0" />
                          )}
                          <span>{t.arcade.round2Header}</span>
                        </span>
                        <span className="whitespace-nowrap font-semibold text-coral">
                          {t.arcade.round2ScoreTag}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-slateMuted">{copy.round2Spec}</p>
                    </div>
                  </div>
                </div>

                {/* Cabinet Footer Stats */}
                <div className="mt-6 space-y-3 border-t border-[rgba(248,250,252,0.12)] pt-4">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-slateMuted">
                      <Trophy className="h-3.5 w-3.5 shrink-0 text-mint" />
                      <span>
                        {t.arcade.bestScoreLabel}: {stats.highScore}
                      </span>
                    </span>
                    <span className="whitespace-nowrap text-slateMuted">
                      {t.arcade.accuracyLabel}: {stats.bestAccuracy}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 rounded-lg bg-midnight px-3 py-2 font-mono text-[11px] text-slateMuted">
                    <span className="truncate">{copy.keysHint}</span>
                    <span className="shrink-0 whitespace-nowrap text-coral">
                      {t.arcade.phase4Tag}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
