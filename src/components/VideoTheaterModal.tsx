import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import {
  ArrowUpRight,
  Database,
  ExternalLink,
  FileCode2,
  GitBranch,
  Play,
  X,
} from 'lucide-react';
import type { ProjectDossier, SemanticTone, SystemId } from '../types/portfolio';

interface VideoTheaterModalProps {
  project: ProjectDossier | null;
  onClose: () => void;
  onInspectDossier: (id: SystemId) => void;
}

const TONE_TEXT_CLASS: Record<SemanticTone, string> = {
  emerald: 'text-[var(--accent-live)]',
  amber: 'text-[var(--accent-hitl)]',
  cobalt: 'text-[var(--accent-active)]',
  neutral: 'text-[var(--text-primary)]',
};

export function VideoTheaterModal({
  project,
  onClose,
  onInspectDossier,
}: VideoTheaterModalProps) {
  const youtubeId = project?.links.youtubeId ?? null;
  const [loadedVideoId, setLoadedVideoId] = useState<string | null>(null);

  useEffect(() => {
    setLoadedVideoId(null);
  }, [youtubeId]);

  const isOpen = Boolean(project && youtubeId);
  const isIframeLoaded = Boolean(youtubeId && loadedVideoId === youtubeId);
  const highlights =
    project?.links.videoNotes && project.links.videoNotes.length > 0
      ? project.links.videoNotes
      : project?.overview.keyHighlights ?? [];

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md" />
        <Dialog.Content
          aria-describedby={project ? `video-theater-desc-${project.id}` : undefined}
          className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-1.5rem)] max-w-5xl max-h-[92svh] -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-active)]"
        >
          {project && youtubeId && (
            <div className="flex flex-col">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 px-5 py-4 sm:px-6 border-b border-[var(--border-hairline)]">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--accent-active)] inline-flex items-center gap-1.5">
                      <Play size={12} strokeWidth={1.5} aria-hidden="true" />
                      <span>WALKTHROUGH THEATER · {project.indexLabel}</span>
                    </span>
                    <span className="font-mono-telemetry text-[11px] text-[var(--text-muted)]">
                      {project.testSummary.count}
                    </span>
                  </div>
                  <Dialog.Title className="mt-1 text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                    {project.title}
                  </Dialog.Title>
                  <Dialog.Description
                    id={`video-theater-desc-${project.id}`}
                    className="mt-0.5 text-xs sm:text-sm text-[var(--text-secondary)]"
                  >
                    {project.tagline}
                  </Dialog.Description>
                </div>

                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label="Close video theater"
                    className="min-w-[44px] min-h-[44px] shrink-0 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X size={18} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </Dialog.Close>
              </div>

              {/* 16:9 Stage */}
              <div className="relative aspect-video w-full bg-[var(--bg-recessed)] border-b border-[var(--border-hairline)] overflow-hidden">
                {!isIframeLoaded && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center bg-[var(--bg-recessed)]"
                  >
                    <div className="w-12 h-12 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] flex items-center justify-center text-[var(--accent-active)]">
                      <Play size={20} strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-mono-telemetry text-xs text-[var(--text-primary)]">
                        LOADING YOUTUBE NO-COOKIE STREAM
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">
                        youtube-nocookie.com/embed/{youtubeId}
                      </p>
                    </div>
                  </div>
                )}

                <iframe
                  key={youtubeId}
                  src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0&playsinline=1`}
                  title={`${project.title} engineering walkthrough video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  onLoad={() => setLoadedVideoId(youtubeId)}
                  className={`relative z-10 w-full h-full border-0 transition-opacity duration-300 ${
                    isIframeLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </div>

              {/* Metrics, Highlights, and Actions */}
              <div className="p-5 sm:p-6 space-y-5">
                {/* Key Verified Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {project.headlineMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] px-3.5 py-3"
                    >
                      <p className="font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                        {metric.label}
                      </p>
                      <p
                        className={`mt-1 font-mono-telemetry text-base sm:text-lg font-semibold tabular-nums slashed-zero ${
                          TONE_TEXT_CLASS[metric.tone ?? 'neutral']
                        }`}
                      >
                        {metric.value}
                      </p>
                      {metric.detail && (
                        <p className="mt-0.5 text-[11px] text-[var(--text-secondary)] truncate">
                          {metric.detail}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {/* Walkthrough Highlights & Actions */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                  <div className="lg:col-span-7 space-y-2.5">
                    <h3 className="font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Architectural Highlights Covered
                    </h3>
                    <ul className="space-y-2">
                      {highlights.map((note) => (
                        <li
                          key={note}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-active)]"
                            aria-hidden="true"
                          />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2.5 pt-1">
                    {project.links.repoUrl && (
                      <a
                        href={project.links.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] px-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-2 transition-colors"
                      >
                        <GitBranch size={15} strokeWidth={1.5} aria-hidden="true" />
                        <span>GitHub</span>
                        <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    )}

                    {project.links.dagshubUrl && (
                      <a
                        href={project.links.dagshubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] px-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-2 transition-colors"
                      >
                        <Database size={15} strokeWidth={1.5} aria-hidden="true" />
                        <span>DagsHub</span>
                        <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    )}

                    {project.links.liveUrl && (
                      <a
                        href={project.links.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] px-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-2 transition-colors"
                      >
                        <ExternalLink size={15} strokeWidth={1.5} aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => onInspectDossier(project.id)}
                      className="min-h-[44px] px-4 rounded-xl bg-[var(--text-primary)] text-[var(--bg-canvas)] hover:opacity-90 text-xs font-semibold inline-flex items-center gap-2 transition-opacity cursor-pointer"
                    >
                      <FileCode2 size={15} strokeWidth={1.5} aria-hidden="true" />
                      <span>Inspect Dossier</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
