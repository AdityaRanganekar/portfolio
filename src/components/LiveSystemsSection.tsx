import { useRef } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  FileText,
  GitFork,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { PROJECTS } from '../data/portfolio';
import type { HitlScenarioMode, ProjectDossier, SystemId } from '../types/portfolio';
import { GitHubIcon } from './BrandIcons';
import { CareerTwinDag } from './CareerTwinDag';
import { CreditBridgeDiagram } from './CreditBridgeDiagram';

interface LiveSystemsSectionProps {
  hitlMode: HitlScenarioMode;
  onHitlModeChange: (mode: HitlScenarioMode) => void;
  onOpenDossier: (systemId: SystemId) => void;
  onOpenVideo: (systemId: SystemId) => void;
}

const MORPH_SPRING = {
  type: 'spring',
  stiffness: 320,
  damping: 32,
  mass: 0.9,
} as const;

function LiveBeacon({ reducedMotion }: { reducedMotion: boolean | null }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-recessed)] font-mono-telemetry text-[11px] font-semibold text-[var(--accent-live)]">
      <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
        {!reducedMotion && (
          <motion.span
            className="absolute inline-flex h-full w-full rounded-full bg-[var(--accent-live)]"
            animate={{ scale: [1, 2], opacity: [0.65, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--accent-live)]" />
      </span>
      <span>LIVE</span>
    </span>
  );
}

function MetricGrid({ project }: { project: ProjectDossier }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[var(--border-hairline)] border border-[var(--border-hairline)] rounded-xl overflow-hidden">
      {project.headlineMetrics.map((metric) => {
        const toneColor =
          metric.tone === 'emerald'
            ? 'text-[var(--accent-live)]'
            : metric.tone === 'amber'
              ? 'text-[var(--accent-hitl)]'
              : metric.tone === 'cobalt'
                ? 'text-[var(--accent-active)]'
                : 'text-[var(--text-primary)]';

        return (
          <div key={metric.label} className="bg-[var(--bg-recessed)] px-3 py-2.5 flex flex-col gap-0.5">
            <span className="font-mono-telemetry text-[10.5px] text-[var(--text-muted)]">
              {metric.label}
            </span>
            <span className={`font-mono-telemetry text-base font-semibold tracking-[-0.02em] ${toneColor}`}>
              {metric.value}
            </span>
            {metric.detail && (
              <span className="font-mono-telemetry text-[10px] text-[var(--text-secondary)]">
                {metric.detail}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function LiveSystemsSection({
  hitlMode,
  onHitlModeChange,
  onOpenDossier,
  onOpenVideo,
}: LiveSystemsSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const plate1Ref = useRef<HTMLDivElement | null>(null);
  const plate2Ref = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: plate1Progress } = useScroll({
    target: plate1Ref,
    offset: ['start end', 'start 0.7'],
  });
  const { scrollYProgress: plate2Progress } = useScroll({
    target: plate2Ref,
    offset: ['start end', 'start 0.7'],
  });

  const plate1Clip = useTransform(
    plate1Progress,
    [0, 1],
    ['inset(10% 0% 10% 0% round 24px)', 'inset(0% 0% 0% 0% round 24px)']
  );
  const plate2Clip = useTransform(
    plate2Progress,
    [0, 1],
    ['inset(10% 0% 10% 0% round 24px)', 'inset(0% 0% 0% 0% round 24px)']
  );

  const careerTwin = PROJECTS.find((p) => p.id === 'career-twin');
  const creditAgent = PROJECTS.find((p) => p.id === 'credit-due-diligence');
  const creditApi = PROJECTS.find((p) => p.id === 'credit-risk-api');

  if (!careerTwin || !creditAgent || !creditApi) return null;

  return (
    <section
      id="systems"
      className="border-t border-[var(--border-hairline)] py-20 md:py-28 lg:py-32 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-14"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div className="space-y-2 max-w-3xl">
          <span className="font-mono-telemetry text-xs uppercase tracking-wider text-[var(--text-muted)] block">
            01 · Featured Work
          </span>
          <h2 className="text-[clamp(1.875rem,3.5vw,3rem)] font-semibold tracking-[-0.035em] leading-[1.05] text-[var(--text-primary)]">
            Live Agent Systems
          </h2>
          <p className="editorial-prose text-sm sm:text-base text-[var(--text-secondary)]">
            Deployed multi-agent apps you can try live or simulate below.
          </p>
        </div>
      </motion.div>

      {/* Flagship System 1: Agentic Career Twin */}
      <motion.div
        ref={plate1Ref}
        style={shouldReduceMotion ? undefined : { clipPath: plate1Clip }}
        className="surface-card rounded-3xl p-6 md:p-8 space-y-7"
      >
        {/* slop-ignore: authorized shared-element dossier morph per DESIGN.md */}
        <motion.article
          layoutId={shouldReduceMotion ? undefined : `dossier-card-${careerTwin.id}`}
          transition={shouldReduceMotion ? { duration: 0.12 } : MORPH_SPRING}
          className="space-y-5"
        >
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono-telemetry text-xs text-[var(--text-muted)]">
                  SYSTEM {careerTwin.indexLabel}
                </span>
                <LiveBeacon reducedMotion={shouldReduceMotion} />
                <span className="font-mono-telemetry text-[11px] px-2.5 py-0.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-recessed)] text-[var(--accent-live)] inline-flex items-center gap-1.5">
                  <ShieldCheck size={12} strokeWidth={1.75} aria-hidden="true" />
                  <span>{careerTwin.testSummary.count}</span>
                </span>
              </div>

              {/* slop-ignore: authorized shared-element dossier title morph per DESIGN.md */}
              <motion.h3
                layoutId={shouldReduceMotion ? undefined : `dossier-title-${careerTwin.id}`}
                transition={shouldReduceMotion ? { duration: 0.12 } : MORPH_SPRING}
                className="text-2xl sm:text-[28px] font-semibold tracking-[-0.025em] leading-[1.15] text-[var(--text-primary)]"
              >
                {careerTwin.title}
              </motion.h3>

              <p className="editorial-prose text-[15px] text-[var(--text-secondary)]">
                {careerTwin.overview.architectureSummary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onOpenDossier(careerTwin.id)}
                className="min-h-[44px] px-4 rounded-xl bg-[var(--text-primary)] text-[var(--bg-canvas)] text-xs sm:text-[13px] font-semibold inline-flex items-center gap-2 cursor-pointer hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <FileText size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>Inspect Dossier</span>
              </button>

              {careerTwin.links.liveUrl && (
                <a
                  href={careerTwin.links.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-recessed)] hover:bg-[var(--bg-surface-hover)] text-xs sm:text-[13px] font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <span>Live App</span>
                  <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}

              {careerTwin.links.repoUrl && (
                <a
                  href={careerTwin.links.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] hover:border-[var(--border-strong)] text-xs sm:text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <GitHubIcon size={13} />
                  <span>GitHub</span>
                  <ExternalLink size={13} strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <MetricGrid project={careerTwin} />
        </motion.article>

        <CareerTwinDag />
      </motion.div>

      {/* Flagship System 2: Paired Microservice Architecture */}
      <motion.div
        ref={plate2Ref}
        style={shouldReduceMotion ? undefined : { clipPath: plate2Clip }}
        className="surface-card rounded-3xl p-6 md:p-8 space-y-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
          <div className="flex items-center gap-2.5">
            <GitFork
              size={15}
              strokeWidth={1.75}
              className="text-[var(--accent-active)] shrink-0"
              aria-hidden="true"
            />
            <span className="font-mono-telemetry text-xs uppercase tracking-wider text-[var(--text-secondary)]">
              System 02 · Paired Microservice Architecture
            </span>
          </div>
          <span className="font-mono-telemetry text-[11px] text-[var(--text-muted)]">
            LangGraph SSE Workbench &lt;-&gt; FastAPI Scoring Microservice
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 2A: Corporate Credit Due Diligence Agent */}
          {/* slop-ignore: authorized shared-element dossier morph per DESIGN.md */}
          <motion.article
            layoutId={shouldReduceMotion ? undefined : `dossier-card-${creditAgent.id}`}
            transition={shouldReduceMotion ? { duration: 0.12 } : MORPH_SPRING}
            className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] p-5 sm:p-6 flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-telemetry text-[11px] text-[var(--text-muted)]">
                  {creditAgent.indexLabel}
                </span>
                <LiveBeacon reducedMotion={shouldReduceMotion} />
                <span className="font-mono-telemetry text-[11px] px-2.5 py-0.5 rounded-full border border-[var(--accent-hitl)]/40 bg-[var(--bg-surface)] font-semibold text-[var(--accent-hitl)]">
                  HITL GATE
                </span>
              </div>

              {/* slop-ignore: authorized shared-element dossier title morph per DESIGN.md */}
              <motion.h3
                layoutId={shouldReduceMotion ? undefined : `dossier-title-${creditAgent.id}`}
                transition={shouldReduceMotion ? { duration: 0.12 } : MORPH_SPRING}
                className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] leading-[1.15] text-[var(--text-primary)]"
              >
                {creditAgent.title}
              </motion.h3>

              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {creditAgent.overview.architectureSummary}
              </p>

              <MetricGrid project={creditAgent} />
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => onOpenDossier(creditAgent.id)}
                className="min-h-[44px] px-4 rounded-xl bg-[var(--text-primary)] text-[var(--bg-canvas)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <FileText size={13} strokeWidth={1.75} aria-hidden="true" />
                <span>Inspect Dossier</span>
              </button>

              {creditAgent.links.liveUrl && (
                <a
                  href={creditAgent.links.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-3.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-hover)] text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <span>Live App</span>
                  <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}

              {creditAgent.links.youtubeId && (
                <button
                  type="button"
                  onClick={() => onOpenVideo(creditAgent.id)}
                  className="min-h-[44px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-active)] text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                >
                  <Play size={13} strokeWidth={1.75} className="text-[var(--accent-active)]" aria-hidden="true" />
                  <span>Watch Walkthrough</span>
                </button>
              )}

              {creditAgent.links.repoUrl && (
                <a
                  href={creditAgent.links.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <GitHubIcon size={13} />
                  <span>GitHub</span>
                  <ExternalLink size={12} strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
            </div>
          </motion.article>

          {/* Card 2B: Credit Risk Scoring API */}
          {/* slop-ignore: authorized shared-element dossier morph per DESIGN.md */}
          <motion.article
            layoutId={shouldReduceMotion ? undefined : `dossier-card-${creditApi.id}`}
            transition={shouldReduceMotion ? { duration: 0.12 } : MORPH_SPRING}
            className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] p-5 sm:p-6 flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-telemetry text-[11px] text-[var(--text-muted)]">
                  {creditApi.indexLabel}
                </span>
                <span className="font-mono-telemetry text-[11px] px-2.5 py-0.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--accent-active)] font-semibold">
                  PAIRED API · POST /predict_json
                </span>
                <span className="font-mono-telemetry text-[11px] text-[var(--accent-live)]">
                  {creditApi.testSummary.count}
                </span>
              </div>

              {/* slop-ignore: authorized shared-element dossier title morph per DESIGN.md */}
              <motion.h3
                layoutId={shouldReduceMotion ? undefined : `dossier-title-${creditApi.id}`}
                transition={shouldReduceMotion ? { duration: 0.12 } : MORPH_SPRING}
                className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] leading-[1.15] text-[var(--text-primary)]"
              >
                {creditApi.title}
              </motion.h3>

              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {creditApi.overview.architectureSummary}
              </p>

              <MetricGrid project={creditApi} />
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => onOpenDossier(creditApi.id)}
                className="min-h-[44px] px-4 rounded-xl bg-[var(--text-primary)] text-[var(--bg-canvas)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <FileText size={13} strokeWidth={1.75} aria-hidden="true" />
                <span>Inspect Dossier</span>
              </button>

              {creditApi.links.youtubeId && (
                <button
                  type="button"
                  onClick={() => onOpenVideo(creditApi.id)}
                  className="min-h-[44px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-active)] text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                >
                  <Play size={13} strokeWidth={1.75} className="text-[var(--accent-active)]" aria-hidden="true" />
                  <span>Watch Walkthrough</span>
                </button>
              )}

              {creditApi.links.repoUrl && (
                <a
                  href={creditApi.links.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <GitHubIcon size={13} />
                  <span>GitHub</span>
                  <ExternalLink size={12} strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}

              {creditApi.links.dagshubUrl && (
                <a
                  href={creditApi.links.dagshubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <span>DagsHub</span>
                  <ExternalLink size={12} strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
            </div>
          </motion.article>
        </div>

        <CreditBridgeDiagram mode={hitlMode} onModeChange={onHitlModeChange} />
      </motion.div>
    </section>
  );
}
