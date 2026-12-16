import { useRef } from 'react';
import {
  ArrowUpRight,
  Database,
  FileCode2,
  GitBranch,
  Layers,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { PROJECTS } from '../data/portfolio';
import type { ProjectDossier, SemanticTone, SystemId } from '../types/portfolio';

interface PipelinesSectionProps {
  onOpenDossier: (id: SystemId) => void;
  onOpenVideo: (id: SystemId) => void;
}

const TONE_VALUE_CLASS: Record<SemanticTone, string> = {
  emerald: 'text-[var(--accent-live)]',
  amber: 'text-[var(--accent-hitl)]',
  cobalt: 'text-[var(--accent-active)]',
  neutral: 'text-[var(--text-primary)]',
};

function PipelineCard({
  project,
  index,
  isPairedMicroservice = false,
  onOpenDossier,
  onOpenVideo,
}: {
  project: ProjectDossier;
  index: number;
  isPairedMicroservice?: boolean;
  onOpenDossier: (id: SystemId) => void;
  onOpenVideo: (id: SystemId) => void;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article // slop-ignore
      // slop-ignore
      layoutId={
        isPairedMicroservice || shouldReduceMotion
          ? undefined
          : `dossier-card-${project.id}`
      } // slop-ignore
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }
      }
      className={`rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 flex flex-col justify-between gap-6 ${
        isPairedMicroservice ? 'lg:col-span-2' : ''
      }`}
    >
      <div className="space-y-5">
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-telemetry text-xs px-2.5 py-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-recessed)] text-[var(--text-primary)]">
              {project.indexLabel}
            </span>
            {isPairedMicroservice ? (
              <span
                className="font-mono-telemetry text-[11px] px-2.5 py-1 rounded-lg border text-[var(--accent-active)] inline-flex items-center gap-1.5"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--accent-active) 10%, transparent)',
                  borderColor: 'color-mix(in srgb, var(--accent-active) 30%, transparent)',
                }}
              >
                <Layers size={12} strokeWidth={1.5} aria-hidden="true" />
                <span>PAIRED DOWNSTREAM API · 02A -&gt; 02B</span>
              </span>
            ) : (
              <span className="font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                MLOPS PIPELINE
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {project.statusTags.map((tag) => (
              <span
                key={tag}
                className="font-mono-telemetry text-[11px] px-2 py-0.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-recessed)] text-[var(--text-secondary)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Title & Architecture Summary */}
        <div className={isPairedMicroservice ? 'grid grid-cols-1 lg:grid-cols-12 gap-5 items-start' : 'space-y-3'}>
          <div className={isPairedMicroservice ? 'lg:col-span-6 space-y-2' : 'space-y-2'}>
            <motion.h3 // slop-ignore
              // slop-ignore
              layoutId={
                isPairedMicroservice || shouldReduceMotion
                  ? undefined
                  : `dossier-title-${project.id}`
              } // slop-ignore
              className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)]"
            >
              {project.title}
            </motion.h3>
            <p className="text-sm font-medium text-[var(--text-secondary)]">
              {project.tagline}
            </p>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed pt-1">
              {project.overview.architectureSummary}
            </p>
            {isPairedMicroservice && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onOpenDossier('credit-due-diligence')}
                  className="min-h-[44px] px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-recessed)] hover:border-[var(--border-strong)] font-mono-telemetry text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Upstream Caller: 02A Corporate Credit Due Diligence Agent</span>
                  <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {/* Verified Telemetry Grid */}
          <div
            className={
              isPairedMicroservice
                ? 'lg:col-span-6 grid grid-cols-2 gap-3'
                : 'grid grid-cols-2 gap-3'
            }
          >
            {project.headlineMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] px-3.5 py-3"
              >
                <p className="font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  {metric.label}
                </p>
                <p
                  className={`mt-1 font-mono-telemetry text-lg sm:text-xl font-semibold tabular-nums slashed-zero ${
                    TONE_VALUE_CLASS[metric.tone ?? 'neutral']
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
        </div>

        {/* Highlights & Stack Tags */}
        <div className="space-y-3 pt-1 border-t border-[var(--border-hairline)]">
          <ul className="space-y-1.5 pt-2">
            {project.overview.keyHighlights.slice(0, 2).map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
              >
                <ShieldCheck
                  size={15}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 text-[var(--accent-live)]"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.deepEngineering.stackTags.map((tag) => (
              <span
                key={tag}
                className="font-mono-telemetry text-[11px] px-2.5 py-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-recessed)] text-[var(--text-secondary)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {project.links.youtubeId && (
            <button
              type="button"
              onClick={() => onOpenVideo(project.id)}
              className="min-h-[44px] px-4 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-recessed)] hover:bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Play
                size={14}
                strokeWidth={1.5}
                className="text-[var(--accent-active)]"
                aria-hidden="true"
              />
              <span>Watch Walkthrough</span>
            </button>
          )}

          {project.links.dagshubUrl && (
            <a
              href={project.links.dagshubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors"
            >
              <Database size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>DagsHub</span>
              <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
            </a>
          )}

          {project.links.repoUrl && (
            <a
              href={project.links.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors"
            >
              <GitBranch size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => onOpenDossier(project.id)}
          className="min-h-[44px] px-4 rounded-xl bg-[var(--text-primary)] text-[var(--bg-canvas)] hover:opacity-90 text-xs font-semibold inline-flex items-center gap-2 transition-opacity cursor-pointer"
        >
          <FileCode2 size={14} strokeWidth={1.5} aria-hidden="true" />
          <span>Inspect Dossier</span>
        </button>
      </div>
    </motion.article>
  );
}

export function PipelinesSection({
  onOpenDossier,
  onOpenVideo,
}: PipelinesSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.92', 'start 0.45'],
  });
  const clipPathMask = useTransform(
    scrollYProgress,
    [0, 1],
    ['inset(5% 0% 0% 0%)', 'inset(0% 0% 0% 0%)']
  );

  const paysim = PROJECTS.find((p) => p.id === 'paysim-fraud');
  const finbert = PROJECTS.find((p) => p.id === 'finbert-classifier');
  const creditRiskApi = PROJECTS.find((p) => p.id === 'credit-risk-api');

  const corePipelines = [paysim, finbert].filter(
    (p): p is ProjectDossier => Boolean(p)
  );

  return (
    <section
      id="pipelines"
      ref={sectionRef}
      className="border-t border-[var(--border-hairline)] py-20 sm:py-24 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div className="space-y-2 max-w-3xl">
          <p className="font-mono-telemetry text-xs uppercase tracking-wider text-[var(--text-muted)]">
            03 · CORE MLOPS PIPELINES &amp; RISK MICROSERVICE
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
            Production ETL, Drift Guardrails &amp; Calibrated Inference
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Reproducible DVC + MLflow pipelines and decoupled Docker inference microservices backed by verified test suites and architecture walkthroughs.
          </p>
        </div>

        <div className="font-mono-telemetry text-xs text-[var(--text-muted)] shrink-0">
          44 VERIFIED PIPELINE TESTS · DAGSHUB TRACKED
        </div>
      </div>

      <motion.div
        style={shouldReduceMotion ? undefined : { clipPath: clipPathMask }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {corePipelines.map((project, idx) => (
          <PipelineCard
            key={project.id}
            project={project}
            index={idx}
            onOpenDossier={onOpenDossier}
            onOpenVideo={onOpenVideo}
          />
        ))}

        {creditRiskApi && (
          <PipelineCard
            project={creditRiskApi}
            index={2}
            isPairedMicroservice
            onOpenDossier={onOpenDossier}
            onOpenVideo={onOpenVideo}
          />
        )}
      </motion.div>
    </section>
  );
}
