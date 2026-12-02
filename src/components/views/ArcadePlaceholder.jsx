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
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/* Arcade Arena Header */}
        <div className="editorial-card mb-10 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-surfaceCard">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-coral/40 bg-coral/10 px-3.5 py-1 font-mono text-[11px] tracking-[0.14em] text-coral uppercase">
                <Zap className="h-3.5 w-3.5" />
                <span>{t.arcade.zoneBadge}</span>
              </div>

              <h1 className="text-3xl font-semibold tracking-tight text-ivory sm:text-5xl">
                {t.arcade.headingMain}
                <span
                  className={`font-serif text-mint ${isZh ? 'font-medium' : 'italic font-normal'}`}
                >
                  {t.arcade.headingItalic}
                </span>{' '}
                <span className="text-coral">{t.arcade.headingHighlight}</span>
              </h1>

              <p className="text-sm leading-relaxed text-slateMuted sm:text-base">
                {t.arcade.rulePart1}
                <strong className="font-mono text-ivory">{t.arcade.ruleStrong1}</strong>
                {t.arcade.rulePart2}
                <strong className="font-mono text-coral">{t.arcade.ruleStrong2}</strong>
                {t.arcade.rulePart3}
                <code className="rounded border border-[rgba(248,250,252,0.14)] bg-midnight px-1.5 py-0.5 font-mono text-xs text-mint">
                  1–4
                </code>
                {t.arcade.rulePart4}
              </p>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-2 rounded-lg border border-[rgba(248,250,252,0.12)] bg-midnight px-4 py-2 font-mono text-xs text-slateMuted transition-colors duration-150 hover:border-mint/50 hover:text-mint"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{t.arcade.backToStudio}</span>
                </button>
              </div>
            </div>

            {/* Right: Arcade Mascot + Persisted Scoreboard */}
            <div className="flex flex-col items-start gap-5 rounded-xl border border-[rgba(248,250,252,0.12)] bg-midnight/85 p-5 sm:flex-row sm:items-center">
              <EyeTrackingMascot size="lg" accent="coral" />
              <div className="space-y-2">
                <div className="font-mono text-[11px] tracking-[0.14em] text-coral uppercase">
                  {t.arcade.telemetryTitle}
                </div>
                <div className="grid grid-cols-3 gap-4 pt-1">
                  <div>
                    <div className="font-mono text-2xl font-bold text-ivory">
                      {arcadeStats.totalScore || 0}
                    </div>
                    <div className="font-mono text-[10px] text-slateMuted uppercase">
                      {t.arcade.statHighTotal}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-2xl font-bold text-coral">
                      {unlockedCount}/3
                    </div>
                    <div className="font-mono text-[10px] text-slateMuted uppercase">
                      {t.arcade.statR2Unlocked}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-2xl font-bold text-mint">
                      {arcadeStats.totalPlays || 0}
                    </div>
                    <div className="font-mono text-[10px] text-slateMuted uppercase">
                      {t.arcade.statRuns}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Arcade Cabinet Placeholders (Phase 4) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CABINET_KEYS.map(({ key, icon: Icon }) => {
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
                className="editorial-card group flex flex-col justify-between rounded-2xl p-6 transition hover:border-coral/45"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.16em] text-coral">
                      {copy.code}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-coral/35 bg-coral/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-coral">
                      <span>{t.arcade.round2Pill}</span>
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-semibold text-ivory">{copy.title}</h2>
                      <p
                        className={`font-serif text-sm text-mint ${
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
                      <div className="mb-1 flex items-center justify-between font-mono text-[11px]">
                        <span className="text-mint">{t.arcade.round1Header}</span>
                        <span className="text-slateMuted">{t.arcade.round1ScoreTag}</span>
                      </div>
                      <p className="text-xs leading-relaxed text-slateMuted">{copy.round1Spec}</p>
                    </div>

                    <div className="rounded-xl border border-coral/25 bg-coral/[0.04] p-3.5">
                      <div className="mb-1 flex items-center justify-between font-mono text-[11px]">
                        <span className="inline-flex items-center gap-1 text-coral">
                          {stats.round2Unlocked ? (
                            <Unlock className="h-3 w-3" />
                          ) : (
                            <Lock className="h-3 w-3" />
                          )}
                          <span>{t.arcade.round2Header}</span>
                        </span>
                        <span className="font-semibold text-coral">{t.arcade.round2ScoreTag}</span>
                      </div>
                      <p className="text-xs leading-relaxed text-slateMuted">{copy.round2Spec}</p>
                    </div>
                  </div>
                </div>

                {/* Cabinet Footer Stats */}
                <div className="mt-6 space-y-3 border-t border-[rgba(248,250,252,0.12)] pt-4">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="inline-flex items-center gap-1.5 text-slateMuted">
                      <Trophy className="h-3.5 w-3.5 text-mint" />
                      <span>
                        {t.arcade.bestScoreLabel}: {stats.highScore}
                      </span>
                    </span>
                    <span className="text-slateMuted">
                      {t.arcade.accuracyLabel}: {stats.bestAccuracy}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-midnight px-3 py-2 font-mono text-[11px] text-slateMuted">
                    <span>{copy.keysHint}</span>
                    <span className="text-coral">{t.arcade.phase4Tag}</span>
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
