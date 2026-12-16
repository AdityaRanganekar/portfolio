import { Moon, Sun, Terminal } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { OWNER_PROFILE } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  onOpenTwin: () => void;
}

const NAV_ANCHORS = [
  { label: 'Systems', href: '#systems' },
  { label: 'Pipelines', href: '#pipelines' },
  { label: 'Open Source', href: '#open-source' },
  { label: 'Stack', href: '#stack' },
] as const;

export function Navbar({ theme, onToggleTheme, onOpenTwin }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[var(--border-hairline)] bg-[var(--bg-chrome)] backdrop-blur-md">
      <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex items-center gap-3 min-h-[44px] text-[var(--text-primary)] hover:opacity-85 transition-opacity rounded-lg"
        >
          <BrandLogo size={24} className="shrink-0" />
          <span className="font-semibold tracking-tight text-sm sm:text-[15px] whitespace-nowrap">
            <span className="sm:hidden">{OWNER_PROFILE.shortMark}</span>
            <span className="hidden sm:inline">{OWNER_PROFILE.name}</span>
          </span>
          <span className="hidden lg:inline-block font-mono-telemetry text-[11px] text-[var(--text-muted)] border-l border-[var(--border-hairline)] pl-3 whitespace-nowrap">
            Pune, IN
          </span>
        </a>

        <nav aria-label="Primary sections" className="hidden md:flex items-center gap-6">
          {NAV_ANCHORS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap py-2"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenTwin}
            className="min-h-[44px] md:min-h-[36px] px-3.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-hover)] text-[var(--text-primary)] text-xs sm:text-[13px] font-medium inline-flex items-center gap-2 transition-colors active:scale-[0.985] cursor-pointer whitespace-nowrap"
          >
            <Terminal size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Ask my Twin</span>
            <kbd className="hidden sm:inline-flex font-mono-telemetry text-[11px] text-[var(--text-muted)] px-1.5 py-0.5 rounded bg-[var(--bg-recessed)] border border-[var(--border-hairline)]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="min-w-[44px] min-h-[44px] md:min-w-[36px] md:min-h-[36px] rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-hover)] text-[var(--text-primary)] inline-flex items-center justify-center transition-colors active:scale-[0.985] cursor-pointer"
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
  );
}
