import { useEffect, useState } from 'react';
import { Moon, Sun, Terminal } from 'lucide-react';
import {
  motion,
  useMotionValueEvent,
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
  top: 'Ask about Career Twin DAG or Credit HITL...',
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
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
  });

  const [showCornerName, setShowCornerName] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('top');

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setShowCornerName(latest >= 240);
    setScrolledPastHero(latest >= 320);
    if (latest < 160) {
      setActiveSection('top');
    }
  });

  useEffect(() => {
    const sectionIds: SectionId[] = ['top', 'systems', 'pipelines', 'open-source', 'stack'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const nextId = visible[0].target.id as SectionId;
          setActiveSection(nextId);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0, 0.15, 0.35],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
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

  const showDock = scrolledPastHero && !isModalOpen;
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
            <BrandLogo size={24} />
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
        <BrandLogo size={24} className="shrink-0" />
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
        className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex items-stretch gap-3"
      >
        <div
          className="relative w-px self-stretch bg-[var(--border-hairline)] overflow-hidden"
          aria-hidden="true"
        >
          <motion.div
            style={{ scaleY: shouldReduceMotion ? scrollYProgress : smoothProgress }}
            className="w-full h-full origin-top bg-[var(--text-primary)]"
          />
        </div>

        <nav className="flex flex-col gap-1 py-0.5">
          {RAIL_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleScrollTo(e, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className="group flex items-center gap-2 py-1.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-active)]"
              >
                <span
                  aria-hidden="true"
                  className={`h-px w-2 shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[var(--text-primary)]'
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
                  <span className="text-xs">{item.label}</span>
                </motion.span>
              </a>
            );
          })}
        </nav>
      </aside>

      {/* Context-Aware Bottom-Center Command Dock */}
      <motion.div
        initial={false}
        animate={
          shouldReduceMotion
            ? { opacity: showDock ? 1 : 0, y: 0 }
            : { opacity: showDock ? 1 : 0, y: showDock ? 0 : 20 }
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
          className="min-h-[44px] px-4 rounded-full border border-[var(--border-hairline)] hover:border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-lg inline-flex items-center gap-3 text-xs sm:text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer max-w-full"
        >
          <Terminal
            size={14}
            strokeWidth={1.75}
            className="text-[var(--text-primary)] shrink-0"
            aria-hidden="true"
          />
          <span className="sm:hidden font-medium text-[var(--text-primary)] whitespace-nowrap">
            Ask Twin
          </span>
          <span className="hidden sm:inline truncate max-w-[340px]">
            {DOCK_HINTS[activeSection]}
          </span>
          <kbd className="font-mono-telemetry text-[11px] text-[var(--text-muted)] px-1.5 py-0.5 rounded bg-[var(--bg-recessed)] border border-[var(--border-hairline)] shrink-0">
            ⌘K
          </kbd>
        </button>
      </motion.div>
    </>
  );
}
