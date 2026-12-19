import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { CASE_NARRATIVES } from "../../data/caseStudyData";
import {
  SELECTED_PROJECTS,
  type EngineeringProject,
} from "../../data/portfolioData";
import { ensureGsapRegistered } from "../../lib/gsapSetup";
import ArchitectureFlow, { type DiagramStep } from "./ArchitectureFlow";
import { caseHref, ProjectImage, ProjectLinks } from "./EditorialPortfolio";

const twoDigits = (number: number) => String(number).padStart(2, "0");

function CaseProductStory({
  project,
  workflows,
}: {
  project: EngineeringProject;
  workflows: string[];
}) {
  const tourRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const chapters = [
    { id: "case-overview", label: "Overview", caption: project.tagline },
    {
      id: "case-context",
      label: "Context",
      caption: "Context and my contribution",
    },
    ...project.features.map((feature, index) => ({
      id: `case-workflow-${index + 1}`,
      label: `Workflow ${twoDigits(index + 1)}`,
      caption: feature,
    })),
  ];

  useEffect(() => {
    const tour = tourRef.current;
    if (!tour) return;
    const { gsap, ScrollTrigger } = ensureGsapRegistered();
    const media = gsap.matchMedia();
    media.add(
      "(min-width: 1024px) and (min-height: 740px) and (prefers-reduced-motion: no-preference)",
      () => {
        const stories = Array.from(
          tour.querySelectorAll<HTMLElement>(".case-product-chapter"),
        );
        const stage = tour.querySelector<HTMLElement>(".case-product-stage");
        let previous = -1;
        const sync = () => {
          const line = window.innerHeight * 0.48;
          const index = Math.max(
            0,
            stories.filter((story) => story.getBoundingClientRect().top <= line)
              .length - 1,
          );
          const rect = stories[index].getBoundingClientRect();
          const progress = gsap.utils.clamp(
            0,
            1,
            (window.innerHeight * 0.24 - rect.top) / rect.height,
          );
          const zoom = index < 2 ? 1 : 1 + 0.2 * Math.sin(Math.PI * progress);
          stage?.style.setProperty("--case-camera-scale", String(zoom));
          stage?.style.setProperty(
            "--case-camera-y",
            `${index < 2 ? 0 : (progress - 0.5) * 9}px`,
          );
          stage?.style.setProperty("--case-chapter-progress", String(progress));
          if (index !== previous) {
            previous = index;
            setActive(index);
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
        return () => {
          stage?.style.removeProperty("--case-camera-scale");
          stage?.style.removeProperty("--case-camera-y");
          stage?.style.removeProperty("--case-chapter-progress");
        };
      },
    );
    media.add(
      "(max-width: 1023px) and (prefers-reduced-motion: no-preference), (max-height: 739px) and (prefers-reduced-motion: no-preference)",
      () => {
        const image = tour.querySelector(".case-inline-preview img");
        const frame = tour.querySelector(".case-inline-preview");
        if (image && frame)
          gsap.fromTo(
            image,
            { scale: 1.06 },
            {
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
      },
    );
    return () => media.revert();
  }, [project.id]);

  return (
    <section className="dark-section case-intro">
      <div className="shell">
        <div className="case-topline">
          <a className="back-link" href="#work">
            ← Selected work
          </a>
          <span>
            Case study {project.index} / {twoDigits(SELECTED_PROJECTS.length)}
          </span>
        </div>
        <div className="case-product-tour" ref={tourRef}>
          <div className="case-product-chapters">
            <article
              id="case-overview"
              className="case-product-chapter case-opening"
            >
              <div className="case-product-copy">
                <p className="section-label">
                  {project.domain} / {project.year}
                </p>
                <h1>{project.name}</h1>
                <p className="case-lead">{project.tagline}</p>
                <ProjectLinks project={project} />
                <a className="case-explore-link" href="#case-context">
                  <ArrowDown size={18} /> Explore the case study
                </a>
                <div className="case-inline-preview" data-case-preview>
                  <ProjectImage project={project} eager />
                </div>
              </div>
            </article>
            <article id="case-context" className="case-product-chapter">
              <div className="case-product-copy">
                <p className="section-label">Context & objectives</p>
                <h2>What needed to change.</h2>
                <p className="case-story-body">{project.problem}</p>
                <h3>My contribution</h3>
                <p className="case-story-body">{project.role}</p>
                <p className="stack">{project.stack.join(" / ")}</p>
              </div>
            </article>
            {project.features.map((feature, index) => (
              <article
                id={`case-workflow-${index + 1}`}
                className="case-product-chapter case-workflow"
                key={feature}
              >
                <div className="case-product-copy">
                  <p className="section-label">
                    Product workflow {twoDigits(index + 1)} /{" "}
                    {twoDigits(project.features.length)}
                  </p>
                  <h2>{feature}</h2>
                  <p className="case-story-body">{workflows[index]}</p>
                  {index === project.features.length - 1 && (
                    <a href="#case-architecture" className="case-explore-link">
                      Explore the architecture <ArrowDown size={18} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
          <aside
            className="case-product-stage"
            aria-label="Scroll-driven product preview"
            data-project={project.id}
          >
            <div className="case-stage-top">
              <span>Product preview</span>
              <span>
                {twoDigits(active + 1)} / {twoDigits(chapters.length)}
              </span>
            </div>
            <div className="case-preview-frame" data-case-preview>
              <ProjectImage project={project} eager showcase />
            </div>
            <div className="case-stage-progress" aria-hidden="true">
              <span />
            </div>
            <div className="case-stage-caption">
              <span>{chapters[active].label}</span>
              <p key={active}>{chapters[active].caption}</p>
            </div>
            <nav
              className="case-chapter-nav"
              aria-label="Jump to product chapter"
            >
              {chapters.map((chapter, index) => (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  aria-label={chapter.label}
                  aria-current={active === index ? "location" : undefined}
                >
                  {index < 2 ? chapter.label : twoDigits(index - 1)}
                </a>
              ))}
            </nav>
          </aside>
        </div>
      </div>
    </section>
  );
}

function CaseArchitecture({
  project,
  steps,
  onTopic,
}: {
  project: EngineeringProject;
  steps: DiagramStep[];
  onTopic: (id: string) => void;
}) {
  const tourRef = useRef<HTMLDivElement>(null);
  const manualSelection = useRef<{ step: number; scroll: number } | null>(null);
  const [active, setActive] = useState(0);
  const selectStep = (step: number) => {
    manualSelection.current = { step, scroll: window.scrollY };
    setActive(step);
  };

  useEffect(() => {
    const tour = tourRef.current;
    if (!tour) return;
    const { gsap, ScrollTrigger } = ensureGsapRegistered();
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const chapters = Array.from(
        tour.querySelectorAll<HTMLElement>(".case-system-chapter"),
      );
      const stage = tour.querySelector<HTMLElement>(".case-system-stage");
      let previous = -1;
      const sync = () => {
        const manual = manualSelection.current;
        const inspecting =
          !!manual && Math.abs(window.scrollY - manual.scroll) < 72;
        if (!inspecting) manualSelection.current = null;
        const index = inspecting
          ? manual.step
          : Math.max(
              0,
              chapters.filter(
                (chapter) =>
                  chapter.getBoundingClientRect().top <=
                  window.innerHeight * 0.46,
              ).length - 1,
            );
        const rect = chapters[index].getBoundingClientRect();
        const progress = gsap.utils.clamp(
          0,
          1,
          (window.innerHeight * 0.25 - rect.top) / rect.height,
        );
        stage?.style.setProperty(
          "--system-progress",
          String((index + progress) / steps.length),
        );
        for (let edge = 0; edge < steps.length - 1; edge++)
          stage?.style.setProperty(
            `--edge-${edge}`,
            String(
              edge < index ? 1 : edge === index && !inspecting ? progress : 0,
            ),
          );
        if (index !== previous) {
          previous = index;
          setActive(index);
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
      return () => {
        stage?.style.removeProperty("--system-progress");
        for (let edge = 0; edge < steps.length - 1; edge++)
          stage?.style.removeProperty(`--edge-${edge}`);
      };
    });
    return () => media.revert();
  }, [project.id, steps.length]);

  return (
    <section
      id="case-architecture"
      className="light-section section-spacing case-architecture-section"
    >
      <div className="shell">
        <div className="section-head case-section-heading">
          <div>
            <p className="section-label">Architecture</p>
            <h2>Engineering the system.</h2>
          </div>
          <p>{project.architecture}</p>
        </div>
        <div className="case-system-tour" ref={tourRef}>
          <aside
            className="case-system-stage"
            aria-label="Interactive architecture explorer"
          >
            <div className="case-system-top">
              <span>System overview</span>
              <span>
                {twoDigits(active + 1)} / {twoDigits(steps.length)}
              </span>
            </div>
            <div className="case-system-diagram">
              <ArchitectureFlow
                steps={steps}
                active={active}
                onSelect={selectStep}
                label={`${project.name} architecture`}
              />
              <div className="case-system-stack">
                <span>Technology stack</span>
                <p>{project.stack.join(" / ")}</p>
              </div>
            </div>
            <div className="case-system-progress" aria-hidden="true">
              <span />
            </div>
            <a
              className="case-depth-link"
              href="#depth"
              onClick={() => onTopic(project.depthTopicId)}
            >
              Explore {project.depthTopicLabel}
              <ArrowUpRight size={17} />
            </a>
          </aside>
          <div className="case-system-chapters">
            {steps.map((step, index) => (
              <article className="case-system-chapter" key={step.name}>
                <div>
                  <p className="section-label">
                    Layer {twoDigits(index + 1)} / {twoDigits(steps.length)}
                  </p>
                  <h3>{step.name}</h3>
                  <p>{step.detail}</p>
                  {step.tool && <p className="stack">{step.tool}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function CaseStudyJourney({
  project,
  onTopic,
}: {
  project: EngineeringProject;
  onTopic: (id: string) => void;
}) {
  const narrative = CASE_NARRATIVES[project.id];
  const index = SELECTED_PROJECTS.indexOf(project);
  const next = SELECTED_PROJECTS[(index + 1) % SELECTED_PROJECTS.length];
  const previous =
    SELECTED_PROJECTS[
      (index - 1 + SELECTED_PROJECTS.length) % SELECTED_PROJECTS.length
    ];
  return (
    <article className="case-study" data-case-project={project.id}>
      <CaseProductStory project={project} workflows={narrative.workflows} />
      <CaseArchitecture
        project={project}
        steps={narrative.architecture}
        onTopic={onTopic}
      />
      <section
        id="case-decisions"
        className="dark-section section-spacing case-decisions"
      >
        <div className="shell case-grid">
          <div>
            <p className="section-label">Decisions & trade-offs</p>
            <h2>The engineering behind it.</h2>
          </div>
          <div className="case-decision-list">
            {project.decisions.map((decision, index) => (
              <article className="case-decision" key={decision}>
                <span>{twoDigits(index + 1)}</span>
                <p>{decision}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="light-section section-spacing case-result">
        <div className="shell case-grid">
          <div>
            <p className="section-label">Final product</p>
            <h2>Designed for the workflow.</h2>
          </div>
          <div>
            <p className="case-result-text">{narrative.delivered}</p>
            <ProjectLinks project={project} />
          </div>
        </div>
      </section>
      <div className="case-next-section">
        <a className="next-project" href={caseHref(next.id)}>
          <div className="shell case-next-layout">
            <div className="case-next-copy">
              <p className="section-label">Next case study / {next.index}</p>
              <strong>{next.name}</strong>
              <p>
                {next.domain} / {next.year}
              </p>
              <span className="case-next-action">
                Explore project <ArrowRight size={24} />
              </span>
            </div>
            <div className="case-next-preview" data-next-preview>
              <ProjectImage project={next} showcase />
            </div>
          </div>
        </a>
        <div className="shell case-neighbors">
          <a href={caseHref(previous.id)}>← {previous.name}</a>
          <a href="#work">
            All selected work <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </article>
  );
}
