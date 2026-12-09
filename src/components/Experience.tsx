import { Building2, Calendar, Check } from 'lucide-react';
import { EXPERIENCE, TESTIMONIALS_SIGNAL } from '../constants.js';

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 bg-bg border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-border">
          <div>
            <p className="text-xs font-mono text-text-subtle mb-2">
              Track record
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-text">
              Engineering experience
            </h2>
          </div>

          <p className="text-sm sm:text-base text-text-muted max-w-md leading-relaxed">
            From co-founding AI platforms to delivering custom commercial ERPs for retail and hardware operations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 7 Cols: Career History */}
          <div className="lg:col-span-7 space-y-6">
            {EXPERIENCE.map((item) => (
              <article
                key={item.id}
                className="p-6 sm:p-7 rounded-2xl surface-panel space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="inline-flex items-center gap-1.5 text-accent tabular-nums">
                    <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{item.period}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-text-muted">
                    <Building2 className="w-3.5 h-3.5 text-text-subtle" strokeWidth={1.5} />
                    <span>{item.company}</span>
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-text">{item.role}</h3>
                  <p className="text-sm text-text-muted leading-relaxed mt-2">
                    {item.description}
                  </p>
                </div>

                <ul className="space-y-2 pt-3 border-t border-border">
                  {item.highlights.map((bullet, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-text-muted"
                    >
                      <Check className="w-4 h-4 text-positive shrink-0 mt-0.5" strokeWidth={1.5} />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Right 5 Cols: Client Endorsements */}
          <div className="lg:col-span-5 surface-panel p-6 sm:p-8 rounded-2xl space-y-6">
            <div>
              <p className="text-xs font-mono text-text-subtle mb-1">
                Client feedback
              </p>
              <h3 className="text-lg font-medium text-text">
                Verified engagements
              </h3>
            </div>

            <div className="space-y-4">
              {TESTIMONIALS_SIGNAL.map((testimonial, idx) => (
                <blockquote
                  key={idx}
                  className="p-5 rounded-xl bg-bg-deep border border-border space-y-3"
                >
                  <p className="text-sm text-text leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <footer className="pt-3 border-t border-border flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-medium text-text">
                        {testimonial.author}
                      </p>
                      <p className="text-xs font-mono text-text-subtle">
                        {testimonial.role}
                      </p>
                    </div>
                    <span className="text-xs font-mono text-positive">
                      Verified
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>

            <div className="pt-4 border-t border-border grid grid-cols-2 gap-4">
              <div className="p-3.5 rounded-xl bg-bg-deep border border-border">
                <p className="text-2xl font-medium text-text tabular-nums">100%</p>
                <p className="text-xs font-mono text-text-subtle mt-0.5">
                  On-time milestones
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-bg-deep border border-border">
                <p className="text-2xl font-medium text-positive tabular-nums">0%</p>
                <p className="text-xs font-mono text-text-subtle mt-0.5">
                  Unhandled regressions
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
