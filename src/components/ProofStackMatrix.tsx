import { useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  FileCode2,
  GitMerge,
  Layers,
  RotateCcw,
} from 'lucide-react';
import {
  OPEN_SOURCE_LEDGER,
  PROJECTS,
  PROOF_STACK_CATEGORIES,
} from '../data/portfolio';
import type {
  OssContributionId,
  ProofTargetId,
  SystemId,
  TechSkillItem,
} from '../types/portfolio';

interface ProofStackMatrixProps {
  onOpenDossier: (id: SystemId) => void;
  onFocusOss?: (id: OssContributionId) => void;
}

interface ResolvedProofTarget {
  id: ProofTargetId;
  kind: 'system' | 'oss';
  code: string;
  label: string;
}

function isOssId(id: ProofTargetId): id is OssContributionId {
  return id === 'vacanza-holidays' || id === 'openvino-genai';
}

export function ProofStackMatrix({
  onOpenDossier,
  onFocusOss,
}: ProofStackMatrixProps) {
  const [selectedSkillName, setSelectedSkillName] = useState<string | null>(
    PROOF_STACK_CATEGORIES[0]?.skills[0]?.name ?? null
  );

  const allSkills = useMemo(
    () => PROOF_STACK_CATEGORIES.flatMap((category) => category.skills),
    []
  );

  const activeSkill: TechSkillItem | null = useMemo(() => {
    if (!selectedSkillName) return null;
    return allSkills.find((s) => s.name === selectedSkillName) ?? null;
  }, [allSkills, selectedSkillName]);

  const allProofTargets: ResolvedProofTarget[] = useMemo(() => {
    const projectTargets: ResolvedProofTarget[] = PROJECTS.map((p) => ({
      id: p.id,
      kind: 'system',
      code: p.indexLabel,
      label: p.title,
    }));
    const ossTargets: ResolvedProofTarget[] = OPEN_SOURCE_LEDGER.map((o) => ({
      id: o.id,
      kind: 'oss',
      code: o.prNumber,
      label: o.repo,
    }));
    return [...projectTargets, ...ossTargets];
  }, []);

  const linkedTargetSet = useMemo(() => {
    return new Set<ProofTargetId>(activeSkill?.provingIds ?? []);
  }, [activeSkill]);

  const handleOpenProofTarget = (target: ResolvedProofTarget) => {
    if (target.kind === 'oss' && isOssId(target.id)) {
      onFocusOss?.(target.id);
      const el =
        document.getElementById(`oss-${target.id}`) ||
        document.getElementById('open-source');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    onOpenDossier(target.id as SystemId);
  };

  return (
    <section
      id="stack"
      className="border-t border-[var(--border-hairline)] py-20 sm:py-24 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div className="space-y-2 max-w-3xl">
          <p className="font-mono-telemetry text-xs uppercase tracking-wider text-[var(--text-muted)]">
            05 · PROOF-LINKED CAPABILITY MATRIX
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
            Every Capability Tied to a Verifiable Artifact
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Zero arbitrary skill meters. Select any capability pill to highlight its proving systems and jump straight into the corresponding dossier or merged PR.
          </p>
        </div>

        {selectedSkillName && (
          <button
            type="button"
            onClick={() => setSelectedSkillName(null)}
            className="min-h-[44px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] font-mono-telemetry text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-2 transition-colors self-start md:self-auto cursor-pointer"
          >
            <RotateCcw size={13} strokeWidth={1.5} aria-hidden="true" />
            <span>Clear Selection</span>
          </button>
        )}
      </div>

      {/* Capability Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {PROOF_STACK_CATEGORIES.map((category) => (
          <div
            key={category.id}
            className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 flex flex-col justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  {category.title}
                </h3>
                <span className="font-mono-telemetry text-[11px] text-[var(--text-muted)]">
                  {category.skills.length} SKILLS
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {category.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {category.skills.map((skill) => {
                const isSelected = selectedSkillName === skill.name;
                const sharesTarget =
                  !isSelected &&
                  activeSkill !== null &&
                  skill.provingIds.some((id) => linkedTargetSet.has(id));

                return (
                  <button
                    key={skill.name}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() =>
                      setSelectedSkillName((prev) =>
                        prev === skill.name ? null : skill.name
                      )
                    }
                    style={
                      isSelected
                        ? {
                            backgroundColor:
                              'color-mix(in srgb, var(--accent-active) 14%, transparent)',
                            borderColor: 'var(--accent-active)',
                          }
                        : sharesTarget
                          ? {
                              borderColor:
                                'color-mix(in srgb, var(--accent-live) 45%, transparent)',
                            }
                          : undefined
                    }
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-left inline-flex items-center gap-2 transition-colors cursor-pointer ${
                      isSelected
                        ? 'text-[var(--text-primary)] font-semibold'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-recessed)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <span className="text-xs sm:text-sm">{skill.name}</span>
                    <span
                      className={`font-mono-telemetry text-[11px] tabular-nums px-1.5 py-0.5 rounded-md ${
                        isSelected
                          ? 'bg-[var(--bg-surface)] text-[var(--accent-active)]'
                          : 'bg-[var(--bg-surface)] text-[var(--text-muted)]'
                      }`}
                    >
                      {skill.provingIds.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Proof Traceability Inspector & Linked Artifact Bar */}
      <div className="mt-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5">
        {activeSkill ? (
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[var(--border-hairline)]">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--accent-active)] inline-flex items-center gap-1.5">
                  <CheckCircle2 size={13} strokeWidth={1.5} aria-hidden="true" />
                  <span>ACTIVE CAPABILITY PROOF</span>
                </span>
                <span className="font-mono-telemetry text-xs font-semibold text-[var(--text-primary)]">
                  {activeSkill.name}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {activeSkill.context}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              {activeSkill.provingIds.map((proofId) => {
                const target = allProofTargets.find((t) => t.id === proofId);
                if (!target) return null;

                return (
                  <button
                    key={target.id}
                    type="button"
                    onClick={() => handleOpenProofTarget(target)}
                    className="min-h-[44px] px-3.5 rounded-xl bg-[var(--text-primary)] text-[var(--bg-canvas)] hover:opacity-90 text-xs font-semibold inline-flex items-center gap-2 transition-opacity cursor-pointer"
                  >
                    {target.kind === 'oss' ? (
                      <GitMerge size={14} strokeWidth={1.5} aria-hidden="true" />
                    ) : (
                      <FileCode2 size={14} strokeWidth={1.5} aria-hidden="true" />
                    )}
                    <span className="font-mono-telemetry text-[11px] opacity-80">
                      {target.code}
                    </span>
                    <span>{target.label}</span>
                    {target.kind === 'oss' ? (
                      <ArrowDownRight size={13} strokeWidth={1.5} aria-hidden="true" />
                    ) : (
                      <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="pb-5 border-b border-[var(--border-hairline)] flex items-center gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]">
            <Layers size={15} strokeWidth={1.5} className="text-[var(--text-muted)] shrink-0" aria-hidden="true" />
            <span>
              Select any capability pill above to filter and trace its linked systems and upstream PRs, or inspect any artifact directly below.
            </span>
          </div>
        )}

        {/* All Verifiable Artifacts Strip */}
        <div className="space-y-2.5">
          <p className="font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Linked Production Artifacts &amp; Merged PRs
          </p>
          <div className="flex flex-wrap gap-2">
            {allProofTargets.map((target) => {
              const isHighlighted = linkedTargetSet.has(target.id);
              const isDimmed = activeSkill !== null && !isHighlighted;

              return (
                <button
                  key={target.id}
                  type="button"
                  onClick={() => handleOpenProofTarget(target)}
                  style={
                    isHighlighted
                      ? {
                          backgroundColor:
                            target.kind === 'oss'
                              ? 'color-mix(in srgb, var(--accent-live) 12%, transparent)'
                              : 'color-mix(in srgb, var(--accent-active) 12%, transparent)',
                          borderColor:
                            target.kind === 'oss'
                              ? 'var(--accent-live)'
                              : 'var(--accent-active)',
                        }
                      : undefined
                  }
                  className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs inline-flex items-center gap-2 transition-colors cursor-pointer ${
                    isHighlighted
                      ? 'text-[var(--text-primary)] font-semibold'
                      : isDimmed
                        ? 'border-[var(--border-hairline)] bg-[var(--bg-recessed)] text-[var(--text-muted)] opacity-55 hover:opacity-100 hover:text-[var(--text-primary)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-recessed)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <span className="font-mono-telemetry text-[11px] text-[var(--text-muted)]">
                    {target.code}
                  </span>
                  <span>{target.label}</span>
                  {target.kind === 'oss' ? (
                    <ArrowDownRight size={12} strokeWidth={1.5} aria-hidden="true" />
                  ) : (
                    <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
