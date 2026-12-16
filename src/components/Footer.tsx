import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Download,
  GraduationCap,
  Mail,
  Terminal,
} from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, OWNER_PROFILE } from '../data/portfolio';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onOpenTwin: () => void;
}

const EXTERNAL_PROFILES = [
  { label: 'GitHub', href: OWNER_PROFILE.githubUrl },
  { label: 'LinkedIn', href: OWNER_PROFILE.linkedinUrl },
  { label: 'LeetCode', href: OWNER_PROFILE.leetcodeUrl },
  { label: 'HackerRank', href: OWNER_PROFILE.hackerrankUrl },
] as const;

export function Footer({ onOpenTwin }: FooterProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!copiedEmail) return;
    const timer = window.setTimeout(() => setCopiedEmail(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copiedEmail]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER_PROFILE.email);
      setCopiedEmail(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = OWNER_PROFILE.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedEmail(true);
    }
  };

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-16 space-y-12">
        {/* Credentials & Education Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Education */}
          <div className="lg:col-span-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2 font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              <GraduationCap size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>EDUCATION</span>
            </div>
            <div className="space-y-1.5">
              <h2 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                {EDUCATION.degree}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                {EDUCATION.institution} · {EDUCATION.location}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="font-mono-telemetry text-xs tabular-nums px-2.5 py-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent-live)] font-semibold">
                {EDUCATION.cgpa}
              </span>
              <span className="font-mono-telemetry text-xs px-2.5 py-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                {EDUCATION.graduation}
              </span>
            </div>
          </div>

          {/* Certifications */}
          <div className="lg:col-span-7 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2 font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              <Award size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>CERTIFICATIONS</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {CERTIFICATIONS.map((cert) => {
                const content = (
                  <>
                    <span className="font-mono-telemetry text-[10px] uppercase tracking-wider text-[var(--accent-active)]">
                      {cert.issuer}
                    </span>
                    <p className="text-xs font-medium text-[var(--text-primary)] leading-snug">
                      {cert.name}
                    </p>
                    <span className="mt-auto pt-2 font-mono-telemetry text-[10px] text-[var(--text-muted)] inline-flex items-center gap-1">
                      <span>{cert.badgeLabel}</span>
                      {cert.credentialUrl && (
                        <ArrowUpRight size={11} strokeWidth={1.5} aria-hidden="true" />
                      )}
                    </span>
                  </>
                );

                if (cert.credentialUrl) {
                  return (
                    <a
                      key={cert.name}
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] p-3.5 flex flex-col gap-1.5 transition-colors"
                    >
                      {content}
                    </a>
                  );
                }

                return (
                  <div
                    key={cert.name}
                    className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 flex flex-col gap-1.5"
                  >
                    {content}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Contact, External Links & Twin Re-entry */}
        <div className="pt-8 border-t border-[var(--border-hairline)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] flex items-center justify-center text-[var(--text-primary)] shrink-0">
              <BrandLogo size={22} />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                {OWNER_PROFILE.name}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                {OWNER_PROFILE.role} · {OWNER_PROFILE.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={`Copy email address ${OWNER_PROFILE.email}`}
              className="min-h-[44px] max-w-full px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] hover:border-[var(--border-strong)] font-mono-telemetry text-xs text-[var(--text-primary)] inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              {copiedEmail ? (
                <Check
                  size={14}
                  strokeWidth={1.5}
                  className="text-[var(--accent-live)] shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <Mail
                  size={14}
                  strokeWidth={1.5}
                  className="text-[var(--text-secondary)] shrink-0"
                  aria-hidden="true"
                />
              )}
              <span className="truncate max-w-[230px] sm:max-w-none">
                {copiedEmail ? 'Copied to clipboard' : OWNER_PROFILE.email}
              </span>
              {!copiedEmail && (
                <Copy
                  size={13}
                  strokeWidth={1.5}
                  className="text-[var(--text-muted)] shrink-0"
                  aria-hidden="true"
                />
              )}
            </button>

            {EXTERNAL_PROFILES.map((profile) => (
              <a
                key={profile.label}
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors"
              >
                <span>{profile.label}</span>
                <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
              </a>
            ))}

            <a
              href={OWNER_PROFILE.cvPath}
              download
              className="min-h-[44px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors"
            >
              <Download size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={onOpenTwin}
              className="min-h-[44px] px-4 rounded-xl bg-[var(--text-primary)] text-[var(--bg-canvas)] hover:opacity-90 text-xs font-semibold inline-flex items-center gap-2 transition-opacity cursor-pointer"
            >
              <Terminal size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>Ask my Twin</span>
              <kbd
                style={{
                  backgroundColor:
                    'color-mix(in srgb, var(--bg-canvas) 18%, transparent)',
                }}
                className="font-mono-telemetry text-[11px] px-1.5 py-0.5 rounded"
              >
                ⌘K
              </kbd>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
