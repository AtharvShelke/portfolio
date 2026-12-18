import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  GraduationCap,
  Layers3,
  PanelsTopLeft,
} from "lucide-react";
import {
  EDUCATION_ENTRY,
  EXPERIENCE_HISTORY,
  type ExperienceItem,
} from "../../data/portfolioData";
import { ensureGsapRegistered } from "../../lib/gsapSetup";

type CareerMilestone = ExperienceItem & {
  kind: "role" | "education";
  related?: { href: string; label: string };
};

const relatedWork: Record<string, CareerMilestone["related"]> = {
  discoverrlabs: { href: "#cap-03", label: "AI integration & automation" },
  enrich: {
    href: "#/work/enrich-hub",
    label: "Enrich Kitchen Studio Hub case study",
  },
  "hardware-retail": {
    href: "#/work/pc-builder-erp",
    label: "PC Builder & Retail ERP case study",
  },
};

// Roles are presented newest first, with their published periods left intact.
// Education is a separate milestone because its dates overlap the work history.
const milestones: CareerMilestone[] = [
  ...EXPERIENCE_HISTORY.map((item) => ({
    ...item,
    kind: "role" as const,
    related: relatedWork[item.id],
  })),
  {
    id: "education",
    kind: "education",
    period: EDUCATION_ENTRY.period,
    organization: EDUCATION_ENTRY.institution,
    role: EDUCATION_ENTRY.degree,
    context: EDUCATION_ENTRY.focus,
    responsibilities: [],
    technologies: [],
  },
];

const formatIndex = (index: number) => String(index + 1).padStart(2, "0");
const milestoneHref = (id: string) => `#career-${id}`;
const educationFocus = EDUCATION_ENTRY.focus.replace(/\.$/, "").split(" & ");
const stepCount = (item: CareerMilestone) =>
  item.kind === "education"
    ? educationFocus.length
    : item.responsibilities.length;

export default function CareerJourney() {
  const journeyRef = useRef<HTMLDivElement>(null);
  const [selection, setSelection] = useState({ milestone: 0, contribution: 0 });
  const active = milestones[selection.milestone];
  const [start, end] = active.period.split(" – ");

  useEffect(() => {
    const journey = journeyRef.current;
    if (!journey) return;
    const { gsap, ScrollTrigger } = ensureGsapRegistered();
    const stories = Array.from(
      journey.querySelectorAll<HTMLElement>(".career-milestone"),
    );
    const rail = journey.querySelector<HTMLElement>(".career-rail");
    let lastMilestone = -1,
      lastContribution = -1;
    const sync = () => {
      const viewport = window.innerHeight;
      const readingLine = viewport * 0.48;
      const milestone = Math.max(
        0,
        stories.filter(
          (story) => story.getBoundingClientRect().top <= readingLine,
        ).length - 1,
      );
      const rect = stories[milestone].getBoundingClientRect();
      const travel = gsap.utils.clamp(
        0,
        1,
        (readingLine - rect.top) / rect.height,
      );
      const progress = gsap.utils.clamp(
        0,
        0.999,
        (viewport * 0.23 - rect.top) / rect.height,
      );
      const total = stepCount(milestones[milestone]);
      const contribution = Math.floor(progress * total);
      rail?.style.setProperty(
        "--career-progress",
        String(
          gsap.utils.clamp(
            0,
            1,
            (milestone + travel) / (milestones.length - 1),
          ),
        ),
      );
      rail?.style.setProperty("--milestone-progress", String(progress));
      if (lastMilestone !== milestone || lastContribution !== contribution) {
        lastMilestone = milestone;
        lastContribution = contribution;
        setSelection({ milestone, contribution });
      }
    };
    const trigger = ScrollTrigger.create({
      trigger: journey,
      start: "top bottom",
      end: "bottom top",
      onUpdate: sync,
      onRefresh: sync,
    });
    sync();
    return () => trigger.kill();
  }, []);

  return (
    <section id="experience" className="dark-section section-spacing">
      <div className="shell">
        <div className="section-head">
          <div>
            <p className="section-label">Experience</p>
            <h2>Doing the work.</h2>
          </div>
          <p>Building practical software alongside real teams and operators.</p>
        </div>
        <div className="career-journey" ref={journeyRef}>
          <aside className="career-rail" aria-label="Career milestones">
            <div className="career-rail-header">
              <span>Career timeline</span>
              <span>
                {formatIndex(selection.milestone)} /{" "}
                {String(milestones.length).padStart(2, "0")}
              </span>
            </div>
            <div className="career-period" key={active.id}>
              <span>{start}</span>
              {end && <span className="career-period-end">— {end}</span>}
            </div>
            <nav className="career-nav" aria-label="Jump to career milestone">
              <span className="career-nav-track" aria-hidden="true">
                <span />
              </span>
              <ol>
                {milestones.map((item, index) => (
                  <li key={item.id}>
                    <a
                      href={milestoneHref(item.id)}
                      aria-current={
                        selection.milestone === index ? "location" : undefined
                      }
                      data-passed={selection.milestone >= index}
                    >
                      <span className="career-nav-marker" aria-hidden="true" />
                      <span className="career-nav-text">
                        <strong>{item.organization}</strong>
                        <small>{item.period}</small>
                      </span>
                      <ArrowDownRight
                        className="career-nav-arrow"
                        size={17}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="career-rail-progress">
              <span>
                {active.kind === "education"
                  ? "Academic focus"
                  : "Engineering contributions"}
              </span>
              <span>
                {formatIndex(selection.contribution)} /{" "}
                {String(stepCount(active)).padStart(2, "0")}
              </span>
              <div aria-hidden="true">
                <span />
              </div>
            </div>
          </aside>
          <div className="career-stories">
            {milestones.map((item, index) => (
              <article
                id={`career-${item.id}`}
                className={`career-milestone ${item.kind === "education" ? "career-education" : ""}`}
                key={item.id}
              >
                <div className="career-story">
                  <div className="career-story-meta">
                    <span>{item.period}</span>
                    {item.kind === "education" && (
                      <span>
                        <GraduationCap size={17} aria-hidden="true" /> Education
                      </span>
                    )}
                  </div>
                  <h3>{item.organization}</h3>
                  <p className="career-role">{item.role}</p>
                  {item.kind === "education" ? (
                    <div className="career-academic-focus">
                      <p className="career-caption">Academic focus</p>
                      <div className="career-focus-areas">
                        {educationFocus.map((focus, focusIndex) => {
                          const Icon =
                            focusIndex === 0 ? Layers3 : PanelsTopLeft;
                          return (
                            <div
                              className={
                                selection.milestone === index &&
                                selection.contribution === focusIndex
                                  ? "is-current"
                                  : undefined
                              }
                              key={focus}
                            >
                              <Icon
                                size={25}
                                strokeWidth={1.5}
                                aria-hidden="true"
                              />
                              <p>{focus}</p>
                            </div>
                          );
                        })}
                      </div>
                      <a className="career-related" href="#philosophy">
                        Engineering philosophy{" "}
                        <ArrowDown size={17} aria-hidden="true" />
                      </a>
                    </div>
                  ) : (
                    <p className="career-context">{item.context}</p>
                  )}
                  {item.responsibilities.length > 0 && (
                    <div className="career-contributions">
                      <p className="career-caption">
                        Engineering contributions
                      </p>
                      <ol>
                        {item.responsibilities.map(
                          (responsibility, contributionIndex) => (
                            <li
                              key={responsibility}
                              className={
                                selection.milestone === index &&
                                selection.contribution === contributionIndex
                                  ? "is-current"
                                  : undefined
                              }
                            >
                              <span aria-hidden="true">
                                {formatIndex(contributionIndex)}
                              </span>
                              <p>{responsibility}</p>
                            </li>
                          ),
                        )}
                      </ol>
                    </div>
                  )}
                  {item.technologies.length > 0 && (
                    <div className="career-technology">
                      <p className="career-caption">Technology</p>
                      <p className="stack">{item.technologies.join(" / ")}</p>
                    </div>
                  )}
                  {item.related && (
                    <a className="career-related" href={item.related.href}>
                      {item.related.label}
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
