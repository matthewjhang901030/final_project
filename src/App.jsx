import React, { useCallback } from 'react';
import { StudioProvider, useStudio } from './context/StudioContext';
import CustomCursor from './components/motifs/CustomCursor';
import TopNavigation from './components/layout/TopNavigation';
import HeroSpatialVisual from './components/motifs/HeroSpatialVisual';
import StudioStudyPlaceholder from './components/views/StudioStudyPlaceholder';
import ArcadePlaceholder from './components/views/ArcadePlaceholder';
import ToastBanner from './components/layout/ToastBanner';

function GazeShell() {
  const { t, activeZone, setActiveZone } = useStudio();

  const handleSwitchZone = useCallback(
    (nextZone) => {
      if (nextZone === activeZone) return;
      setActiveZone(nextZone);
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    [activeZone, setActiveZone]
  );

  const handleScrollToWorkspace = useCallback(() => {
    const el = document.getElementById('studio-workspace');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-midnight text-ivory">
      <CustomCursor />
      <TopNavigation onSwitchZone={handleSwitchZone} />

      <main className="flex-1">
        {activeZone === 'studio' ? (
          <div key="zone-studio" className="zone-enter">
            <HeroSpatialVisual
              onSwitchToArcade={() => handleSwitchZone('arcade')}
              onScrollToWorkspace={handleScrollToWorkspace}
            />
            <StudioStudyPlaceholder />
          </div>
        ) : (
          <div key="zone-arcade" className="zone-enter">
            <ArcadePlaceholder onReturnToStudio={() => handleSwitchZone('studio')} />
          </div>
        )}
      </main>

      <footer className="border-t border-[rgba(248,250,252,0.12)] bg-surface/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 font-mono text-[11px] text-slateMuted sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-mint" />
            <span>{t.footer.left}</span>
          </div>
          <div>
            <span>{t.footer.right}</span>
          </div>
        </div>
      </footer>

      <ToastBanner />
    </div>
  );
}

export default function App() {
  return (
    <StudioProvider>
      <GazeShell />
    </StudioProvider>
  );
}
