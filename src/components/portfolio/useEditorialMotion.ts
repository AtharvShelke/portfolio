import { useEffect, useRef } from "react";
import { ensureGsapRegistered } from "../../lib/gsapSetup";

export function useEditorialMotion(route: string) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const { gsap, ScrollTrigger } = ensureGsapRegistered();
    const media = gsap.matchMedia();
    const elements = (selector: string) =>
      gsap.utils.toArray<HTMLElement>(selector, root);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      // Keep each reveal local to its section and leave its contents available to keyboard users.
      function reveal(
        trigger: HTMLElement,
        targets: HTMLElement[],
        offset = 24,
      ) {
        if (!targets.length) return;
        gsap.fromTo(
          targets,
          { y: offset, opacity: 0.55 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger, start: "top 88%", once: true },
          },
        );
      }

      elements(".section-head").forEach((header) => {
        reveal(header, Array.from(header.children) as HTMLElement[], 36);
      });
      // Non-desktop fallback for #about (desktop uses a pinned scrubbed scene below).
      const isDesktopRoomy =
        window.matchMedia("(min-width: 1024px) and (min-height: 740px)")
          .matches && route === "home";
      if (!isDesktopRoomy) {
        elements("#about").forEach((about) => {
          const statement = about.querySelector<HTMLElement>(".statement")!;
          const emphasis = statement.querySelector("em");
          gsap.fromTo(
            statement,
            { y: 32, opacity: 0.6 },
            {
              y: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: about,
                start: "top 88%",
                end: "top 38%",
                scrub: true,
              },
            },
          );
          gsap.fromTo(
            emphasis,
            { "--statement-progress": 0 },
            {
              "--statement-progress": 1,
              ease: "none",
              scrollTrigger: {
                trigger: statement,
                start: "top 84%",
                end: "bottom 54%",
                scrub: true,
              },
            },
          );
          const body = about.querySelector<HTMLElement>(".about-body")!;
          reveal(body, Array.from(body.children) as HTMLElement[]);
          const meta = about.querySelector<HTMLElement>(".about-meta")!;
          reveal(meta, [meta], 12);
        });
      }

      elements(".project-showcase").forEach((project) => {
        const copy = project.querySelector<HTMLElement>(".project-info")!;
        reveal(copy, Array.from(copy.children) as HTMLElement[], 20);
      });
      elements("[data-editorial-image]").forEach((image) => {
        gsap.fromTo(
          image,
          { clipPath: "inset(8% 4% 8% 4%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: { trigger: image, start: "top 88%", once: true },
            clearProps: "clipPath",
          },
        );
      });

      elements(".case-product-copy").forEach((copy) => {
        reveal(
          copy,
          Array.from(
            copy.querySelectorAll<HTMLElement>(
              ":scope > .section-label, :scope > h1, :scope > h2, :scope > h3, :scope > .case-lead, :scope > .case-story-body, :scope > .stack, :scope > .project-links, :scope > .case-explore-link",
            ),
          ),
          22,
        );
      });
      elements(".case-system-chapter").forEach((chapter) => {
        const copy = chapter.querySelector<HTMLElement>("div");
        if (copy)
          reveal(chapter, Array.from(copy.children) as HTMLElement[], 18);
      });
      elements(".case-decision").forEach((decision) =>
        reveal(decision, Array.from(decision.children) as HTMLElement[], 16),
      );
      elements(".case-result .case-grid").forEach((grid) =>
        reveal(grid, Array.from(grid.children) as HTMLElement[], 22),
      );
      elements(".case-next-preview").forEach((preview) => {
        gsap.fromTo(
          preview,
          { clipPath: "inset(12% 8% 12% 8%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: preview,
              start: "top 90%",
              end: "top 50%",
              scrub: true,
            },
          },
        );
      });

      elements(".capability-chapter-copy").forEach((chapter) => {
        reveal(
          chapter,
          Array.from(
            chapter.querySelectorAll<HTMLElement>(
              ":scope > .capability-chapter-index, :scope > h3, :scope > .capability-enables, :scope > .capability-description",
            ),
          ),
          24,
        );
      });
      elements(".depth-section").forEach((section) => {
        reveal(
          section,
          Array.from(
            section.querySelectorAll<HTMLElement>(
              ":scope > .section-label, :scope > h3",
            ),
          ),
          18,
        );
        const nav = section.querySelector<HTMLElement>(".topic-nav")!;
        reveal(nav, Array.from(nav.children) as HTMLElement[], 15);
      });

      elements(".career-story").forEach((story) => {
        reveal(
          story,
          Array.from(
            story.querySelectorAll<HTMLElement>(
              ":scope > .career-story-meta, :scope > h3, :scope > .career-role, :scope > .career-context",
            ),
          ),
          25,
        );
        const contributions = story.querySelector<HTMLElement>(
          ".career-contributions",
        );
        if (contributions)
          reveal(
            contributions,
            Array.from(contributions.querySelectorAll<HTMLElement>("li")),
            15,
          );
        const focus = story.querySelector<HTMLElement>(".career-focus-areas");
        if (focus)
          reveal(focus, Array.from(focus.children) as HTMLElement[], 15);
      });
      elements(".philosophy-story").forEach((principle) => {
        reveal(
          principle,
          Array.from(
            principle.querySelectorAll<HTMLElement>(
              ":scope > .principle-chapter-index, :scope > h3, :scope > .principle-summary, :scope > .principle-explanation, :scope > .principle-artifact, :scope > .principle-related",
            ),
          ),
          22,
        );
      });
      elements(".contact-headline").forEach((headline) => {
        gsap.fromTo(
          headline.querySelectorAll(".contact-line > *"),
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.72,
            stagger: 0.14,
            ease: "power2.out",
            scrollTrigger: {
              trigger: headline,
              start: "top 94%",
              end: "top 35%",
              scrub: true,
            },
          },
        );
      });
      elements(".contact-bottom").forEach((bottom) => {
        reveal(bottom, Array.from(bottom.children) as HTMLElement[], 20);
      });
      elements(".conversation-panel").forEach((panel) => {
        gsap.fromTo(
          panel,
          { y: 28, opacity: 0.7 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              start: "top 94%",
              end: "top 48%",
              scrub: true,
            },
          },
        );
      });

      const architecture = root.querySelector<HTMLElement>(
        ".system-architecture",
      );
      if (architecture) {
        gsap.fromTo(
          architecture.querySelectorAll(".system-layer"),
          { y: 15, opacity: 0.45 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: "power3.out",
            delay: 0.2,
            clearProps: "transform,opacity",
          },
        );
      }
    });

    media.add(
      {
        desktop: "(min-width: 1024px) and (min-height: 740px)",
        motion: "(prefers-reduced-motion: no-preference)",
      },
      ({ conditions }) => {
        if (!conditions?.motion) return;
        const architecture = root.querySelector<HTMLElement>(
          ".system-architecture",
        );
        const track = root.querySelector<HTMLElement>(".hero-scroll-track");
        const stage = architecture?.querySelector<HTMLElement>(
          ".architecture-stage",
        );
        if (!architecture || !track || !stage) return;

        const desktop = conditions.desktop;
        const openGap = () =>
          `${Math.round(Math.min(98, Math.max(60, stage.clientHeight * 0.23)))}px`;
        const assembly = gsap.timeline({
          scrollTrigger: {
            trigger: desktop ? track : architecture,
            start: desktop ? "top top+=64" : "top 64%",
            end: desktop ? "bottom bottom" : "center 34%",
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        });

        assembly.fromTo(
          architecture,
          {
            "--layer-gap": desktop ? "36px" : "30px",
            "--camera-tilt": "58deg",
            "--camera-azimuth": "-28deg",
            "--camera-scale": 1,
            "--camera-y": "0px",
          },
          {
            "--layer-gap": openGap,
            "--camera-tilt": "66deg",
            "--camera-azimuth": "-16deg",
            "--camera-scale": 1.02,
            "--camera-y": "-8px",
            duration: 0.43,
            ease: "power2.inOut",
          },
          0,
        );

        assembly.to(
          architecture,
          {
            "--camera-azimuth": "-38deg",
            "--camera-tilt": "60deg",
            duration: 0.19,
            ease: "sine.inOut",
          },
          0.43,
        );

        assembly.to(
          architecture,
          {
            "--layer-gap": "14px",
            "--camera-tilt": "47deg",
            "--camera-azimuth": "-28deg",
            "--camera-scale": 0.93,
            "--camera-y": "12px",
            duration: 0.38,
            ease: "power2.inOut",
          },
          0.62,
        );

        if (desktop) {
          assembly.to(
            root.querySelector(".hero-copy"),
            {
              y: -22,
              duration: 0.22,
              ease: "none",
            },
            0.78,
          );
        }

        const handoff = root.querySelector<HTMLElement>(".hero-handoff");
        if (handoff) {
          gsap.fromTo(
            handoff,
            { "--handoff-progress": 0 },
            {
              "--handoff-progress": 1,
              ease: "none",
              scrollTrigger: {
                trigger: handoff,
                start: "top 96%",
                end: "bottom 64%",
                scrub: true,
              },
            },
          );
        }

        // Landing section pin-scroll choreography (desktop roomy viewports only).
        if (route !== "home" || !desktop) return;

        // Pin #about in the viewport and scrub its editorial narrative beats.
        const aboutSection = root.querySelector<HTMLElement>("#about");
        if (aboutSection) {
          const statement =
            aboutSection.querySelector<HTMLElement>(".statement");
          const emphasis = statement?.querySelector("em") ?? null;
          const bodyItems = Array.from(
            aboutSection.querySelectorAll<HTMLElement>(".about-body > p"),
          );
          const meta = aboutSection.querySelector<HTMLElement>(".about-meta");

          const aboutTl = gsap.timeline({
            scrollTrigger: {
              trigger: aboutSection,
              start: "top top+=64",
              end: "+=75%",
              pin: true,
              pinSpacing: true,
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          });

          if (statement) {
            aboutTl.fromTo(
              statement,
              { y: 28, opacity: 0.55 },
              { y: 0, opacity: 1, duration: 0.28, ease: "power2.out" },
              0,
            );
          }
          if (emphasis) {
            aboutTl.fromTo(
              emphasis,
              { "--statement-progress": 0 },
              { "--statement-progress": 1, duration: 0.45, ease: "none" },
              0.12,
            );
          }
          if (bodyItems.length) {
            aboutTl.fromTo(
              bodyItems,
              { y: 22, opacity: 0.35 },
              {
                y: 0,
                opacity: 1,
                duration: 0.3,
                stagger: 0.12,
                ease: "power2.out",
              },
              0.28,
            );
          }
          if (meta) {
            aboutTl.fromTo(
              meta,
              { y: 14, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.22, ease: "power2.out" },
              0.62,
            );
          }
          // Subtle hold beat before releasing into the next section.
          aboutTl.to({}, { duration: 0.16 });
        }

        // Curtain-pin each remaining landing section at its bottom edge so the next
        // section glides cleanly over it without breaking inner sticky sidebars
        // or double-pinning #about.
        const pinSections: Array<{ selector: string; dimTarget: string }> = [
          { selector: "#home", dimTarget: ".hero-shell" },
          { selector: "#work", dimTarget: ":scope > .shell" },
          { selector: "#capabilities", dimTarget: ":scope > .shell" },
          { selector: "#experience", dimTarget: ":scope > .shell" },
          { selector: "#philosophy", dimTarget: ":scope > .shell" },
          { selector: "#contact", dimTarget: ":scope > .shell" },
        ];

        pinSections.forEach(({ selector, dimTarget }) => {
          const section = root.querySelector<HTMLElement>(selector);
          if (!section) return;

          ScrollTrigger.create({
            trigger: section,
            start: "bottom bottom",
            end: () => `+=${window.innerHeight}`,
            pin: true,
            pinSpacing: false,
            invalidateOnRefresh: true,
          });

          const content = section.querySelector<HTMLElement>(dimTarget);
          if (content) {
            gsap.to(content, {
              opacity: 0.72,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "bottom bottom",
                end: () => `+=${window.innerHeight}`,
                scrub: true,
                invalidateOnRefresh: true,
              },
            });
          }
        });
      },
    );

    media.add(
      "(max-width: 1023px) and (prefers-reduced-motion: no-preference), (max-height: 739px) and (prefers-reduced-motion: no-preference)",
      () => {
        elements(".work-inline-preview .project-visual").forEach((frame) => {
          const image = frame.querySelector("img");
          gsap.fromTo(
            image,
            { yPercent: 3, scale: 1.05 },
            {
              yPercent: -3,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: frame,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });
      },
    );

    // Accordion transitions, topic switches and font loading can change the document height.
    // Refresh once the layout has settled so later scroll triggers stay aligned.
    let resizeTimer: ReturnType<typeof setTimeout>;
    const refreshWhenIdle = () => {
      if (ScrollTrigger.isScrolling()) {
        resizeTimer = setTimeout(refreshWhenIdle, 300);
      } else {
        ScrollTrigger.refresh();
      }
    };
    let lastHeight = root.getBoundingClientRect().height;
    const observer = new ResizeObserver(() => {
      const height = root.getBoundingClientRect().height;
      if (Math.abs(height - lastHeight) < 1) return;
      lastHeight = height;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(refreshWhenIdle, 300);
    });
    observer.observe(root);
    ScrollTrigger.refresh();
    return () => {
      clearTimeout(resizeTimer);
      observer.disconnect();
      media.revert();
    };
  }, [route]);
  return ref;
}
