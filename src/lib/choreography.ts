import { ensureGsapRegistered, prefersReducedMotion } from './gsapSetup';

/**
 * Applies reading-paced, element-level GSAP ScrollTrigger reveals inside a container.
 * Uses `gsap.from` with `once: true` so elements default to visible if JS fails
 * or reduced-motion is enabled, and fast-scrolling triggers cleanly via ScrollTrigger.batch.
 */
export function initSectionChoreography(rootEl: HTMLElement): () => void {
  if (prefersReducedMotion()) {
    return () => {};
  }

  const { gsap, ScrollTrigger } = ensureGsapRegistered();

  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 768px)',
        isMobile: '(max-width: 767px)',
      },
      (context) => {
        const isMobile = Boolean(context.conditions?.isMobile);
        const yDist = isMobile ? 10 : 16;
        const dur = isMobile ? 0.36 : 0.48;
        const bulletStagger = isMobile ? 0.06 : 0.09;

        const batchReveal = (
          selector: string,
          fromVars: gsap.TweenVars,
          toVars: gsap.TweenVars,
          start = 'top 90%'
        ) => {
          const targets = gsap.utils.toArray<HTMLElement>(selector, rootEl);
          if (targets.length === 0) return;

          gsap.set(targets, fromVars);
          ScrollTrigger.batch(targets, {
            start,
            once: true,
            onEnter: (batch) => {
              gsap.to(batch, {
                ...toVars,
                overwrite: 'auto',
              });
            },
          });
        };

        // 1. Eyebrows / Section Labels
        batchReveal(
          '[data-reveal="eyebrow"]',
          { opacity: 0, x: isMobile ? -6 : -10 },
          { opacity: 1, x: 0, duration: 0.34, ease: 'power2.out', clearProps: 'transform,opacity' },
          'top 92%'
        );

        // 2. Headings
        batchReveal(
          '[data-reveal="heading"]',
          { opacity: 0, y: isMobile ? 12 : 20 },
          { opacity: 1, y: 0, duration: dur, ease: 'power3.out', clearProps: 'transform,opacity' },
          'top 90%'
        );

        // 3. Body paragraphs & descriptions
        batchReveal(
          '[data-reveal="body"]',
          { opacity: 0, y: yDist },
          {
            opacity: 1,
            y: 0,
            duration: dur,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          'top 90%'
        );

        // 4. Individual bullet points & list rows
        batchReveal(
          '[data-reveal="bullet"]',
          { opacity: 0, x: isMobile ? -6 : -10, y: 4 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.38,
            stagger: bulletStagger,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          'top 92%'
        );

        // 5. Technology stack chips / metadata badges
        batchReveal(
          '[data-reveal="tag"]',
          { opacity: 0, scale: 0.95 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.3,
            stagger: 0.035,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          'top 94%'
        );

        // 6. Actions / CTAs / Cards
        batchReveal(
          '[data-reveal="action"]',
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            stagger: 0.07,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          'top 92%'
        );
      }
    );
  }, rootEl);

  return () => ctx.revert();
}
