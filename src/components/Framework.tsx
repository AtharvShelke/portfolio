import { Check, Clock } from 'lucide-react';
import { FRAMEWORK_STEPS } from '../constants.js';

export default function Framework() {
  return (
    <section id="framework" className="py-20 sm:py-24 bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-border">
          <div>
            <p className="text-xs font-mono text-text-subtle mb-2">
              Delivery process
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-text">
              How systems are delivered
            </h2>
          </div>

          <p className="text-sm sm:text-base text-text-muted max-w-md leading-relaxed">
            A 4-phase engineering lifecycle built to prevent scope creep, verify every schema contract, and ship on schedule.
          </p>
        </div>

        {/* 4-Step Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FRAMEWORK_STEPS.map((step) => (
            <article
              key={step.step}
              className="p-6 sm:p-8 rounded-2xl bg-bg border border-border flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono text-accent tabular-nums">
                      {step.step}
                    </span>
                    <span className="text-text-subtle">·</span>
                    <span className="text-xs font-mono text-text-muted">
                      {step.phase}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-text-subtle tabular-nums">
                    <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{step.duration}</span>
                  </span>
                </div>

                <h3 className="text-xl font-medium text-text">
                  {step.title}
                </h3>

                <p className="text-sm text-text-muted leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="pt-4 border-t border-border space-y-2.5">
                <p className="text-xs font-mono text-text-subtle">
                  Verified outputs
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {step.outputs.map((out) => (
                    <li
                      key={out}
                      className="flex items-start gap-2 text-xs text-text-muted leading-snug"
                    >
                      <Check className="w-3.5 h-3.5 text-positive shrink-0 mt-0.5" strokeWidth={1.5} />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
