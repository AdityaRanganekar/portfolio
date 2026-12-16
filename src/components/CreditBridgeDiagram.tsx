import { useEffect, useId, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  GitBranch,
  Lock,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CREDIT_HITL_SCENARIOS } from '../data/portfolio';
import type { HitlScenarioMode } from '../types/portfolio';

interface CreditBridgeDiagramProps {
  mode: HitlScenarioMode;
  onModeChange: (mode: HitlScenarioMode) => void;
}

type SimulationStage =
  | 'intake'
  | 'scoring'
  | 'evaluating'
  | 'auto-cleared'
  | 'hitl-paused'
  | 'authorized'
  | 'rejected';

function ActiveSignalEdge({
  d,
  stroke,
  markerEnd,
  strokeWidth = 2,
  duration = 0.4,
  shouldReduceMotion,
}: {
  d: string;
  stroke: string;
  markerEnd: string;
  strokeWidth?: number;
  duration?: number;
  shouldReduceMotion: boolean | null;
}) {
  return (
    <>
      <motion.path
        d={d}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        markerEnd={markerEnd}
        initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: shouldReduceMotion ? 0 : duration }}
      />
      {!shouldReduceMotion && (
        <motion.path
          d={d}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth + 1}
          strokeLinecap="round"
          strokeDasharray="10 26"
          opacity={0.7}
          initial={{ strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: -36 }}
          transition={{
            duration: 1.15,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      )}
    </>
  );
}

export function CreditBridgeDiagram({ mode, onModeChange }: CreditBridgeDiagramProps) {
  const shouldReduceMotion = useReducedMotion();
  const svgScopeId = useId();
  const [runNonce, setRunNonce] = useState(0);
  const [stage, setStage] = useState<SimulationStage>(() =>
    shouldReduceMotion
      ? mode === 'low-risk'
        ? 'auto-cleared'
        : 'hitl-paused'
      : 'intake'
  );

  const scenario = CREDIT_HITL_SCENARIOS[mode];

  useEffect(() => {
    if (shouldReduceMotion) {
      setStage(mode === 'low-risk' ? 'auto-cleared' : 'hitl-paused');
      return;
    }

    setStage('intake');
    const t1 = window.setTimeout(() => setStage('scoring'), 520);
    const t2 = window.setTimeout(() => setStage('evaluating'), 1120);
    const t3 = window.setTimeout(
      () => setStage(mode === 'low-risk' ? 'auto-cleared' : 'hitl-paused'),
      1720
    );

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [mode, runNonce, shouldReduceMotion]);

  const handleModeSwitch = (nextMode: HitlScenarioMode) => {
    if (nextMode === mode) {
      setRunNonce((n) => n + 1);
      return;
    }
    onModeChange(nextMode);
  };

  const handleReplay = () => {
    setRunNonce((n) => n + 1);
  };

  const handleAuthorize = () => {
    if (mode !== 'high-risk' || stage !== 'hitl-paused') return;
    setStage('authorized');
  };

  const handleReject = () => {
    if (mode !== 'high-risk' || stage !== 'hitl-paused') return;
    setStage('rejected');
  };

  // Derive visible SSE log lines cleanly during render
  const visibleEventCount =
    stage === 'intake'
      ? 1
      : stage === 'scoring'
        ? 2
        : stage === 'evaluating'
          ? 3
          : 4;

  const extraTerminalLog =
    stage === 'authorized'
      ? 'event: synthesizer_node -> Approved with Covenants · Credit memo committed (200 OK)'
      : stage === 'rejected'
        ? 'event: human_review_node -> Declined · 409 Checkpoint Locked (immutable thread abort)'
        : null;

  const visibleLogs = [
    ...scenario.sseEvents.slice(0, visibleEventCount),
    ...(extraTerminalLog ? [extraTerminalLog] : []),
  ];

  // Derive checkpoint status label & tone
  const checkpointState =
    stage === 'intake'
      ? 'EXTRACTOR_NODE · ACTIVE'
      : stage === 'scoring'
        ? 'POST /predict_json · SCORING'
        : stage === 'evaluating'
          ? 'ROUTE_AFTER_SCORING'
          : stage === 'auto-cleared'
            ? 'BYPASSED · AUTO_CLEARED'
            : stage === 'hitl-paused'
              ? 'INTERRUPT · AWAITING REVIEW'
              : stage === 'authorized'
                ? 'RESUMED · COVENANTS ISSUED'
                : 'ABORTED · 409 CHECKPOINT LOCKED';

  const terminalOutcome =
    stage === 'auto-cleared'
      ? scenario.autoOutcomeLabel
      : stage === 'authorized'
        ? scenario.authorizeOutcomeLabel
        : stage === 'rejected'
          ? scenario.rejectOutcomeLabel
          : stage === 'hitl-paused'
            ? 'INTERRUPT · AWAITING REVIEW'
            : 'EXECUTING GRAPH...';

  const isEmeraldTerminal = stage === 'auto-cleared' || stage === 'authorized';
  const isHitlAmber = stage === 'hitl-paused';
  const isRejectedLock = stage === 'rejected';

  const isLowRiskBypassActive = mode === 'low-risk' && stage === 'auto-cleared';
  const isHighRiskGateEdgeActive =
    mode === 'high-risk' &&
    (stage === 'hitl-paused' || stage === 'authorized' || stage === 'rejected');

  return (
    <div id="credit-bridge" className="space-y-4">
      {/* Control Header: CSS GPU Segmented Switcher + Replay */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <GitBranch
            size={15}
            strokeWidth={1.75}
            className="text-[var(--accent-active)] shrink-0"
            aria-hidden="true"
          />
          <span className="font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
            Paired Microservice Topology · SSE + MemorySaver HITL
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <div
            role="tablist"
            aria-label="Credit risk simulation mode"
            className="relative grid grid-cols-2 p-1 rounded-2xl sm:rounded-full segment-track flex-1 sm:flex-initial sm:min-w-[430px]"
          >
            <div
              aria-hidden="true"
              className="absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-xl sm:rounded-full segment-thumb transition-transform duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
              style={{
                transform: mode === 'low-risk' ? 'translateX(0%)' : 'translateX(100%)',
              }}
            />
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'low-risk'}
              onClick={() => handleModeSwitch('low-risk')}
              className={`relative z-10 min-h-[44px] sm:min-h-[36px] px-2.5 sm:px-3.5 py-1 rounded-xl sm:rounded-full text-[11px] sm:text-xs font-medium cursor-pointer transition-colors flex flex-col sm:flex-row items-center justify-center sm:gap-1.5 leading-tight text-center ${
                mode === 'low-risk'
                  ? 'text-[var(--segment-text-active)]'
                  : 'text-[var(--segment-text-inactive)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span>Low-Risk Auto-Clear</span>
              <span className="font-mono-telemetry text-[10px] opacity-80">PD: 41.13%</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'high-risk'}
              onClick={() => handleModeSwitch('high-risk')}
              className={`relative z-10 min-h-[44px] sm:min-h-[36px] px-2.5 sm:px-3.5 py-1 rounded-xl sm:rounded-full text-[11px] sm:text-xs font-medium cursor-pointer transition-colors flex flex-col sm:flex-row items-center justify-center sm:gap-1.5 leading-tight text-center ${
                mode === 'high-risk'
                  ? 'text-[var(--segment-text-active)]'
                  : 'text-[var(--segment-text-inactive)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span>High-Risk HITL Escalation</span>
              <span className="font-mono-telemetry text-[10px] opacity-80">PD: 86.06%</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleReplay}
            className="min-h-[44px] sm:min-h-[36px] px-3 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
          >
            <RotateCcw size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>Replay</span>
          </button>
        </div>
      </div>

      {/* Recessed Blueprint SVG Bed */}
      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-mono-telemetry text-[var(--text-secondary)]">
            Borrower Profile: <strong className="text-[var(--text-primary)]">{scenario.applicantSummary}</strong>
          </span>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono-telemetry text-[11px] text-[var(--text-muted)]">
              {scenario.thresholdRule}
            </span>
            <span
              className={`font-mono-telemetry text-[11px] font-semibold px-2.5 py-0.5 rounded-full border inline-flex items-center gap-1.5 ${
                isHitlAmber
                  ? 'border-[var(--accent-hitl)] text-[var(--accent-hitl)] bg-[var(--bg-surface)]'
                  : isEmeraldTerminal
                    ? 'border-[var(--accent-live)] text-[var(--accent-live)] bg-[var(--bg-surface)]'
                    : 'border-[var(--border-hairline)] text-[var(--text-secondary)] bg-[var(--bg-surface)]'
              }`}
            >
              {(isHitlAmber || isEmeraldTerminal) && (
                <motion.span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${
                    isHitlAmber ? 'bg-[var(--accent-hitl)]' : 'bg-[var(--accent-live)]'
                  }`}
                  animate={shouldReduceMotion ? { opacity: 1 } : { opacity: [0.4, 1, 0.4] }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
                  }
                />
              )}
              <span>{checkpointState}</span>
            </span>
          </div>
        </div>

        {/* Desktop & Tablet SVG Bridge (>= 640px) */}
        <div className="hidden sm:block">
          <svg
            viewBox="0 0 760 236"
            className="w-full h-auto overflow-visible select-none"
            role="img"
            aria-label="Paired microservice diagram between Corporate Credit Due Diligence Agent and Credit Risk Scoring API"
          >
            <defs>
              <marker
                id={`${svgScopeId}-arrow`}
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto-start-reverse"
              >
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--border-strong)" />
              </marker>
              <marker
                id={`${svgScopeId}-arrow-cobalt`}
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto-start-reverse"
              >
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent-active)" />
              </marker>
              <marker
                id={`${svgScopeId}-arrow-emerald`}
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto-start-reverse"
              >
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent-live)" />
              </marker>
              <marker
                id={`${svgScopeId}-arrow-amber`}
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto-start-reverse"
              >
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent-hitl)" />
              </marker>
            </defs>

            {/* Microservice Boundary Labels */}
            <rect
              x={8}
              y={10}
              width={744}
              height={104}
              rx={16}
              fill="none"
              stroke="var(--border-hairline)"
              strokeDasharray="4 4"
            />
            <text
              x={20}
              y={24}
              fill="var(--text-muted)"
              fontSize="9.5"
              fontFamily="var(--font-mono)"
            >
              LANGGRAPH ORCHESTRATOR · CORPORATE CREDIT AGENT (SSE + MEMORYSAVER)
            </text>

            {/* Edge 1: Intake -> Credit Risk Scoring API (POST /predict_json) */}
            <path
              d="M 136 102 L 136 130 L 182 130 L 182 150"
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth={1.35}
              markerEnd={`url(#${svgScopeId}-arrow)`}
            />
            {stage !== 'intake' && (
              <ActiveSignalEdge
                key={`e1-${mode}-${runNonce}`}
                d="M 136 102 L 136 130 L 182 130 L 182 150"
                stroke="var(--accent-active)"
                markerEnd={`url(#${svgScopeId}-arrow-cobalt)`}
                shouldReduceMotion={shouldReduceMotion}
              />
            )}
            <text
              x={56}
              y={135}
              fill="var(--text-secondary)"
              fontSize="9.5"
              fontFamily="var(--font-mono)"
            >
              POST /predict_json
            </text>

            {/* Edge 2: Credit Risk Scoring API -> Risk Threshold Evaluator */}
            <path
              d="M 284 150 L 284 102"
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth={1.35}
              markerEnd={`url(#${svgScopeId}-arrow)`}
            />
            {(stage === 'evaluating' ||
              stage === 'auto-cleared' ||
              stage === 'hitl-paused' ||
              stage === 'authorized' ||
              stage === 'rejected') && (
              <ActiveSignalEdge
                key={`e2-${mode}-${runNonce}`}
                d="M 284 150 L 284 102"
                stroke="var(--accent-active)"
                markerEnd={`url(#${svgScopeId}-arrow-cobalt)`}
                shouldReduceMotion={shouldReduceMotion}
              />
            )}
            <text
              x={292}
              y={135}
              fill="var(--text-secondary)"
              fontSize="9.5"
              fontFamily="var(--font-mono)"
            >
              PD: {scenario.simulatedPd}
            </text>

            {/* Edge 3A: Low-Risk Bypass Arc (Evaluator -> Final Credit Memo) */}
            <path
              d="M 358 38 Q 490 2 612 38"
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth={1.25}
              strokeDasharray="3 3"
              markerEnd={`url(#${svgScopeId}-arrow)`}
            />
            {isLowRiskBypassActive && (
              <ActiveSignalEdge
                key={`e3a-${runNonce}`}
                d="M 358 38 Q 490 2 612 38"
                stroke="var(--accent-live)"
                strokeWidth={2.25}
                duration={0.45}
                markerEnd={`url(#${svgScopeId}-arrow-emerald)`}
                shouldReduceMotion={shouldReduceMotion}
              />
            )}

            {/* Edge 3B: High-Risk Escalation (Evaluator -> MemorySaver HITL Gate) */}
            <path
              d="M 376 67 L 412 67"
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth={1.35}
              markerEnd={`url(#${svgScopeId}-arrow)`}
            />
            {isHighRiskGateEdgeActive && (
              <ActiveSignalEdge
                key={`e3b-${runNonce}`}
                d="M 376 67 L 412 67"
                stroke={stage === 'hitl-paused' ? 'var(--accent-hitl)' : 'var(--accent-active)'}
                duration={0.35}
                markerEnd={
                  stage === 'hitl-paused'
                    ? `url(#${svgScopeId}-arrow-amber)`
                    : `url(#${svgScopeId}-arrow-cobalt)`
                }
                shouldReduceMotion={shouldReduceMotion}
              />
            )}

            {/* Edge 4: MemorySaver HITL Gate -> Final Credit Memo (Authorize) */}
            <path
              d="M 568 67 L 594 67"
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth={1.35}
              markerEnd={`url(#${svgScopeId}-arrow)`}
            />
            {stage === 'authorized' && (
              <ActiveSignalEdge
                key={`e4-${runNonce}`}
                d="M 568 67 L 594 67"
                stroke="var(--accent-live)"
                strokeWidth={2.25}
                duration={0.35}
                markerEnd={`url(#${svgScopeId}-arrow-emerald)`}
                shouldReduceMotion={shouldReduceMotion}
              />
            )}

            {/* Node 1: Application Intake & LangGraph Orchestrator */}
            <g>
              <rect
                x={16}
                y={34}
                width={168}
                height={66}
                rx={12}
                fill="var(--bg-surface)"
                stroke={stage === 'intake' ? 'var(--accent-active)' : 'var(--border-strong)'}
                strokeWidth={stage === 'intake' ? 1.75 : 1}
              />
              <text x={28} y={53} fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-mono)">
                01 · EXTRACTOR_NODE
              </text>
              <text x={28} y={71} fill="var(--text-primary)" fontSize="11.5" fontFamily="var(--font-sans)" fontWeight={600}>
                Application Intake &amp;
              </text>
              <text x={28} y={86} fill="var(--text-secondary)" fontSize="10.5" fontFamily="var(--font-sans)">
                LangGraph Orchestrator
              </text>
            </g>

            {/* Node 2: Credit Risk Scoring API (Paired Downstream Microservice) */}
            <g>
              <rect
                x={110}
                y={154}
                width={248}
                height={70}
                rx={12}
                fill="var(--bg-surface)"
                stroke={stage === 'scoring' ? 'var(--accent-active)' : 'var(--border-strong)'}
                strokeWidth={stage === 'scoring' ? 1.75 : 1}
              />
              <text x={124} y={173} fill="var(--accent-active)" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight={600}>
                02 · PAIRED SCORING MICROSERVICE
              </text>
              <text x={124} y={191} fill="var(--text-primary)" fontSize="12" fontFamily="var(--font-sans)" fontWeight={600}>
                Credit Risk Scoring API
              </text>
              <text x={124} y={208} fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">
                WoEEncoder + LogReg · 0.7109 ROC-AUC
              </text>
            </g>

            {/* Node 3: Risk Threshold Evaluator */}
            <g>
              <rect
                x={224}
                y={34}
                width={152}
                height={66}
                rx={12}
                fill="var(--bg-surface)"
                stroke={stage === 'evaluating' ? 'var(--accent-active)' : 'var(--border-strong)'}
                strokeWidth={stage === 'evaluating' ? 1.75 : 1}
              />
              <text x={236} y={53} fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-mono)">
                03 · POLICY ROUTER
              </text>
              <text x={236} y={71} fill="var(--text-primary)" fontSize="11.5" fontFamily="var(--font-sans)" fontWeight={600}>
                Risk Threshold
              </text>
              <text x={236} y={86} fill="var(--text-secondary)" fontSize="10.5" fontFamily="var(--font-sans)">
                Evaluator (&lt; 50% PD)
              </text>
            </g>

            {/* Node 4: MemorySaver HITL Gate */}
            <g>
              <rect
                x={416}
                y={34}
                width={152}
                height={66}
                rx={12}
                fill="var(--bg-surface)"
                stroke={
                  isHitlAmber
                    ? 'var(--accent-hitl)'
                    : isRejectedLock
                      ? 'var(--text-muted)'
                      : 'var(--border-hairline)'
                }
                strokeWidth={isHitlAmber ? 2 : 1}
                opacity={mode === 'low-risk' && stage === 'auto-cleared' ? 0.45 : 1}
              />
              <text
                x={428}
                y={53}
                fill={isHitlAmber ? 'var(--accent-hitl)' : 'var(--text-muted)'}
                fontSize="9.5"
                fontFamily="var(--font-mono)"
                fontWeight={600}
              >
                04 · {isHitlAmber ? 'INTERRUPT' : isRejectedLock ? '409 LOCKED' : 'CHECKPOINT'}
              </text>
              <text x={428} y={71} fill="var(--text-primary)" fontSize="11.5" fontFamily="var(--font-sans)" fontWeight={600}>
                MemorySaver
              </text>
              <text x={428} y={86} fill="var(--text-secondary)" fontSize="10.5" fontFamily="var(--font-sans)">
                HITL Gate
              </text>
            </g>

            {/* Node 5: Final Credit Memo & Decision */}
            <g>
              <rect
                x={598}
                y={34}
                width={146}
                height={66}
                rx={12}
                fill="var(--bg-surface)"
                stroke={
                  isEmeraldTerminal
                    ? 'var(--accent-live)'
                    : isRejectedLock
                      ? 'var(--border-strong)'
                      : 'var(--border-hairline)'
                }
                strokeWidth={isEmeraldTerminal ? 2 : 1}
                opacity={isRejectedLock ? 0.45 : 1}
              />
              <text
                x={610}
                y={53}
                fill={isEmeraldTerminal ? 'var(--accent-live)' : 'var(--text-muted)'}
                fontSize="9.5"
                fontFamily="var(--font-mono)"
                fontWeight={600}
              >
                05 · {isEmeraldTerminal ? 'COMMITTED' : 'SYNTHESIZER'}
              </text>
              <text x={610} y={71} fill="var(--text-primary)" fontSize="11.5" fontFamily="var(--font-sans)" fontWeight={600}>
                Final Credit Memo
              </text>
              <text x={610} y={86} fill="var(--text-secondary)" fontSize="10.5" fontFamily="var(--font-sans)">
                &amp; Decision
              </text>
            </g>
          </svg>
        </div>

        {/* Mobile Vertical Flow (< 640px) */}
        <div className="sm:hidden">
          {[
            {
              step: '01',
              title: 'Application Intake & LangGraph Orchestrator',
              sub: 'extractor_node · SSE stream start',
              active: stage === 'intake',
              connectorActive: stage !== 'intake',
              connectorColor: 'var(--accent-active)',
              connectorDashed: false,
            },
            {
              step: '02',
              title: 'Credit Risk Scoring API',
              sub: `POST /predict_json · WoEEncoder + LogReg · PD ${scenario.simulatedPd}`,
              active: stage === 'scoring',
              connectorActive:
                stage === 'evaluating' ||
                stage === 'auto-cleared' ||
                stage === 'hitl-paused' ||
                stage === 'authorized' ||
                stage === 'rejected',
              connectorColor: 'var(--accent-active)',
              connectorDashed: false,
            },
            {
              step: '03',
              title: 'Risk Threshold Evaluator',
              sub: scenario.thresholdRule,
              active: stage === 'evaluating',
              connectorActive:
                isHighRiskGateEdgeActive || isLowRiskBypassActive,
              connectorColor: isHitlAmber
                ? 'var(--accent-hitl)'
                : isLowRiskBypassActive
                  ? 'var(--accent-live)'
                  : 'var(--accent-active)',
              connectorDashed: mode === 'low-risk',
            },
            {
              step: '04',
              title: 'MemorySaver HITL Gate',
              sub:
                mode === 'low-risk'
                  ? 'Bypassed (< 50% PD policy ceiling)'
                  : stage === 'hitl-paused'
                    ? 'INTERRUPT · AWAITING REVIEW'
                    : stage === 'rejected'
                      ? 'Declined · 409 Checkpoint Locked'
                      : 'Human escalation checkpoint',
              active: stage === 'hitl-paused' || stage === 'rejected',
              amber: stage === 'hitl-paused',
              connectorActive: isEmeraldTerminal,
              connectorColor: 'var(--accent-live)',
              connectorDashed: mode === 'low-risk',
            },
            {
              step: '05',
              title: 'Final Credit Memo & Decision',
              sub: terminalOutcome,
              active: isEmeraldTerminal,
              emerald: isEmeraldTerminal,
              connectorActive: false,
              connectorColor: 'var(--accent-live)',
              connectorDashed: false,
            },
          ].map((item, idx, arr) => (
            <div key={item.step} className="flex flex-col">
              <div
                className={`rounded-xl border p-3 bg-[var(--bg-surface)] ${
                  item.amber
                    ? 'border-[var(--accent-hitl)]'
                    : item.emerald
                      ? 'border-[var(--accent-live)]'
                      : item.active
                        ? 'border-[var(--accent-active)]'
                        : 'border-[var(--border-hairline)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--text-primary)]">
                    {item.step} · {item.title}
                  </span>
                </div>
                <p className="font-mono-telemetry text-[11px] text-[var(--text-secondary)] mt-1">
                  {item.sub}
                </p>
              </div>

              {idx < arr.length - 1 && (
                <div className="h-6 flex items-center justify-center" aria-hidden="true">
                  <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
                    <path
                      d="M 8 0 L 8 19"
                      stroke={item.connectorActive ? item.connectorColor : 'var(--border-strong)'}
                      strokeWidth={1.35}
                      strokeDasharray={item.connectorDashed ? '3 3' : undefined}
                      strokeOpacity={item.connectorActive ? 0.35 : 1}
                    />
                    {item.connectorActive && !shouldReduceMotion && (
                      <motion.path
                        d="M 8 0 L 8 19"
                        stroke={item.connectorColor}
                        strokeWidth={2}
                        strokeDasharray="4 6"
                        strokeLinecap="round"
                        initial={{ strokeDashoffset: 0 }}
                        animate={{ strokeDashoffset: -10 }}
                        transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
                      />
                    )}
                    <path
                      d="M 4.5 16.5 L 8 21.5 L 11.5 16.5"
                      stroke={item.connectorActive ? item.connectorColor : 'var(--border-strong)'}
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Interactive HITL Action Gate */}
        {mode === 'high-risk' && (
          <div
            className={`rounded-xl border p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3 bg-[var(--bg-surface)] ${
              isHitlAmber
                ? 'border-[var(--accent-hitl)]'
                : isEmeraldTerminal
                  ? 'border-[var(--accent-live)]'
                  : 'border-[var(--border-hairline)]'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {isHitlAmber ? (
                <AlertTriangle
                  size={16}
                  strokeWidth={1.75}
                  className="text-[var(--accent-hitl)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              ) : isEmeraldTerminal ? (
                <CheckCircle2
                  size={16}
                  strokeWidth={1.75}
                  className="text-[var(--accent-live)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              ) : isRejectedLock ? (
                <Lock
                  size={16}
                  strokeWidth={1.75}
                  className="text-[var(--text-secondary)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              ) : (
                <ShieldAlert
                  size={16}
                  strokeWidth={1.75}
                  className="text-[var(--accent-active)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              )}

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`font-mono-telemetry text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                      isHitlAmber
                        ? 'border-[var(--accent-hitl)] text-[var(--accent-hitl)] bg-[var(--bg-recessed)]'
                        : isEmeraldTerminal
                          ? 'border-[var(--accent-live)] text-[var(--accent-live)] bg-[var(--bg-recessed)]'
                          : 'border-[var(--border-strong)] text-[var(--text-primary)] bg-[var(--bg-recessed)]'
                    }`}
                  >
                    {isHitlAmber
                      ? 'INTERRUPT · AWAITING REVIEW'
                      : isEmeraldTerminal
                        ? 'Approved with Covenants'
                        : isRejectedLock
                          ? 'Declined · 409 Checkpoint Locked'
                          : 'SCORING ESCALATION'}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)] mt-1.5">
                  {isHitlAmber
                    ? 'Execution paused at MemorySaver checkpoint. Select committee action to resume or lock thread.'
                    : isEmeraldTerminal
                      ? 'Human review approved escalation. Packet resumed into synthesizer_node with covenant terms.'
                      : isRejectedLock
                        ? 'Branch terminated cleanly. Thread checkpoint locked against duplicate replay (HTTP 409).'
                        : 'Evaluating borrower leverage metrics through Credit Risk Scoring API...'}
                </p>
              </div>
            </div>

            {isHitlAmber && (
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleAuthorize}
                  className="min-h-[44px] sm:min-h-[38px] flex-1 sm:flex-initial px-3.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                >
                  <ShieldCheck size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>Authorize Escalation</span>
                </button>
                <button
                  type="button"
                  onClick={handleReject}
                  className="min-h-[44px] sm:min-h-[38px] flex-1 sm:flex-initial px-3.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-recessed)] hover:bg-[var(--bg-surface-hover)] text-[var(--text-primary)] text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                >
                  <Lock size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>Reject Application</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Live Telemetry Readout Strip */}
        <div
          aria-live="polite"
          className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--border-hairline)] border border-[var(--border-hairline)] rounded-xl overflow-hidden"
        >
          <div className="bg-[var(--bg-surface)] px-3.5 py-2.5">
            <span className="font-mono-telemetry text-[10px] uppercase tracking-wider text-[var(--text-muted)] block">
              Simulated PD (POST /predict_json)
            </span>
            <span className="font-mono-telemetry text-sm font-semibold text-[var(--text-primary)] mt-0.5 block">
              PD: {scenario.simulatedPd}
            </span>
          </div>

          <div className="bg-[var(--bg-surface)] px-3.5 py-2.5">
            <span className="font-mono-telemetry text-[10px] uppercase tracking-wider text-[var(--text-muted)] block">
              LangGraph Checkpoint State
            </span>
            <span
              className={`font-mono-telemetry text-xs font-semibold mt-1 block ${
                isHitlAmber
                  ? 'text-[var(--accent-hitl)]'
                  : isEmeraldTerminal
                    ? 'text-[var(--accent-live)]'
                    : 'text-[var(--accent-active)]'
              }`}
            >
              {checkpointState}
            </span>
          </div>

          <div className="bg-[var(--bg-surface)] px-3.5 py-2.5">
            <span className="font-mono-telemetry text-[10px] uppercase tracking-wider text-[var(--text-muted)] block">
              Decision Output
            </span>
            <span
              className={`font-mono-telemetry text-xs font-semibold mt-1 block ${
                isEmeraldTerminal
                  ? 'text-[var(--accent-live)]'
                  : isHitlAmber
                    ? 'text-[var(--accent-hitl)]'
                    : 'text-[var(--text-primary)]'
              }`}
            >
              {terminalOutcome}
            </span>
          </div>
        </div>

        {/* Real-Time SSE Event Log */}
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 space-y-1.5">
          <span className="font-mono-telemetry text-[10px] uppercase tracking-wider text-[var(--text-muted)] block">
            SSE Telemetry Event Stream
          </span>
          <div className="space-y-1">
            {visibleLogs.map((entry) => (
              <div
                key={entry}
                className="font-mono-telemetry text-[11px] text-[var(--text-secondary)] break-words"
              >
                {entry}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
