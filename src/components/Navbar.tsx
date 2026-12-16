import { useEffect, useState } from 'react';
import { Moon, Sun, Terminal } from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { BrandLogo } from './BrandLogo';
import { OWNER_PROFILE } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';

type SectionId = 'top' | 'systems' | 'pipelines' | 'open-source' | 'stack';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  onOpenTwin: () => void;
  isModalOpen?: boolean;
}

const RAIL_SECTIONS: ReadonlyArray<{ id: SectionId; num: string; label: string }> = [
  { id: 'top', num: '00', label: 'Intro' },
  { id: 'systems', num: '01', label: 'Systems' },
  { id: 'pipelines', num: '02', label: 'Pipelines' },
  { id: 'open-source', num: '03', label: 'Open Source' },
  { id: 'stack', num: '04', label: 'Stack' },
];

const DOCK_HINTS: Record<SectionId, string> = {
  top: 'Ask my AI Twin anything about my work...',
  systems: 'Ask about Career Twin DAG or Credit HITL...',
  pipelines: 'Ask about PaySim 6.36M ETL or FinBERT...',
  'open-source': 'Ask about OpenVINO #5133 or Vacanza #4352...',
  stack: "Ask about Aditya's stack or role fit...",
};

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function Navbar({
  theme,
  onToggleTheme,
  onOpenTwin,
  isModalOpen = false,
}: NavbarProps) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
  });

  const [showCornerName, setShowCornerName] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('top');
  const [scrollPercent, setScrollPercent] = useState('00%');

  useEffect(() => {
    let rafId = 0;

    const updateSpy = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setShowCornerName(scrollY >= 240);

      const docEl = document.documentElement;
      const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, Math.round((scrollY / maxScroll) * 100)));
      setScrollPercent(`${pct.toString().padStart(2, '0')}%`);

      if (window.innerHeight + scrollY >= docEl.scrollHeight - 40) {
        setActiveSection('stack');
        return;
      }

      const triggerY = window.innerHeight * 0.35;
      let current: SectionId = 'top';

      for (const section of RAIL_SECTIONS) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = section.id;
        }
      }

      setActiveSection(current);
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateSpy);
    };

    updateSpy();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  const handleScrollTo = (event: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const showDock = !isModalOpen;
  const themeLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <>
      {/* Mobile Sticky Top Bar (< lg) */}
      <header className="sticky top-0 z-40 lg:hidden h-14 border-b border-[var(--border-hairline)] bg-[var(--bg-chrome)] backdrop-blur-md">
        <div className="h-full px-5 sm:px-8 flex items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(e) => handleScrollTo(e, 'top')}
            aria-label="Scroll to top"
            className="min-h-[44px] min-w-[44px] inline-flex items-center text-[var(--text-primary)] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-active)]"
          >
            <BrandLogo size={28} />
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="min-w-[44px] min-h-[44px] rounded-full border border-[var(--border-hairline)] hover:border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun size={16} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Moon size={16} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Desktop Top-Left Scroll-Aware Brand Mark */}
      <a
        href="#top"
        onClick={(e) => handleScrollTo(e, 'top')}
        aria-label="Scroll to top"
        className="fixed top-6 left-6 z-40 hidden lg:flex items-center gap-3 min-h-[44px] text-[var(--text-primary)] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-active)]"
      >
        <BrandLogo size={32} className="shrink-0" />
        <motion.span
          initial={false}
          animate={
            shouldReduceMotion
              ? { opacity: showCornerName ? 1 : 0, x: 0 }
              : { opacity: showCornerName ? 1 : 0, x: showCornerName ? 0 : -10 }
          }
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.22, ease: EASE_OUT }}
          aria-hidden={!showCornerName}
          className={`text-sm font-semibold tracking-tight whitespace-nowrap ${
            showCornerName ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          {OWNER_PROFILE.displayName}
        </motion.span>
      </a>

      {/* Desktop Top-Right Minimal Theme Toggle */}
      <div className="fixed top-6 right-6 z-40 hidden lg:flex">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={themeLabel}
          title={themeLabel}
          className="h-10 w-10 rounded-full border border-[var(--border-hairline)] hover:border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          {theme === 'dark' ? (
            <Sun size={16} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Moon size={16} strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Desktop Left-Side Vertical Scroll-Progress Rail */}
      <aside
        aria-label="Section navigation"
        className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-4 w-44"
      >
        <div className="flex items-stretch gap-3">
          <div
            className="relative w-px self-stretch bg-[var(--border-hairline)] overflow-hidden shrink-0"
            aria-hidden="true"
          >
            <motion.div
              style={{ scaleY: shouldReduceMotion ? scrollYProgress : smoothProgress }}
              className="w-full h-full origin-top bg-[var(--text-primary)]"
            />
          </div>

          <nav className="flex flex-col gap-1 py-0.5 flex-1 min-w-0">
            {RAIL_SECTIONS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleScrollTo(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`group flex items-center gap-2 px-2 py-1.5 rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-active)] ${
                    isActive
                      ? 'bg-[var(--bg-surface)] border-[var(--border-hairline)]'
                      : 'border-transparent hover:border-[var(--border-hairline)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-3.5 w-[2px] rounded-full shrink-0 transition-colors ${
                      isActive
                        ? 'bg-[var(--accent-active)]'
                        : 'bg-transparent group-hover:bg-[var(--border-strong)]'
                    }`}
                  />
                  <motion.span
                    initial={false}
                    animate={
                      shouldReduceMotion
                        ? { x: 0 }
                        : { x: isActive ? 4 : 0 }
                    }
                    transition={
                      shouldReduceMotion ? { duration: 0 } : { duration: 0.2, ease: EASE_OUT }
                    }
                    className={`inline-flex items-baseline gap-2 whitespace-nowrap ${
                      isActive
                        ? 'text-[var(--text-primary)] font-semibold'
                        : 'text-[var(--text-muted)] group-hover:text-[var(--text-secondary)]'
                    }`}
                  >
                    <span className="font-mono-telemetry text-[11px]">{item.num}</span>
                    <span className="text-[13px]">{item.label}</span>
                  </motion.span>
                </a>
              );
            })}
          </nav>
        </div>

        {/* Compact Architectural Telemetry Readout */}
        <div className="border-t border-[var(--border-hairline)] pt-3 pl-3.5 space-y-1.5">
          <div className="flex items-center justify-between gap-2 font-mono-telemetry text-[11px]">
            <span className="text-[var(--text-muted)]">SCROLL</span>
            <span className="text-[var(--text-primary)] font-medium">{scrollPercent}</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono-telemetry text-[11px] text-[var(--text-muted)]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[var(--accent-live)] shrink-0"
              aria-hidden="true"
            />
            <span>Pune, IN · Open</span>
          </div>
        </div>
      </aside>

      {/* Always-On Context-Aware Bottom-Center Command Dock */}
      <motion.div
        initial={false}
        animate={
          shouldReduceMotion
            ? { opacity: showDock ? 1 : 0, y: 0 }
            : { opacity: showDock ? 1 : 0, y: showDock ? 0 : 18 }
        }
        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.22, ease: EASE_OUT }}
        className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-2rem)] ${
          showDock ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={onOpenTwin}
          tabIndex={showDock ? 0 : -1}
          aria-hidden={!showDock}
          className="min-h-[52px] px-5 py-3 rounded-full bg-[var(--bg-surface)] command-dock-glow inline-flex items-center gap-3.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer max-w-md"
        >
          <Terminal
            size={16}
            strokeWidth={1.75}
            className="text-[var(--accent-active)] shrink-0"
            aria-hidden="true"
          />
          <span className="sm:hidden font-medium text-[var(--text-primary)] whitespace-nowrap">
            Ask AI Twin
          </span>
          <span className="hidden sm:inline truncate max-w-[330px]">
            {DOCK_HINTS[activeSection]}
          </span>
          <kbd className="font-mono-telemetry text-[11px] text-[var(--text-muted)] px-2 py-0.5 rounded-md bg-[var(--bg-recessed)] border border-[var(--border-hairline)] shrink-0">
            ⌘K
          </kbd>
        </button>
      </motion.div>
    </>
  );
}
