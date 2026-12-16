import { useId, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Cpu, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CAREER_TWIN_DAG_NODES } from '../data/portfolio';

interface DagNodeCoord {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface DagEdgeSpec {
  id: string;
  from: string;
  to: string;
  d: string;
}

const NODE_COORDS: Record<string, DagNodeCoord> = {
  'profile-agent': { x: 16, y: 18, w: 186, h: 66 },
  'market-agent': { x: 237, y: 18, w: 186, h: 66 },
  'jd-extractor': { x: 458, y: 18, w: 186, h: 66 },
  'gap-agent': { x: 16, y: 142, w: 186, h: 66 },
  'recommendation-agent': { x: 237, y: 142, w: 186, h: 66 },
  validator: { x: 458, y: 142, w: 186, h: 66 },
};

const DAG_EDGES: DagEdgeSpec[] = [
  {
    id: 'profile-to-market',
    from: 'profile-agent',
    to: 'market-agent',
    d: 'M 202 51 L 233 51',
  },
  {
    id: 'market-to-jd',
    from: 'market-agent',
    to: 'jd-extractor',
    d: 'M 423 51 L 454 51',
  },
  {
    id: 'profile-to-gap',
    from: 'profile-agent',
    to: 'gap-agent',
    d: 'M 92 84 L 92 138',
  },
  {
    id: 'jd-to-gap',
    from: 'jd-extractor',
    to: 'gap-agent',
    d: 'M 551 84 L 551 105 Q 551 113 543 113 L 136 113 Q 128 113 128 121 L 128 138',
  },
  {
    id: 'gap-to-rec',
    from: 'gap-agent',
    to: 'recommendation-agent',
    d: 'M 202 175 L 233 175',
  },
  {
    id: 'rec-to-val',
    from: 'recommendation-agent',
    to: 'validator',
    d: 'M 423 175 L 454 175',
  },
];

const SYSTEM_INVARIANTS = [
  'ONNX MiniLM-L6-v2',
  '0.9515 Spearman ρ',
  '4.5-yr half-life decay',
  'AHP CR < 0.10',
  '0.0% hallucinated URLs',
  '54-test suite',
] as const;

export function CareerTwinDag() {
  const [activeIndex, setActiveIndex] = useState(0);
  const svgScopeId = useId();
  const shouldReduceMotion = useReducedMotion();
  const svgNodeRefs = useRef<Array<SVGGElement | null>>([]);
  const mobileNodeRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const nodes = CAREER_TWIN_DAG_NODES;
  const activeNode = nodes[activeIndex] ?? nodes[0];
  const totalMappedTests = nodes.reduce((sum, item) => sum + item.mappedTests, 0);

  const selectIndex = (nextIndex: number, focusTarget?: 'svg' | 'mobile') => {
    const normalized = (nextIndex + nodes.length) % nodes.length;
    setActiveIndex(normalized);
    if (focusTarget === 'svg') {
      svgNodeRefs.current[normalized]?.focus();
    } else if (focusTarget === 'mobile') {
      mobileNodeRefs.current[normalized]?.focus();
    }
  };

  const handleKeyNavigation = (
    event: React.KeyboardEvent,
    index: number,
    focusTarget: 'svg' | 'mobile'
  ) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      selectIndex(index + 1, focusTarget);
      return;
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      selectIndex(index - 1, focusTarget);
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      selectIndex(index);
    }
  };

  return (
    <div
      id="career-twin-dag"
      className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
    >
      {/* Left/Top: Recessed Blueprint Bed */}
      <div className="lg:col-span-7 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Cpu
              size={14}
              strokeWidth={1.75}
              className="text-[var(--accent-active)] shrink-0"
              aria-hidden="true"
            />
            <span className="font-mono-telemetry text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
              LangGraph 6-Node Execution DAG
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono-telemetry text-[11px] text-[var(--text-muted)] px-2 py-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              0{activeNode.step} / 0{nodes.length}
            </span>
            <button
              type="button"
              onClick={() => selectIndex(activeIndex - 1)}
              aria-label="Previous DAG node"
              className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer transition-colors"
            >
              <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => selectIndex(activeIndex + 1)}
              className="min-h-[44px] sm:min-h-[36px] px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-hover)] text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
            >
              <span>Next Node</span>
              <ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Desktop & Tablet SVG Topology Schematic (>= 640px) */}
        <div className="hidden sm:block">
          <svg
            viewBox="0 0 660 226"
            className="w-full h-auto overflow-visible select-none"
            role="group"
            aria-label="Agentic Career Twin 6-node LangGraph DAG"
          >
            <defs>
              <marker
                id={`${svgScopeId}-arrow-muted`}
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
                id={`${svgScopeId}-arrow-active`}
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent-active)" />
              </marker>
            </defs>

            {/* Static architectural grid subtle guide */}
            {DAG_EDGES.map((edge) => {
              const isIncoming = edge.to === activeNode.id;
              const isOutgoing = edge.from === activeNode.id;
              const isActiveEdge = isIncoming || isOutgoing;

              return (
                <g key={edge.id}>
                  <path
                    d={edge.d}
                    fill="none"
                    stroke="var(--border-strong)"
                    strokeWidth={1.25}
                    strokeDasharray={edge.id === 'profile-to-gap' ? '3 3' : undefined}
                    markerEnd={`url(#${svgScopeId}-arrow-muted)`}
                  />
                  {isActiveEdge && (
                    <motion.path
                      key={`${edge.id}-${activeNode.id}`}
                      d={edge.d}
                      fill="none"
                      stroke="var(--accent-active)"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeOpacity={isOutgoing ? 1 : 0.85}
                      markerEnd={`url(#${svgScopeId}-arrow-active)`}
                      initial={{ pathLength: shouldReduceMotion ? 1 : 0, opacity: shouldReduceMotion ? 1 : 0.4 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: shouldReduceMotion ? 0 : 0.36, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                </g>
              );
            })}

            {nodes.map((node, index) => {
              const box = NODE_COORDS[node.id];
              const isSelected = node.id === activeNode.id;
              const isConnected =
                activeNode.nextNodeIds.includes(node.id) || node.nextNodeIds.includes(activeNode.id);

              return (
                <g
                  key={node.id}
                  ref={(el) => {
                    svgNodeRefs.current[index] = el;
                  }}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`Stage 0${node.step}: ${node.name}, ${node.role}`}
                  onClick={() => selectIndex(index)}
                  onKeyDown={(e) => handleKeyNavigation(e, index, 'svg')}
                  className="cursor-pointer"
                >
                  <rect
                    x={box.x}
                    y={box.y}
                    width={box.w}
                    height={box.h}
                    rx={12}
                    fill={isSelected ? 'var(--bg-surface-hover)' : 'var(--bg-surface)'}
                    stroke={
                      isSelected
                        ? 'var(--accent-active)'
                        : isConnected
                          ? 'var(--border-strong)'
                          : 'var(--border-hairline)'
                    }
                    strokeWidth={isSelected ? 1.75 : 1}
                  />
                  {isSelected && (
                    <rect
                      x={box.x - 3}
                      y={box.y - 3}
                      width={box.w + 6}
                      height={box.h + 6}
                      rx={14}
                      fill="none"
                      stroke="var(--accent-active)"
                      strokeOpacity={0.28}
                      strokeWidth={1.5}
                    />
                  )}

                  <text
                    x={box.x + 14}
                    y={box.y + 22}
                    fill={isSelected ? 'var(--accent-active)' : 'var(--text-muted)'}
                    fontSize="10.5"
                    fontFamily="var(--font-mono)"
                    fontWeight={600}
                  >
                    0{node.step} · {node.mappedTests} TESTS
                  </text>

                  <text
                    x={box.x + 14}
                    y={box.y + 42}
                    fill="var(--text-primary)"
                    fontSize="13.5"
                    fontFamily="var(--font-sans)"
                    fontWeight={600}
                  >
                    {node.name}
                  </text>

                  <text
                    x={box.x + 14}
                    y={box.y + 57}
                    fill="var(--text-secondary)"
                    fontSize="10"
                    fontFamily="var(--font-sans)"
                  >
                    {node.role.length > 28 ? `${node.role.slice(0, 26)}…` : node.role}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Mobile Vertical Directional Pipeline (< 640px) */}
        <div className="sm:hidden">
          {nodes.map((node, index) => {
            const isSelected = node.id === activeNode.id;
            const nextNode = nodes[index + 1];
            const isConnectorActive =
              Boolean(nextNode) && (isSelected || nextNode.id === activeNode.id);

            return (
              <div key={node.id} className="flex flex-col">
                <button
                  ref={(el) => {
                    mobileNodeRefs.current[index] = el;
                  }}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => selectIndex(index)}
                  onKeyDown={(e) => handleKeyNavigation(e, index, 'mobile')}
                  className={`w-full min-h-[52px] px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                    isSelected
                      ? 'border-[var(--accent-active)] bg-[var(--bg-surface)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono-telemetry text-[11px] font-semibold ${
                          isSelected ? 'text-[var(--accent-active)]' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        0{node.step}
                      </span>
                      <span className="text-sm font-semibold text-[var(--text-primary)] truncate">
                        {node.name}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] truncate mt-0.5">
                      {node.role}
                    </p>
                  </div>
                  <span className="font-mono-telemetry text-[11px] text-[var(--text-muted)] shrink-0">
                    {node.mappedTests} tests
                  </span>
                </button>

                {nextNode && (
                  <div className="h-6 flex items-center justify-center" aria-hidden="true">
                    <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
                      <path
                        d="M 8 0 L 8 19"
                        stroke={isConnectorActive ? 'var(--accent-active)' : 'var(--border-strong)'}
                        strokeWidth={1.35}
                        strokeOpacity={isConnectorActive ? 0.35 : 1}
                      />
                      {isConnectorActive && !shouldReduceMotion && (
                        <motion.path
                          d="M 8 0 L 8 19"
                          stroke="var(--accent-active)"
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
                        stroke={isConnectorActive ? 'var(--accent-active)' : 'var(--border-strong)'}
                        strokeWidth={1.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-hairline)]">
          <span className="font-mono-telemetry text-[11px] text-[var(--text-muted)]">
            Click any stage or use Left / Right arrow keys to inspect node contracts.
          </span>
          <span className="font-mono-telemetry text-[11px] text-[var(--accent-live)] inline-flex items-center gap-1.5">
            <CheckCircle2 size={12} strokeWidth={1.75} aria-hidden="true" />
            <span>{totalMappedTests} / 54 suite tests mapped</span>
          </span>
        </div>
      </div>

      {/* Right/Bottom: Node Inspector Card */}
      <div className="lg:col-span-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[var(--highlight-top)] p-5 flex flex-col justify-between gap-4">
        <motion.div
          key={activeNode.id}
          initial={{ opacity: shouldReduceMotion ? 1 : 0.45, y: shouldReduceMotion ? 0 : 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: [0.2, 0.8, 0.2, 1] }}
          className="space-y-4"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <span className="font-mono-telemetry text-[11px] text-[var(--accent-active)]">
                STAGE 0{activeNode.step} · NODE INSPECTOR
              </span>
              <h4 className="mt-1 text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                {activeNode.name}
              </h4>
              <p className="text-xs font-medium text-[var(--text-muted)] mt-0.5">
                {activeNode.role}
              </p>
            </div>
            <span className="font-mono-telemetry text-[11px] px-2.5 py-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-recessed)] text-[var(--accent-live)] shrink-0">
              {activeNode.mappedTests} / 54 tests
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {activeNode.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] p-3 space-y-1">
              <span className="font-mono-telemetry text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Input Contract
              </span>
              <p className="font-mono-telemetry text-xs text-[var(--text-primary)] leading-snug">
                {activeNode.inputContract}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] p-3 space-y-1">
              <span className="font-mono-telemetry text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Output Contract
              </span>
              <p className="font-mono-telemetry text-xs text-[var(--text-primary)] leading-snug">
                {activeNode.outputContract}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] p-3 flex items-start gap-2.5">
            <ShieldCheck
              size={15}
              strokeWidth={1.75}
              className="text-[var(--accent-active)] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-0.5">
              <span className="font-mono-telemetry text-[10px] uppercase tracking-wider text-[var(--text-muted)] block">
                Deterministic Guardrail
              </span>
              <p className="text-xs leading-relaxed text-[var(--text-primary)]">
                {activeNode.guardrail}
              </p>
            </div>
          </div>
        </motion.div>

        <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-wrap gap-1.5">
          {SYSTEM_INVARIANTS.map((item) => (
            <span
              key={item}
              className="font-mono-telemetry text-[10.5px] px-2 py-0.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-recessed)] text-[var(--text-secondary)]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
