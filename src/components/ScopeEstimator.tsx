import { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import type Lenis from 'lenis';

const MODULES = [
  {
    id: 'ai-lead-intake',
    label: 'Autonomous Inbound AI & Lead Attribution Engine',
    timeWeeks: 2,
    desc: 'Sub-120ms multi-channel intake, Google Gemini 2.0 intent scoring, Slack and CRM deal routing',
  },
  {
    id: 'deterministic-llm',
    label: 'Deterministic LLM & Document Synthesis Pipeline',
    timeWeeks: 2,
    desc: 'Strict runtime Zod validation, structured JSON outputs, and automated PDF protocol generation',
  },
  {
    id: 'vector-rag',
    label: 'Enterprise Vector RAG & Knowledge Search',
    timeWeeks: 2,
    desc: 'Vector embeddings, sub-50ms hybrid search, and source-cited internal copilots',
  },
  {
    id: 'custom-erp',
    label: 'Custom Enterprise ERP & Operations Dashboard',
    timeWeeks: 3,
    desc: 'Multi-warehouse stock synchronization, rule engines, and automated GST invoicing',
  },
  {
    id: 'rbac-telemetry',
    label: 'Multi-Tenant RBAC Security & Telemetry Hub',
    timeWeeks: 1,
    desc: 'Role-based access control, audit logging, and API rate limiting',
  },
];

export default function ScopeEstimator() {
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'ai-lead-intake',
    'deterministic-llm',
    'rbac-telemetry',
  ]);
  const [timelineMode, setTimelineMode] = useState<'accelerated' | 'standard'>('standard');

  const toggleModule = (id: string) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const totalWeeks = selectedModules.reduce((acc, curr) => {
    const mod = MODULES.find((m) => m.id === curr);
    return acc + (mod ? mod.timeWeeks : 0);
  }, 0);

  const calculatedWeeks =
    selectedModules.length === 0
      ? 0
      : timelineMode === 'accelerated'
        ? Math.max(2, Math.ceil(totalWeeks * 0.7))
        : totalWeeks;

  const handleApplyToContact = () => {
    if (selectedModules.length === 0) return;

    const moduleNames = selectedModules
      .map((id) => MODULES.find((m) => m.id === id)?.label)
      .filter(Boolean)
      .join(', ');

    const text = `Hi Atharv, I configured a solution scope via the estimator:
- Selected modules: ${moduleNames}
- Target timeline: ${calculatedWeeks} weeks (${timelineMode === 'accelerated' ? 'Accelerated sprint' : 'Standard cadence'})
- Requirements: Zod-validated outputs, sub-150ms execution
Let's schedule a technical scoping call.`;

    const messageBox = document.getElementById('message') as HTMLTextAreaElement | null;
    const subjectBox = document.getElementById('subject') as HTMLInputElement | null;
    if (messageBox) messageBox.value = text;
    if (subjectBox) subjectBox.value = `AI Solution Scope (${selectedModules.length} modules)`;

    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
      if (lenis) {
        lenis.scrollTo(contactSection, { offset: -72, duration: 1.0 });
      } else {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="estimator" className="py-20 sm:py-24 bg-bg border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-border">
          <div>
            <p className="text-xs font-mono text-text-subtle mb-2">
              Project scoping
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-text">
              AI solution estimator
            </h2>
          </div>

          <p className="text-sm sm:text-base text-text-muted max-w-md leading-relaxed">
            Select the modules you need to estimate delivery duration and pre-fill your technical inquiry.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Module Checkboxes */}
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-mono text-text-subtle mb-2">
              Architectural modules
            </p>
            {MODULES.map((mod) => {
              const isSelected = selectedModules.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="checkbox"
                  aria-checked={isSelected}
                  onClick={() => toggleModule(mod.id)}
                  className={`w-full p-4 rounded-xl border text-left transition-colors duration-150 flex items-start gap-3.5 cursor-pointer ${
                    isSelected
                      ? 'bg-surface-hover border-border-strong'
                      : 'bg-surface border-border hover:border-border-strong'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border transition-colors ${
                      isSelected
                        ? 'bg-accent border-accent text-bg'
                        : 'border-border-strong bg-bg-deep text-transparent'
                    }`}
                    aria-hidden="true"
                  >
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </span>

                  <span className="flex-1 min-w-0">
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-text">{mod.label}</span>
                      <span className="text-xs font-mono text-accent tabular-nums shrink-0">
                        ~{mod.timeWeeks}w
                      </span>
                    </span>
                    <span className="block text-xs text-text-muted mt-1 leading-relaxed">
                      {mod.desc}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Summary Panel */}
          <div className="lg:col-span-5 surface-panel p-6 sm:p-8 rounded-2xl space-y-6 lg:sticky lg:top-24">
            <h3 className="text-lg font-medium text-text">Scope summary</h3>

            <div className="space-y-5 pt-4 border-t border-border">
              <div className="flex justify-between items-center text-sm">
                <span className="text-text-muted">Selected modules</span>
                <span className="font-mono font-medium text-text tabular-nums">
                  {selectedModules.length} of {MODULES.length}
                </span>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-text-subtle block">
                  Execution pace
                </span>
                <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Execution pace">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={timelineMode === 'standard'}
                    onClick={() => setTimelineMode('standard')}
                    className={`h-9 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      timelineMode === 'standard'
                        ? 'bg-surface-hover border-accent text-text'
                        : 'bg-bg-deep border-border text-text-muted hover:text-text'
                    }`}
                  >
                    Standard cadence
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={timelineMode === 'accelerated'}
                    onClick={() => setTimelineMode('accelerated')}
                    className={`h-9 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      timelineMode === 'accelerated'
                        ? 'bg-surface-hover border-accent text-text'
                        : 'bg-bg-deep border-border text-text-muted hover:text-text'
                    }`}
                  >
                    Accelerated sprint
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-border flex justify-between items-baseline">
                <div>
                  <span className="text-xs font-mono text-text-subtle block mb-1">
                    Estimated delivery
                  </span>
                  <span className="text-3xl font-medium text-accent tabular-nums">
                    {calculatedWeeks} {calculatedWeeks === 1 ? 'week' : 'weeks'}
                  </span>
                </div>
                <span className="text-xs font-mono text-positive">
                  Production ready
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleApplyToContact}
              disabled={selectedModules.length === 0}
              className="w-full h-11 px-4 rounded-lg bg-accent hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed text-bg font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer active:scale-[0.98]"
            >
              <span>Apply scope to inquiry</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>

            <p className="text-xs text-text-subtle text-center">
              {selectedModules.length === 0
                ? 'Select at least one module to generate a scope'
                : 'Pre-fills the inquiry form below with your selected modules'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
