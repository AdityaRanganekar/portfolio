import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  Database,
  FileCode2,
  GitBranch,
  Layers,
  Play,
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
  const [thumbQuality, setThumbQuality] = useState<'maxresdefault' | 'hqdefault'>(
    'maxresdefault'
  );
  const [thumbFailed, setThumbFailed] = useState(false);

  const youtubeId = project.links.youtubeId;
  const primaryMetrics = project.headlineMetrics.slice(0, 2);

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
      className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between gap-5"
    >
      <div className="space-y-4">
        {/* 16:9 YouTube Thumbnail Cover */}
        {youtubeId && (
          <button
            type="button"
            onClick={() => onOpenVideo(project.id)}
            aria-label={`Watch ${project.title} walkthrough video`}
            className="group relative block w-full aspect-video overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] cursor-pointer text-left"
          >
            {!thumbFailed ? (
              <img
                src={`https://i.ytimg.com/vi/${youtubeId}/${thumbQuality}.jpg`}
                alt={`${project.title} video walkthrough cover`}
                loading="lazy"
                onError={() => {
                  if (thumbQuality === 'maxresdefault') {
                    setThumbQuality('hqdefault');
                  } else {
                    setThumbFailed(true);
                  }
                }}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            ) : (
              <div className="h-full w-full flex items-center justify-center font-mono-telemetry text-xs text-[var(--text-muted)]">
                VIDEO WALKTHROUGH · {project.indexLabel}
              </div>
            )}

            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />

            <span className="absolute bottom-3 left-3 min-h-[44px] sm:min-h-[36px] px-3.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-2 shadow-md">
              <Play
                size={13}
                strokeWidth={1.5}
                className="text-[var(--accent-active)]"
                aria-hidden="true"
              />
              <span>Watch Walkthrough</span>
            </span>
          </button>
        )}

        {/* Header & Single Summary Sentence */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-telemetry text-[11px] px-2.5 py-0.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-recessed)] text-[var(--text-primary)]">
              {project.indexLabel}
            </span>

            {isPairedMicroservice ? (
              <span
                className="font-mono-telemetry text-[11px] px-2.5 py-0.5 rounded-md border text-[var(--accent-active)] inline-flex items-center gap-1.5"
                style={{
                  backgroundColor:
                    'color-mix(in srgb, var(--accent-active) 10%, transparent)',
                  borderColor:
                    'color-mix(in srgb, var(--accent-active) 30%, transparent)',
                }}
              >
                <Layers size={11} strokeWidth={1.5} aria-hidden="true" />
                <span>PAIRED API · 02A -&gt; 02B</span>
              </span>
            ) : (
              <span className="font-mono-telemetry text-[11px] text-[var(--text-muted)]">
                {project.testSummary.count}
              </span>
            )}
          </div>

          <motion.h3 // slop-ignore
            // slop-ignore
            layoutId={
              isPairedMicroservice || shouldReduceMotion
                ? undefined
                : `dossier-title-${project.id}`
            } // slop-ignore
            className="text-lg sm:text-xl font-semibold tracking-[-0.025em] text-[var(--text-primary)]"
          >
            {project.title}
          </motion.h3>

          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            {project.tagline}
          </p>
        </div>

        {/* 2 Key JetBrains Mono Metrics */}
        <div className="grid grid-cols-2 gap-3">
          {primaryMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] px-3.5 py-3"
            >
              <p className="font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                {metric.label}
              </p>
              <p
                className={`mt-1 font-mono-telemetry text-lg font-semibold tabular-nums slashed-zero ${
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

      {/* Action Bar */}
      <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {youtubeId && (
            <button
              type="button"
              onClick={() => onOpenVideo(project.id)}
              className="min-h-[44px] px-3.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-recessed)] hover:bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Play
                size={13}
                strokeWidth={1.5}
                className="text-[var(--accent-active)]"
                aria-hidden="true"
              />
              <span>Watch Walkthrough</span>
            </button>
          )}

          {project.links.repoUrl && (
            <a
              href={project.links.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors"
            >
              <GitBranch size={13} strokeWidth={1.5} aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
            </a>
          )}

          {project.links.dagshubUrl && (
            <a
              href={project.links.dagshubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors"
            >
              <Database size={13} strokeWidth={1.5} aria-hidden="true" />
              <span>DagsHub</span>
              <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => onOpenDossier(project.id)}
          className="min-h-[44px] px-4 rounded-xl bg-[var(--text-primary)] text-[var(--bg-canvas)] hover:opacity-90 text-xs font-semibold inline-flex items-center gap-1.5 transition-opacity cursor-pointer"
        >
          <FileCode2 size={13} strokeWidth={1.5} aria-hidden="true" />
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

  const pipelineCards = [paysim, finbert, creditRiskApi].filter(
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
            Reproducible DVC + MLflow pipelines and decoupled inference microservices—watch each architecture walkthrough or open the full engineering dossier.
          </p>
        </div>

        <div className="font-mono-telemetry text-xs text-[var(--text-muted)] shrink-0">
          44 VERIFIED PIPELINE TESTS · DAGSHUB TRACKED
        </div>
      </div>

      <motion.div
        style={shouldReduceMotion ? undefined : { clipPath: clipPathMask }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {pipelineCards.map((project, idx) => (
          <PipelineCard
            key={project.id}
            project={project}
            index={idx}
            isPairedMicroservice={project.id === 'credit-risk-api'}
            onOpenDossier={onOpenDossier}
            onOpenVideo={onOpenVideo}
          />
        ))}
      </motion.div>
    </section>
  );
}
