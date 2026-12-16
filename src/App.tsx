import { useCallback, useEffect, useState } from 'react';
import { LayoutGroup } from 'motion/react';
import { CommandTwinDrawer } from './components/CommandTwinDrawer';
import { DossierModal } from './components/DossierModal';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LiveSystemsSection } from './components/LiveSystemsSection';
import { Navbar } from './components/Navbar';
import { OpenSourceLedger } from './components/OpenSourceLedger';
import { PipelinesSection } from './components/PipelinesSection';
import { ProofStackMatrix } from './components/ProofStackMatrix';
import { VideoTheaterModal } from './components/VideoTheaterModal';
import { PROJECTS } from './data/portfolio';
import { useTheme } from './hooks/useTheme';
import { useTwinChat } from './hooks/useTwinChat';
import type {
  HitlScenarioMode,
  OssContributionId,
  SystemId,
  TwinActionChip,
} from './types/portfolio';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const twin = useTwinChat();
  const [twinOpen, setTwinOpen] = useState(false);
  const [selectedDossierId, setSelectedDossierId] = useState<SystemId | null>(null);
  const [selectedVideoProjectId, setSelectedVideoProjectId] = useState<SystemId | null>(null);
  const [focusedOssId, setFocusedOssId] = useState<OssContributionId | null>(null);
  const [hitlMode, setHitlMode] = useState<HitlScenarioMode>('high-risk');

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setTwinOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleExecuteAction = useCallback((chip: TwinActionChip) => {
    setTwinOpen(false);

    window.setTimeout(() => {
      if (chip.type === 'open-dossier') {
        setSelectedDossierId(chip.systemId);
        return;
      }

      if (chip.type === 'run-hitl-demo') {
        setHitlMode(chip.mode);
        const el = document.getElementById('credit-bridge') || document.getElementById('systems');
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      if (chip.type === 'scroll-section') {
        const el = document.getElementById(chip.sectionId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
  }, []);

  const activeDossier =
    selectedDossierId ? PROJECTS.find((p) => p.id === selectedDossierId) ?? null : null;

  const activeVideoProject =
    selectedVideoProjectId ? PROJECTS.find((p) => p.id === selectedVideoProjectId) ?? null : null;

  const isAnyModalOpen = twinOpen || Boolean(activeDossier) || Boolean(activeVideoProject);

  return (
    <LayoutGroup id="dossier-morph">
      <div className="min-h-svh flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] overflow-x-clip">
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenTwin={() => setTwinOpen(true)}
          isModalOpen={isAnyModalOpen}
        />

        <div className="flex-1 flex flex-col lg:pl-44 xl:pl-48 pb-20">
          <main className="flex-1">
            <Hero onOpenTwin={() => setTwinOpen(true)} />

            <LiveSystemsSection
              hitlMode={hitlMode}
              onHitlModeChange={setHitlMode}
              onOpenDossier={(id) => setSelectedDossierId(id)}
              onOpenVideo={(id) => {
                setSelectedDossierId(null);
                setSelectedVideoProjectId(id);
              }}
            />

            <PipelinesSection
              onOpenDossier={(id) => setSelectedDossierId(id)}
              onOpenVideo={(id) => {
                setSelectedDossierId(null);
                setSelectedVideoProjectId(id);
              }}
            />

            <OpenSourceLedger focusedContributionId={focusedOssId} />

            <ProofStackMatrix
              onOpenDossier={(id) => setSelectedDossierId(id)}
              onFocusOss={(id) => setFocusedOssId(id)}
            />
          </main>

          <Footer onOpenTwin={() => setTwinOpen(true)} />
        </div>

        <VideoTheaterModal
          project={activeVideoProject}
          onClose={() => setSelectedVideoProjectId(null)}
          onInspectDossier={(id) => {
            setSelectedVideoProjectId(null);
            setSelectedDossierId(id);
          }}
        />

        <DossierModal
          project={activeDossier}
          onClose={() => setSelectedDossierId(null)}
          onSelectProject={(id) => setSelectedDossierId(id)}
          onOpenVideo={(id) => {
            setSelectedDossierId(null);
            setSelectedVideoProjectId(id);
          }}
        />

        <CommandTwinDrawer
          open={twinOpen}
          onOpenChange={setTwinOpen}
          messages={twin.messages}
          isStreaming={twin.isStreaming}
          statusMode={twin.statusMode}
          statusNotice={twin.statusNotice}
          onSendMessage={twin.sendMessage}
          onStopStreaming={twin.stopStreaming}
          onRetryLast={twin.retryLast}
          onClearHistory={twin.clearHistory}
          onExecuteAction={handleExecuteAction}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      </div>
    </LayoutGroup>
  );
}
