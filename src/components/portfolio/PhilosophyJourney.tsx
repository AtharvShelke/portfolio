import { useEffect, useId, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  CircleAlert,
  Database,
  GitBranch,
  Layers3,
  ListChecks,
  PanelsTopLeft,
  Search,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { PHILOSOPHY_PRINCIPLES } from "../../data/portfolioData";
import { ensureGsapRegistered } from "../../lib/gsapSetup";

type ModelNode = { label: string; description: string; icon: LucideIcon };
type PrincipleModel = {
  id: "problem" | "system" | "validation";
  label: string;
  nodes: ModelNode[];
  result: string;
  resultIcon: LucideIcon;
  related: { label: string; href: string };
};

// Conceptual models of the principles, grounded in the descriptions already
// published in the portfolio. These are explanatory diagrams, not project metrics.
const models: PrincipleModel[] = [
  {
    id: "problem",
    label: "Problem framing",
    nodes: [
      {
        label: "Workflow bottlenecks",
        description:
          "Map the real workflow, identify repeated handoffs and understand where work slows down.",
        icon: Search,
      },
      {
        label: "Failure modes",
        description:
          "Identify what can break, where errors originate and what recovery needs to look like.",
        icon: CircleAlert,
      },
      {
        label: "Business rules",
        description:
          "Make the operating constraints explicit before selecting a framework or defining a schema.",
        icon: ListChecks,
      },
    ],
    result: "Clear problem definition",
    resultIcon: Check,
    related: { label: "Product engineering", href: "#cap-01" },
  },
  {
    id: "system",
    label: "System cohesion",
    nodes: [
      {
        label: "Interface & state",
        description:
          "Keep the user experience and client state aligned with the system’s actual data and permissions.",
        icon: PanelsTopLeft,
      },
      {
        label: "API & auth",
        description:
          "Define predictable, typed contracts and enforce authorization at the service boundary.",
        icon: Braces,
      },
      {
        label: "Data & queues",
        description:
          "Preserve integrity across schemas, background work and the recovery paths shared by the application.",
        icon: Database,
      },
    ],
    result: "Shared contracts & boundaries",
    resultIcon: Layers3,
    related: { label: "Backend and database architecture", href: "#cap-04" },
  },
  {
    id: "validation",
    label: "Purposeful AI",
    nodes: [
      {
        label: "Domain constraints",
        description:
          "Compute facts and hard constraints deterministically before requesting model inference.",
        icon: ListChecks,
      },
      {
        label: "Grounded inference",
        description:
          "Retrieve relevant context and use the model only for the classification, extraction or synthesis the workflow needs.",
        icon: Sparkles,
      },
      {
        label: "Schema validation",
        description:
          "Verify generated output against a trusted schema before using it in downstream application logic.",
        icon: ShieldCheck,
      },
    ],
    result: "Structured, usable output",
    resultIcon: Check,
    related: { label: "AI integration and automation", href: "#cap-03" },
  },
];

function PrincipleVisual({
  model,
  active,
  onSelect,
}: {
  model: PrincipleModel;
  active: number;
  onSelect: (index: number) => void;
}) {
  const detailId = useId();
  const ResultIcon = model.resultIcon;
  const node = (index: number) => {
    const item = model.nodes[index];
    const Icon = item.icon;
    return (
      <button
        type="button"
        className={`principle-node principle-node-${index}`}
        aria-pressed={active === index}
        aria-controls={detailId}
        onClick={() => onSelect(index)}
      >
        <Icon size={23} strokeWidth={1.5} aria-hidden="true" />
        <span>{item.label}</span>
      </button>
    );
  };
  const result = (
    <div className="principle-result">
      <ResultIcon size={22} strokeWidth={1.6} aria-hidden="true" />
      <span>{model.result}</span>
    </div>
  );
  const connection = (index: number, className = "") => (
    <span
      aria-hidden="true"
      className={`principle-connection ${className} ${active === index ? "is-active" : ""}`}
    />
  );
  return (
    <div
      className="principle-visual"
      data-model={model.id}
      key={model.id}
      role="group"
      aria-label={`${model.label} interactive model`}
    >
      <div className="principle-visual-header">
        <span>
          <GitBranch size={16} strokeWidth={1.5} aria-hidden="true" />{" "}
          {model.label}
        </span>
        <span>Select a node</span>
      </div>
      {model.id === "problem" ? (
        <div className="principle-model problem-model">
          <div className="problem-inputs">
            {model.nodes.map((item, index) => (
              <div
                key={item.label}
                className={`problem-input problem-input-${index}`}
              >
                {node(index)}
                {connection(index, "problem-stem")}
              </div>
            ))}
          </div>
          <div className="problem-bus" aria-hidden="true">
            <span />
          </div>
          {result}
        </div>
      ) : model.id === "system" ? (
        <div className="principle-model system-model">
          <div className="system-model-left">{node(0)}</div>
          {connection(0, "system-wire-left")}
          <div className="system-model-center">{result}</div>
          {connection(1, "system-wire-right")}
          <div className="system-model-right">{node(1)}</div>
          {connection(2, "system-wire-bottom")}
          <div className="system-model-bottom">{node(2)}</div>
        </div>
      ) : (
        <div className="principle-model validation-model">
          {model.nodes.map((item, index) => (
            <div className="validation-stage" key={item.label}>
              {node(index)}
              <span
                className={`validation-connector ${active >= index ? "is-active" : ""}`}
                aria-hidden="true"
              >
                <ArrowRight size={17} />
              </span>
            </div>
          ))}
          {result}
        </div>
      )}
      <div
        className="principle-visual-detail"
        id={detailId}
        key={model.nodes[active].label}
      >
        <p className="principle-step">
          {String(active + 1).padStart(2, "0")} /{" "}
          {String(model.nodes.length).padStart(2, "0")}
        </p>
        <h4>{model.nodes[active].label}</h4>
        <p>{model.nodes[active].description}</p>
      </div>
    </div>
  );
}

export default function PhilosophyJourney() {
  const journeyRef = useRef<HTMLDivElement>(null);
  const handoffRef = useRef<HTMLDivElement>(null);
  const manualSelection = useRef<{
    principle: number;
    step: number;
    scroll: number;
  } | null>(null);
  const [selection, setSelection] = useState({ principle: 0, step: 0 });
  const selectStep = (principle: number, step: number) => {
    manualSelection.current = { principle, step, scroll: window.scrollY };
    setSelection({ principle, step });
    const stage =
      journeyRef.current?.querySelector<HTMLElement>(".philosophy-stage");
    const chapter = journeyRef.current?.querySelector<HTMLElement>(
      `#principle-${PHILOSOPHY_PRINCIPLES[principle].index}`,
    );
    stage?.style.setProperty("--model-progress", "1");
    chapter?.style.setProperty("--model-progress", "1");
  };

  useEffect(() => {
    const journey = journeyRef.current;
    if (!journey) return;
    const { gsap, ScrollTrigger } = ensureGsapRegistered();
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const chapters = Array.from(
        journey.querySelectorAll<HTMLElement>(".philosophy-chapter"),
      );
      const stage = journey.querySelector<HTMLElement>(".philosophy-stage");
      let lastPrinciple = -1,
        lastStep = -1;
      const sync = () => {
        const readingLine = window.innerHeight * 0.48;
        const manual = manualSelection.current;
        const inspecting =
          !!manual && Math.abs(window.scrollY - manual.scroll) < 72;
        if (!inspecting) manualSelection.current = null;
        const principle = inspecting
          ? manual.principle
          : Math.max(
              0,
              chapters.filter(
                (chapter) => chapter.getBoundingClientRect().top <= readingLine,
              ).length - 1,
            );
        const rect = chapters[principle].getBoundingClientRect();
        const progress = gsap.utils.clamp(
          0,
          0.999,
          (window.innerHeight * 0.24 - rect.top) / rect.height,
        );
        const step = inspecting
          ? manual.step
          : Math.floor(progress * models[principle].nodes.length);
        const modelProgress = inspecting
          ? 1
          : gsap.utils.clamp(0.1, 1, progress * 1.75 + 0.1);
        stage?.style.setProperty("--model-progress", String(modelProgress));
        stage?.style.setProperty("--principle-progress", String(progress));
        chapters[principle].style.setProperty(
          "--model-progress",
          String(modelProgress),
        );
        if (lastPrinciple !== principle || lastStep !== step) {
          lastPrinciple = principle;
          lastStep = step;
          setSelection({ principle, step });
        }
      };
      ScrollTrigger.create({
        trigger: journey,
        start: "top bottom",
        end: "bottom top",
        onUpdate: sync,
        onRefresh: sync,
      });
      sync();
      const handoff = handoffRef.current;
      if (handoff)
        gsap.fromTo(
          handoff,
          { "--philosophy-handoff": 0 },
          {
            "--philosophy-handoff": 1,
            ease: "none",
            scrollTrigger: {
              trigger: handoff,
              start: "top 96%",
              end: "bottom 65%",
              scrub: true,
            },
          },
        );
      return () => {
        stage?.style.removeProperty("--model-progress");
        stage?.style.removeProperty("--principle-progress");
        chapters.forEach((chapter) =>
          chapter.style.removeProperty("--model-progress"),
        );
      };
    });
    return () => media.revert();
  }, []);

  return (
    <section id="philosophy" className="light-section section-spacing">
      <div className="shell">
        <div className="section-head philosophy-header">
          <div>
            <p className="section-label">Engineering philosophy</p>
            <h2>How I think.</h2>
          </div>
          <p>Good engineering starts with asking the right questions.</p>
        </div>
        <div className="philosophy-journey" ref={journeyRef}>
          <div className="philosophy-stories">
            {PHILOSOPHY_PRINCIPLES.map((principle, index) => (
              <article
                className="philosophy-chapter"
                id={`principle-${principle.index}`}
                key={principle.index}
              >
                <div className="philosophy-story">
                  <p className="principle-chapter-index">
                    Principle {principle.index} /{" "}
                    {String(PHILOSOPHY_PRINCIPLES.length).padStart(2, "0")}
                  </p>
                  <h3>{principle.title}</h3>
                  <p className="principle-summary">{principle.summary}</p>
                  <p className="principle-explanation">{principle.detail}</p>
                  <p className="principle-artifact">
                    {principle.artifactLabel}
                  </p>
                  <a
                    className="principle-related"
                    href={models[index].related.href}
                  >
                    {models[index].related.label} <ArrowUpRight size={17} />
                  </a>
                  <div className="philosophy-inline-visual">
                    <PrincipleVisual
                      model={models[index]}
                      active={
                        selection.principle === index ? selection.step : 0
                      }
                      onSelect={(step) => selectStep(index, step)}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
          <aside
            className="philosophy-stage"
            aria-label="Interactive principle explorer"
          >
            <div className="philosophy-stage-top">
              <span>Engineering principles</span>
              <span>
                {PHILOSOPHY_PRINCIPLES[selection.principle].index} /{" "}
                {String(PHILOSOPHY_PRINCIPLES.length).padStart(2, "0")}
              </span>
            </div>
            <div
              className="philosophy-stage-canvas"
              data-model={models[selection.principle].id}
            >
              <PrincipleVisual
                model={models[selection.principle]}
                active={selection.step}
                onSelect={(step) => selectStep(selection.principle, step)}
              />
            </div>
            <div className="philosophy-stage-progress" aria-hidden="true">
              <span />
            </div>
            <nav
              className="philosophy-stage-nav"
              aria-label="Jump to engineering principle"
            >
              {models.map((model, index) => (
                <a
                  key={model.id}
                  href={`#principle-${PHILOSOPHY_PRINCIPLES[index].index}`}
                  aria-current={
                    selection.principle === index ? "location" : undefined
                  }
                >
                  {model.label}
                </a>
              ))}
            </nav>
          </aside>
        </div>
      </div>
      <div className="philosophy-handoff" ref={handoffRef} aria-hidden="true">
        <span />
      </div>
    </section>
  );
}
