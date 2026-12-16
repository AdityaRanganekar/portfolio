import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Download, Moon, Sun, Terminal } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { BrandLogo } from './BrandLogo';
import { OWNER_PROFILE, RESUME_TRACKS } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';

type SectionId = 'top' | 'systems' | 'pipelines' | 'open-source' | 'stack';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  onOpenTwin: () => void;
  isTwinOpen?: boolean;
  isOtherModalOpen?: boolean;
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
const DOCK_EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar({
  theme,
  onToggleTheme,
  onOpenTwin,
  isTwinOpen = false,
  isOtherModalOpen = false,
}: NavbarProps) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
  });

  const [showCornerName, setShowCornerName] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('top');
  const [openResumeMenu, setOpenResumeMenu] = useState<'desktop' | 'mobile' | null>(null);
  const desktopPickerRef = useRef<HTMLDivElement | null>(null);
  const mobilePickerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!openResumeMenu) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (
        desktopPickerRef.current?.contains(target) ||
        mobilePickerRef.current?.contains(target)
      ) {
        return;
      }
      setOpenResumeMenu(null);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenResumeMenu(null);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openResumeMenu]);

  useEffect(() => {
    let rafId = 0;

    const updateSpy = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setShowCornerName(scrollY >= 240);

      const docEl = document.documentElement;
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

  const showDock = !isTwinOpen && !isOtherModalOpen;
  const themeLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';

  const dockAnimate = shouldReduceMotion
    ? { opacity: showDock ? 1 : 0, y: 0, scaleX: 1, scaleY: 1 }
    : isTwinOpen
      ? { opacity: 0, y: -18, scaleX: 1.18, scaleY: 1.12 }
      : isOtherModalOpen
        ? { opacity: 0, y: 16, scaleX: 0.98, scaleY: 0.98 }
        : { opacity: 1, y: 0, scaleX: 1, scaleY: 1 };

  const dockTransition = shouldReduceMotion
    ? { duration: 0.15 }
    : isTwinOpen
      ? { duration: 0.2, ease: DOCK_EASE }
      : isOtherModalOpen
        ? { duration: 0.18, ease: DOCK_EASE }
        : { duration: 0.24, delay: 0.12, ease: DOCK_EASE };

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

          <div className="flex items-center gap-2">
            <div ref={mobilePickerRef} className="relative">
              <button
                type="button"
                aria-expanded={openResumeMenu === 'mobile'}
                aria-haspopup="menu"
                aria-controls="mobile-resume-menu"
                onClick={() =>
                  setOpenResumeMenu((prev) => (prev === 'mobile' ? null : 'mobile'))
                }
                className="min-h-[44px] px-3.5 rounded-full border border-[var(--border-hairline)] hover:border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>Resume</span>
                <ChevronDown
                  size={13}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className={`transition-transform duration-200 ${
                    openResumeMenu === 'mobile' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openResumeMenu === 'mobile' && (
                  <motion.div
                    id="mobile-resume-menu"
                    role="menu"
                    aria-label="Resume tracks"
                    initial={
                      shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }
                    }
                    animate={
                      shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
                    }
                    exit={
                      shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }
                    }
                    transition={
                      shouldReduceMotion ? { duration: 0.12 } : { duration: 0.18, ease: EASE_OUT }
                    }
                    className="absolute top-full mt-2 right-0 z-50 w-56 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-1.5 shadow-xl"
                  >
                    <p className="px-3 py-1.5 font-mono-telemetry text-[10.5px] uppercase tracking-wider text-[var(--text-muted)]">
                      Select Resume Track
                    </p>
                    {RESUME_TRACKS.map((track) => (
                      <a
                        key={track.href}
                        role="menuitem"
                        href={track.href}
                        download
                        onClick={() => setOpenResumeMenu(null)}
                        className="min-h-[44px] w-full px-3 py-2 rounded-xl text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-recessed)] inline-flex items-center justify-between gap-2 transition-colors"
                      >
                        <span>{track.label}</span>
                        <Download
                          size={13}
                          strokeWidth={1.75}
                          className="text-[var(--text-muted)] shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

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
        </div>
      </header>

      {/* Desktop Top-Left Scroll-Aware Brand Mark */}
      <a
        href="#top"
        onClick={(e) => handleScrollTo(e, 'top')}
        aria-label="Scroll to top"
        className="fixed top-6 left-7 z-40 hidden lg:flex items-center gap-3 min-h-[44px] text-[var(--text-primary)] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-active)]"
      >
        <BrandLogo size={32} className="shrink-0" />
        <motion.span
          initial={false}
          animate={
            shouldReduceMotion
              ? { opacity: showCornerName ? 1 : 0, x: 0 }
              : { opacity: showCornerName ? 1 : 0, x: showCornerName ? 0 : -10 }
          }
          transition={shouldReduceMotion ? { duration: 0.15 } : { duration: 0.22, ease: EASE_OUT }}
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
        className="fixed left-7 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col w-52"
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
                  className={`group flex items-center gap-2.5 py-2.5 px-3.5 rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-active)] ${
                    isActive
                      ? 'bg-[var(--bg-surface)] border-[var(--border-hairline)]'
                      : 'border-transparent hover:border-[var(--border-hairline)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-4 w-[2px] rounded-full shrink-0 transition-colors ${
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
                      shouldReduceMotion ? { duration: 0.15 } : { duration: 0.2, ease: EASE_OUT }
                    }
                    className={`inline-flex items-baseline gap-2.5 whitespace-nowrap ${
                      isActive
                        ? 'text-[var(--text-primary)] font-semibold'
                        : 'text-[var(--text-muted)] group-hover:text-[var(--text-secondary)]'
                    }`}
                  >
                    <span className="font-mono-telemetry text-xs">{item.num}</span>
                    <span className="text-[15px] font-medium">{item.label}</span>
                  </motion.span>
                </a>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Desktop Bottom-Left Fixed Resume Anchor */}
      <div
        ref={desktopPickerRef}
        className="fixed bottom-6 left-7 z-40 hidden lg:inline-flex w-52"
      >
        <AnimatePresence>
          {openResumeMenu === 'desktop' && (
            <motion.div
              id="desktop-resume-menu"
              role="menu"
              aria-label="Resume tracks"
              initial={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.97 }
              }
              animate={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
              }
              exit={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.97 }
              }
              transition={
                shouldReduceMotion ? { duration: 0.12 } : { duration: 0.18, ease: EASE_OUT }
              }
              className="absolute bottom-full mb-2 left-0 w-56 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-1.5 shadow-xl"
            >
              <p className="px-3 py-1.5 font-mono-telemetry text-[10.5px] uppercase tracking-wider text-[var(--text-muted)]">
                Select Resume Track
              </p>
              {RESUME_TRACKS.map((track) => (
                <a
                  key={track.href}
                  role="menuitem"
                  href={track.href}
                  download
                  onClick={() => setOpenResumeMenu(null)}
                  className="min-h-[44px] w-full px-3 py-2 rounded-xl text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-recessed)] inline-flex items-center justify-between gap-2 transition-colors"
                >
                  <span>{track.label}</span>
                  <Download
                    size={13}
                    strokeWidth={1.75}
                    className="text-[var(--text-muted)] shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          aria-expanded={openResumeMenu === 'desktop'}
          aria-haspopup="menu"
          aria-controls="desktop-resume-menu"
          onClick={() =>
            setOpenResumeMenu((prev) => (prev === 'desktop' ? null : 'desktop'))
          }
          className="min-h-[44px] w-full px-4 rounded-full bg-[var(--text-primary)] text-[var(--bg-canvas)] hover:opacity-90 text-[13px] font-semibold inline-flex items-center justify-center gap-2 transition-opacity cursor-pointer whitespace-nowrap"
        >
          <Download size={14} strokeWidth={1.75} aria-hidden="true" />
          <span>Download Resume</span>
          <ChevronUp
            size={13}
            strokeWidth={1.75}
            aria-hidden="true"
            className={`transition-transform duration-200 ${
              openResumeMenu === 'desktop' ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {/* Always-On Context-Aware Bottom-Center Command Dock */}
      <div className="fixed bottom-5 inset-x-0 z-40 flex justify-center px-4 pointer-events-none">
        <motion.div
          initial={false}
          animate={dockAnimate}
          transition={dockTransition}
          className={`max-w-full ${showDock ? 'pointer-events-auto' : 'pointer-events-none'}`}
        >
          <div className="relative inline-flex rounded-full p-[1.5px] overflow-hidden bg-[var(--border-hairline)] shadow-[0_8px_28px_-6px_rgba(37,99,235,0.22)] max-w-full sm:max-w-lg w-full sm:w-auto">
            <span
              aria-hidden="true"
              className="dock-beam-spinner pointer-events-none absolute left-1/2 top-1/2"
            />

            <button
              type="button"
              onClick={onOpenTwin}
              tabIndex={showDock ? 0 : -1}
              aria-hidden={!showDock}
              className="relative z-10 min-h-[50px] sm:min-h-[56px] px-5 sm:px-6 py-2.5 sm:py-3.5 rounded-full bg-[var(--bg-surface)] inline-flex items-center justify-between sm:justify-start gap-3.5 text-sm sm:text-[15px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer w-full sm:w-auto"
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
              <span className="hidden sm:inline truncate max-w-[360px]">
                {DOCK_HINTS[activeSection]}
              </span>
              <kbd className="font-mono-telemetry text-[11px] text-[var(--text-muted)] px-2 py-0.5 rounded-md bg-[var(--bg-recessed)] border border-[var(--border-hairline)] shrink-0">
                ⌘K
              </kbd>
            </button>
          </div>
        </motion.div>
      </div>
    </>
  );
}
