import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Bookmark, CheckCircle2, Trash2, Volume2, ArrowUpRight } from 'lucide-react';
import { useStudio } from '../../context/StudioContext';
import { STUDY_DECK_DATA } from '../../data/studyDeckData';
import { getSpokenTerm, speakEnglish } from '../../utils/speech';

export default function SavedDeckDrawer({ isOpen, onClose, onJumpToCard }) {
  const { t, savedWords, toggleSavedWordStatus, removeSavedWord } = useStudio();
  const [filterTab, setFilterTab] = useState('all'); // 'all' | 'learning' | 'mastered'

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const learningCount = savedWords.filter((w) => w.status === 'learning').length;
  const masteredCount = savedWords.filter((w) => w.status === 'mastered').length;

  const filteredSaved = savedWords.filter((w) => {
    if (filterTab === 'learning') return w.status === 'learning';
    if (filterTab === 'mastered') return w.status === 'mastered';
    return true;
  });

  return createPortal(
    <div className="fixed inset-0 z-[85] flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-[#070A12]/75 backdrop-blur-sm transition-opacity"
      />

      {/* Slide-Over Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={t.studio.savedDrawerTitle}
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[rgba(248,250,252,0.14)] bg-surface shadow-surfaceCard"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[rgba(248,250,252,0.12)] px-6 py-5">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-mint uppercase">
              <Bookmark className="h-3.5 w-3.5" />
              <span>{t.studio.savedDrawerBadge}</span>
            </div>
            <h3 className="mt-1 text-xl font-semibold text-ivory">
              {t.studio.savedDrawerTitle} ({savedWords.length})
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.studio.closeDrawerAria}
            className="rounded-lg border border-[rgba(248,250,252,0.12)] bg-midnight p-2 text-slateMuted transition hover:border-mint/50 hover:text-ivory"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Filter Tabs: All Saved · Learning (學習中) · Mastered (已精熟) */}
        <div className="grid grid-cols-3 gap-1.5 border-b border-[rgba(248,250,252,0.12)] bg-midnight/50 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={() => setFilterTab('all')}
            className={`whitespace-nowrap rounded-lg px-2 py-2 font-mono text-[11px] font-medium transition ${
              filterTab === 'all'
                ? 'bg-mint font-semibold text-midnight'
                : 'bg-surface text-slateMuted hover:text-ivory'
            }`}
          >
            {t.studio.allSavedTab} ({savedWords.length})
          </button>

          <button
            type="button"
            onClick={() => setFilterTab('learning')}
            className={`whitespace-nowrap rounded-lg px-2 py-2 font-mono text-[11px] font-medium transition ${
              filterTab === 'learning'
                ? 'bg-ivory font-semibold text-midnight'
                : 'bg-surface text-slateMuted hover:text-ivory'
            }`}
          >
            {t.studio.learningLabel} ({learningCount})
          </button>

          <button
            type="button"
            onClick={() => setFilterTab('mastered')}
            className={`whitespace-nowrap rounded-lg px-2 py-2 font-mono text-[11px] font-medium transition ${
              filterTab === 'mastered'
                ? 'border border-mint bg-mint/20 font-semibold text-mint'
                : 'bg-surface text-slateMuted hover:text-mint'
            }`}
          >
            {t.studio.masteredLabel} ({masteredCount})
          </button>
        </div>

        {/* Saved Items List */}
        <div className="flex-1 space-y-3 overflow-y-auto px-6 py-5">
          {filteredSaved.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[rgba(248,250,252,0.14)] bg-midnight/50 p-8 text-center">
              <p className="text-sm font-medium text-ivory">{t.studio.emptySavedTitle}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slateMuted">
                {t.studio.emptySavedSub}
              </p>
            </div>
          ) : (
            filteredSaved.map((savedItem) => {
              const catalogMatch = STUDY_DECK_DATA.find((d) => d.id === savedItem.id);
              const term = savedItem.term || catalogMatch?.term || savedItem.id;
              const zh =
                savedItem.traditionalChineseMeaning || catalogMatch?.traditionalChineseMeaning || '';
              const ipa = savedItem.ipa || catalogMatch?.ipa || '';
              const isMastered = savedItem.status === 'mastered';

              return (
                <div
                  key={savedItem.id}
                  className="rounded-xl border border-[rgba(248,250,252,0.12)] bg-midnight/85 p-4 transition hover:border-mint/40"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="text-base font-semibold text-ivory">{term}</span>
                        {ipa && <span className="font-mono text-[11px] text-mint">{ipa}</span>}
                      </div>
                      {zh && <p className="mt-1 text-xs text-slateMuted">{zh}</p>}
                    </div>

                    <button
                      type="button"
                      onClick={() => speakEnglish(getSpokenTerm(catalogMatch || savedItem))}
                      title={t.studio.speakTermTitle}
                      className="rounded-lg border border-[rgba(248,250,252,0.12)] bg-surface p-1.5 text-slateMuted transition hover:border-mint/50 hover:text-mint"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[rgba(248,250,252,0.08)] pt-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleSavedWordStatus(savedItem.id)}
                        className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[11px] transition ${
                          isMastered
                            ? 'bg-mint/20 text-mint'
                            : 'bg-ivory/10 text-ivory hover:bg-ivory/20'
                        }`}
                      >
                        <CheckCircle2 className="h-3 w-3" />
                        <span>
                          {isMastered ? t.studio.masteredLabel : t.studio.learningLabel}
                        </span>
                      </button>

                      {catalogMatch && onJumpToCard && (
                        <button
                          type="button"
                          onClick={() => {
                            onJumpToCard(catalogMatch.id);
                            onClose();
                          }}
                          className="inline-flex items-center gap-1 rounded-md border border-[rgba(248,250,252,0.12)] bg-surface px-2.5 py-1 font-mono text-[11px] text-slateMuted transition hover:border-mint/50 hover:text-mint"
                        >
                          <span>{t.studio.studyNowBtn}</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => removeSavedWord(savedItem.id)}
                      aria-label={`Remove ${term}`}
                      className="rounded p-1 text-slateMuted transition hover:text-coral"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Drawer Footer */}
        <div className="border-t border-[rgba(248,250,252,0.12)] bg-midnight/75 px-6 py-3.5 font-mono text-[11px] text-slateMuted">
          {t.studio.savedDrawerFooter}
        </div>
      </aside>
    </div>,
    document.body
  );
}
