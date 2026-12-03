import { TUTOR_KNOWLEDGE_BASE } from '../data/tutorKnowledgeBase';

export const WEBLLM_MODEL_ID = 'Qwen2.5-1.5B-Instruct-q4f16_1-MLC';

let cachedChromeSession = null;
let cachedWebLlmEngine = null;

/**
 * Detects Tier 1 (Chrome Built-in AI: window.ai / self.ai / LanguageModel)
 * and Tier 2 (WebGPU support for @mlc-ai/web-llm).
 */
export async function detectLocalAiEnvironment() {
  const result = {
    chromeAiStatus: 'unavailable', // 'ready' | 'downloadable' | 'unavailable'
    webgpuAvailable: false,
  };

  // 1. Check Tier 1: Chrome Built-in AI
  try {
    const g = typeof window !== 'undefined' ? window : globalThis;
    const lmFactory = g?.ai?.languageModel || globalThis?.ai?.languageModel || g?.LanguageModel;

    if (lmFactory) {
      if (typeof lmFactory.capabilities === 'function') {
        const caps = await lmFactory.capabilities();
        if (caps?.available === 'readily') {
          result.chromeAiStatus = 'ready';
        } else if (caps?.available === 'after-download') {
          result.chromeAiStatus = 'downloadable';
        }
      } else if (typeof lmFactory.availability === 'function') {
        const avail = await lmFactory.availability();
        if (avail === 'available' || avail === 'readily') {
          result.chromeAiStatus = 'ready';
        } else if (avail === 'downloadable' || avail === 'downloading') {
          result.chromeAiStatus = 'downloadable';
        }
      }
    }
  } catch (err) {
    console.warn('[GAZE AI Tutor] Chrome Built-in AI check skipped:', err);
  }

  // 2. Check Tier 2: WebGPU adapter availability
  try {
    if (typeof navigator !== 'undefined' && 'gpu' in navigator && navigator.gpu) {
      const adapter = await navigator.gpu.requestAdapter();
      if (adapter) {
        result.webgpuAvailable = true;
      }
    }
  } catch (err) {
    console.warn('[GAZE AI Tutor] WebGPU adapter check skipped:', err);
  }

  return result;
}

/**
 * Initializes Tier 1 Chrome Built-in AI session if supported.
 */
export async function initChromeBuiltInAi() {
  if (cachedChromeSession) return cachedChromeSession;
  const g = typeof window !== 'undefined' ? window : globalThis;
  const lmFactory = g?.ai?.languageModel || globalThis?.ai?.languageModel || g?.LanguageModel;
  if (!lmFactory || typeof lmFactory.create !== 'function') {
    throw new Error('Chrome Built-in AI API unavailable');
  }

  cachedChromeSession = await lmFactory.create({
    systemPrompt:
      'You are GAZE Local AI English Tutor. Provide concise, high-precision C1/C2 English and Traditional Chinese (繁體中文, Taiwan usage) explanations. Never use Simplified Chinese or Vietnamese.',
  });
  return cachedChromeSession;
}

/**
 * Dynamically imports and initializes Tier 2 @mlc-ai/web-llm engine with 0%–100% progress reporting.
 */
export async function initWebLlmEngine(onProgress) {
  if (cachedWebLlmEngine) {
    if (onProgress) onProgress({ percent: 100, text: 'WebGPU model ready' });
    return cachedWebLlmEngine;
  }

  if (onProgress) {
    onProgress({ percent: 2, text: 'Loading @mlc-ai/web-llm runtime...' });
  }

  const webllm = await import('@mlc-ai/web-llm');
  const engine = await webllm.CreateMLCEngine(WEBLLM_MODEL_ID, {
    initProgressCallback: (report) => {
      const pct = Math.min(100, Math.max(0, Math.round((report?.progress || 0) * 100)));
      if (onProgress) {
        onProgress({
          percent: pct,
          text: report?.text || `Downloading model weights (${pct}%)...`,
        });
      }
    },
  });

  cachedWebLlmEngine = engine;
  if (onProgress) {
    onProgress({ percent: 100, text: 'WebGPU model loaded (100%)' });
  }
  return engine;
}

/**
 * Runs a live generative prompt on Tier 1 (Chrome AI) or Tier 2 (WebLLM) if initialized.
 */
export async function runGenerativeSupplement(promptText) {
  try {
    if (cachedChromeSession && typeof cachedChromeSession.prompt === 'function') {
      const text = await cachedChromeSession.prompt(promptText);
      return { source: 'chrome-ai', text: String(text || '').trim() };
    }

    if (cachedWebLlmEngine?.chat?.completions?.create) {
      const reply = await cachedWebLlmEngine.chat.completions.create({
        messages: [
          {
            role: 'system',
            content:
              'You are GAZE English Studio AI Tutor. Respond concisely in both English and Traditional Chinese (繁體中文). Never use Simplified Chinese.',
          },
          { role: 'user', content: promptText },
        ],
        temperature: 0.5,
        max_tokens: 280,
      });
      const text = reply?.choices?.[0]?.message?.content || '';
      return { source: 'web-llm', text: text.trim() };
    }
  } catch (err) {
    console.warn('[GAZE AI Tutor] Generative supplement fallback:', err);
  }
  return null;
}

/**
 * Instant Local Linguistic Coach — Action 1: Nuance & Synonyms (EN + 繁體中文)
 */
export function buildNuanceCoaching(card) {
  if (!card) return null;
  const kb = TUTOR_KNOWLEDGE_BASE[card.id] || {};
  const synonymsBreakdown = (card.nearSynonyms || []).map((syn, idx) => {
    const meta = card.constellationMeta?.[idx] || {};
    return {
      term: syn,
      relationEn: meta.relationEn || 'Near-synonym',
      relationZh: meta.relationZh || '近義詞',
      zhGloss: meta.zh || '',
    };
  });

  return {
    term: card.term,
    meaningZh: card.traditionalChineseMeaning,
    nuanceEn: card.nuanceNoteEn,
    nuanceZh: card.nuanceNoteZh,
    synonymsBreakdown,
    collocations: kb.collocations || [],
    pitfallEn:
      kb.pitfallEn ||
      'Pay close attention to surrounding register so formal expressions match analytical or professional tone.',
    pitfallZh:
      kb.pitfallZh ||
      '使用時請留意上下文語域搭配，確保正式詞彙與整體段落語氣一致。',
  };
}

/**
 * Instant Local Linguistic Coach — Action 2: Real Context (1 Formal + 1 Casual Dialogue)
 */
export function buildContextDialogues(card) {
  if (!card) return null;
  const kb = TUTOR_KNOWLEDGE_BASE[card.id];
  if (kb?.formalDialogue && kb?.casualDialogue) {
    return {
      formal: kb.formalDialogue,
      casual: kb.casualDialogue,
    };
  }

  return {
    formal: {
      contextEn: 'Executive Strategy Review',
      contextZh: '商務策略檢討會議',
      turns: [
        {
          speaker: 'Lead',
          en: `How does this principle apply to our quarterly roadmap?`,
          zh: '這項原則如何應用在我們的季度藍圖上？',
        },
        {
          speaker: 'Advisor',
          en: card.exampleEn,
          zh: card.exampleZh,
        },
      ],
    },
    casual: {
      contextEn: 'Everyday Colleague Chat',
      contextZh: '同事間日常對話',
      turns: [
        {
          speaker: 'Alex',
          en: `I’ve been trying to use "${card.term}" more naturally in conversation.`,
          zh: `我最近在練習把「${card.term}」更自然地用進對話裡。`,
        },
        {
          speaker: 'Jamie',
          en: `Nice! It really sharpens your point whenever precision matters.`,
          zh: '很棒耶！在需要精準表達的時候，這個詞真的能讓語意更到位。',
        },
      ],
    },
  };
}

/**
 * Instant Local Linguistic Coach — Action 3: Sentence Check (Bilingual EN / 繁體中文 Evaluator)
 */
export function evaluateUserSentenceLocally(card, rawSentence) {
  const text = String(rawSentence || '').trim();
  const kb = TUTOR_KNOWLEDGE_BASE[card?.id] || {};
  const fallbackModelSentence = kb.sampleDraft || card?.exampleEn || '';

  if (!text) {
    return {
      verdict: 'empty',
      score: 0,
      feedbackEn: [],
      feedbackZh: [],
      modelSentence: fallbackModelSentence,
    };
  }

  const feedbackEn = [];
  const feedbackZh = [];
  let score = 88;
  let hasCriticalGrammarIssue = false;

  // 1. Check whether target term / pattern appears
  const cleanRoot = String(card?.term || '')
    .replace(/\+.*$/g, '')
    .replace(/\.\.\./g, '')
    .trim()
    .toLowerCase();

  const matchedTarget = kb.matchRegex
    ? kb.matchRegex.test(text)
    : cleanRoot
      ? text.toLowerCase().includes(cleanRoot)
      : true;

  if (!matchedTarget) {
    score -= 32;
    hasCriticalGrammarIssue = true;
    feedbackEn.push(
      `Target expression "${card.term}" was not detected—make sure to weave the active term or its inflected form into your sentence.`
    );
    feedbackZh.push(
      `未偵測到本卡目標詞組「${card.term}」——請確認已將該詞彙、片語或對應倒裝結構融入句中。`
    );
  } else {
    feedbackEn.push(`Accurately incorporated the target expression "${card.term}".`);
    feedbackZh.push(`已正確融入本卡目標表達「${card.term}」。`);
  }

  // 2. Card-specific precision & trap checks
  if (card?.id === 'not-only-inversion-14' && kb.nonInvertedTrapRegex?.test(text)) {
    score -= 24;
    hasCriticalGrammarIssue = true;
    feedbackEn.push(
      'Inversion Alert: When "Not only" opens a sentence, invert the auxiliary before the subject (e.g., "Not only does/did + subject + base verb...").'
    );
    feedbackZh.push(
      '倒裝語序提醒：Not only 置於句首時，前半子句必須採助動詞倒裝（例如 Not only does/did + 主詞 + 原形動詞）。'
    );
  }

  if (card?.id === 'had-i-known-15' && kb.contractedTrapRegex?.test(text)) {
    score -= 22;
    hasCriticalGrammarIssue = true;
    feedbackEn.push(
      'Register Trap: Avoid contracting "Hadn\'t" in formal counterfactual inversion—place "not" after the subject ("Had we not...").'
    );
    feedbackZh.push(
      '正式倒裝陷阱：過去假設倒裝句首不可縮寫為 Hadn\'t，請將 not 置於主詞之後（Had we not...）。'
    );
  }

  if (card?.id === 'much-as-i-admire-18' && kb.redundantButTrapRegex?.test(text)) {
    score -= 22;
    hasCriticalGrammarIssue = true;
    feedbackEn.push(
      'Redundant Conjunction: "Much as" already functions like "Although"—remove "but" at the start of the main clause.'
    );
    feedbackZh.push(
      '連接詞重複：「Much as」本身已表達「儘管」，後半主要子句開頭請移除多餘的 but！'
    );
  }

  if (card?.id === 'ubiquitous-02' && /\ban\s+ubiquitous\b/i.test(text)) {
    score -= 18;
    hasCriticalGrammarIssue = true;
    feedbackEn.push(
      'Article Check: Use "a ubiquitous" (not "an"), since "ubiquitous" begins with the consonant sound /j/.'
    );
    feedbackZh.push(
      '冠詞修正：ubiquitous 字首發 /j/ 子音（讀如 you），請搭配不定冠詞 "a ubiquitous" 而非 "an"。'
    );
  }

  if (card?.id === 'read-between-lines-07' && /\bread(s|ing)?\s+between\s+the\s+line\b/i.test(text)) {
    score -= 18;
    hasCriticalGrammarIssue = true;
    feedbackEn.push('Idiom Form: Always pluralize "lines" in "read between the lines".');
    feedbackZh.push('慣用語固定形式：請使用複數 lines（read between the lines）。');
  }

  if (card?.id === 'iron-out-09' && /\biron(s|ed|ing)?\s+out\s+(it|them)\b/i.test(text)) {
    score -= 18;
    hasCriticalGrammarIssue = true;
    feedbackEn.push(
      'Phrasal Verb Order: Place object pronouns between the verb and particle ("iron it out" / "iron them out").'
    );
    feedbackZh.push(
      '可分動詞片語規則：代名詞 it / them 須置於中間（請改為 iron it out 或 iron them out）。'
    );
  }

  // 3. General sentence mechanics & length/context check
  const words = text.split(/\s+/).filter(Boolean);
  if (!/^[A-Z"“'‘]/.test(text)) {
    score -= 6;
    feedbackEn.push('Capitalize the opening letter of your sentence for polished editorial style.');
    feedbackZh.push('建議將句首第一個英文字母大寫，以符合正式書寫規範。');
  }

  if (!/[.?!]["”'’]?$/.test(text)) {
    score -= 6;
    feedbackEn.push('Add terminal punctuation (period, question mark, or exclamation mark).');
    feedbackZh.push('句尾建議補上標點符號（句號、問號或驚嘆號）。');
  }

  if (words.length < 7) {
    score -= 12;
    feedbackEn.push(
      'Expand with a cause, contrast, or concrete scenario (aim for 10–20 words) to showcase full C1/C2 register.'
    );
    feedbackZh.push(
      '句子稍短——建議補充原因、轉折或具體情境（約 10–20 字），更能展現高階語境層次。'
    );
  } else if (words.length >= 11 && /,|because|although|while|when|which|despite|unless|if/i.test(text)) {
    score = Math.min(98, score + 8);
    feedbackEn.push('Strong clause complexity and contextual grounding.');
    feedbackZh.push('子句銜接完整，語境鋪陳自然且具說服力。');
  }

  const clampedScore = Math.max(35, Math.min(98, score));
  const verdict =
    !hasCriticalGrammarIssue && clampedScore >= 85
      ? 'excellent'
      : clampedScore >= 68
        ? 'good'
        : 'revise';

  return {
    verdict,
    score: clampedScore,
    feedbackEn,
    feedbackZh,
    modelSentence: fallbackModelSentence,
  };
}

export function getSampleDraftForCard(card) {
  if (!card) return '';
  return TUTOR_KNOWLEDGE_BASE[card.id]?.sampleDraft || card.exampleEn || '';
}
