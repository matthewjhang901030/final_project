import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Bot,
  Sparkles,
  MessageSquare,
  PenTool,
  Volume2,
  Cpu,
  Download,
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Wand2,
} from 'lucide-react';
import { useStudio } from '../../context/StudioContext';
import { getSpokenTerm, speakEnglish } from '../../utils/speech';
import {
  buildContextDialogues,
  buildNuanceCoaching,
  detectLocalAiEnvironment,
  evaluateUserSentenceLocally,
  getSampleDraftForCard,
  initChromeBuiltInAi,
  initWebLlmEngine,
  runGenerativeSupplement,
  WEBLLM_MODEL_ID,
} from '../../services/localAiTutor';

export default function AiTutorDrawer({
  isOpen,
  onClose,
  card,
  initialAction = 'nuance', // 'nuance' | 'context' | 'check'
  draftValue = '',
  onDraftChange,
  onPrevCard,
  onNextCard,
}) {
  const { locale, t } = useStudio();
  const isZh = locale === 'zh-TW';
  const copy = t.studio.aiTutor;

  const [activeAction, setActiveAction] = useState(initialAction);
  const [engineState, setEngineState] = useState({
    tier: 'instant', // 'chrome-ai' | 'webgpu-ready' | 'webgpu-downloading' | 'instant'
    webgpuAvailable: false,
    progressPct: 0,
    progressText: '',
    errorNote: false,
  });

  const [checkResult, setCheckResult] = useState(null);
  const [llmOutput, setLlmOutput] = useState('');
  const [llmLoading, setLlmLoading] = useState(false);

  // Sync requested action when opened from specific quick-action buttons
  useEffect(() => {
    if (isOpen && initialAction) {
      setActiveAction(initialAction);
    }
  }, [isOpen, initialAction]);

  // Reset per-card evaluation & LLM note when switching active flashcard
  useEffect(() => {
    setCheckResult(null);
    setLlmOutput('');
  }, [card?.id]);

  // Detect Tier 1 (Chrome Built-in AI) & Tier 2 (WebGPU) capabilities on mount
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const env = await detectLocalAiEnvironment();
      if (cancelled) return;

      if (env.chromeAiStatus === 'ready') {
        try {
          await initChromeBuiltInAi();
          if (!cancelled) {
            setEngineState((prev) => ({
              ...prev,
              tier: 'chrome-ai',
              webgpuAvailable: env.webgpuAvailable,
            }));
            return;
          }
        } catch {
          // Fall through cleanly to Tier 2 / Instant Coach
        }
      }

      setEngineState((prev) => ({
        ...prev,
        webgpuAvailable: env.webgpuAvailable,
      }));
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // Escape key closes drawer
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const isLiveLlmActive =
    engineState.tier === 'chrome-ai' || engineState.tier === 'webgpu-ready';

  // Trigger optional generative LLM supplement when Tier 1 or Tier 2 is connected
  const triggerLlmIfConnected = useCallback(
    async (actionKey, userDraft = '') => {
      if (!isLiveLlmActive || !card) return;
      setLlmLoading(true);
      setLlmOutput('');

      let prompt = '';
      if (actionKey === 'nuance') {
        prompt = `Explain the subtle register and nuance of the English expression "${card.term}" (${card.traditionalChineseMeaning}) compared to "${(card.nearSynonyms || []).join(', ')}" in 3 concise bullet points using both English and Traditional Chinese (繁體中文).`;
      } else if (actionKey === 'context') {
        prompt = `Write one brief 2-line formal dialogue and one brief 2-line casual dialogue naturally using "${card.term}", with Traditional Chinese (繁體中文) translations.`;
      } else if (actionKey === 'check' && userDraft.trim()) {
        prompt = `Evaluate this learner sentence attempting to use "${card.term}": "${userDraft.trim()}". Give concise grammar/register feedback in English and Traditional Chinese (繁體中文) and 1 polished version.`;
      }

      if (!prompt) {
        setLlmLoading(false);
        return;
      }

      const res = await runGenerativeSupplement(prompt);
      setLlmLoading(false);
      if (res?.text) {
        setLlmOutput(res.text);
      }
    },
    [card, isLiveLlmActive]
  );

  useEffect(() => {
    if (!isOpen || !card || !isLiveLlmActive) return;
    if (activeAction === 'nuance' || activeAction === 'context') {
      triggerLlmIfConnected(activeAction);
    }
  }, [isOpen, card, activeAction, isLiveLlmActive, triggerLlmIfConnected]);

  const handleLoadWebGpu = async () => {
    if (engineState.tier === 'webgpu-downloading' || engineState.tier === 'webgpu-ready') return;
    setEngineState((prev) => ({
      ...prev,
      tier: 'webgpu-downloading',
      progressPct: 1,
      progressText: `Initializing ${WEBLLM_MODEL_ID}...`,
      errorNote: false,
    }));

    try {
      await initWebLlmEngine(({ percent, text }) => {
        setEngineState((prev) => ({
          ...prev,
          tier: percent >= 100 ? 'webgpu-ready' : 'webgpu-downloading',
          progressPct: percent,
          progressText: text,
        }));
      });
      setEngineState((prev) => ({
        ...prev,
        tier: 'webgpu-ready',
        progressPct: 100,
      }));
    } catch (err) {
      console.warn('[GAZE AI Tutor] WebGPU load fallback:', err);
      setEngineState((prev) => ({
        ...prev,
        tier: 'instant',
        progressPct: 0,
        errorNote: true,
      }));
    }
  };

  const handleRunSentenceCheck = () => {
    if (!card) return;
    const localEval = evaluateUserSentenceLocally(card, draftValue);
    setCheckResult(localEval);
    if (draftValue.trim() && isLiveLlmActive) {
      triggerLlmIfConnected('check', draftValue);
    }
  };

  const nuanceData = useMemo(() => buildNuanceCoaching(card), [card]);
  const dialogueData = useMemo(() => buildContextDialogues(card), [card]);

  if (!isOpen || !card) return null;

  const renderEngineBadgeText = () => {
    if (engineState.tier === 'chrome-ai') return copy.engineTier1Ready;
    if (engineState.tier === 'webgpu-ready') return copy.engineTier2Ready;
    if (engineState.tier === 'webgpu-downloading') {
      return copy.engineTier2Downloading(engineState.progressPct);
    }
    return engineState.webgpuAvailable
      ? copy.engineInstantWithGpu
      : copy.engineInstantOffline;
  };

  return createPortal(
    <div className="fixed inset-0 z-[85] flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-[#070A12]/78 backdrop-blur-sm transition-opacity"
      />

      {/* Slide-Over AI Tutor Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={copy.drawerTitle}
        className="relative z-10 flex h-dvh w-full max-w-xl flex-col border-l border-[rgba(248,250,252,0.14)] bg-surface shadow-surfaceCard"
      >
        {/* 1. Drawer Header + Bound Active Card Stepper */}
        <div className="border-b border-[rgba(248,250,252,0.12)] px-4 py-4 sm:px-6">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 whitespace-nowrap font-mono text-[10px] tracking-[0.14em] text-mint uppercase sm:text-[11px]">
                <Bot className="h-3.5 w-3.5 shrink-0" />
                <span>{copy.drawerBadge}</span>
              </div>
              <h3 className="mt-1 text-lg font-semibold text-ivory sm:text-xl">
                {copy.drawerTitle}
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={t.studio.closeDrawerAria}
              className="shrink-0 rounded-lg border border-[rgba(248,250,252,0.12)] bg-midnight p-2 text-slateMuted transition hover:border-mint/50 hover:text-ivory"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Active Bound Card Strip */}
          <div className="mt-3.5 flex items-center justify-between gap-2 rounded-xl border border-[rgba(248,250,252,0.12)] bg-midnight/85 px-3.5 py-2.5">
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="whitespace-nowrap font-mono text-[10px] tracking-[0.12em] text-mint uppercase">
                  {copy.boundCardLabel}
                </span>
                <span className="truncate text-sm font-semibold text-ivory sm:text-base">
                  {card.term}
                </span>
                <span className="font-mono text-xs text-slateMuted">{card.ipa}</span>
              </div>
              <p className="mt-0.5 truncate text-xs text-mint/90">
                {card.traditionalChineseMeaning}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => speakEnglish(getSpokenTerm(card))}
                title={t.studio.speakTermTitle}
                className="rounded-lg border border-[rgba(248,250,252,0.12)] bg-surface p-1.5 text-slateMuted transition hover:border-mint/50 hover:text-mint"
              >
                <Volume2 className="h-3.5 w-3.5" />
              </button>
              {onPrevCard && (
                <button
                  type="button"
                  onClick={onPrevCard}
                  aria-label={t.studio.prevBtn}
                  className="rounded-lg border border-[rgba(248,250,252,0.12)] bg-surface p-1.5 text-slateMuted transition hover:border-mint/50 hover:text-ivory"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
              )}
              {onNextCard && (
                <button
                  type="button"
                  onClick={onNextCard}
                  aria-label={t.studio.nextBtn}
                  className="rounded-lg border border-[rgba(248,250,252,0.12)] bg-surface p-1.5 text-slateMuted transition hover:border-mint/50 hover:text-ivory"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 2. Live Two-Tier Engine Status & WebGPU 0%–100% Progress Bar */}
        <div className="border-b border-[rgba(248,250,252,0.12)] bg-midnight/60 px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2">
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  engineState.tier === 'webgpu-downloading'
                    ? 'bg-coral animate-ping'
                    : 'bg-mint'
                }`}
              />
              <Cpu className="h-3.5 w-3.5 shrink-0 text-mint" />
              <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-ivory">
                {renderEngineBadgeText()}
              </span>
            </div>

            {engineState.tier === 'instant' && engineState.webgpuAvailable && (
              <button
                type="button"
                onClick={handleLoadWebGpu}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-mint/40 bg-mint/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-mint transition hover:bg-mint hover:text-midnight"
              >
                <Download className="h-3 w-3 shrink-0" />
                <span>{copy.loadWebGpuBtn}</span>
              </button>
            )}
          </div>

          {/* 0%–100% WebLLM Model Download Progress Bar */}
          {engineState.tier === 'webgpu-downloading' && (
            <div className="mt-2.5 space-y-1.5">
              <div className="flex items-center justify-between font-mono text-[10px] text-slateMuted">
                <span className="truncate pr-2">{engineState.progressText}</span>
                <span className="shrink-0 font-semibold text-mint">
                  {engineState.progressPct}%
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-surface">
                <div
                  style={{ width: `${engineState.progressPct}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-mint/70 to-mint transition-all duration-300"
                />
              </div>
              <p className="text-[11px] leading-snug text-slateMuted">
                {copy.webGpuHintWhileDownloading}
              </p>
            </div>
          )}

          {engineState.errorNote && (
            <p className="mt-1.5 text-[11px] text-coral">{copy.webGpuErrorNote}</p>
          )}
        </div>

        {/* 3. Three One-Click Coaching Action Tabs */}
        <div
          role="tablist"
          aria-label="AI Tutor Actions"
          className="grid grid-cols-1 gap-1.5 border-b border-[rgba(248,250,252,0.12)] bg-midnight/35 px-4 py-3 sm:grid-cols-3 sm:px-6"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeAction === 'nuance'}
            onClick={() => {
              setActiveAction('nuance');
              setLlmOutput('');
            }}
            className={`flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 font-mono text-xs font-medium transition ${
              activeAction === 'nuance'
                ? 'bg-mint font-semibold text-midnight shadow-mintGlow'
                : 'bg-surface text-slateMuted hover:text-ivory'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>{copy.actionNuance}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeAction === 'context'}
            onClick={() => {
              setActiveAction('context');
              setLlmOutput('');
            }}
            className={`flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 font-mono text-xs font-medium transition ${
              activeAction === 'context'
                ? 'bg-mint font-semibold text-midnight shadow-mintGlow'
                : 'bg-surface text-slateMuted hover:text-ivory'
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5 shrink-0" />
            <span>{copy.actionContext}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeAction === 'check'}
            onClick={() => {
              setActiveAction('check');
              setLlmOutput('');
            }}
            className={`flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 font-mono text-xs font-medium transition ${
              activeAction === 'check'
                ? 'bg-mint font-semibold text-midnight shadow-mintGlow'
                : 'bg-surface text-slateMuted hover:text-ivory'
            }`}
          >
            <PenTool className="h-3.5 w-3.5 shrink-0" />
            <span>{copy.actionCheck}</span>
          </button>
        </div>

        {/* 4. Scrollable Coaching Body */}
        <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-6">
          {/* ========================================== */}
          {/* ACTION 1: NUANCE & SYNONYMS (EN + 繁體中文) */}
          {/* ========================================== */}
          {activeAction === 'nuance' && nuanceData && (
            <div className="space-y-4">
              {/* Core Register Card */}
              <div className="rounded-xl border border-mint/25 bg-midnight/80 p-4">
                <div className="mb-1.5 font-mono text-[10px] tracking-[0.14em] text-mint uppercase">
                  {copy.registerSectionTitle}
                </div>
                <p className="text-sm leading-relaxed text-ivory">
                  {isZh ? nuanceData.nuanceZh : nuanceData.nuanceEn}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slateMuted">
                  {isZh ? nuanceData.nuanceEn : nuanceData.nuanceZh}
                </p>
              </div>

              {/* High-Value Collocations */}
              {nuanceData.collocations.length > 0 && (
                <div className="rounded-xl border border-[rgba(248,250,252,0.12)] bg-midnight/65 p-4">
                  <div className="mb-2.5 font-mono text-[10px] tracking-[0.14em] text-slateMuted uppercase">
                    {copy.collocationsTitle}
                  </div>
                  <div className="space-y-2">
                    {nuanceData.collocations.map((col) => (
                      <div
                        key={col.en}
                        className="flex items-center justify-between gap-2 rounded-lg border border-[rgba(248,250,252,0.08)] bg-surface/75 px-3 py-2"
                      >
                        <div className="min-w-0">
                          <div className="font-mono text-xs font-medium text-mint">{col.en}</div>
                          <div className="text-xs text-slateMuted">{col.zh}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakEnglish(col.en)}
                          title={copy.playLineTitle}
                          className="shrink-0 rounded-md border border-[rgba(248,250,252,0.12)] bg-midnight p-1.5 text-slateMuted transition hover:border-mint/50 hover:text-mint"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Near-Synonym Contrast Matrix */}
              <div className="rounded-xl border border-[rgba(248,250,252,0.12)] bg-midnight/65 p-4">
                <div className="mb-2.5 font-mono text-[10px] tracking-[0.14em] text-slateMuted uppercase">
                  {copy.synonymMatrixTitle}
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {nuanceData.synonymsBreakdown.map((syn) => (
                    <div
                      key={syn.term}
                      className="flex flex-col justify-between rounded-lg border border-[rgba(248,250,252,0.1)] bg-surface/75 p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-ivory">
                          {syn.term}
                        </span>
                        <span className="whitespace-nowrap rounded bg-mint/10 px-2 py-0.5 font-mono text-[10px] text-mint">
                          {isZh ? syn.relationZh : syn.relationEn}
                        </span>
                      </div>
                      {syn.zhGloss && (
                        <p className="mt-1.5 text-xs text-slateMuted">{syn.zhGloss}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Usage & Grammar Pitfall Alert */}
              <div className="rounded-xl border border-coral/35 bg-coral/[0.06] p-4">
                <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-coral uppercase">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  <span>{copy.pitfallTitle}</span>
                </div>
                <p className="text-xs leading-relaxed text-ivory sm:text-sm">
                  {isZh ? nuanceData.pitfallZh : nuanceData.pitfallEn}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slateMuted">
                  {isZh ? nuanceData.pitfallEn : nuanceData.pitfallZh}
                </p>
              </div>
            </div>
          )}

          {/* ========================================== */}
          {/* ACTION 2: REAL CONTEXT (FORMAL + CASUAL)   */}
          {/* ========================================== */}
          {activeAction === 'context' && dialogueData && (
            <div className="space-y-4">
              {/* Formal Dialogue Card */}
              <div className="rounded-xl border border-mint/25 bg-midnight/80 p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(248,250,252,0.1)] pb-2.5">
                  <span className="whitespace-nowrap font-mono text-[10px] font-semibold tracking-[0.14em] text-mint uppercase">
                    {copy.formalDialogueBadge}
                  </span>
                  <span className="font-mono text-[11px] text-slateMuted">
                    {isZh ? dialogueData.formal.contextZh : dialogueData.formal.contextEn}
                  </span>
                </div>

                <div className="space-y-3">
                  {dialogueData.formal.turns.map((turn, idx) => (
                    <div
                      key={`formal-${idx}`}
                      className="rounded-lg border border-[rgba(248,250,252,0.08)] bg-surface/75 p-3"
                    >
                      <div className="mb-1 flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold text-mint">
                          {turn.speaker}
                        </span>
                        <button
                          type="button"
                          onClick={() => speakEnglish(turn.en)}
                          title={copy.playLineTitle}
                          className="rounded border border-[rgba(248,250,252,0.12)] bg-midnight p-1 text-slateMuted transition hover:border-mint/50 hover:text-mint"
                        >
                          <Volume2 className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="text-xs leading-relaxed text-ivory sm:text-sm">{turn.en}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slateMuted">{turn.zh}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Casual Dialogue Card */}
              <div className="rounded-xl border border-coral/25 bg-midnight/80 p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(248,250,252,0.1)] pb-2.5">
                  <span className="whitespace-nowrap font-mono text-[10px] font-semibold tracking-[0.14em] text-coral uppercase">
                    {copy.casualDialogueBadge}
                  </span>
                  <span className="font-mono text-[11px] text-slateMuted">
                    {isZh ? dialogueData.casual.contextZh : dialogueData.casual.contextEn}
                  </span>
                </div>

                <div className="space-y-3">
                  {dialogueData.casual.turns.map((turn, idx) => (
                    <div
                      key={`casual-${idx}`}
                      className="rounded-lg border border-[rgba(248,250,252,0.08)] bg-surface/75 p-3"
                    >
                      <div className="mb-1 flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold text-coral">
                          {turn.speaker}
                        </span>
                        <button
                          type="button"
                          onClick={() => speakEnglish(turn.en)}
                          title={copy.playLineTitle}
                          className="rounded border border-[rgba(248,250,252,0.12)] bg-midnight p-1 text-slateMuted transition hover:border-coral/50 hover:text-coral"
                        >
                          <Volume2 className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="text-xs leading-relaxed text-ivory sm:text-sm">{turn.en}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slateMuted">{turn.zh}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========================================== */}
          {/* ACTION 3: SENTENCE CHECK (PEN CURSOR ZONE) */}
          {/* ========================================== */}
          {activeAction === 'check' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-[rgba(248,250,252,0.14)] bg-midnight/85 p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="ai-tutor-sentence-input"
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-mint uppercase"
                  >
                    <PenTool className="h-3 w-3 shrink-0" />
                    <span>{copy.sentenceInputLabel}</span>
                  </label>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onDraftChange(getSampleDraftForCard(card))}
                      className="inline-flex items-center gap-1 whitespace-nowrap rounded border border-mint/35 bg-mint/10 px-2 py-0.5 font-mono text-[10px] text-mint transition hover:bg-mint hover:text-midnight"
                    >
                      <Wand2 className="h-3 w-3" />
                      <span>{copy.loadSampleBtn}</span>
                    </button>
                    {draftValue && (
                      <button
                        type="button"
                        onClick={() => {
                          onDraftChange('');
                          setCheckResult(null);
                        }}
                        className="whitespace-nowrap rounded border border-[rgba(248,250,252,0.12)] bg-surface px-2 py-0.5 font-mono text-[10px] text-slateMuted transition hover:text-ivory"
                      >
                        {copy.clearDraftBtn}
                      </button>
                    )}
                  </div>
                </div>

                <textarea
                  id="ai-tutor-sentence-input"
                  rows={3}
                  value={draftValue}
                  onChange={(e) => onDraftChange(e.target.value)}
                  placeholder={t.studio.penInputPlaceholder(card.term)}
                  className="w-full resize-none rounded-xl border border-[rgba(248,250,252,0.16)] bg-surface px-3.5 py-2.5 text-sm text-ivory placeholder:text-slateMuted/50 focus:border-mint focus:outline-none"
                />

                <div className="mt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={handleRunSentenceCheck}
                    className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-mint px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.1em] text-midnight uppercase shadow-mintGlow transition hover:brightness-110 sm:w-auto"
                  >
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    <span>{copy.evaluateBtn}</span>
                  </button>
                </div>
              </div>

              {/* Evaluation Output */}
              {!checkResult || checkResult.verdict === 'empty' ? (
                <div className="rounded-xl border border-dashed border-[rgba(248,250,252,0.14)] bg-midnight/45 p-5 text-center text-xs leading-relaxed text-slateMuted">
                  {copy.emptyCheckPrompt}
                </div>
              ) : (
                <div className="space-y-3.5">
                  {/* Verdict Banner */}
                  <div
                    className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border p-4 ${
                      checkResult.verdict === 'excellent'
                        ? 'border-mint/45 bg-mint/10'
                        : checkResult.verdict === 'good'
                          ? 'border-ivory/25 bg-midnight/85'
                          : 'border-coral/45 bg-coral/10'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {checkResult.verdict === 'revise' ? (
                        <AlertTriangle className="h-4 w-4 shrink-0 text-coral" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-mint" />
                      )}
                      <span className="text-sm font-semibold text-ivory">
                        {checkResult.verdict === 'excellent'
                          ? copy.verdictExcellent
                          : checkResult.verdict === 'good'
                            ? copy.verdictGood
                            : copy.verdictRevise}
                      </span>
                    </div>

                    <span
                      className={`whitespace-nowrap rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${
                        checkResult.verdict === 'revise'
                          ? 'bg-coral/20 text-coral'
                          : 'bg-mint/20 text-mint'
                      }`}
                    >
                      {checkResult.score} / 100
                    </span>
                  </div>

                  {/* Bilingual Bullet Feedback */}
                  <div className="rounded-xl border border-[rgba(248,250,252,0.12)] bg-midnight/80 p-4">
                    <div className="mb-2.5 font-mono text-[10px] tracking-[0.14em] text-mint uppercase">
                      {copy.feedbackHeader}
                    </div>
                    <ul className="space-y-2.5">
                      {(isZh ? checkResult.feedbackZh : checkResult.feedbackEn).map((line, i) => {
                        const pairedLine = isZh
                          ? checkResult.feedbackEn[i]
                          : checkResult.feedbackZh[i];
                        return (
                          <li
                            key={`fb-${i}`}
                            className="rounded-lg border border-[rgba(248,250,252,0.08)] bg-surface/70 p-2.5"
                          >
                            <p className="text-xs leading-relaxed text-ivory sm:text-sm">{line}</p>
                            {pairedLine && (
                              <p className="mt-1 text-xs leading-relaxed text-slateMuted">
                                {pairedLine}
                              </p>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Polished Model Reference */}
                  {checkResult.modelSentence && (
                    <div className="rounded-xl border border-mint/25 bg-midnight/70 p-4">
                      <div className="mb-1.5 flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] tracking-[0.14em] text-mint uppercase">
                          {copy.modelRefHeader}
                        </span>
                        <button
                          type="button"
                          onClick={() => speakEnglish(checkResult.modelSentence)}
                          title={copy.playLineTitle}
                          className="rounded border border-[rgba(248,250,252,0.12)] bg-surface p-1 text-slateMuted transition hover:border-mint/50 hover:text-mint"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="text-xs font-medium leading-relaxed text-ivory sm:text-sm">
                        &ldquo;{checkResult.modelSentence}&rdquo;
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Live Generative Supplement Block (when Tier 1 Chrome AI or Tier 2 WebGPU LLM is active) */}
          {(llmLoading || llmOutput) && (
            <div className="rounded-xl border border-mint/35 bg-mint/[0.06] p-4">
              <div className="mb-1.5 flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-mint uppercase">
                <Cpu className="h-3.5 w-3.5 shrink-0" />
                <span>{copy.llmSupplementHeader}</span>
              </div>
              {llmLoading ? (
                <p className="font-mono text-xs text-slateMuted animate-pulse">
                  {copy.llmGenerating}
                </p>
              ) : (
                <p className="whitespace-pre-line text-xs leading-relaxed text-ivory sm:text-sm">
                  {llmOutput}
                </p>
              )}
            </div>
          )}
        </div>

        {/* 5. Drawer Footer */}
        <div className="border-t border-[rgba(248,250,252,0.12)] bg-midnight/80 px-4 py-3 font-mono text-[11px] text-slateMuted sm:px-6">
          {copy.footerNote}
        </div>
      </aside>
    </div>,
    document.body
  );
}
