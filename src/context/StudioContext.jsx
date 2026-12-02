import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { TRANSLATIONS } from '../i18n/translations';

const STORAGE_KEY = 'gaze_midnight_studio_state_v1';

const getTodayLocalISO = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getDayDiff = (prevISO, currentISO) => {
  if (!prevISO || !currentISO) return 0;
  const [py, pm, pd] = prevISO.split('-').map(Number);
  const [cy, cm, cd] = currentISO.split('-').map(Number);
  if (!py || !cy) return 0;
  const prevUTC = Date.UTC(py, pm - 1, pd);
  const currUTC = Date.UTC(cy, cm - 1, cd);
  return Math.round((currUTC - prevUTC) / (1000 * 60 * 60 * 24));
};

export const DEFAULT_ARCADE_STATS = {
  synonymRadar: {
    highScore: 0,
    bestAccuracy: 0,
    round2Unlocked: false,
    plays: 0,
  },
  syntaxArchitect: {
    highScore: 0,
    bestAccuracy: 0,
    round2Unlocked: false,
    plays: 0,
  },
  contextDecryptor: {
    highScore: 0,
    bestAccuracy: 0,
    round2Unlocked: false,
    plays: 0,
  },
  totalScore: 0,
  totalPlays: 0,
};

const normalizeLocale = (rawLocale) => (rawLocale === 'zh-TW' ? 'zh-TW' : 'en');

const normalizeArcadeGame = (entry) => ({
  highScore:
    typeof entry?.highScore === 'number' && Number.isFinite(entry.highScore)
      ? Math.max(0, Math.round(entry.highScore))
      : 0,
  bestAccuracy:
    typeof entry?.bestAccuracy === 'number' && Number.isFinite(entry.bestAccuracy)
      ? Math.min(100, Math.max(0, Math.round(entry.bestAccuracy)))
      : 0,
  round2Unlocked: Boolean(entry?.round2Unlocked),
  plays:
    typeof entry?.plays === 'number' && Number.isFinite(entry.plays)
      ? Math.max(0, Math.round(entry.plays))
      : 0,
});

const sanitizeState = (raw, applyStreakCheck = false) => {
  const today = getTodayLocalISO();
  const source = raw && typeof raw === 'object' ? raw : {};

  const locale = normalizeLocale(source.locale);

  const savedWords = Array.isArray(source.savedWords)
    ? source.savedWords
        .filter((item) => item && typeof item === 'object' && (item.id || item.term))
        .map((item) => ({
          ...item,
          id: String(item.id || item.term),
          status: item.status === 'mastered' ? 'mastered' : 'learning',
          savedAt: item.savedAt || new Date().toISOString(),
        }))
    : [];

  const rawArcade = source.arcadeStats && typeof source.arcadeStats === 'object' ? source.arcadeStats : {};
  const synonymRadar = normalizeArcadeGame(rawArcade.synonymRadar);
  const syntaxArchitect = normalizeArcadeGame(rawArcade.syntaxArchitect);
  const contextDecryptor = normalizeArcadeGame(rawArcade.contextDecryptor);

  const computedTotalScore =
    synonymRadar.highScore + syntaxArchitect.highScore + contextDecryptor.highScore;
  const computedTotalPlays =
    synonymRadar.plays + syntaxArchitect.plays + contextDecryptor.plays;

  const arcadeStats = {
    synonymRadar,
    syntaxArchitect,
    contextDecryptor,
    totalScore:
      typeof rawArcade.totalScore === 'number' && Number.isFinite(rawArcade.totalScore)
        ? Math.max(computedTotalScore, Math.round(rawArcade.totalScore))
        : computedTotalScore,
    totalPlays:
      typeof rawArcade.totalPlays === 'number' && Number.isFinite(rawArcade.totalPlays)
        ? Math.max(computedTotalPlays, Math.round(rawArcade.totalPlays))
        : computedTotalPlays,
  };

  let streakDays =
    typeof source.streakDays === 'number' && Number.isFinite(source.streakDays) && source.streakDays >= 1
      ? Math.round(source.streakDays)
      : 1;

  let lastStudyDate = typeof source.lastStudyDate === 'string' ? source.lastStudyDate : today;

  if (applyStreakCheck && source.lastStudyDate) {
    const diff = getDayDiff(source.lastStudyDate, today);
    if (diff === 1) {
      streakDays += 1;
      lastStudyDate = today;
    } else if (diff > 1) {
      streakDays = 1;
      lastStudyDate = today;
    }
  } else if (!source.lastStudyDate) {
    lastStudyDate = today;
  }

  const reviewedCount =
    typeof source.reviewedCount === 'number' && Number.isFinite(source.reviewedCount)
      ? Math.max(0, Math.round(source.reviewedCount))
      : 0;

  return {
    locale,
    savedWords,
    arcadeStats,
    streakDays,
    reviewedCount,
    lastStudyDate,
  };
};

const loadInitialState = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return sanitizeState({}, true);
    }
    const parsed = JSON.parse(stored);
    const payload = parsed?.data && typeof parsed.data === 'object' ? parsed.data : parsed;
    return sanitizeState(payload, true);
  } catch (error) {
    console.warn('[GAZE Studio] Failed to parse localStorage state, falling back to defaults:', error);
    return sanitizeState({}, true);
  }
};

const StudioContext = createContext(null);

export function StudioProvider({ children }) {
  const [studioState, setStudioState] = useState(loadInitialState);
  const [activeZone, setActiveZone] = useState('studio'); // 'studio' | 'arcade'
  const [toast, setToast] = useState(null);

  const locale = studioState.locale || 'en';
  const t = useMemo(() => TRANSLATIONS[locale] || TRANSLATIONS.en, [locale]);

  const showToast = useCallback((message, tone = 'mint') => {
    setToast({ id: Date.now(), message, tone });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 3800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Sync <html lang="..."> attribute with active locale
  useEffect(() => {
    document.documentElement.lang = locale === 'zh-TW' ? 'zh-Hant' : 'en';
  }, [locale]);

  // Persist to localStorage automatically on any state change
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(studioState));
    } catch (error) {
      console.warn('[GAZE Studio] Failed to write state to localStorage:', error);
    }
  }, [studioState]);

  const setLocale = useCallback((nextLocale) => {
    setStudioState((prev) => ({
      ...prev,
      locale: normalizeLocale(nextLocale),
    }));
  }, []);

  const toggleLocale = useCallback(() => {
    setStudioState((prev) => ({
      ...prev,
      locale: prev.locale === 'zh-TW' ? 'en' : 'zh-TW',
    }));
  }, []);

  const incrementReviewed = useCallback((delta = 1) => {
    setStudioState((prev) => ({
      ...prev,
      reviewedCount: Math.max(0, prev.reviewedCount + delta),
      lastStudyDate: getTodayLocalISO(),
    }));
  }, []);

  const upsertSavedWord = useCallback((wordItem, status = 'learning') => {
    if (!wordItem || (!wordItem.id && !wordItem.term)) return;
    const targetId = String(wordItem.id || wordItem.term);
    const normalizedStatus = status === 'mastered' ? 'mastered' : 'learning';

    setStudioState((prev) => {
      const existsIndex = prev.savedWords.findIndex((w) => String(w.id) === targetId);
      const nextWords = [...prev.savedWords];
      if (existsIndex >= 0) {
        nextWords[existsIndex] = {
          ...nextWords[existsIndex],
          ...wordItem,
          id: targetId,
          status: normalizedStatus,
        };
      } else {
        nextWords.unshift({
          ...wordItem,
          id: targetId,
          status: normalizedStatus,
          savedAt: new Date().toISOString(),
        });
      }
      return {
        ...prev,
        savedWords: nextWords,
        lastStudyDate: getTodayLocalISO(),
      };
    });
  }, []);

  const toggleSavedWordStatus = useCallback((id) => {
    const targetId = String(id);
    setStudioState((prev) => ({
      ...prev,
      savedWords: prev.savedWords.map((w) =>
        String(w.id) === targetId
          ? { ...w, status: w.status === 'mastered' ? 'learning' : 'mastered' }
          : w
      ),
    }));
  }, []);

  const removeSavedWord = useCallback((id) => {
    const targetId = String(id);
    setStudioState((prev) => ({
      ...prev,
      savedWords: prev.savedWords.filter((w) => String(w.id) !== targetId),
    }));
  }, []);

  const recordArcadeResult = useCallback((gameKey, { score = 0, accuracy = 0 }) => {
    setStudioState((prev) => {
      if (!prev.arcadeStats[gameKey]) return prev;
      const current = prev.arcadeStats[gameKey];
      const unlocked = current.round2Unlocked || accuracy >= 60;
      const updatedGame = {
        highScore: Math.max(current.highScore, Math.round(score)),
        bestAccuracy: Math.max(current.bestAccuracy, Math.round(accuracy)),
        round2Unlocked: unlocked,
        plays: current.plays + 1,
      };
      const nextArcade = {
        ...prev.arcadeStats,
        [gameKey]: updatedGame,
      };
      nextArcade.totalScore =
        nextArcade.synonymRadar.highScore +
        nextArcade.syntaxArchitect.highScore +
        nextArcade.contextDecryptor.highScore;
      nextArcade.totalPlays =
        nextArcade.synonymRadar.plays +
        nextArcade.syntaxArchitect.plays +
        nextArcade.contextDecryptor.plays;

      return {
        ...prev,
        arcadeStats: nextArcade,
        lastStudyDate: getTodayLocalISO(),
      };
    });
  }, []);

  const exportBackupJson = useCallback(() => {
    try {
      const today = getTodayLocalISO();
      const backupPayload = {
        app: 'GAZE_ENGLISH_STUDIO_ARCADE',
        edition: 'MIDNIGHT_EDITORIAL',
        version: 1,
        exportedAt: new Date().toISOString(),
        locale: studioState.locale,
        savedWords: studioState.savedWords,
        arcadeStats: studioState.arcadeStats,
        streakDays: studioState.streakDays,
        reviewedCount: studioState.reviewedCount,
        lastStudyDate: studioState.lastStudyDate,
      };

      const blob = new Blob([JSON.stringify(backupPayload, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `gaze-studio-backup-${today}.json`;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);

      showToast(
        t.toast.exportSuccess(studioState.savedWords.length, studioState.reviewedCount),
        'mint'
      );
      return true;
    } catch (error) {
      console.error('[GAZE Studio] Export JSON failed:', error);
      showToast(t.toast.exportError, 'coral');
      return false;
    }
  }, [studioState, showToast, t]);

  const importBackupJson = useCallback(
    async (file) => {
      if (!file) return false;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          throw new Error('Backup root must be a JSON object.');
        }

        const candidate = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
        const hasExpectedKeys =
          'savedWords' in candidate ||
          'arcadeStats' in candidate ||
          'streakDays' in candidate ||
          'reviewedCount' in candidate ||
          'locale' in candidate;

        if (!hasExpectedKeys) {
          throw new Error(
            'Missing expected GAZE state keys (savedWords, arcadeStats, streakDays, reviewedCount).'
          );
        }

        const hydrated = sanitizeState(
          {
            ...candidate,
            locale: candidate.locale || studioState.locale,
          },
          false
        );
        const nextDict = TRANSLATIONS[hydrated.locale] || TRANSLATIONS.en;
        setStudioState(hydrated);
        showToast(
          nextDict.toast.importSuccess(
            hydrated.streakDays,
            hydrated.savedWords.length,
            hydrated.reviewedCount
          ),
          'mint'
        );
        return true;
      } catch (error) {
        console.error('[GAZE Studio] Import JSON failed:', error);
        showToast(t.toast.importError(error.message || 'Invalid JSON file.'), 'coral');
        return false;
      }
    },
    [showToast, studioState.locale, t]
  );

  const value = {
    ...studioState,
    locale,
    setLocale,
    toggleLocale,
    t,
    activeZone,
    setActiveZone,
    toast,
    dismissToast: () => setToast(null),
    showToast,
    incrementReviewed,
    upsertSavedWord,
    toggleSavedWordStatus,
    removeSavedWord,
    recordArcadeResult,
    exportBackupJson,
    importBackupJson,
  };

  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>;
}

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) {
    throw new Error('useStudio must be used inside <StudioProvider>');
  }
  return ctx;
}
