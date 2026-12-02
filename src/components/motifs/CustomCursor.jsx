import React, { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR = [
  'a[href]',
  'button',
  'summary',
  'select',
  'label[for]',
  '[role="button"]',
  '[data-cursor="interactive"]',
].join(', ');

const PEN_SELECTOR = [
  'textarea',
  '[contenteditable="true"]',
  '[data-cursor="pen"]',
  '[data-ai-tutor-drawer]',
  'input:not([type="file"]):not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]):not([type="range"])',
].join(', ');

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState('default'); // 'default' | 'interactive' | 'pen'
  const [pressed, setPressed] = useState(false);

  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const targetPos = useRef({ x: -120, y: -120 });
  const currentPos = useRef({ x: -120, y: -120 });
  const initialized = useRef(false);
  const visibleRef = useRef(false);
  const modeRef = useRef('default');

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    const updatePointerCapability = () => {
      setEnabled(mediaQuery.matches);
    };

    updatePointerCapability();
    mediaQuery.addEventListener('change', updatePointerCapability);
    return () => mediaQuery.removeEventListener('change', updatePointerCapability);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('custom-cursor-ready');
      return undefined;
    }

    document.body.classList.add('custom-cursor-ready');

    const updateModeIfNeeded = (nextMode) => {
      if (modeRef.current !== nextMode) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
    };

    const evaluateTargetMode = (target) => {
      if (!target || !(target instanceof Element)) {
        updateModeIfNeeded('default');
        return;
      }
      if (target.closest(PEN_SELECTOR)) {
        updateModeIfNeeded('pen');
      } else if (target.closest(INTERACTIVE_SELECTOR)) {
        updateModeIfNeeded('interactive');
      } else {
        updateModeIfNeeded('default');
      }
    };

    const handleMouseMove = (e) => {
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;
      if (!initialized.current) {
        currentPos.current.x = e.clientX;
        currentPos.current.y = e.clientY;
        initialized.current = true;
      }
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
      evaluateTargetMode(e.target);
    };

    const handleMouseDown = () => setPressed(true);
    const handleMouseUp = () => setPressed(false);
    const handleMouseLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };
    const handleMouseEnter = () => {
      visibleRef.current = true;
      setVisible(true);
    };

    let rafId;
    let lastTime = performance.now();

    const animate = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      // Frame-rate-independent smoothing eliminates sub-frame jitter across 60Hz–144Hz monitors
      const alpha = 1 - Math.exp(-dt * 28);

      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * alpha;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * alpha;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentPos.current.x.toFixed(2)}px, ${currentPos.current.y.toFixed(2)}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetPos.current.x.toFixed(2)}px, ${targetPos.current.y.toFixed(2)}px, 0)`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.classList.remove('custom-cursor-ready');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isPen = mode === 'pen';
  const isInteractive = mode === 'interactive';

  // Pure GPU-composited scale transitions on a fixed 56x56 disk (zero width/height layout thrash)
  const circleScale = isPen
    ? 0
    : isInteractive
      ? pressed
        ? 0.92
        : 1
      : pressed
        ? 0.36
        : 0.43;

  return (
    <>
      {/* Primary Difference-Blended Morphing Cursor */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[9999] mix-blend-difference will-change-transform transition-opacity duration-150 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Fixed-dimension circular difference disk animated purely via GPU transform + opacity */}
        <div
          style={{
            transform: `translate3d(-28px, -28px, 0) scale(${circleScale})`,
          }}
          className={`h-14 w-14 rounded-full bg-[#F8FAFC] will-change-transform transition-[transform,opacity] duration-200 ease-out ${
            isPen ? 'opacity-0' : 'opacity-95'
          }`}
        />

        {/* Fine Fountain-Pen Nib Icon (active over inputs, textareas, and AI Tutor drawer) */}
        <div
          style={{
            transform: isPen
              ? `translate3d(-3px, -3px, 0) scale(${pressed ? 0.9 : 1})`
              : 'translate3d(-3px, -3px, 0) scale(0.4)',
          }}
          className={`absolute left-0 top-0 will-change-transform transition-[transform,opacity] duration-200 ease-out ${
            isPen ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 3L11.5 22.5L16.5 17.5L23.5 24.5L26.5 21.5L19.5 14.5L24.5 9.5L3 3Z"
              fill="#F8FAFC"
            />
            <line
              x1="3.5"
              y1="3.5"
              x2="13.2"
              y2="13.2"
              stroke="#0B0F19"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx="14.2" cy="14.2" r="2" fill="#0B0F19" />
            <path
              d="M17.5 21.5L23.5 15.5"
              stroke="#0B0F19"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Crisp Zero-Latency Center Point */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[10000] mix-blend-difference will-change-transform transition-opacity duration-150 ${
          visible && !isInteractive ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          style={{ transform: 'translate3d(-50%, -50%, 0)' }}
          className={`rounded-full bg-[#2EE59D] ${isPen ? 'h-1.5 w-1.5' : 'h-1 w-1'}`}
        />
      </div>
    </>
  );
}
