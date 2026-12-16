import { useCallback, useRef, useState } from 'react';
import { TWIN_FALLBACK_ENTRIES, TWIN_GENERAL_FALLBACK } from '../data/portfolio';
import type { SystemId, TwinActionChip, TwinFallbackEntry } from '../types/portfolio';

export const MAX_TWIN_PROMPT_CHARS = 300;

export type TwinStatusMode = 'idle' | 'live' | 'fallback' | 'rate-limited';

export interface TwinMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  actionChips: TwinActionChip[];
  sourceMode?: 'live' | 'fallback';
  isStreaming?: boolean;
}

const VALID_ACTION_MAP: Record<string, TwinActionChip> = {
  'career-twin': {
    type: 'open-dossier',
    label: 'Open Career Twin Dossier',
    systemId: 'career-twin',
  },
  'credit-due-diligence': {
    type: 'open-dossier',
    label: 'Open Credit Agent Dossier',
    systemId: 'credit-due-diligence',
  },
  'credit-risk-api': {
    type: 'open-dossier',
    label: 'Open Credit Risk API Dossier',
    systemId: 'credit-risk-api',
  },
  'paysim-fraud': {
    type: 'open-dossier',
    label: 'Inspect PaySim Fraud Dossier',
    systemId: 'paysim-fraud',
  },
  'finbert-classifier': {
    type: 'open-dossier',
    label: 'Inspect FinBERT Dossier',
    systemId: 'finbert-classifier',
  },
  'hitl-demo': {
    type: 'run-hitl-demo',
    label: 'Simulate High-Risk HITL Gate',
    mode: 'high-risk',
  },
  'open-source': {
    type: 'scroll-section',
    label: 'Jump to Open Source Ledger',
    sectionId: 'open-source',
  },
  stack: {
    type: 'scroll-section',
    label: 'View Proof-Linked Stack',
    sectionId: 'stack',
  },
};

function resolveDeterministicFallback(prompt: string): TwinFallbackEntry {
  const normalized = prompt.toLowerCase();
  let bestEntry: TwinFallbackEntry | null = null;
  let bestScore = 0;

  for (const entry of TWIN_FALLBACK_ENTRIES) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (normalized.includes(kw)) {
        score += kw.length > 4 ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  return bestEntry && bestScore > 0 ? bestEntry : TWIN_GENERAL_FALLBACK;
}

function parseActionsFromText(rawText: string): {
  cleanText: string;
  actionChips: TwinActionChip[];
} {
  const actionPattern = /\n?ACTIONS:\s*\[([^\]]*)\]\s*$/i;
  const match = rawText.match(actionPattern);

  if (!match) {
    // Strip partial trailing ACTIONS:[ token while streaming
    const partialText = rawText.replace(/\n?ACTIONS:\s*\[[^\]]*$/i, '').trimEnd();
    return { cleanText: partialText, actionChips: [] };
  }

  const cleanText = rawText.slice(0, match.index).trimEnd();
  const rawIds = match[1]
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);

  const seen = new Set<string>();
  const actionChips: TwinActionChip[] = [];

  for (const id of rawIds) {
    if (seen.has(id)) continue;
    const mapped = VALID_ACTION_MAP[id as SystemId | string];
    if (mapped) {
      seen.add(id);
      actionChips.push(mapped);
    }
  }

  return { cleanText, actionChips: actionChips.slice(0, 3) };
}

function createId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function useTwinChat() {
  const [messages, setMessages] = useState<TwinMessage[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [statusMode, setStatusMode] = useState<TwinStatusMode>('idle');
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const lastPromptRef = useRef<string>('');

  const stopStreaming = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setIsStreaming(false);
    setMessages((prev) =>
      prev.map((msg) => (msg.isStreaming ? { ...msg, isStreaming: false } : msg))
    );
  }, []);

  const clearHistory = useCallback(() => {
    stopStreaming();
    setMessages([]);
    setStatusMode('idle');
    setStatusNotice(null);
    lastPromptRef.current = '';
  }, [stopStreaming]);

  const sendMessage = useCallback(
    async (rawInput: string) => {
      const prompt = rawInput.trim().slice(0, MAX_TWIN_PROMPT_CHARS);
      if (!prompt || isStreaming) return;

      lastPromptRef.current = prompt;
      const userMsgId = createId('user');
      const assistantMsgId = createId('twin');

      const historySnapshot = messages
        .filter((m) => !m.isStreaming && m.content.trim().length > 0)
        .slice(-6)
        .map((m) => ({ role: m.role, content: m.content }));

      setMessages((prev) => [
        ...prev,
        { id: userMsgId, role: 'user', content: prompt, actionChips: [] },
        {
          id: assistantMsgId,
          role: 'assistant',
          content: '',
          actionChips: [],
          sourceMode: 'live',
          isStreaming: true,
        },
      ]);

      setIsStreaming(true);
      setStatusNotice(null);

      const controller = new AbortController();
      abortRef.current = controller;

      const applyFallback = (mode: 'fallback' | 'rate-limited', notice: string) => {
        const resolved = resolveDeterministicFallback(prompt);
        setStatusMode(mode);
        setStatusNotice(notice);
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMsgId
              ? {
                  ...msg,
                  content: resolved.answerMarkdown,
                  actionChips: resolved.actionChips,
                  sourceMode: 'fallback',
                  isStreaming: false,
                }
              : msg
          )
        );
      };

      try {
        const res = await fetch('/api/twin', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt, history: historySnapshot }),
          signal: controller.signal,
        });

        if (res.status === 429) {
          applyFallback(
            'rate-limited',
            'Rate limit reached (12 req / 10m). Showing grounded local dossier.'
          );
          return;
        }

        if (!res.ok || !res.body) {
          applyFallback(
            'fallback',
            'Live Twin endpoint unavailable here. Showing grounded local dossier.'
          );
          return;
        }

        setStatusMode('live');
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let accumulated = '';

        const processSseLine = (rawLine: string) => {
          const line = rawLine.trim();
          if (!line.startsWith('data:')) return;
          const payload = line.slice(5).trim();
          if (!payload || payload === '[DONE]') return;

          try {
            const parsed = JSON.parse(payload) as { text?: string; error?: string };
            if (parsed.text) {
              accumulated += parsed.text;
              const { cleanText, actionChips } = parseActionsFromText(accumulated);
              setMessages((prev) =>
                prev.map((msg) =>
                  msg.id === assistantMsgId
                    ? {
                        ...msg,
                        content: cleanText,
                        actionChips,
                        sourceMode: 'live',
                        isStreaming: true,
                      }
                    : msg
                )
              );
            }
          } catch {
            // Ignore non-JSON frames.
          }
        };

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() ?? '';

          for (const rawLine of lines) {
            processSseLine(rawLine);
          }
        }

        buffer += decoder.decode();
        if (buffer.trim().length > 0) {
          for (const rawLine of buffer.split('\n')) {
            processSseLine(rawLine);
          }
        }

        if (!accumulated.trim()) {
          applyFallback(
            'fallback',
            'Live stream returned empty payload. Showing grounded local dossier.'
          );
          return;
        }

        const { cleanText, actionChips } = parseActionsFromText(accumulated);
        const fallbackChips =
          actionChips.length > 0 ? actionChips : resolveDeterministicFallback(prompt).actionChips;

        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMsgId
              ? {
                  ...msg,
                  content: cleanText,
                  actionChips: fallbackChips,
                  sourceMode: 'live',
                  isStreaming: false,
                }
              : msg
          )
        );
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === assistantMsgId
                ? {
                    ...msg,
                    content: msg.content || 'Generation stopped.',
                    isStreaming: false,
                  }
                : msg
            )
          );
          return;
        }

        applyFallback(
          'fallback',
          'Live Twin endpoint unreachable. Showing grounded local dossier.'
        );
      } finally {
        if (abortRef.current === controller) {
          abortRef.current = null;
        }
        setIsStreaming(false);
      }
    },
    [isStreaming, messages]
  );

  const retryLast = useCallback(() => {
    if (!lastPromptRef.current || isStreaming) return;
    void sendMessage(lastPromptRef.current);
  }, [isStreaming, sendMessage]);

  return {
    messages,
    isStreaming,
    statusMode,
    statusNotice,
    sendMessage,
    stopStreaming,
    retryLast,
    clearHistory,
  } as const;
}
