import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { MotionConfig } from "motion/react";
import { flushSync } from "react-dom";
import ScrollProgress from "./components/ScrollProgress";
import {
  About,
  Hero,
  Navbar,
  Work,
} from "./components/portfolio/EditorialPortfolio";
import CaseStudyJourney from "./components/portfolio/CaseStudyJourney";
import TechnicalExpertise from "./components/portfolio/TechnicalExpertise";
import CareerJourney from "./components/portfolio/CareerJourney";
import PhilosophyJourney from "./components/portfolio/PhilosophyJourney";
import {
  ClosingContact,
  ClosingFooter,
} from "./components/portfolio/ClosingSequence";
import {
  SELECTED_PROJECTS,
  TECHNICAL_DEPTH_TOPICS,
} from "./data/portfolioData";
import { useEditorialMotion } from "./components/portfolio/useEditorialMotion";
import { ensureGsapRegistered, prefersReducedMotion } from "./lib/gsapSetup";
import "./portfolio.css";

const ResumeDrawer = lazy(() => import("./components/ResumeDrawer"));
const getHash = () => window.location.hash || "#home";

export default function App() {
  const [hash, setHash] = useState(getHash);
  const [resume, setResume] = useState(false);
  const [topic, setTopic] = useState(TECHNICAL_DEPTH_TOPICS[0].id);
  const casePath = hash.slice(1).split("#")[0];
  const project = SELECTED_PROJECTS.find((p) => casePath === `/work/${p.id}`);
  const previousPage = useRef<string | null>(null);
  const mainRef = useEditorialMotion(project?.id || "home");
  const openResume = useCallback(() => setResume(true), []);
  const closeResume = useCallback(() => setResume(false), []);
  useEffect(() => {
    const { gsap } = ensureGsapRegistered();
    let scrollTween: gsap.core.Tween | null = null;
    const stopAnchorScroll = () => scrollTween?.kill();
    const stopOnScrollKey = (event: KeyboardEvent) => {
      if (
        [
          "ArrowUp",
          "ArrowDown",
          "PageUp",
          "PageDown",
          "Home",
          "End",
          " ",
          "Tab",
        ].includes(event.key)
      )
        stopAnchorScroll();
    };
    const handle = () => {
      stopAnchorScroll();
      setHash(getHash());
    };
    // Drive same-page anchor jumps with the same scroll engine as the sticky
    // sections. A native smooth jump can be interrupted by a ScrollTrigger
    // refresh when crossing several dynamic sections in one navigation.
    const handleAnchor = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey
      )
        return;
      const anchor =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement>("a[href^='#']")
          : null;
      const href = anchor?.getAttribute("href");
      if (!href || anchor?.target === "_blank") return;
      if (href.startsWith("#/")) {
        const nextProject = SELECTED_PROJECTS.find(
          (item) => href === `#/work/${item.id}`,
        );
        if (
          !nextProject ||
          !previousPage.current ||
          previousPage.current === "home" ||
          previousPage.current === nextProject.id ||
          prefersReducedMotion() ||
          typeof document.startViewTransition !== "function"
        )
          return;

        event.preventDefault();
        stopAnchorScroll();
        const outgoing = anchor?.querySelector<HTMLElement>(
          "[data-next-preview]",
        );
        outgoing?.style.setProperty(
          "view-transition-name",
          "case-product-preview",
        );
        const transition = document.startViewTransition(() => {
          window.history.pushState(null, "", href);
          flushSync(() => setHash(href));
          window.scrollTo({ top: 0, behavior: "instant" });
          const incoming = Array.from(
            document.querySelectorAll<HTMLElement>("[data-case-preview]"),
          ).find((element) => element.getBoundingClientRect().width > 0);
          incoming?.style.setProperty(
            "view-transition-name",
            "case-product-preview",
          );
        });
        void transition.finished
          .catch(() => {})
          .finally(() => {
            outgoing?.style.removeProperty("view-transition-name");
            document
              .querySelectorAll<HTMLElement>("[data-case-preview]")
              .forEach((element) =>
                element.style.removeProperty("view-transition-name"),
              );
          });
        return;
      }
      const target = document.getElementById(href.slice(1));
      if (!target) return; // Cross-route anchors are handled by the hashchange listener.
      event.preventDefault();
      scrollTween?.kill();
      // Keep the case-study route when using its in-page chapter navigation.
      const currentPage = previousPage.current;
      const destination =
        currentPage && currentPage !== "home" && target.closest(".case-study")
          ? `#/work/${currentPage}${href}`
          : href;
      if (window.location.hash !== destination)
        window.history.pushState(null, "", destination);
      setHash(destination);
      if (event.detail === 0) {
        if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
      if (prefersReducedMotion()) {
        target.scrollIntoView({ behavior: "instant" });
        return;
      }
      const html = document.documentElement;
      const previousBehavior = html.style.scrollBehavior;
      const offset =
        (parseFloat(getComputedStyle(html).scrollPaddingTop) || 0) +
        (parseFloat(getComputedStyle(target).scrollMarginTop) || 0);
      html.style.scrollBehavior = "auto";
      const finish = () => {
        html.style.scrollBehavior = previousBehavior;
        scrollTween = null;
      };
      scrollTween = gsap.to(window, {
        // Layout changes can briefly offset scrollY during a sticky-section refresh.
        // Real user input is handled separately so the jump remains interruptible.
        scrollTo: { y: target, offsetY: offset, autoKill: false },
        duration: gsap.utils.clamp(
          0.6,
          1.35,
          Math.abs(target.getBoundingClientRect().top) / 2800,
        ),
        ease: "power2.inOut",
        onComplete: finish,
        onInterrupt: finish,
      });
    };
    window.addEventListener("hashchange", handle);
    document.addEventListener("click", handleAnchor);
    window.addEventListener("wheel", stopAnchorScroll, { passive: true });
    window.addEventListener("touchstart", stopAnchorScroll, { passive: true });
    window.addEventListener("pointerdown", stopAnchorScroll, { passive: true });
    window.addEventListener("keydown", stopOnScrollKey);
    return () => {
      stopAnchorScroll();
      window.removeEventListener("hashchange", handle);
      document.removeEventListener("click", handleAnchor);
      window.removeEventListener("wheel", stopAnchorScroll);
      window.removeEventListener("touchstart", stopAnchorScroll);
      window.removeEventListener("pointerdown", stopAnchorScroll);
      window.removeEventListener("keydown", stopOnScrollKey);
    };
  }, []);
  useEffect(() => {
    document.title = project
      ? `${project.name} — Atharv Shelke`
      : "Atharv Shelke — Full-Stack Engineer & AI Product Developer";
    const page = project?.id || "home";
    // Ordinary anchors already scroll through the anchor handler. Synchronize scroll when
    // mounting a page or crossing a case-study route, where the target DOM changes.
    if (previousPage.current === page) return;
    const frame = requestAnimationFrame(() => {
      previousPage.current = page;
      if (project) {
        const chapter = hash.slice(1).split("#")[1];
        const target = chapter ? document.getElementById(chapter) : null;
        if (target) target.scrollIntoView({ behavior: "instant" });
        else window.scrollTo({ top: 0, behavior: "instant" });
        mainRef.current?.focus({ preventScroll: true });
      } else {
        document
          .getElementById(hash.slice(1))
          ?.scrollIntoView({ behavior: "instant" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [hash, project]);
  return (
    <MotionConfig reducedMotion="user">
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          mainRef.current?.focus();
        }}
      >
        Skip to content
      </a>
      <Navbar onResume={openResume} caseStudy={!!project} />
      <ScrollProgress />
      <main ref={mainRef} id="main-content" tabIndex={-1}>
        {project ? (
          <CaseStudyJourney
            key={project.id}
            project={project}
            onTopic={setTopic}
          />
        ) : (
          <>
            <Hero onTopic={setTopic} />
            <About onResume={openResume} />
            <Work />
            <TechnicalExpertise activeTopic={topic} onTopic={setTopic} />
            <CareerJourney />
            <PhilosophyJourney />
            <ClosingContact onResume={openResume} />
          </>
        )}
      </main>
      <ClosingFooter caseStudy={!!project} />
      {resume && (
        <Suspense fallback={null}>
          <ResumeDrawer isOpen={resume} onClose={closeResume} />
        </Suspense>
      )}
    </MotionConfig>
  );
}
