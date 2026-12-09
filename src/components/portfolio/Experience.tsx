import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type Lenis from 'lenis';
import { EXPERIENCE_HISTORY, EDUCATION_ENTRY } from '../../data/portfolioData';
import { ensureGsapRegistered, prefersReducedMotion } from '../../lib/gsapSetup';
import { initSectionChoreography } from '../../lib/choreography';

const EXPERIENCE_PROJECT_LINK: Record<string, { id: string; label: string }> = {
  enrich: { id: 'enrich-hub', label: 'View Enrich Kitchen Studio Hub' },
  'hardware-retail': { id: 'pc-builder-erp', label: 'View PC Builder & Retail ERP' },
};

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const activeSpineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const cleanupChoreo = initSectionChoreography(el);
    if (prefersReducedMotion()) return cleanupChoreo;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      if (activeSpineRef.current && timelineRef.current) {
        gsap.fromTo(
          activeSpineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 75%',
              end: 'bottom 75%',
              scrub: true,
            },
          }
        );
      }
    }, el);

    return () => {
      cleanupChoreo();
      ctx.revert();
    };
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
      id="experience"
      className="py-20 sm:py-28 bg-bg border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-border">
          <div className="space-y-3">
            <p
              data-reveal="eyebrow"
              className="text-xs font-mono uppercase tracking-widest text-accent"
            >
              06 · Experience
            </p>
            <h2
              data-reveal="heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.08] text-text"
            >
              Professional engineering history.
            </h2>
          </div>

          <p
            data-reveal="body"
            className="text-sm sm:text-base text-text-muted max-w-md leading-relaxed"
          >
            Chronological record of production engineering roles, commercial software builds, and academic foundation.
          </p>
        </div>

        {/* Chronological Timeline with Scroll-Drawn Spine */}
        <div
          ref={timelineRef}
          className="relative pl-6 sm:pl-8 border-l border-border space-y-12 py-12"
        >
          {/* Scroll-linked accent progress spine */}
          <div
            ref={activeSpineRef}
            aria-hidden="true"
            className="absolute left-[-1px] top-0 bottom-0 w-[2px] bg-accent origin-top will-change-transform"
          />

          {EXPERIENCE_HISTORY.map((item, idx) => {
            const linkedProject = EXPERIENCE_PROJECT_LINK[item.id];
            return (
              <article
                key={item.id}
                className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[29px] sm:-left-[37px] top-1.5 w-2.5 h-2.5 rounded-full border-2 ${
                    idx === 0
                      ? 'bg-accent border-accent'
                      : 'bg-bg border-border-strong'
                  }`}
                />

                {/* Period & Organization */}
                <div className="lg:col-span-4 space-y-1.5">
                  <p
                    data-reveal="eyebrow"
                    className={`text-xs font-mono tabular-nums ${
                      idx === 0 ? 'text-accent' : 'text-text-subtle'
                    }`}
                  >
                    {item.period}
                  </p>
                  <h3
                    data-reveal="heading"
                    className="font-display text-xl font-semibold text-text"
                  >
                    {item.organization}
                  </h3>
                  <p data-reveal="body" className="text-sm font-medium text-text-muted">
                    {item.role}
                  </p>
                </div>

                {/* Responsibilities & Tech */}
                <div className="lg:col-span-8 space-y-5 pb-10 border-b border-border">
                  <p data-reveal="body" className="text-sm sm:text-base text-text leading-relaxed">
                    {item.context}
                  </p>

                  <ul className="space-y-2">
                    {item.responsibilities.map((resp) => (
                      <li
                        key={resp}
                        data-reveal="bullet"
                        className="text-sm text-text-muted leading-relaxed flex items-start gap-2.5"
                      >
                        <span className="text-accent mt-0.5" aria-hidden="true">
                          —
                        </span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          data-reveal="tag"
                          className="px-2.5 py-1 rounded bg-surface border border-border text-[11px] font-mono text-text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {linkedProject && (
                      <button
                        type="button"
                        data-reveal="action"
                        onClick={() => jumpToProject(linkedProject.id)}
                        className="inline-flex items-center gap-1 text-xs font-mono text-accent hover:text-accent-hover transition-colors cursor-pointer"
                      >
                        <span>{linkedProject.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}

          {/* Academic Foundation */}
          <article className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <span
              aria-hidden="true"
              className="absolute -left-[29px] sm:-left-[37px] top-1.5 w-2.5 h-2.5 rounded-full bg-bg border-2 border-border-strong"
            />
            <div className="lg:col-span-4 space-y-1.5">
              <p
                data-reveal="eyebrow"
                className="text-xs font-mono text-text-subtle tabular-nums"
              >
                {EDUCATION_ENTRY.period}
              </p>
              <h3
                data-reveal="heading"
                className="font-display text-xl font-semibold text-text"
              >
                {EDUCATION_ENTRY.institution}
              </h3>
              <p data-reveal="body" className="text-sm font-medium text-text-muted">
                {EDUCATION_ENTRY.degree}
              </p>
            </div>

            <div className="lg:col-span-8">
              <p data-reveal="body" className="text-sm sm:text-base text-text-muted leading-relaxed">
                {EDUCATION_ENTRY.focus}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
