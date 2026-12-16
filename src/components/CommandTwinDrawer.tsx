import { Fragment, useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Activity,
  Compass,
  CornerDownLeft,
  Layers,
  RotateCcw,
  Square,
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
  theme?: Theme;
  onToggleTheme?: () => void;
}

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

const THINKING_PHRASES = [
  'Scanning project dossiers',
  'Verifying benchmarks',
  'Synthesizing response',
] as const;

function ThinkingIndicator() {
  const shouldReduceMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % THINKING_PHRASES.length);
    }, 950);
    return () => window.clearInterval(interval);
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) {
    return (
      <div
        className="inline-flex items-center py-0.5 text-[var(--text-muted)]"
        role="status"
        aria-label="Synthesizing response"
      >
        <span className="font-mono-telemetry text-xs">Synthesizing response...</span>
      </div>
    );
  }

  const currentPhrase = THINKING_PHRASES[phraseIndex];

  return (
    <div className="space-y-2 py-0.5" role="status" aria-label={currentPhrase}>
      <div className="flex items-center gap-2.5">
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
          aria-hidden="true"
        >
          <motion.path
            d="M3.5 9L13.5 4.5"
            stroke="var(--accent-active)"
            strokeWidth="1.25"
            strokeLinecap="round"
            animate={{ opacity: [0.2, 0.85, 0.2] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: 0.1, ease: 'easeInOut' }}
          />
          <motion.path
            d="M3.5 9L13.5 13.5"
            stroke="var(--accent-active)"
            strokeWidth="1.25"
            strokeLinecap="round"
            animate={{ opacity: [0.2, 0.85, 0.2] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: 0.45, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="3.5"
            cy="9"
            r="2"
            fill="var(--accent-active)"
            animate={{ opacity: [0.4, 1, 0.4], scale: [0.85, 1.15, 0.85] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: 0, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="13.5"
            cy="4.5"
            r="2"
            fill="var(--accent-active)"
            animate={{ opacity: [0.4, 1, 0.4], scale: [0.85, 1.15, 0.85] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: 0.3, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="13.5"
            cy="13.5"
            r="2"
            fill="var(--accent-active)"
            animate={{ opacity: [0.4, 1, 0.4], scale: [0.85, 1.15, 0.85] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: 0.6, ease: 'easeInOut' }}
          />
        </svg>

        <div className="h-5 overflow-hidden flex items-center">
          <AnimatePresence mode="wait">
            <motion.span
              key={currentPhrase}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono-telemetry text-xs text-[var(--text-secondary)] whitespace-nowrap"
            >
              {currentPhrase}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      <div
        className="relative w-44 h-[1.5px] rounded-full bg-[var(--border-hairline)] overflow-hidden"
        aria-hidden="true"
      >
        <motion.span
          className="block h-full w-14 rounded-full bg-[var(--accent-active)]"
          initial={{ x: -56 }}
          animate={{ x: 176 }}
          transition={{ duration: 1.25, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </div>
  );
}

function TwinMarkdownBody({ content, isStreaming }: { content: string; isStreaming?: boolean }) {
  if (isStreaming && content.trim().length === 0) {
    return <ThinkingIndicator />;
  }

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

  const shouldReduceMotion = useReducedMotion();
  const isLocalMode = statusMode === 'fallback' || statusMode === 'rate-limited';

  const sectionInitial = shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 };
  const sectionAnimate = shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 };
  const sectionExit = { opacity: 0 };
  const sectionTransition = shouldReduceMotion
    ? { duration: 0.15 }
    : { duration: 0.28, delay: 0.12, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0.15 : 0.24,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="fixed inset-0 z-50 bg-black/55 dark:bg-black/75 backdrop-blur-md"
              />
            </Dialog.Overlay>

            <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 pointer-events-none">
              <Dialog.Content
                forceMount
                aria-describedby="twin-drawer-desc"
                className="pointer-events-auto w-full sm:max-w-2xl focus-visible:outline-none"
              >
                <motion.div
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0, clipPath: 'none' }
                      : {
                          opacity: 0,
                          y: 110,
                          scale: 0.9,
                          clipPath: 'inset(78% 18% 0% 18% round 999px)',
                        }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1, clipPath: 'none' }
                      : {
                          opacity: 1,
                          y: 0,
                          scale: 1,
                          clipPath: 'inset(0% 0% 0% 0% round 16px)',
                        }
                  }
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0, clipPath: 'none' }
                      : {
                          opacity: 0,
                          y: 95,
                          scale: 0.92,
                          clipPath: 'inset(78% 18% 0% 18% round 999px)',
                        }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.15 }
                      : { duration: 0.42, ease: [0.16, 1, 0.3, 1] }
                  }
                  className="w-full h-[90dvh] sm:h-[min(640px,84dvh)] origin-bottom rounded-t-2xl rounded-b-none sm:rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl flex flex-col overflow-hidden"
                >
                  <Dialog.Description id="twin-drawer-desc" className="sr-only">
                    Chat with Aditya Ranganekar&apos;s AI Twin about his projects, tech stack, and merged open-source pull requests.
                  </Dialog.Description>

          {/* Mobile Sheet Grab Handle */}
          <div className="sm:hidden flex justify-center pt-2.5 pb-1 shrink-0" aria-hidden="true">
            <span className="h-1 w-9 rounded-full bg-[var(--border-strong)]" />
          </div>

          {/* Pinned Top Header */}
          <motion.header
            initial={sectionInitial}
            animate={sectionAnimate}
            exit={sectionExit}
            transition={sectionTransition}
            className="px-4 py-2.5 sm:px-5 sm:py-3 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center justify-between gap-3 shrink-0"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Terminal
                size={16}
                strokeWidth={1.75}
                className="text-[var(--text-secondary)] shrink-0"
                aria-hidden="true"
              />
              <Dialog.Title className="text-sm font-semibold tracking-[-0.01em] text-[var(--text-primary)] truncate">
                Aditya&apos;s AI Twin
              </Dialog.Title>
              <span
                className={`font-mono-telemetry text-[11px] px-2 py-0.5 rounded-full border shrink-0 ${
                  isLocalMode
                    ? 'border-[var(--border-strong)] bg-[var(--bg-recessed)] text-[var(--text-secondary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-recessed)] text-[var(--accent-live)]'
                }`}
              >
                {isLocalMode ? 'Local Mode' : 'Live'}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={onClearHistory}
                  className="min-h-[44px] sm:min-h-[34px] px-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-recessed)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Trash2 size={12} strokeWidth={1.75} aria-hidden="true" />
                  <span>Clear</span>
                </button>
              )}

              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close chat modal"
                  className="min-w-[44px] min-h-[44px] sm:min-w-[34px] sm:min-h-[34px] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-recessed)] hover:border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X size={15} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </Dialog.Close>
            </div>
          </motion.header>

          {isLocalMode && statusNotice && (
            <div className="px-4 py-2 border-b border-[var(--border-hairline)] bg-[var(--bg-recessed)] flex flex-wrap items-center justify-between gap-2 shrink-0">
              <span className="text-xs text-[var(--text-secondary)]">{statusNotice}</span>
              <button
                type="button"
                onClick={onRetryLast}
                disabled={isStreaming}
                className="min-h-[44px] sm:min-h-[30px] px-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <RotateCcw size={12} strokeWidth={1.75} aria-hidden="true" />
                <span>Retry</span>
              </button>
            </div>
          )}

          {/* Middle Conversation Area */}
          <div
            className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5"
            aria-live="polite"
          >
            <motion.div
              initial={sectionInitial}
              animate={sectionAnimate}
              exit={sectionExit}
              transition={sectionTransition}
              className="min-h-full flex flex-col"
            >
            {messages.length === 0 ? (
              <div className="flex-1 flex flex-col justify-between gap-6">
                <div className="pt-2 space-y-1.5">
                  <p className="text-base font-medium text-[var(--text-primary)]">
                    Ask anything about my projects, stack, or open-source work.
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    Responses are grounded in my project dossiers, benchmarks, and merged PRs.
                  </p>
                </div>

                <div className="space-y-2 mt-auto">
                  <p className="font-mono-telemetry text-[11px] text-[var(--text-muted)]">
                    Suggested questions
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
              </div>
            ) : (
              <div className="space-y-6">
                {messages.map((msg) => (
                  <div key={msg.id}>
                    {msg.role === 'user' ? (
                      <div className="flex justify-end">
                        <div className="max-w-[82%] px-4 py-2.5 rounded-2xl rounded-br-sm bg-[var(--text-primary)] text-[var(--bg-canvas)] text-sm leading-relaxed">
                          {msg.content}
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2.5 py-0.5">
                        <div className="flex items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className="h-7 w-7 rounded-full border border-[var(--border-strong)] bg-[var(--bg-recessed)] font-mono-telemetry text-[11px] font-semibold text-[var(--text-primary)] inline-flex items-center justify-center shrink-0"
                          >
                            AR
                          </span>
                          <span className="text-xs font-semibold text-[var(--text-primary)]">
                            Aditya&apos;s Twin
                          </span>
                          {msg.sourceMode === 'fallback' && (
                            <span className="font-mono-telemetry text-[11px] text-[var(--text-muted)]">
                              · Local Mode
                            </span>
                          )}
                          {msg.isStreaming && (
                            <span className="font-mono-telemetry text-[11px] text-[var(--accent-active)]">
                              · Streaming
                            </span>
                          )}
                        </div>

                        <div className="pl-0 sm:pl-9 space-y-3">
                          <TwinMarkdownBody content={msg.content} isStreaming={msg.isStreaming} />

                          {!msg.isStreaming && msg.actionChips.length > 0 && (
                            <div className="flex flex-wrap gap-2 pt-1">
                              {msg.actionChips.map((chip) => (
                                <button
                                  key={`${msg.id}-${chip.label}`}
                                  type="button"
                                  onClick={() => onExecuteAction(chip)}
                                  className="min-h-[44px] sm:min-h-[34px] px-3 rounded-full border border-[var(--border-strong)] bg-[var(--bg-recessed)] hover:border-[var(--accent-active)] text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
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
                      </div>
                    )}
                  </div>
                ))}
                <div ref={scrollEndRef} />
              </div>
            )}
            </motion.div>
          </div>

          {/* Pinned Bottom Composer */}
          <motion.form
            initial={sectionInitial}
            animate={sectionAnimate}
            exit={sectionExit}
            transition={sectionTransition}
            onSubmit={handleSubmit}
            className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 space-y-2 shrink-0"
          >
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] px-3.5 py-2 flex items-center gap-2 transition-colors focus-within:border-[var(--accent-active)] focus-within:ring-2 focus-within:ring-[var(--accent-active)]/20">
              <label htmlFor="twin-command-input" className="sr-only">
                Message Aditya&apos;s AI Twin
              </label>
              <input
                ref={inputRef}
                id="twin-command-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={MAX_TWIN_PROMPT_CHARS}
                placeholder="Ask about LangGraph, Credit HITL, PaySim, or OSS PRs..."
                className="twin-composer-input flex-1 min-w-0 min-h-[44px] sm:min-h-[36px] bg-transparent border-0 shadow-none text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />

              {isStreaming ? (
                <button
                  type="button"
                  onClick={onStopStreaming}
                  className="min-h-[44px] sm:min-h-[34px] px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-hover)] text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0"
                >
                  <Square size={12} strokeWidth={1.75} aria-hidden="true" />
                  <span>Stop</span>
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={input.trim().length === 0}
                  aria-label="Send message"
                  className="min-w-[44px] min-h-[44px] sm:min-w-[34px] sm:min-h-[34px] px-2.5 rounded-lg bg-[var(--text-primary)] text-[var(--bg-canvas)] disabled:opacity-35 disabled:cursor-not-allowed inline-flex items-center justify-center cursor-pointer transition-opacity shrink-0"
                >
                  <CornerDownLeft size={14} strokeWidth={1.75} aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 px-0.5">
              <span className="hidden sm:inline font-mono-telemetry text-[11px] text-[var(--text-muted)]">
                Esc to close
              </span>
              <span className="ml-auto sm:ml-0 font-mono-telemetry text-[11px] tabular-nums text-[var(--text-muted)]">
                {input.length}/{MAX_TWIN_PROMPT_CHARS}
              </span>
            </div>
          </motion.form>
                </motion.div>
              </Dialog.Content>
            </div>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
