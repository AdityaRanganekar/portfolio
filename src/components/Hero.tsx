import { ArrowDown, Download, Terminal } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_TELEMETRY_STRIP, OWNER_PROFILE } from '../data/portfolio';

interface HeroProps {
  onOpenTwin: () => void;
}

const HEADLINE_LINES = [
  'Deterministic AI systems',
  'engineered for production',
  'verification.',
] as const;

const MASK_EASE = [0.16, 1, 0.3, 1] as const;

export function Hero({ onOpenTwin }: HeroProps) {
  return (
    <section
      id="top"
      className="min-h-[82svh] flex flex-col justify-between pt-12 pb-14 md:pt-20 md:pb-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 gap-12"
    >
      <div className="flex flex-col items-start gap-7 md:gap-8 min-w-0">
        <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] max-w-full min-w-0">
          <span
            className="w-2 h-2 rounded-full bg-[var(--accent-live)] shrink-0"
            aria-hidden="true"
          />
          <span className="font-mono-telemetry text-xs text-[var(--text-secondary)] min-w-0">
            {OWNER_PROFILE.role} · {OWNER_PROFILE.location}
          </span>
        </div>

        <h1 className="font-display-tight font-bold text-[clamp(2.75rem,6.5vw,5.75rem)] tracking-[-0.04em] leading-[0.96] text-[var(--text-primary)] max-w-5xl">
          {HEADLINE_LINES.map((line, index) => (
            <span key={line} className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.68,
                  delay: index * 0.065,
                  ease: MASK_EASE,
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.56, delay: 0.24, ease: MASK_EASE }}
          className="editorial-prose text-base sm:text-lg text-[var(--text-secondary)] max-w-[60ch]"
        >
          {OWNER_PROFILE.name} builds calibrated multi-agent LangGraph architectures,
          human-in-the-loop credit risk services, and reproducible MLOps pipelines
          backed by automated evals and upstream open-source PRs.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.56, delay: 0.32, ease: MASK_EASE }}
          className="flex flex-wrap items-center gap-3 pt-1"
        >
          <button
            type="button"
            onClick={onOpenTwin}
            className="min-h-[44px] px-5 rounded-full bg-[var(--text-primary)] text-[var(--bg-canvas)] text-sm font-semibold inline-flex items-center gap-2.5 transition-opacity hover:opacity-90 active:scale-[0.985] cursor-pointer whitespace-nowrap"
          >
            <Terminal size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>Ask my Twin</span>
            <kbd className="font-mono-telemetry text-[11px] opacity-75 px-1.5 py-0.5 rounded bg-black/15 dark:bg-white/15">
              ⌘K
            </kbd>
          </button>

          <a
            href="#systems"
            className="min-h-[44px] px-5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-hover)] text-[var(--text-primary)] text-sm font-medium inline-flex items-center gap-2 transition-colors active:scale-[0.985] whitespace-nowrap"
          >
            <span>Explore Architecture</span>
            <ArrowDown size={15} strokeWidth={1.75} aria-hidden="true" />
          </a>

          <a
            href={OWNER_PROFILE.cvPath}
            download
            className="min-h-[44px] px-4 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-recessed)] hover:border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap"
          >
            <Download size={15} strokeWidth={1.5} aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.38, ease: MASK_EASE }}
        aria-label="Verified system benchmarks"
        className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--border-hairline)] border border-[var(--border-hairline)] rounded-2xl overflow-hidden shadow-[var(--highlight-top)]"
      >
        {HERO_TELEMETRY_STRIP.map((metric) => {
          const valueColor =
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
              className="bg-[var(--bg-surface)] p-4 sm:p-6 flex flex-col justify-between gap-2"
            >
              <span className="text-xs font-medium text-[var(--text-muted)]">
                {metric.label}
              </span>
              <span
                className={`font-mono-telemetry text-xl sm:text-2xl font-semibold tracking-[-0.02em] ${valueColor}`}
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
      </motion.div>
    </section>
  );
}
