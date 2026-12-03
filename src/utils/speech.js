const SPOKEN_OVERRIDES = {
  'were-it-not-for-13': 'Were it not for',
  'not-only-inversion-14': 'Not only does it, but also',
  'had-i-known-15': 'Had I known',
  'little-did-they-realize-16': 'Little did they realize',
  'should-you-require-17': 'Should you require',
  'much-as-i-admire-18': 'Much as I admire',
};

export function getSpokenTerm(item) {
  if (!item) return '';
  if (item.id && SPOKEN_OVERRIDES[item.id]) {
    return SPOKEN_OVERRIDES[item.id];
  }
  return String(item.term || '')
    .replace(/\.\.\./g, '')
    .trim();
}

export function speakEnglish(text, { onStart, onEnd, onError } = {}) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onError) onError(new Error('SpeechSynthesis unsupported'));
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.96;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices?.() || [];
    const preferredVoice =
      voices.find((v) => v.lang === 'en-US' && /Google|Natural|Aria|Jenny|Guy/i.test(v.name)) ||
      voices.find((v) => v.lang === 'en-US') ||
      voices.find((v) => v.lang?.startsWith('en'));

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    if (onStart) utterance.onstart = onStart;
    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = onEnd;
    }

    window.speechSynthesis.speak(utterance);
    return true;
  } catch (err) {
    if (onError) onError(err);
    return false;
  }
}
