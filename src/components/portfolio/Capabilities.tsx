import { useEffect, useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import type Lenis from 'lenis';
import { CAPABILITIES } from '../../data/portfolioData';
import { initSectionChoreography } from '../../lib/choreography';

export default function Capabilities() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    return initSectionChoreography(el);
  }, []);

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
      id="capabilities"
      className="py-20 sm:py-28 bg-bg border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky Left Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <p
              data-reveal="eyebrow"
              className="text-xs font-mono uppercase tracking-widest text-accent"
            >
              03 · Capabilities
            </p>
            <h2
              data-reveal="heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.1] text-text"
            >
              Full-lifecycle engineering, from schema to shipped product.
            </h2>
            <p
              data-reveal="body"
              className="text-sm sm:text-base text-text-muted leading-relaxed"
            >
              Rather than optimizing isolated layers, I take ownership of how frontend state, backend APIs, databases, and AI workflows fit together in production.
            </p>

            <div
              data-reveal="eyebrow"
              className="pt-4 border-t border-border text-xs font-mono text-text-subtle"
            >
              5 Core Engineering Domains · Linked to builds
            </div>
          </div>

          {/* Right Column: Structured Editorial Rows with Element-Level Reveals */}
          <div className="lg:col-span-8 divide-y divide-border border-t border-b border-border">
            {CAPABILITIES.map((cap) => (
              <article key={cap.index} className="py-8 sm:py-9 group">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start">
                  {/* Index + Title */}
                  <div className="sm:col-span-5 space-y-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        data-reveal="eyebrow"
                        className="text-xs font-mono text-accent tabular-nums"
                      >
                        {cap.index}
                      </span>
                      <h3
                        data-reveal="heading"
                        className="font-display text-lg sm:text-xl font-medium text-text group-hover:text-accent transition-colors"
                      >
                        {cap.title}
                      </h3>
                    </div>
                    <p
                      data-reveal="body"
                      className="text-sm text-text font-medium leading-snug"
                    >
                      {cap.enables}
                    </p>
                  </div>

                  {/* Detail + Individual Bullet Reveals + Linked Builds */}
                  <div className="sm:col-span-7 space-y-4">
                    <p
                      data-reveal="body"
                      className="text-sm text-text-muted leading-relaxed"
                    >
                      {cap.description}
                    </p>

                    <ul className="space-y-1.5">
                      {cap.practices.map((practice) => (
                        <li
                          key={practice}
                          data-reveal="bullet"
                          className="text-xs sm:text-sm text-text-muted flex items-start gap-2"
                        >
                          <span className="text-accent mt-0.5" aria-hidden="true">
                            —
                          </span>
                          <span>{practice}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {cap.stack.map((tech) => (
                          <span
                            key={tech}
                            data-reveal="tag"
                            className="px-2 py-0.5 rounded bg-surface border border-border text-[11px] font-mono text-text-subtle"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {cap.relatedProjects.map((proj) => (
                          <button
                            key={proj.id}
                            type="button"
                            data-reveal="action"
                            onClick={() => jumpToProject(proj.id)}
                            className="inline-flex items-center gap-1 text-[11px] font-mono text-text-muted hover:text-accent transition-colors cursor-pointer"
                          >
                            <span>{proj.name}</span>
                            <ArrowDownRight className="w-3 h-3" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
