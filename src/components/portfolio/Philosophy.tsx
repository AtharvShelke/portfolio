import { useEffect, useRef } from 'react';
import { PHILOSOPHY_PRINCIPLES } from '../../data/portfolioData';
import { ensureGsapRegistered, prefersReducedMotion } from '../../lib/gsapSetup';
import { initSectionChoreography } from '../../lib/choreography';

export default function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const sequenceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const cleanupChoreo = initSectionChoreography(el);
    if (prefersReducedMotion()) return cleanupChoreo;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      if (sequenceRef.current) {
        gsap.fromTo(
          '.philosophy-stage',
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: sequenceRef.current,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }

      // Independent scroll reveal for each principle column
      gsap.utils.toArray<HTMLElement>('.philosophy-principle', el).forEach((card, idx) => {
        gsap.fromTo(
          card,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            delay: idx * 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, el);

    return () => {
      cleanupChoreo();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className="py-20 sm:py-28 bg-surface-light text-text-dark border-b border-border-light"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Manifesto */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-14 border-b border-neutral-200">
          <div className="lg:col-span-5 space-y-3">
            <p
              data-reveal="eyebrow"
              className="text-xs font-mono uppercase tracking-widest text-neutral-500"
            >
              02 · Engineering Philosophy
            </p>
            <h2
              data-reveal="heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.08] text-text-dark"
            >
              Systems thinking before implementation.
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <p
              data-reveal="body"
              className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl"
            >
              Reliable software comes from framing the operational constraint first, establishing clean boundaries between data and interface, and applying AI only where it removes measurable friction.
            </p>

            {/* Architectural Sequence Bar */}
            <div ref={sequenceRef} className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
              <div className="philosophy-stage px-3.5 py-2.5 rounded-md bg-white border border-neutral-200 flex items-center justify-between">
                <span className="text-neutral-400">01</span>
                <span className="font-medium text-neutral-800">Problem Discovery</span>
              </div>
              <div className="philosophy-stage px-3.5 py-2.5 rounded-md bg-white border border-neutral-200 flex items-center justify-between">
                <span className="text-neutral-400">02</span>
                <span className="font-medium text-neutral-800">System Boundaries</span>
              </div>
              <div className="philosophy-stage px-3.5 py-2.5 rounded-md bg-text-dark text-white flex items-center justify-between">
                <span className="text-accent">03</span>
                <span className="font-medium">Measured Execution</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Column Editorial Principles */}
        <div className="pt-14 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {PHILOSOPHY_PRINCIPLES.map((principle) => (
            <article
              key={principle.index}
              className="philosophy-principle flex flex-col justify-between gap-6 pt-6 border-t-2 border-neutral-900"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span
                    data-reveal="eyebrow"
                    className="font-display text-3xl font-semibold text-neutral-300 tabular-nums"
                  >
                    {principle.index}
                  </span>
                  <span
                    data-reveal="tag"
                    className="text-[11px] font-mono text-neutral-500"
                  >
                    {principle.artifactLabel}
                  </span>
                </div>

                <h3
                  data-reveal="heading"
                  className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-text-dark leading-snug"
                >
                  {principle.title}
                </h3>

                <p
                  data-reveal="body"
                  className="text-sm text-neutral-600 leading-relaxed"
                >
                  {principle.detail}
                </p>
              </div>

              <p
                data-reveal="body"
                className="text-xs font-mono text-neutral-500 pt-4 border-t border-neutral-200"
              >
                {principle.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
