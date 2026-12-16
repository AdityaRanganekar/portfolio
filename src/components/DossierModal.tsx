import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  GitFork,
  Layers,
  Play,
  ShieldCheck,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROJECTS } from '../data/portfolio';
import type { ProjectDossier, SystemId } from '../types/portfolio';
import { GitHubIcon } from './BrandIcons';

interface DossierModalProps {
  project: ProjectDossier | null;
  onClose: () => void;
  onSelectProject: (systemId: SystemId) => void;
  onOpenVideo: (systemId: SystemId) => void;
}

type DossierTab = 'overview' | 'engineering';

const MORPH_SPRING = {
  type: 'spring',
  stiffness: 320,
  damping: 32,
  mass: 0.9,
} as const;

export function DossierModal({
  project,
  onClose,
  onSelectProject,
  onOpenVideo,
}: DossierModalProps) {
  const [activeTab, setActiveTab] = useState<DossierTab>('overview');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (project) {
      setActiveTab('overview');
    }
  }, [project?.id]);

  const pairedProject =
    project?.pairedWithId
      ? PROJECTS.find((item) => item.id === project.pairedWithId) ?? null
      : null;

  return (
    <Dialog.Root
      open={Boolean(project)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <AnimatePresence>
        {project && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: shouldReduceMotion ? 0.08 : 0.18 }}
                className="fixed inset-0 z-50 bg-black/60 dark:bg-black/75 backdrop-blur-md"
              />
            </Dialog.Overlay>

            <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 pointer-events-none">
              <Dialog.Content
                forceMount
                aria-describedby="dossier-modal-tagline"
                className="pointer-events-auto w-full max-w-5xl max-h-[92dvh] flex flex-col focus-visible:outline-none"
              >
                {/* slop-ignore: authorized shared-element dossier morph per DESIGN.md */}
                <motion.div
                  layoutId={shouldReduceMotion ? undefined : `dossier-card-${project.id}`}
                  transition={shouldReduceMotion ? { duration: 0.12 } : MORPH_SPRING}
                  initial={shouldReduceMotion ? { opacity: 0 } : undefined}
                  animate={shouldReduceMotion ? { opacity: 1 } : undefined}
                  exit={shouldReduceMotion ? { opacity: 0 } : undefined}
                  className="w-full max-h-[92dvh] rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl flex flex-col overflow-hidden"
                >
                  {/* Top Header */}
                  <div className="px-5 py-4 sm:px-8 sm:py-6 border-b border-[var(--border-hairline)] flex items-start justify-between gap-4 shrink-0">
                    <div className="space-y-2 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono-telemetry text-xs text-[var(--text-muted)]">
                          {project.indexLabel}
                        </span>

                        {project.isLive && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-recessed)] font-mono-telemetry text-[11px] font-semibold text-[var(--accent-live)]">
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-[var(--accent-live)]"
                              aria-hidden="true"
                            />
                            <span>LIVE</span>
                          </span>
                        )}

                        {project.hasHitlGate && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full border border-[var(--accent-hitl)]/40 bg-[var(--bg-recessed)] font-mono-telemetry text-[11px] font-semibold text-[var(--accent-hitl)]">
                            HITL GATE
                          </span>
                        )}

                        <span className="font-mono-telemetry text-[11px] text-[var(--text-secondary)]">
                          {project.testSummary.count}
                        </span>
                      </div>

                      <Dialog.Title asChild>
                        {/* slop-ignore: authorized shared-element dossier title morph per DESIGN.md */}
                        <motion.h3
                          layoutId={shouldReduceMotion ? undefined : `dossier-title-${project.id}`}
                          transition={shouldReduceMotion ? { duration: 0.12 } : MORPH_SPRING}
                          className="text-xl sm:text-2xl lg:text-[28px] font-semibold tracking-[-0.025em] leading-[1.15] text-[var(--text-primary)]"
                        >
                          {project.title}
                        </motion.h3>
                      </Dialog.Title>

                      <Dialog.Description
                        id="dossier-modal-tagline"
                        className="text-sm text-[var(--text-secondary)] max-w-[68ch]"
                      >
                        {project.tagline}
                      </Dialog.Description>
                    </div>

                    <Dialog.Close asChild>
                      <button
                        type="button"
                        aria-label="Close architectural dossier"
                        className="min-w-[44px] min-h-[44px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] hover:border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                      >
                        <X size={18} strokeWidth={1.75} aria-hidden="true" />
                      </button>
                    </Dialog.Close>
                  </div>

                  {/* Segmented Tab Switcher (CSS GPU translateX only) */}
                  <div className="px-5 py-3 sm:px-8 border-b border-[var(--border-hairline)] bg-[var(--bg-recessed)] flex flex-wrap items-center justify-between gap-3 shrink-0">
                    <div
                      role="tablist"
                      aria-label="Dossier inspection view"
                      className="relative grid grid-cols-2 p-1 rounded-full segment-track w-full sm:w-[400px]"
                    >
                      <div
                        aria-hidden="true"
                        className="absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-full segment-thumb transition-transform duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
                        style={{
                          transform:
                            activeTab === 'overview' ? 'translateX(0%)' : 'translateX(100%)',
                        }}
                      />
                      <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === 'overview'}
                        onClick={() => setActiveTab('overview')}
                        className={`relative z-10 min-h-[44px] sm:min-h-[34px] px-2.5 sm:px-3 rounded-full text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                          activeTab === 'overview'
                            ? 'text-[var(--segment-text-active)]'
                            : 'text-[var(--segment-text-inactive)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        60-Second Overview
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === 'engineering'}
                        onClick={() => setActiveTab('engineering')}
                        className={`relative z-10 min-h-[44px] sm:min-h-[34px] px-2.5 sm:px-3 rounded-full text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                          activeTab === 'engineering'
                            ? 'text-[var(--segment-text-active)]'
                            : 'text-[var(--segment-text-inactive)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span className="sm:hidden">Engineering Decisions</span>
                        <span className="hidden sm:inline">Deep Engineering Decisions</span>
                      </button>
                    </div>

                    {pairedProject && (
                      <button
                        type="button"
                        onClick={() => onSelectProject(pairedProject.id)}
                        className="min-h-[44px] sm:min-h-[34px] px-3 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent-active)] text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <GitFork size={13} strokeWidth={1.75} className="text-[var(--accent-active)]" aria-hidden="true" />
                        <span>Paired Service: {pairedProject.title}</span>
                      </button>
                    )}
                  </div>

                  {/* Scrollable Body */}
                  <motion.div
                    initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                      duration: shouldReduceMotion ? 0.08 : 0.16,
                      delay: shouldReduceMotion ? 0 : 0.08,
                    }}
                    className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-8 space-y-6"
                  >
                    {activeTab === 'overview' ? (
                      <div className="space-y-6">
                        {/* Quantitative Benchmarks */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--border-hairline)] border border-[var(--border-hairline)] rounded-2xl overflow-hidden">
                          {project.headlineMetrics.map((metric) => {
                            const toneClass =
                              metric.tone === 'emerald'
                                ? 'text-[var(--accent-live)]'
                                : metric.tone === 'amber'
                                  ? 'text-[var(--accent-hitl)]'
                                  : metric.tone === 'cobalt'
                                    ? 'text-[var(--accent-active)]'
                                    : 'text-[var(--text-primary)]';

                            return (
                              <div
                                key={metric.label}
                                className="bg-[var(--bg-recessed)] p-4 flex flex-col justify-between gap-1.5"
                              >
                                <span className="font-mono-telemetry text-[11px] text-[var(--text-muted)]">
                                  {metric.label}
                                </span>
                                <span
                                  className={`font-mono-telemetry text-lg sm:text-xl font-semibold tracking-[-0.02em] ${toneClass}`}
                                >
                                  {metric.value}
                                </span>
                                {metric.detail && (
                                  <span className="font-mono-telemetry text-[11px] text-[var(--text-secondary)]">
                                    {metric.detail}
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] p-5 space-y-2">
                            <span className="font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--text-muted)] block">
                              Problem Framing
                            </span>
                            <p className="editorial-prose text-sm text-[var(--text-secondary)]">
                              {project.overview.problem}
                            </p>
                          </div>

                          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] p-5 space-y-2">
                            <span className="font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--text-muted)] block">
                              System Topology
                            </span>
                            <p className="editorial-prose text-sm text-[var(--text-secondary)]">
                              {project.overview.architectureSummary}
                            </p>
                          </div>
                        </div>

                        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] p-5 space-y-3">
                          <span className="font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--text-muted)] block">
                            Verified Architectural Highlights
                          </span>
                          <ul className="space-y-2.5">
                            {project.overview.keyHighlights.map((highlight) => (
                              <li
                                key={highlight}
                                className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                              >
                                <CheckCircle2
                                  size={15}
                                  strokeWidth={1.75}
                                  className="text-[var(--accent-live)] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <ShieldCheck
                              size={16}
                              strokeWidth={1.75}
                              className="text-[var(--accent-live)] shrink-0"
                              aria-hidden="true"
                            />
                            <span className="font-mono-telemetry text-xs font-semibold text-[var(--accent-live)]">
                              {project.testSummary.count}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                            {project.testSummary.detail}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        <div className="space-y-4">
                          {project.deepEngineering.decisions.map((decision) => (
                            <div
                              key={decision.title}
                              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] p-5 space-y-3"
                            >
                              <h4 className="text-base font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                                {decision.title}
                              </h4>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 space-y-1">
                                  <span className="font-mono-telemetry text-[10px] uppercase tracking-wider text-[var(--text-muted)] block">
                                    Engineering Rationale
                                  </span>
                                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                                    {decision.rationale}
                                  </p>
                                </div>
                                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 space-y-1">
                                  <span className="font-mono-telemetry text-[10px] uppercase tracking-wider text-[var(--text-muted)] block">
                                    Explicit Trade-off
                                  </span>
                                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                                    {decision.tradeoff}
                                  </p>
                                </div>
                                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 space-y-1">
                                  <span className="font-mono-telemetry text-[10px] uppercase tracking-wider text-[var(--accent-active)] block">
                                    Enforced Invariant
                                  </span>
                                  <p className="text-xs leading-relaxed text-[var(--text-primary)]">
                                    {decision.invariant}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] p-5 space-y-3">
                          <span className="font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--text-muted)] block">
                            Failure Modes &amp; Boundary Handling
                          </span>
                          <ul className="space-y-2">
                            {project.deepEngineering.failureModes.map((mode) => (
                              <li
                                key={mode}
                                className="flex items-start gap-2.5 font-mono-telemetry text-xs text-[var(--text-secondary)] leading-relaxed"
                              >
                                <AlertCircle
                                  size={14}
                                  strokeWidth={1.75}
                                  className="text-[var(--accent-hitl)] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{mode}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono-telemetry text-[11px] text-[var(--text-muted)] mr-1 inline-flex items-center gap-1.5">
                            <Layers size={13} strokeWidth={1.75} aria-hidden="true" />
                            <span>Verified Stack:</span>
                          </span>
                          {project.deepEngineering.stackTags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono-telemetry text-[11px] px-2.5 py-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-recessed)] text-[var(--text-primary)]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>

                  {/* Footer Action Links */}
                  <div className="px-5 py-3.5 sm:px-8 sm:py-4 border-t border-[var(--border-hairline)] bg-[var(--bg-recessed)] flex flex-wrap items-center justify-between gap-3 shrink-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {project.links.liveUrl && (
                        <a
                          href={project.links.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] sm:min-h-[38px] px-4 rounded-xl bg-[var(--text-primary)] text-[var(--bg-canvas)] text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity whitespace-nowrap"
                        >
                          <span>Live Deployment</span>
                          <ExternalLink size={13} strokeWidth={1.75} aria-hidden="true" />
                        </a>
                      )}

                      {project.links.youtubeId && (
                        <button
                          type="button"
                          onClick={() => onOpenVideo(project.id)}
                          className="min-h-[44px] sm:min-h-[38px] px-4 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent-active)] text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                        >
                          <Play size={13} strokeWidth={1.75} className="text-[var(--accent-active)]" aria-hidden="true" />
                          <span>Watch Walkthrough</span>
                        </button>
                      )}

                      {project.links.repoUrl && (
                        <a
                          href={project.links.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] sm:min-h-[38px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                        >
                          <GitHubIcon size={13} />
                          <span>GitHub</span>
                          <ExternalLink size={13} strokeWidth={1.75} aria-hidden="true" />
                        </a>
                      )}

                      {project.links.dagshubUrl && (
                        <a
                          href={project.links.dagshubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] sm:min-h-[38px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                        >
                          <span>DagsHub</span>
                          <ExternalLink size={13} strokeWidth={1.75} aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    <span className="font-mono-telemetry text-[11px] text-[var(--text-muted)]">
                      Esc to return
                    </span>
                  </div>
                </motion.div>
              </Dialog.Content>
            </div>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
