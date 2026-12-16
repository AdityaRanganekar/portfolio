import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  GitBranch,
  GitMerge,
  GitPullRequest,
  ShieldCheck,
} from 'lucide-react';
import { OPEN_SOURCE_LEDGER } from '../data/portfolio';
import type { OssContributionId, SemanticTone } from '../types/portfolio';

interface OpenSourceLedgerProps {
  focusedContributionId?: OssContributionId | null;
}

const DIFF_STAT_PILLS: Record<OssContributionId, string[]> = {
  'vacanza-holidays': [
    '+211/-24',
    '4 JSON snapshots',
    '100.00% branch cov',
    '42 NL / 8,699 suite tests',
  ],
  'openvino-genai': [
    'positive_integer >= 1',
    'whowhatbench',
    'model-checker',
    'Sparse-checkout CI',
  ],
};

const BRANCH_TAG_MAP: Record<OssContributionId, string> = {
  'vacanza-holidays': 'feat/nl-unofficial-holidays',
  'openvino-genai': 'fix/num-samples-positive-int',
};

const REVIEW_NOTES_MAP: Record<OssContributionId, string[]> = {
  'vacanza-holidays': [
    'Maintainer Review Round 1 -> Round 2: aligned historical NL UNOFFICIAL rule boundaries (1966–2050) and regenerated canonical GNU gettext .po entries across en_US, fy, nl, th, and uk.',
    'CI Gate: 100.00% statement and branch coverage verified across all 42 Netherlands test cases within the full 8,699-test matrix.',
  ],
  'openvino-genai': [
    'Boundary Validation: replaced permissive integer parsing with strict positive_integer >= 1 enforcement for --num-samples in both whowhatbench and model-checker.',
    'CI Isolation: structured standalone unit tests without cross-directory imports so Intel sparse-checkout CI runners discover and execute tests cleanly.',
  ],
};

const TONE_VALUE_CLASS: Record<SemanticTone, string> = {
  emerald: 'text-[var(--accent-live)]',
  amber: 'text-[var(--accent-hitl)]',
  cobalt: 'text-[var(--accent-active)]',
  neutral: 'text-[var(--text-primary)]',
};

export function OpenSourceLedger({ focusedContributionId }: OpenSourceLedgerProps) {
  const [expandedIds, setExpandedIds] = useState<Record<OssContributionId, boolean>>({
    'vacanza-holidays': true,
    'openvino-genai': false,
  });

  useEffect(() => {
    if (!focusedContributionId) return;
    setExpandedIds((prev) => ({
      ...prev,
      [focusedContributionId]: true,
    }));
  }, [focusedContributionId]);

  const toggleRow = (id: OssContributionId) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="open-source"
      className="border-t border-[var(--border-hairline)] py-20 sm:py-24 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div className="space-y-2 max-w-3xl">
          <p className="font-mono-telemetry text-xs uppercase tracking-wider text-[var(--text-muted)]">
            04 · UPSTREAM OPEN SOURCE LEDGER
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
            Maintainer-Reviewed Upstream Contributions
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Merged pull requests with strict CLI boundary validation, localization coverage, and CI-verified test matrices.
          </p>
        </div>

        <div className="font-mono-telemetry text-xs text-[var(--accent-live)] inline-flex items-center gap-2 shrink-0">
          <GitMerge size={14} strokeWidth={1.5} aria-hidden="true" />
          <span>{OPEN_SOURCE_LEDGER.length} UPSTREAM PRS MERGED</span>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] divide-y divide-[var(--border-hairline)] overflow-hidden">
        {OPEN_SOURCE_LEDGER.map((item) => {
          const isExpanded = Boolean(expandedIds[item.id]);
          const isFocused = focusedContributionId === item.id;
          const diffPills = DIFF_STAT_PILLS[item.id];
          const branchTag = BRANCH_TAG_MAP[item.id];
          const reviewNotes = REVIEW_NOTES_MAP[item.id];

          return (
            <article
              key={item.id}
              id={`oss-${item.id}`}
              className={`p-5 sm:p-6 transition-colors ${
                isFocused ? 'bg-[var(--bg-recessed)]' : 'bg-transparent'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                <div className="space-y-3 min-w-0 flex-1">
                  {/* Ledger Branch / PR / Merged Badge Row */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="font-mono-telemetry text-[11px] font-medium px-2.5 py-1 rounded-lg border text-[var(--accent-live)] inline-flex items-center gap-1.5"
                      style={{
                        backgroundColor: 'color-mix(in srgb, var(--accent-live) 10%, transparent)',
                        borderColor: 'color-mix(in srgb, var(--accent-live) 30%, transparent)',
                      }}
                    >
                      <GitMerge size={12} strokeWidth={1.5} aria-hidden="true" />
                      <span>{item.status}</span>
                    </span>

                    <span className="font-mono-telemetry text-xs px-2.5 py-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-recessed)] text-[var(--text-primary)] inline-flex items-center gap-1.5">
                      <GitPullRequest size={12} strokeWidth={1.5} aria-hidden="true" />
                      <span>
                        {item.repo} {item.prNumber}
                      </span>
                    </span>

                    <span className="font-mono-telemetry text-[11px] px-2.5 py-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-recessed)] text-[var(--text-secondary)] inline-flex items-center gap-1.5">
                      <GitBranch size={12} strokeWidth={1.5} aria-hidden="true" />
                      <span>{branchTag}</span>
                    </span>

                    <span className="font-mono-telemetry text-[11px] text-[var(--text-muted)]">
                      {item.organization}
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <div className="space-y-1.5">
                    <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed max-w-4xl">
                      {item.summary}
                    </p>
                  </div>

                  {/* Diff-Stat Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {diffPills.map((pill) => (
                      <span
                        key={pill}
                        className="font-mono-telemetry text-[11px] tabular-nums slashed-zero px-2.5 py-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-recessed)] text-[var(--text-primary)]"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Action Column */}
                <div className="flex flex-wrap lg:flex-col items-stretch sm:items-center lg:items-end gap-2 shrink-0">
                  <a
                    href={item.prUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-4 rounded-xl bg-[var(--text-primary)] text-[var(--bg-canvas)] hover:opacity-90 text-xs font-semibold inline-flex items-center justify-center gap-2 transition-opacity whitespace-nowrap"
                  >
                    <GitPullRequest size={14} strokeWidth={1.5} aria-hidden="true" />
                    <span>View {item.prLabel}</span>
                    <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={`oss-details-${item.id}`}
                    onClick={() => toggleRow(item.id)}
                    className="min-h-[44px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{isExpanded ? 'Hide Review Details' : 'Review & Test Ledger'}</span>
                    <ChevronDown
                      size={14}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Pure CSS Grid Accordion Drawer (0fr -> 1fr) */}
              <div
                id={`oss-details-${item.id}`}
                className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                  isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="mt-5 pt-5 border-t border-[var(--border-hairline)] grid grid-cols-1 lg:grid-cols-12 gap-5">
                    {/* Verification Metrics */}
                    <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
                      {item.verificationMetrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] px-3.5 py-2.5 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                              {metric.label}
                            </p>
                            {metric.detail && (
                              <p className="text-[11px] text-[var(--text-secondary)] truncate">
                                {metric.detail}
                              </p>
                            )}
                          </div>
                          <span
                            className={`font-mono-telemetry text-sm sm:text-base font-semibold tabular-nums slashed-zero shrink-0 ${
                              TONE_VALUE_CLASS[metric.tone ?? 'neutral']
                            }`}
                          >
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Engineering & Review Notes */}
                    <div className="lg:col-span-7 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                          Technical Review &amp; Engineering Ledger
                        </h4>
                        <a
                          href={item.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] px-2 font-mono-telemetry text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 transition-colors"
                        >
                          <span>{item.repo}</span>
                          <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                        </a>
                      </div>

                      <ul className="space-y-2">
                        {item.highlights.map((highlight) => (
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
                        {reviewNotes.map((note) => (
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
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
