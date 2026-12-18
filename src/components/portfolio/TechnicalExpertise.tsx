import { useEffect, useId, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  Copy,
  Database,
  Layers3,
  PanelsTopLeft,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { CAPABILITIES, TECHNICAL_DEPTH_TOPICS } from "../../data/portfolioData";
import { ensureGsapRegistered } from "../../lib/gsapSetup";

const domainFlows = [
  {
    nodes: ["Scope & requirements", "Workflow design", "Delivery"],
    tools: ["Discovery", "Figma / System design", "TypeScript"],
    order: [0, 2, 1],
    icons: [Layers3, PanelsTopLeft, Check],
    topic: "multi-tenant",
  },
  {
    nodes: ["Accessible interface", "Server logic", "Typed data"],
    tools: ["React / Tailwind", "Next.js", "TypeScript"],
    order: [1, 0, 2],
    icons: [PanelsTopLeft, Braces, Database],
    topic: "auth-rbac",
  },
  {
    nodes: ["Ingest & queue", "Retrieve context", "Validate output"],
    tools: ["Redis", "pgvector", "Gemini / Zod"],
    order: [2, 1, 0],
    icons: [Layers3, Database, Sparkles],
    topic: "ai-rag",
  },
  {
    nodes: ["API & workers", "Access boundaries", "Transactions"],
    tools: ["FastAPI / Node.js", "Tenant scope / RBAC", "PostgreSQL / Prisma"],
    order: [1, 2, 0],
    icons: [Braces, Layers3, Database],
    topic: "database-modeling",
  },
  {
    nodes: ["Verified ingress", "Authorization", "External services"],
    tools: ["REST / Webhooks", "OAuth / JWT", "CRM / Slack"],
    order: [0, 1, 2],
    icons: [Braces, Layers3, ArrowRight],
    topic: "api-integrations",
  },
  {
    nodes: ["Responsive UI", "State synchronization", "Interaction"],
    tools: ["React / TypeScript", "TanStack Query / Zustand", "GSAP / Motion"],
    order: [0, 1, 2],
    icons: [PanelsTopLeft, Database, Sparkles],
    topic: "reliability",
  },
];

const nodeIcons = [Layers3, Braces, Check];
const diagramIcons = [
  Layers3,
  PanelsTopLeft,
  Sparkles,
  Database,
  Braces,
  PanelsTopLeft,
];

type DiagramStep = {
  name: string;
  detail: string;
  tool?: string;
  icon?: LucideIcon;
};

function ArchitectureFlow({
  steps,
  active,
  onSelect,
  label,
}: {
  steps: DiagramStep[];
  active: number;
  onSelect: (step: number) => void;
  label: string;
}) {
  const detailId = useId();
  return (
    <div className="architecture-flow" role="group" aria-label={label}>
      <div className="architecture-flow-nodes">
        {steps.map((step, index) => {
          const Icon = step.icon || nodeIcons[index % nodeIcons.length];
          return (
            <div className="flow-segment" key={step.name}>
              <button
                type="button"
                className="architecture-node"
                aria-pressed={active === index}
                aria-controls={detailId}
                onClick={() => onSelect(index)}
              >
                <span className="architecture-node-symbol">
                  <Icon aria-hidden="true" size={23} strokeWidth={1.5} />
                </span>
                <span className="architecture-node-name">{step.name}</span>
                {step.tool && <small>{step.tool}</small>}
              </button>
              {index < steps.length - 1 && (
                <span
                  className={`architecture-connector ${active > index ? "is-passed" : ""}`}
                  data-edge={index}
                  data-current={active === index}
                  aria-hidden="true"
                >
                  <ArrowRight size={15} />
                </span>
              )}
            </div>
          );
        })}
      </div>
      <div
        className="architecture-node-detail"
        id={detailId}
        key={steps[active].name}
      >
        <span>
          Step {String(active + 1).padStart(2, "0")} /{" "}
          {String(steps.length).padStart(2, "0")}
        </span>
        <h4>{steps[active].name}</h4>
        <p>{steps[active].detail}</p>
      </div>
    </div>
  );
}

function getDomainSteps(domain: number): DiagramStep[] {
  const flow = domainFlows[domain];
  return flow.order.map((practiceIndex, index) => ({
    name: flow.nodes[index],
    tool: flow.tools[index],
    detail: CAPABILITIES[domain].practices[practiceIndex],
    icon: flow.icons[index],
  }));
}

function DomainDiagram({
  domain,
  step,
  onStep,
}: {
  domain: number;
  step: number;
  onStep: (step: number) => void;
}) {
  const Icon = diagramIcons[domain];
  const capability = CAPABILITIES[domain];
  return (
    <div className="domain-diagram" key={capability.index}>
      <div className="domain-diagram-heading">
        <Icon aria-hidden="true" size={19} strokeWidth={1.5} />
        <span>{capability.title}</span>
      </div>
      <ArchitectureFlow
        steps={getDomainSteps(domain)}
        active={step}
        onSelect={onStep}
        label={`${capability.title} architecture`}
      />
      <div className="domain-diagram-stack">
        <span>Technology</span>
        <p>{capability.stack.join(" / ")}</p>
      </div>
    </div>
  );
}

function CapabilityTour({ onTopic }: { onTopic: (id: string) => void }) {
  const tourRef = useRef<HTMLDivElement>(null);
  const [selection, setSelection] = useState({ domain: 0, step: 0 });
  const selectStep = (domain: number, step: number) => {
    const stage =
      tourRef.current?.querySelector<HTMLElement>(".expertise-stage");
    stage?.style.setProperty("--edge-0", "0");
    stage?.style.setProperty("--edge-1", "0");
    setSelection({ domain, step });
  };

  useEffect(() => {
    const tour = tourRef.current;
    if (!tour) return;
    const { gsap, ScrollTrigger } = ensureGsapRegistered();
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const chapters = Array.from(
        tour.querySelectorAll<HTMLElement>(".capability-chapter"),
      );
      const stage = tour.querySelector<HTMLElement>(".expertise-stage");
      let previousDomain = -1,
        previousStep = -1;
      const sync = () => {
        const readingLine = window.innerHeight * 0.48;
        const domain = Math.max(
          0,
          chapters.filter(
            (chapter) => chapter.getBoundingClientRect().top <= readingLine,
          ).length - 1,
        );
        const rect = chapters[domain].getBoundingClientRect();
        const progress = gsap.utils.clamp(
          0,
          0.999,
          (window.innerHeight * 0.23 - rect.top) / rect.height,
        );
        const step = Math.floor(progress * domainFlows[domain].nodes.length);
        stage?.style.setProperty("--domain-progress", String(progress));
        for (
          let index = 0;
          index < domainFlows[domain].nodes.length - 1;
          index++
        ) {
          const edge = gsap.utils.clamp(
            0,
            1,
            (progress * domainFlows[domain].nodes.length - index - 0.45) / 0.55,
          );
          stage?.style.setProperty(`--edge-${index}`, String(edge));
        }
        if (domain !== previousDomain || step !== previousStep) {
          previousDomain = domain;
          previousStep = step;
          setSelection({ domain, step });
        }
      };
      ScrollTrigger.create({
        trigger: tour,
        start: "top bottom",
        end: "bottom top",
        onUpdate: sync,
        onRefresh: sync,
      });
      sync();
    });
    return () => media.revert();
  }, []);

  return (
    <div className="expertise-tour" ref={tourRef}>
      <aside
        className="expertise-stage"
        aria-label="Scroll-driven architecture explorer"
      >
        <div className="expertise-stage-top">
          <span>Engineering architecture</span>
          <span>
            {CAPABILITIES[selection.domain].index} /{" "}
            {String(CAPABILITIES.length).padStart(2, "0")}
          </span>
        </div>
        <div className="expertise-stage-content">
          <DomainDiagram
            domain={selection.domain}
            step={selection.step}
            onStep={(step) => selectStep(selection.domain, step)}
          />
        </div>
        <div className="expertise-stage-progress" aria-hidden="true">
          <span />
        </div>
        <nav
          className="expertise-domain-nav"
          aria-label="Jump to engineering domain"
        >
          {CAPABILITIES.map((capability, index) => (
            <a
              key={capability.index}
              href={`#cap-${capability.index}`}
              aria-label={`${capability.index}: ${capability.title}`}
              aria-current={selection.domain === index ? "location" : undefined}
            >
              {capability.index}
            </a>
          ))}
        </nav>
      </aside>
      <div className="expertise-chapters">
        {CAPABILITIES.map((capability, domain) => {
          const steps = getDomainSteps(domain);
          const active = selection.domain === domain;
          const topic = TECHNICAL_DEPTH_TOPICS.find(
            (item) => item.id === domainFlows[domain].topic,
          )!;
          return (
            <article
              className="capability-chapter"
              id={`cap-${capability.index}`}
              key={capability.index}
            >
              <div className="capability-chapter-copy">
                <div className="capability-chapter-index">
                  {capability.index} / Engineering domain
                </div>
                <h3>{capability.title}</h3>
                <p className="capability-enables">{capability.enables}</p>
                <p className="capability-description">
                  {capability.description}
                </p>
                <div className="expertise-inline-diagram">
                  <DomainDiagram
                    domain={domain}
                    step={active ? selection.step : 0}
                    onStep={(step) => selectStep(domain, step)}
                  />
                </div>
                <ol className="capability-practices">
                  {steps.map((step, index) => (
                    <li key={step.name}>
                      <button
                        type="button"
                        aria-pressed={active && selection.step === index}
                        onClick={() => selectStep(domain, index)}
                      >
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        <span>{step.detail}</span>
                        <ArrowRight size={17} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ol>
                <div className="related expertise-related">
                  {capability.relatedProjects.map((project) => (
                    <a key={project.id} href={`#project-${project.id}`}>
                      {project.name} <ArrowUpRight size={14} />
                    </a>
                  ))}
                  <a href="#depth" onClick={() => onTopic(topic.id)}>
                    {topic.label} <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function TechnicalDepth({
  activeTopic,
  onTopic,
}: {
  activeTopic: string;
  onTopic: (id: string) => void;
}) {
  const [copied, setCopied] = useState(false);
  const [activeLayer, setActiveLayer] = useState(0);
  const topic =
    TECHNICAL_DEPTH_TOPICS.find((item) => item.id === activeTopic) ||
    TECHNICAL_DEPTH_TOPICS[0];
  useEffect(() => {
    setCopied(false);
    setActiveLayer(0);
  }, [topic.id]);

  return (
    <div id="depth" className="depth-section">
      <p className="section-label">Technical depth</p>
      <h3>How the systems work.</h3>
      <div className="depth-layout">
        <div className="topic-nav" aria-label="Engineering topics">
          {TECHNICAL_DEPTH_TOPICS.map((item) => (
            <button
              key={item.id}
              onClick={() => onTopic(item.id)}
              aria-pressed={topic.id === item.id}
            >
              {item.label}
              <ArrowRight size={16} />
            </button>
          ))}
        </div>
        <div className="topic-detail" key={topic.id}>
          <h4>{topic.title}</h4>
          <p>{topic.summary}</p>
          <div className="depth-architecture">
            <ArchitectureFlow
              steps={topic.layers}
              active={Math.min(activeLayer, topic.layers.length - 1)}
              onSelect={setActiveLayer}
              label={`${topic.label} architecture`}
            />
          </div>
          <p className="tradeoff">
            <strong>Engineering trade-off</strong>
            <br />
            {topic.tradeoff}
          </p>
          <div className="code-frame">
            <div>
              <span>{topic.codeTitle} · illustrative example</span>
              <button
                aria-label="Copy code"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(topic.codeSnippet);
                    setCopied(true);
                  } catch {
                    setCopied(false);
                  }
                }}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span role="status">{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <pre>
              <code>{topic.codeSnippet}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TechnicalExpertise({
  activeTopic,
  onTopic,
}: {
  activeTopic: string;
  onTopic: (id: string) => void;
}) {
  return (
    <section id="capabilities" className="light-section section-spacing">
      <div className="shell">
        <div className="section-head">
          <div>
            <p className="section-label">Capabilities</p>
            <h2>
              Depth across
              <br />
              the stack.
            </h2>
          </div>
          <p>
            From designing the product experience to building and integrating
            the systems behind it.
          </p>
        </div>
        <CapabilityTour onTopic={onTopic} />
        <TechnicalDepth activeTopic={activeTopic} onTopic={onTopic} />
      </div>
    </section>
  );
}
