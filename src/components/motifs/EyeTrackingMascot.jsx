import React, { useEffect, useRef, useState } from 'react';
import { useStudio } from '../../context/StudioContext';

const SIZE_MAP = {
  sm: {
    orb: 'h-10 w-10',
    eye: 'h-3 w-2.5',
    pupil: 'h-1.5 w-1.5',
    catchlight: 'h-0.5 w-0.5',
    gap: 'gap-1.5',
    maxTravel: 2.5,
    ambient: 'inset-0 blur-md opacity-40',
  },
  md: {
    orb: 'h-14 w-14',
    eye: 'h-4 w-3.5',
    pupil: 'h-2 w-2',
    catchlight: 'h-1 w-1',
    gap: 'gap-2',
    maxTravel: 3.6,
    ambient: '-inset-2 blur-xl opacity-50',
  },
  lg: {
    orb: 'h-24 w-24',
    eye: 'h-7 w-5',
    pupil: 'h-3.5 w-3.5',
    catchlight: 'h-1 w-1',
    gap: 'gap-3',
    maxTravel: 5.8,
    ambient: '-inset-4 blur-2xl opacity-60',
  },
  xl: {
    orb: 'h-28 w-28 sm:h-32 sm:w-32',
    eye: 'h-9 w-6 sm:h-10 sm:w-7',
    pupil: 'h-4 w-4 sm:h-[18px] sm:w-[18px]',
    catchlight: 'h-1.5 w-1.5',
    gap: 'gap-3.5 sm:gap-4',
    maxTravel: 7.4,
    ambient: '-inset-6 blur-2xl opacity-80',
  },
};

export default function EyeTrackingMascot({
  size = 'md', // 'sm' | 'md' | 'lg' | 'xl'
  accent = 'mint', // 'mint' | 'coral'
  showCaption = false,
}) {
  const { t } = useStudio();
  const leftEyeRef = useRef(null);
  const rightEyeRef = useRef(null);
  const leftPupilRef = useRef(null);
  const rightPupilRef = useRef(null);

  const mouseRef = useRef({
    x: typeof window !== 'undefined' ? window.innerWidth * 0.5 : 600,
    y: typeof window !== 'undefined' ? window.innerHeight * 0.35 : 300,
  });
  const leftCurr = useRef({ x: 0, y: 0 });
  const rightCurr = useRef({ x: 0, y: 0 });

  const [blinking, setBlinking] = useState(false);
  const [chirp, setChirp] = useState(false);

  const sizeConfig = SIZE_MAP[size] || SIZE_MAP.md;

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const computeOffset = (eyeEl, maxRadius) => {
      if (!eyeEl) return { x: 0, y: 0 };
      const rect = eyeEl.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const dx = mouseRef.current.x - cx;
      const dy = mouseRef.current.y - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(maxRadius, Math.hypot(dx, dy) / 24);
      return {
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
      };
    };

    let rafId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const alpha = 1 - Math.exp(-dt * 18);

      const leftTarget = computeOffset(leftEyeRef.current, sizeConfig.maxTravel);
      const rightTarget = computeOffset(rightEyeRef.current, sizeConfig.maxTravel);

      leftCurr.current.x += (leftTarget.x - leftCurr.current.x) * alpha;
      leftCurr.current.y += (leftTarget.y - leftCurr.current.y) * alpha;
      rightCurr.current.x += (rightTarget.x - rightCurr.current.x) * alpha;
      rightCurr.current.y += (rightTarget.y - rightCurr.current.y) * alpha;

      if (leftPupilRef.current) {
        leftPupilRef.current.style.transform = `translate3d(${leftCurr.current.x.toFixed(2)}px, ${leftCurr.current.y.toFixed(2)}px, 0)`;
      }
      if (rightPupilRef.current) {
        rightPupilRef.current.style.transform = `translate3d(${rightCurr.current.x.toFixed(2)}px, ${rightCurr.current.y.toFixed(2)}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [sizeConfig.maxTravel]);

  useEffect(() => {
    let blinkTimeout;
    const interval = window.setInterval(() => {
      setBlinking(true);
      blinkTimeout = window.setTimeout(() => setBlinking(false), 135);
    }, 4400);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(blinkTimeout);
    };
  }, []);

  const handleMascotClick = () => {
    setChirp(true);
    setBlinking(true);
    window.setTimeout(() => setBlinking(false), 145);
    window.setTimeout(() => setChirp(false), 650);
  };

  const isCoral = accent === 'coral';
  const rimClass = isCoral
    ? 'border-coral/55 shadow-coralGlow'
    : 'border-mint/55 shadow-mintGlow';
  const pupilColor = isCoral ? 'bg-coral' : 'bg-mint';

  return (
    <div className="inline-flex items-center gap-3.5 select-none">
      <div className="relative inline-flex items-center justify-center">
        {/* Subtle Ambient Glow Halo */}
        <span
          aria-hidden="true"
          style={{
            background: isCoral
              ? 'radial-gradient(circle, rgba(255,107,74,0.28) 0%, rgba(255,107,74,0.08) 55%, transparent 75%)'
              : 'radial-gradient(circle, rgba(46,229,157,0.28) 0%, rgba(46,229,157,0.08) 55%, transparent 75%)',
          }}
          className={`pointer-events-none absolute rounded-full ${sizeConfig.ambient}`}
        />

        {(size === 'lg' || size === 'xl') && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -inset-3 rounded-full border ${
              isCoral ? 'border-coral/20' : 'border-mint/20'
            }`}
          />
        )}

        <button
          type="button"
          onClick={handleMascotClick}
          data-cursor="interactive"
          aria-label={t.mascot.aria}
          title={t.mascot.title}
          className={`group relative flex items-center justify-center rounded-full border bg-gradient-to-b from-[#1B263E] via-[#131A2A] to-[#0B0F19] transition-transform duration-300 ${
            sizeConfig.orb
          } ${rimClass} ${chirp ? 'scale-105' : 'hover:scale-[1.04]'}`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-1.5 rounded-full border border-dashed border-[rgba(248,250,252,0.16)] transition-transform duration-700 group-hover:rotate-45"
          />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-2 h-1.5 w-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-transparent via-ivory/25 to-transparent"
          />

          <span className={`relative z-10 flex items-center ${sizeConfig.gap}`}>
            <span
              ref={leftEyeRef}
              className={`relative flex items-center justify-center overflow-hidden rounded-full border border-ivory/20 bg-[#070A12] transition-transform duration-100 ${
                sizeConfig.eye
              } ${blinking ? 'scale-y-[0.1]' : 'scale-y-100'}`}
            >
              <span
                ref={leftPupilRef}
                className={`relative block rounded-full will-change-transform ${sizeConfig.pupil} ${pupilColor}`}
              >
                <span
                  className={`absolute right-0.5 top-0.5 rounded-full bg-ivory ${sizeConfig.catchlight}`}
                />
              </span>
            </span>

            <span
              ref={rightEyeRef}
              className={`relative flex items-center justify-center overflow-hidden rounded-full border border-ivory/20 bg-[#070A12] transition-transform duration-100 ${
                sizeConfig.eye
              } ${blinking ? 'scale-y-[0.1]' : 'scale-y-100'}`}
            >
              <span
                ref={rightPupilRef}
                className={`relative block rounded-full will-change-transform ${sizeConfig.pupil} ${pupilColor}`}
              >
                <span
                  className={`absolute right-0.5 top-0.5 rounded-full bg-ivory ${sizeConfig.catchlight}`}
                />
              </span>
            </span>
          </span>

          {chirp && (
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute -inset-2 rounded-full border animate-ping ${
                isCoral ? 'border-coral/60' : 'border-mint/60'
              }`}
            />
          )}
        </button>
      </div>

      {showCaption && (
        <div className="flex flex-col text-left">
          <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-ivory uppercase">
            {t.mascot.captionTitle}
          </span>
          <span className="font-mono text-[10px] text-slateMuted">{t.mascot.captionSub}</span>
        </div>
      )}
    </div>
  );
}
