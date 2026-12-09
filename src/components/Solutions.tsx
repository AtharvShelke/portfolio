import { ArrowUpRight, Check, Layers, Cpu, Database, ShieldCheck } from 'lucide-react';
import { SOLUTIONS } from '../constants.js';

interface SolutionsProps {
  onOpenBrochure?: () => void;
}

const iconMap: Record<string, typeof Layers> = {
  '01': Cpu,
  '02': ShieldCheck,
  '03': Database,
  '04': Layers,
};

export default function Solutions({ onOpenBrochure }: SolutionsProps) {
  return (
    <section id="solutions" className="py-20 sm:py-24 bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-border">
          <div>
            <p className="text-xs font-mono text-text-subtle mb-2">
              Capabilities &amp; solution packages
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-text">
              AI enterprise solutions
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="text-sm sm:text-base text-text-muted max-w-md leading-relaxed">
              Engineered for sub-120ms execution, deterministic schema validation, and measurable operational return.
            </p>

            {onOpenBrochure && (
              <button
                type="button"
                onClick={onOpenBrochure}
                className="h-9 px-4 rounded-lg surface-raised surface-interactive text-xs font-medium text-text inline-flex items-center gap-1.5 shrink-0 cursor-pointer active:scale-[0.98]"
              >
                <span>Open brochure</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-text-muted" strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>

        {/* 2x2 Solution Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SOLUTIONS.map((solution) => {
            const IconComponent = iconMap[solution.id] || Layers;
            return (
              <article
                key={solution.id}
                className="p-6 sm:p-8 rounded-2xl bg-bg border border-border flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <IconComponent className="w-4 h-4 text-accent" strokeWidth={1.5} />
                      <span className="text-xs font-mono text-text-muted">
                        {solution.badge}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-text-subtle tabular-nums">
                      {solution.id}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-medium text-text mb-1.5">
                      {solution.title}
                    </h3>
                    <p className="text-sm font-medium text-accent/90">
                      {solution.tagline}
                    </p>
                  </div>

                  <p className="text-sm text-text-muted leading-relaxed">
                    {solution.description}
                  </p>

                  {/* Deliverables */}
                  <div className="pt-4 border-t border-border space-y-2.5">
                    <p className="text-xs font-mono text-text-subtle">
                      Production deliverables
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {solution.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-text-muted leading-snug"
                        >
                          <Check className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" strokeWidth={1.5} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tech Stack & Action */}
                <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {solution.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs font-mono text-text-muted bg-surface border border-border rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:text-accent-hover transition-colors"
                  >
                    <span>Scope architecture</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
