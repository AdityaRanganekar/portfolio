import { useEffect, useState } from 'react';
import { Check, Copy, Download, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  GitHubIcon,
  HackerRankIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from './BrandIcons';
import { EDUCATION, HERO_TELEMETRY_STRIP, OWNER_PROFILE } from '../data/portfolio';

const MASK_EASE = [0.16, 1, 0.3, 1] as const;

const PROFILE_LINKS = [
  {
    label: 'GitHub',
    href: OWNER_PROFILE.githubUrl,
    icon: GitHubIcon,
    external: true,
  },
  {
    label: 'LinkedIn',
    href: OWNER_PROFILE.linkedinUrl,
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: 'LeetCode',
    href: OWNER_PROFILE.leetcodeUrl,
    icon: LeetCodeIcon,
    external: true,
  },
  {
    label: 'HackerRank',
    href: OWNER_PROFILE.hackerrankUrl,
    icon: HackerRankIcon,
    external: true,
  },
  {
    label: 'Email',
    href: `mailto:${OWNER_PROFILE.email}`,
    icon: Mail,
    external: false,
  },
] as const;

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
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

  const initialMask = shouldReduceMotion ? false : { y: '105%', opacity: 0 };
  const initialFade = shouldReduceMotion ? false : { opacity: 0, y: 14 };

  return (
    <section
      id="top"
      className="pt-10 pb-12 md:pt-16 md:pb-16 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-10 lg:space-y-12"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Personal Editorial Centerpiece */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6 min-w-0">
          <div className="inline-flex items-center px-3 py-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] max-w-full min-w-0">
            <span className="font-mono-telemetry text-xs text-[var(--text-secondary)]">
              {OWNER_PROFILE.role} · {OWNER_PROFILE.location}
            </span>
          </div>

          <h1 className="font-display-tight tracking-[-0.04em] max-w-full">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block font-bold text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02] text-[var(--text-primary)]"
                initial={initialMask}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.65,
                  ease: MASK_EASE,
                }}
              >
                {OWNER_PROFILE.displayName}
              </motion.span>
            </span>

            <span className="block overflow-hidden pb-1 mt-2">
              <motion.span
                className="block font-semibold text-[clamp(1.375rem,2.5vw,2.125rem)] tracking-[-0.03em] leading-[1.15] text-[var(--text-secondary)]"
                initial={initialMask}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.65,
                  delay: shouldReduceMotion ? 0 : 0.075,
                  ease: MASK_EASE,
                }}
              >
                I build production AI &amp; agentic systems.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={initialFade}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.52,
              delay: shouldReduceMotion ? 0 : 0.18,
              ease: MASK_EASE,
            }}
            className="editorial-prose text-base sm:text-lg text-[var(--text-secondary)] max-w-[58ch] leading-relaxed"
          >
            {OWNER_PROFILE.bio}
          </motion.p>

          <motion.div
            initial={initialFade}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.52,
              delay: shouldReduceMotion ? 0 : 0.26,
              ease: MASK_EASE,
            }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <a
              href={OWNER_PROFILE.cvPath}
              download
              className="min-h-[44px] px-5 rounded-full bg-[var(--text-primary)] text-[var(--bg-canvas)] text-sm font-semibold inline-flex items-center gap-2 transition-opacity hover:opacity-90 active:scale-[0.985] whitespace-nowrap"
            >
              <Download size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={`Copy email address ${OWNER_PROFILE.email}`}
              className="min-h-[44px] px-5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-hover)] text-[var(--text-primary)] text-sm font-medium inline-flex items-center gap-2 transition-colors active:scale-[0.985] cursor-pointer whitespace-nowrap"
            >
              {copiedEmail ? (
                <Check
                  size={15}
                  strokeWidth={1.75}
                  className="text-[var(--accent-live)]"
                  aria-hidden="true"
                />
              ) : (
                <Copy size={15} strokeWidth={1.75} aria-hidden="true" />
              )}
              <span>{copiedEmail ? 'Email Copied' : 'Copy Email'}</span>
            </button>
          </motion.div>
        </div>

        {/* Right: Monochrome Engineer Profile Card */}
        <motion.aside
          aria-label="Engineer profile snapshot"
          initial={initialFade}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.56,
            delay: shouldReduceMotion ? 0 : 0.22,
            ease: MASK_EASE,
          }}
          className="lg:col-span-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-[var(--highlight-top)] space-y-5"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <div className="inline-flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full bg-[var(--accent-live)] shrink-0"
                  aria-hidden="true"
                />
                <span className="font-mono-telemetry text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-live)]">
                  OPEN TO ROLES
                </span>
              </div>
              <p className="text-base font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                Applied AI · Backend · MLOps
              </p>
            </div>
            <span className="font-mono-telemetry text-xs font-semibold px-2.5 py-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-recessed)] text-[var(--text-primary)] shrink-0">
              {OWNER_PROFILE.shortMark}
            </span>
          </div>

          <dl className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] text-sm">
            <div className="py-3 flex flex-col gap-0.5">
              <dt className="font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Education
              </dt>
              <dd className="text-[var(--text-primary)] font-medium">
                B.Tech AI &amp; DS · VIIT Pune · {EDUCATION.cgpa}
              </dd>
            </div>

            <div className="py-3 flex flex-col gap-0.5">
              <dt className="font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Focus
              </dt>
              <dd className="text-[var(--text-primary)] font-medium">
                {OWNER_PROFILE.focus}
              </dd>
            </div>

            <div className="py-3 flex flex-col gap-0.5">
              <dt className="font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Quick Stats
              </dt>
              <dd className="text-[var(--text-primary)] font-medium">
                {OWNER_PROFILE.quickStats}
              </dd>
            </div>
          </dl>

          <div className="space-y-2.5">
            <p className="font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              Connect
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {PROFILE_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    aria-label={link.label}
                    title={link.label}
                    className="min-w-[44px] min-h-[44px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center justify-center transition-colors"
                  >
                    <Icon size={17} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </motion.aside>
      </div>

      {/* Slim 4-Metric Telemetry Strip */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.52,
          delay: shouldReduceMotion ? 0 : 0.3,
          ease: MASK_EASE,
        }}
        aria-label="Verified project metrics"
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
              className="bg-[var(--bg-surface)] px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col justify-between gap-1"
            >
              <span className="text-xs font-medium text-[var(--text-muted)]">
                {metric.label}
              </span>
              <span
                className={`font-display-tight tabular-nums text-lg sm:text-xl font-semibold tracking-[-0.02em] ${valueColor}`}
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
