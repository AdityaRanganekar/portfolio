import { Fragment, useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import {
  Activity,
  Compass,
  CornerDownLeft,
  Database,
  Layers,
  Moon,
  RotateCcw,
  Square,
  Sun,
  Terminal,
  Trash2,
  X,
} from 'lucide-react';
import { TWIN_STARTER_PROMPTS } from '../data/portfolio';
import { MAX_TWIN_PROMPT_CHARS, type TwinMessage, type TwinStatusMode } from '../hooks/useTwinChat';
import type { Theme } from '../hooks/useTheme';
import type { TwinActionChip } from '../types/portfolio';

interface CommandTwinDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  messages: TwinMessage[];
  isStreaming: boolean;
  statusMode: TwinStatusMode;
  statusNotice: string | null;
  onSendMessage: (prompt: string) => void;
  onStopStreaming: () => void;
  onRetryLast: () => void;
  onClearHistory: () => void;
  onExecuteAction: (chip: TwinActionChip) => void;
  theme: Theme;
  onToggleTheme: () => void;
}

const QUICK_JUMPS: Array<{ label: string; sectionId: string }> = [
  { label: 'Systems', sectionId: 'systems' },
  { label: 'Pipelines', sectionId: 'pipelines' },
  { label: 'Open Source', sectionId: 'open-source' },
  { label: 'Proof Stack', sectionId: 'stack' },
];

function isTechnicalCodeToken(value: string): boolean {
  return (
    value.startsWith('--') ||
    value.startsWith('/') ||
    value.startsWith('$') ||
    value.includes('_') ||
    value.includes('()') ||
    value.includes('.py') ||
    value.includes('.po') ||
    value.includes(':') ||
    value === 'whowhatbench' ||
    value === 'model-checker'
  );
}

function renderCodeOrText(raw: string, keyPrefix: string) {
  const parts = raw.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      const inner = part.slice(1, -1);
      if (isTechnicalCodeToken(inner)) {
        return (
          <code
            key={`${keyPrefix}-${idx}`}
            className="font-mono-telemetry text-[12.5px] font-medium text-[var(--text-primary)]"
          >
            {inner}
          </code>
        );
      }
      return <Fragment key={`${keyPrefix}-${idx}`}>{inner}</Fragment>;
    }
    return <Fragment key={`${keyPrefix}-${idx}`}>{part}</Fragment>;
  });
}

function renderInlineFormatting(text: string) {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[var(--text-primary)]">
          {renderCodeOrText(token.slice(2, -2), `b-${idx}`)}
        </strong>
      );
    }
    if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
      return renderCodeOrText(token, `c-${idx}`);
    }
    return <Fragment key={idx}>{token}</Fragment>;
  });
}

function TwinMarkdownBody({ content, isStreaming }: { content: string; isStreaming?: boolean }) {
  const blocks = content.split(/\n\n+/);

  return (
    <div className="editorial-prose max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)] space-y-3">
      {blocks.map((block, bIdx) => {
        const lines = block.split('\n').filter((l) => l.trim().length > 0);
        const isBulletList =
          lines.length > 0 &&
          lines.every((l) => l.trimStart().startsWith('- ') || l.trimStart().startsWith('* '));

        if (isBulletList) {
          return (
            <ul key={bIdx} className="space-y-2 pl-4 list-disc marker:text-[var(--text-muted)]">
              {lines.map((line, lIdx) => (
                <li key={lIdx} className="pl-1">
                  {renderInlineFormatting(line.trimStart().slice(2))}
                  {isStreaming && bIdx === blocks.length - 1 && lIdx === lines.length - 1 && (
                    <span
                      className="inline-block w-[2px] h-4 bg-[var(--accent-active)] align-middle ml-1"
                      aria-hidden="true"
                    />
                  )}
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={bIdx}>
            {renderInlineFormatting(block)}
            {isStreaming && bIdx === blocks.length - 1 && (
              <span
                className="inline-block w-[2px] h-4 bg-[var(--accent-active)] align-middle ml-1"
                aria-hidden="true"
              />
            )}
          </p>
        );
      })}
      {isStreaming && content.trim().length === 0 && (
        <span className="inline-flex items-center gap-2 font-mono-telemetry text-xs text-[var(--text-muted)]">
          <span
            className="inline-block w-[2px] h-4 bg-[var(--accent-active)]"
            aria-hidden="true"
          />
          <span>Streaming from /api/twin...</span>
        </span>
      )}
    </div>
  );
}

export function CommandTwinDrawer({
  open,
  onOpenChange,
  messages,
  isStreaming,
  statusMode,
  statusNotice,
  onSendMessage,
  onStopStreaming,
  onRetryLast,
  onClearHistory,
  onExecuteAction,
  theme,
  onToggleTheme,
}: CommandTwinDrawerProps) {
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (open && messages.length > 0) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [open, messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isStreaming) return;
    setInput('');
    onSendMessage(trimmed);
  };

  const handleStarterClick = (prompt: string) => {
    if (isStreaming) return;
    setInput('');
    onSendMessage(prompt);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/55 dark:bg-black/75 backdrop-blur-md" />
        <Dialog.Content
          aria-describedby="twin-drawer-desc"
          className="fixed left-1/2 top-[6dvh] sm:top-[10dvh] z-50 w-[calc(100%-1.5rem)] max-w-2xl -translate-x-1/2 max-h-[82dvh] rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl flex flex-col overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-active)]"
        >
          <div className="sr-only">
            <Dialog.Title>Ask Aditya's Career Twin</Dialog.Title>
            <Dialog.Description id="twin-drawer-desc">
              Query Aditya Manoj Ranganekar's verified engineering dossiers, benchmarks, and open-source contributions.
            </Dialog.Description>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2.5 px-4 py-3 border-b border-[var(--border-hairline)] bg-[var(--bg-recessed)]"
          >
            <Terminal
              size={16}
              strokeWidth={1.75}
              className="text-[var(--text-muted)] shrink-0"
              aria-hidden="true"
            />
            <label htmlFor="twin-command-input" className="sr-only">
              Ask Aditya's Career Twin
            </label>
            <input
              ref={inputRef}
              id="twin-command-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={MAX_TWIN_PROMPT_CHARS}
              placeholder="Ask about LangGraph DAGs, Credit HITL, PaySim, or OSS PRs..."
              className="flex-1 min-w-0 min-h-[44px] sm:min-h-[36px] bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-active)] rounded-md px-1"
            />

            <div className="flex items-center gap-1.5 shrink-0">
              {isStreaming ? (
                <button
                  type="button"
                  onClick={onStopStreaming}
                  className="min-h-[44px] sm:min-h-[36px] px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-hover)] text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Square size={12} strokeWidth={1.75} aria-hidden="true" />
                  <span>Stop</span>
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={input.trim().length === 0}
                  aria-label="Send prompt"
                  className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] px-2.5 rounded-lg bg-[var(--text-primary)] text-[var(--bg-canvas)] disabled:opacity-35 disabled:cursor-not-allowed inline-flex items-center justify-center cursor-pointer transition-opacity"
                >
                  <CornerDownLeft size={14} strokeWidth={1.75} aria-hidden="true" />
                </button>
              )}

              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close command drawer"
                  className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X size={15} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </Dialog.Close>
            </div>
          </form>

          {(statusMode === 'fallback' || statusMode === 'rate-limited') && statusNotice && (
            <div className="px-4 py-2.5 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-recessed)] font-mono-telemetry text-[11px] text-[var(--text-primary)]">
                  <Database size={11} strokeWidth={1.75} aria-hidden="true" />
                  <span>Local Dossier Mode</span>
                </span>
                <span>{statusNotice}</span>
              </div>
              <button
                type="button"
                onClick={onRetryLast}
                disabled={isStreaming}
                className="min-h-[44px] sm:min-h-[32px] px-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-recessed)] hover:bg-[var(--bg-surface-hover)] text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <RotateCcw size={12} strokeWidth={1.75} aria-hidden="true" />
                <span>Retry Live Twin</span>
              </button>
            </div>
          )}

          <div
            className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5 space-y-5"
            aria-live="polite"
          >
            {messages.length === 0 ? (
              <div className="space-y-6">
                <div className="space-y-2.5">
                  <p className="font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Recruiter Starter Prompts
                  </p>
                  <div className="grid gap-2">
                    {TWIN_STARTER_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => handleStarterClick(prompt)}
                        className="w-full min-h-[44px] text-left px-3.5 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)] text-sm text-[var(--text-primary)] transition-colors cursor-pointer"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-[var(--border-hairline)]">
                  <p className="font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Quick Navigation &amp; Controls
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_JUMPS.map((jump) => (
                      <button
                        key={jump.sectionId}
                        type="button"
                        onClick={() =>
                          onExecuteAction({
                            type: 'scroll-section',
                            label: jump.label,
                            sectionId: jump.sectionId,
                          })
                        }
                        className="min-h-[44px] sm:min-h-[38px] px-3 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <Compass size={13} strokeWidth={1.75} aria-hidden="true" />
                        <span>{jump.label}</span>
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={onToggleTheme}
                      className="min-h-[44px] sm:min-h-[38px] px-3 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      {theme === 'dark' ? (
                        <Sun size={13} strokeWidth={1.75} aria-hidden="true" />
                      ) : (
                        <Moon size={13} strokeWidth={1.75} aria-hidden="true" />
                      )}
                      <span>Switch to {theme === 'dark' ? 'Light' : 'Dark'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                {messages.map((msg) => (
                  <div key={msg.id} className="space-y-2.5">
                    {msg.role === 'user' ? (
                      <div className="flex justify-end">
                        <div className="max-w-[85%] px-3.5 py-2.5 rounded-xl bg-[var(--bg-recessed)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)]">
                          {msg.content}
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3 p-3.5 sm:p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-telemetry text-[11px] text-[var(--text-muted)]">
                            {msg.sourceMode === 'fallback'
                              ? 'GROUNDED LOCAL DOSSIER'
                              : 'CAREER TWIN · GEMINI FLASH'}
                          </span>
                          {msg.isStreaming && (
                            <span className="font-mono-telemetry text-[11px] text-[var(--accent-active)]">
                              LIVE STREAM
                            </span>
                          )}
                        </div>

                        <TwinMarkdownBody content={msg.content} isStreaming={msg.isStreaming} />

                        {!msg.isStreaming && msg.actionChips.length > 0 && (
                          <div className="flex flex-wrap gap-2 pt-2 border-t border-[var(--border-hairline)]">
                            {msg.actionChips.map((chip) => (
                              <button
                                key={`${msg.id}-${chip.label}`}
                                type="button"
                                onClick={() => onExecuteAction(chip)}
                                className="min-h-[44px] sm:min-h-[36px] px-3 rounded-full border border-[var(--border-strong)] bg-[var(--bg-recessed)] hover:border-[var(--accent-active)] text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                              >
                                {chip.type === 'run-hitl-demo' ? (
                                  <Activity
                                    size={13}
                                    strokeWidth={1.75}
                                    className="text-[var(--accent-hitl)]"
                                    aria-hidden="true"
                                  />
                                ) : chip.type === 'open-dossier' ? (
                                  <Layers
                                    size={13}
                                    strokeWidth={1.75}
                                    className="text-[var(--accent-active)]"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <Compass
                                    size={13}
                                    strokeWidth={1.75}
                                    className="text-[var(--text-secondary)]"
                                    aria-hidden="true"
                                  />
                                )}
                                <span>{chip.label}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
                <div ref={scrollEndRef} />
              </div>
            )}
          </div>

          <div className="px-4 py-2.5 border-t border-[var(--border-hairline)] bg-[var(--bg-recessed)] flex items-center justify-between gap-3">
            <span className="font-mono-telemetry text-[11px] text-[var(--text-muted)]">
              {input.length}/{MAX_TWIN_PROMPT_CHARS} chars · Esc to close
            </span>

            {messages.length > 0 && (
              <button
                type="button"
                onClick={onClearHistory}
                className="min-h-[44px] sm:min-h-[32px] px-2.5 rounded-lg text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Trash2 size={12} strokeWidth={1.75} aria-hidden="true" />
                <span>Clear</span>
              </button>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
