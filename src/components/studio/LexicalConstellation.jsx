import React, { useEffect, useState } from 'react';
import { Orbit, Volume2, ArrowUpRight } from 'lucide-react';
import { useStudio } from '../../context/StudioContext';
import { speakEnglish } from '../../utils/speech';

// Fixed balanced angular coordinates around center (200, 130) inside 400x260 viewBox
const SATELLITE_SLOTS = [
  { x: 76, y: 56 },
  { x: 324, y: 56 },
  { x: 76, y: 204 },
  { x: 324, y: 204 },
];

export default function LexicalConstellation({ card, allCards = [], onSelectDeckCard }) {
  const { locale, t } = useStudio();
  const isZh = locale === 'zh-TW';
  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    setSelectedIdx(0);
  }, [card?.id]);

  if (!card) return null;

  const nodes = (card.nearSynonyms || []).slice(0, 4).map((syn, idx) => {
    const meta = card.constellationMeta?.[idx] || {};
    const pos = SATELLITE_SLOTS[idx] || { x: 200, y: 40 };
    const matchedDeckCard = allCards.find(
      (c) =>
        c.id !== card.id &&
        c.term.toLowerCase().replace(/\.\.\./g, '').trim() === syn.toLowerCase().trim()
    );

    return {
      term: syn,
      zh: meta.zh || '',
      relation: isZh ? meta.relationZh || '語義關聯' : meta.relationEn || 'Near-Synonym',
      x: pos.x,
      y: pos.y,
      matchedDeckCard,
    };
  });

  const activeNode = nodes[selectedIdx] || nodes[0];

  return (
    <div className="editorial-card flex flex-col justify-between rounded-2xl p-5 sm:p-6 shadow-surfaceCard">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-mint/35 bg-mint/10 px-3 py-1 font-mono text-[11px] text-mint">
            <Orbit className="h-3.5 w-3.5" />
            <span>{t.studio.constellationBadge}</span>
          </span>
          <span className="font-mono text-[11px] text-slateMuted">
            {nodes.length} {t.studio.constellationNodesUnit}
          </span>
        </div>

        <div className="mt-3">
          <h3 className="text-lg font-semibold text-ivory">{t.studio.constellationTitle}</h3>
          <p className="mt-0.5 text-xs text-slateMuted">{t.studio.constellationSub}</p>
        </div>

        {/* Interactive SVG Constellation Map */}
        <div className="relative mt-4 overflow-hidden rounded-xl border border-[rgba(248,250,252,0.1)] bg-midnight/85">
          <svg
            viewBox="0 0 400 260"
            className="h-[225px] w-full select-none"
            role="img"
            aria-label={`${card.term} Lexical Constellation`}
          >
            <defs>
              <radialGradient id="gazeCenterGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#2EE59D" stopOpacity="0.32" />
                <stop offset="65%" stopColor="#2EE59D" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#0B0F19" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Concentric Semantic Orbit Rings */}
            <circle
              cx="200"
              cy="130"
              r="62"
              fill="none"
              stroke="rgba(248,250,252,0.08)"
              strokeDasharray="3 4"
            />
            <circle
              cx="200"
              cy="130"
              r="112"
              fill="none"
              stroke="rgba(46,229,157,0.12)"
              strokeDasharray="2 6"
            />

            {/* Connecting Filaments */}
            {nodes.map((node, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <g key={`edge-${node.term}`}>
                  <line
                    x1="200"
                    y1="130"
                    x2={node.x}
                    y2={node.y}
                    stroke={isSelected ? '#2EE59D' : 'rgba(148,163,184,0.28)'}
                    strokeWidth={isSelected ? '1.8' : '1.1'}
                    strokeDasharray={isSelected ? undefined : '4 4'}
                  />
                </g>
              );
            })}

            {/* Center Active Headword Node */}
            <circle cx="200" cy="130" r="48" fill="url(#gazeCenterGlow)" />
            <g transform="translate(200, 130)">
              <rect
                x="-68"
                y="-20"
                width="136"
                height="40"
                rx="20"
                fill="#131A2A"
                stroke="#2EE59D"
                strokeWidth="1.5"
              />
              <text
                x="0"
                y="4"
                textAnchor="middle"
                fill="#F8FAFC"
                fontSize="11.5"
                fontWeight="600"
                fontFamily="Inter, Noto Sans TC, sans-serif"
              >
                {card.term.length > 18 ? `${card.term.slice(0, 16)}…` : card.term}
              </text>
            </g>

            {/* Satellite Near-Synonym Nodes */}
            {nodes.map((node, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <g
                  key={node.term}
                  transform={`translate(${node.x}, ${node.y})`}
                  onClick={() => setSelectedIdx(idx)}
                  data-cursor="interactive"
                  style={{ cursor: 'pointer' }}
                >
                  <rect
                    x="-64"
                    y="-18"
                    width="128"
                    height="36"
                    rx="12"
                    fill={isSelected ? '#122B29' : '#131A2A'}
                    stroke={isSelected ? '#2EE59D' : 'rgba(248,250,252,0.18)'}
                    strokeWidth={isSelected ? '1.5' : '1'}
                  />
                  <circle
                    cx="-50"
                    cy="0"
                    r="3.2"
                    fill={isSelected ? '#2EE59D' : '#94A3B8'}
                  />
                  <text
                    x="4"
                    y="4"
                    textAnchor="middle"
                    fill={isSelected ? '#2EE59D' : '#F8FAFC'}
                    fontSize="10.5"
                    fontWeight={isSelected ? '600' : '500'}
                    fontFamily="JetBrains Mono, Noto Sans TC, monospace"
                  >
                    {node.term.length > 14 ? `${node.term.slice(0, 13)}…` : node.term}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Selected Satellite Node Inspector */}
      {activeNode && (
        <div className="mt-4 rounded-xl border border-[rgba(248,250,252,0.12)] bg-midnight/80 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-semibold text-mint">{activeNode.term}</span>
              <span className="rounded bg-mint/10 px-2 py-0.5 font-mono text-[10px] text-mint">
                {activeNode.relation}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => speakEnglish(activeNode.term)}
                title={t.studio.speakTermTitle}
                className="rounded-md border border-[rgba(248,250,252,0.12)] bg-surface p-1.5 text-slateMuted transition hover:border-mint/50 hover:text-mint"
              >
                <Volume2 className="h-3.5 w-3.5" />
              </button>

              {activeNode.matchedDeckCard && onSelectDeckCard && (
                <button
                  type="button"
                  onClick={() => onSelectDeckCard(activeNode.matchedDeckCard.id)}
                  className="inline-flex items-center gap-1 rounded-md border border-mint/40 bg-mint/10 px-2 py-1 font-mono text-[10px] text-mint transition hover:bg-mint hover:text-midnight"
                >
                  <span>{t.studio.jumpToCardBtn}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>

          {activeNode.zh && (
            <p className="mt-1.5 text-xs text-slateMuted">
              {t.studio.constellationMeaningPrefix}
              <span className="text-ivory">{activeNode.zh}</span>
            </p>
          )}
        </div>
      )}
    </div>
  );
}
