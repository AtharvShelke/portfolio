import { METRICS } from '../constants.js';

export default function MetricsBar() {
  return (
    <section
      aria-label="Operational metrics"
      className="border-y border-border bg-surface"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <div className="text-3xl sm:text-4xl font-medium tracking-tight text-text tabular-nums">
                {metric.value}
              </div>
              <p className="text-sm font-medium text-text">
                {metric.label}
              </p>
              {metric.sub && (
                <p className="text-xs text-text-muted leading-relaxed">
                  {metric.sub}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
