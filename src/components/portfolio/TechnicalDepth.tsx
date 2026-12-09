import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import type Lenis from 'lenis';
import { TECHNICAL_DEPTH_TOPICS } from '../../data/portfolioData';
import { EASE_EDITORIAL, MOTION_DURATION } from '../../lib/motionTokens';
import { initSectionChoreography } from '../../lib/choreography';

const TOPIC_TO_PROJECT: Record<string, { id: string; name: string }> = {
  'multi-tenant': { id: 'readr', name: 'Readr' },
  'auth-rbac': { id: 'enrich-hub', name: 'Enrich Kitchen Studio Hub' },
  'api-integrations': { id: 'leadcopilot', name: 'LeadCopilot' },
  'ai-rag': { id: 'obsidian', name: 'OBSIDIAN' },
  'database-modeling': { id: 'pc-builder-erp', name: 'PC Builder & Retail ERP' },
  reliability: { id: 'leadcopilot', name: 'LeadCopilot' },
};

const KEYWORDS = new Set([
  'export',
  'async',
  'function',
  'const',
  'if',
  'return',
  'throw',
  'new',
  'await',
  'as',
  'typeof',
  'keyof',
]);

function HighlightedCode({ code }: { code: string }) {
  const lines = code.split('\n');

  return (
    <pre className="p-5 overflow-x-auto text-xs font-mono leading-relaxed text-text">
      <code>
        {lines.map((line, lineIndex) => {
          const tokens = line.split(/(\s+|[(){}[\].,:;=<>/'])/g);
          return (
            <div key={lineIndex} className="flex">
              <span
                className="w-7 shrink-0 select-none text-text-subtle/60 tabular-nums"
                aria-hidden="true"
              >
                {lineIndex + 1}
              </span>
              <span>
                {tokens.map((token, idx) => {
                  if (KEYWORDS.has(token)) {
                    return (
                      <span key={idx} className="text-accent">
                        {token}
                      </span>
                    );
                  }
                  if (token.startsWith("'") || token.startsWith('`')) {
                    return (
                      <span key={idx} className="text-emerald-300">
                        {token}
                      </span>
                    );
                  }
                  return <span key={idx}>{token}</span>;
                })}
              </span>
            </div>
          );
        })}
      </code>
    </pre>
  );
}

interface TechnicalDepthProps {
  activeTopicId?: string;
  onSelectTopicId?: (id: string) => void;
}

export default function TechnicalDepth({
  activeTopicId,
  onSelectTopicId,
}: TechnicalDepthProps) {
  const [internalId, setInternalId] = useState<string>(TECHNICAL_DEPTH_TOPICS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    return initSectionChoreography(el);
  }, []);

  const activeId = activeTopicId ?? internalId;
  const setActiveId = (id: string) => {
    setInternalId(id);
    onSelectTopicId?.(id);
  };

  const activeTopic =
    TECHNICAL_DEPTH_TOPICS.find((t) => t.id === activeId) ?? TECHNICAL_DEPTH_TOPICS[0];
  const linkedProject = TOPIC_TO_PROJECT[activeTopic.id];

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeTopic.codeSnippet);
      setCopiedId(activeTopic.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Fallback ignored if clipboard is unavailable
    }
  };

  const jumpToProject = (projectId: string) => {
    const el = document.getElementById(`project-${projectId}`);
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) {
      lenis.scrollTo(el, { offset: -72, duration: 0.95 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="depth"
      className="py-20 sm:py-28 bg-surface bg-surface-depth border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-border">
          <div className="space-y-3">
            <p
              data-reveal="eyebrow"
              className="text-xs font-mono uppercase tracking-widest text-accent"
            >
              05 · Technical Depth
            </p>
            <h2
              data-reveal="heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.08] text-text"
            >
              How the underlying systems are engineered.
            </h2>
          </div>

          <p
            data-reveal="body"
            className="text-sm sm:text-base text-text-muted max-w-md leading-relaxed"
          >
            Selected architectural patterns applied across multi-tenant applications, APIs, databases, and AI pipelines.
          </p>
        </div>

        {/* Interactive Explorer */}
        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Topic Selector */}
          <div
            className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0"
            role="tablist"
            aria-label="Technical engineering domains"
          >
            {TECHNICAL_DEPTH_TOPICS.map((topic, index) => {
              const isActive = topic.id === activeId;
              return (
                <button
                  key={topic.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-reveal="bullet"
                  onClick={() => setActiveId(topic.id)}
                  className={`shrink-0 lg:w-full text-left px-4 py-3.5 rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-3 active:scale-[0.99] ${
                    isActive
                      ? 'bg-bg border-accent/60 text-text'
                      : 'bg-bg-deep/60 border-border hover:border-border-strong text-text-muted hover:text-text'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs font-mono tabular-nums ${
                        isActive ? 'text-accent' : 'text-text-subtle'
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span className="text-sm font-medium whitespace-nowrap">
                      {topic.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Topic Detail */}
          <div
            role="tabpanel"
            className="lg:col-span-8 rounded-xl bg-bg border border-border overflow-hidden"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTopic.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: MOTION_DURATION.micro, ease: EASE_EDITORIAL }}
                className="p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-2 max-w-2xl">
                    <span className="text-xs font-mono text-accent uppercase tracking-wider">
                      {activeTopic.label}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-text">
                      {activeTopic.title}
                    </h3>
                    <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                      {activeTopic.summary}
                    </p>
                  </div>

                  {linkedProject && (
                    <button
                      type="button"
                      onClick={() => jumpToProject(linkedProject.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-text-muted hover:text-accent transition-colors cursor-pointer shrink-0"
                    >
                      <span>Applied in {linkedProject.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Connected 3-Stage Flow */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  {activeTopic.layers.map((layer, idx) => (
                    <div
                      key={layer.name}
                      className="p-4 rounded-lg bg-surface border border-border space-y-1.5 relative"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-mono text-accent">
                          0{idx + 1} · {layer.name}
                        </span>
                        {idx < activeTopic.layers.length - 1 && (
                          <ArrowRight
                            className="hidden sm:block w-3.5 h-3.5 text-text-subtle"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <p className="text-xs text-text-muted leading-relaxed">
                        {layer.detail}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Syntax-Highlighted Pattern with Copy */}
                <div className="rounded-lg bg-bg-deep border border-border overflow-hidden">
                  <div className="px-4 py-2.5 border-b border-border flex items-center justify-between text-xs font-mono text-text-subtle">
                    <span>{activeTopic.codeTitle}</span>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1.5 text-text-muted hover:text-text transition-colors cursor-pointer"
                    >
                      {copiedId === activeTopic.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-positive" />
                          <span className="text-positive">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <HighlightedCode code={activeTopic.codeSnippet} />
                </div>

                {/* Engineering Trade-off */}
                <div className="p-4 rounded-lg bg-surface/60 border border-border text-xs sm:text-sm text-text-muted leading-relaxed">
                  <span className="font-mono text-text font-medium">Trade-off: </span>
                  {activeTopic.tradeoff}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
