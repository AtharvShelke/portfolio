import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Menu,
  X,
} from "lucide-react";
import {
  SELECTED_PROJECTS,
  SITE_IDENTITY,
  type EngineeringProject,
} from "../../data/portfolioData";
import SystemArchitecture from "./SystemForm";
import Magnetic from "./Magnetic";
import { ensureGsapRegistered } from "../../lib/gsapSetup";

const links = [
  ["about", "About"],
  ["work", "Work"],
  ["capabilities", "Expertise"],
  ["experience", "Experience"],
];
const socialAttrs = { target: "_blank", rel: "noopener noreferrer" };
export const caseHref = (id: string) => `#/work/${id}`;

export function Navbar({
  onResume,
  caseStudy,
}: {
  onResume: () => void;
  caseStudy: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 24);
      const readingLine = Math.max(
        180,
        Math.min(300, window.innerHeight * 0.36),
      );
      const ids = [
        "home",
        "about",
        "work",
        "capabilities",
        "depth",
        "experience",
        "philosophy",
        "contact",
      ];
      const current = ids
        .filter(
          (id) =>
            (document.getElementById(id)?.getBoundingClientRect().top ??
              Infinity) <= readingLine,
        )
        .at(-1);
      setActive(current === "depth" ? "capabilities" : current || "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [caseStudy]);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="shell nav-inner">
        <a className="wordmark" href="#home" aria-label="Atharv Shelke home">
          <span className="mark">
            a<span>.</span>
          </span>
          <span>
            atharv<span className="wordmark-dot">.</span>devx
          </span>
        </a>
        <nav
          className={`navigation ${open ? "is-open" : ""}`}
          aria-label="Main navigation"
          id="navigation"
        >
          {links.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => {
                setActive(id);
                setOpen(false);
              }}
              aria-current={
                !caseStudy && active === id ? "location" : undefined
              }
            >
              {label}
            </a>
          ))}
          <button
            className="nav-resume"
            onClick={() => {
              setOpen(false);
              onResume();
            }}
          >
            Résumé <ArrowUpRight size={14} />
          </button>
        </nav>
        <a
          className="nav-contact"
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Let's talk <ArrowUpRight size={16} />
        </a>
        <button
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <p className="section-label">{children}</p>;
}
function Stack({ values }: { values: string[] }) {
  return <p className="stack">{values.join(" / ")}</p>;
}
function ProjectImage({
  project,
  eager = false,
  showcase = false,
}: {
  project: EngineeringProject;
  eager?: boolean;
  showcase?: boolean;
}) {
  const image = (
    <img
      src={project.image.replace(".png", ".webp")}
      alt={project.imageAlt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
  return (
    <div
      className={`project-visual visual-${project.id}`}
      data-editorial-image={showcase ? undefined : true}
    >
      {showcase ? <div className="preview-screen">{image}</div> : image}
    </div>
  );
}
function ProjectLinks({ project }: { project: EngineeringProject }) {
  return (
    <div className="project-links">
      {project.liveUrl && (
        <a href={project.liveUrl} {...socialAttrs}>
          Live project <ArrowUpRight size={15} />
        </a>
      )}
      {project.githubUrl && (
        <a href={project.githubUrl} {...socialAttrs}>
          Repository <ArrowUpRight size={15} />
        </a>
      )}
    </div>
  );
}

export function Hero({ onTopic }: { onTopic: (id: string) => void }) {
  return (
    <section id="home" className="hero dark-section">
      <div className="hero-scroll-track">
        <div className="shell hero-shell">
          <div className="hero-top">
            <span>
              <span className="status-dot" /> Available for select opportunities
            </span>
            <span>{SITE_IDENTITY.location}</span>
          </div>
          <div className="hero-composition">
            <div className="hero-copy">
              <p className="hero-name">
                Atharv Shelke <span>—</span> {SITE_IDENTITY.role}
              </p>
              <h1>
                <span className="mask">
                  <span>Engineering</span>
                </span>
                <span className="mask">
                  <span>digital products.</span>
                </span>
                <span className="mask accent-line">
                  <span>Building intelligent</span>
                </span>
                <span className="mask accent-line">
                  <span>systems.</span>
                </span>
              </h1>
              <p className="hero-description">
                I build full-stack applications, AI-powered platforms, and
                scalable software that solve real operational problems.
              </p>
              <div className="hero-actions">
                <Magnetic>
                  <a className="primary-action" href="#work">
                    Explore selected work <ArrowDown size={19} />
                  </a>
                </Magnetic>
                <a className="text-action" href="#contact">
                  Get in touch <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
            <SystemArchitecture onTopic={onTopic} />
          </div>
          <div className="hero-bottom">
            <a href="#about" className="scroll-cue">
              <ArrowDown size={17} /> Scroll to discover
            </a>
            <span>FULL-STACK / APPLIED AI / PRODUCT ENGINEERING</span>
          </div>
        </div>
      </div>
      <div className="hero-handoff" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}

export function About({ onResume }: { onResume: () => void }) {
  return (
    <section id="about" className="light-section section-spacing">
      <div className="shell about-grid">
        <Label>About</Label>
        <div>
          <h2 className="statement" data-editorial-text>
            From complex workflows to <em>clear, reliable software.</em>
          </h2>
          <div className="about-body">
            <p>
              I’m Atharv, a full-stack engineer and AI product developer based
              in Maharashtra, India. I turn messy operational workflows into
              structured, dependable web applications.
            </p>
            <p>
              Working with commercial operators, hardware retailers and
              AI-focused teams, I build role-scoped tools, database-backed
              platforms and verified AI pipelines. I care about the entire
              product lifecycle, from understanding the requirement to a
              production release.
            </p>
          </div>
          <div className="about-meta">
            <span>
              Currently exploring multi-tenant SaaS, FastAPI and practical RAG
              systems.
            </span>
            <button className="text-action" onClick={onResume}>
              View résumé <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Work() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const [selection, setSelection] = useState({ project: 0, feature: 0 });
  const activeProject = SELECTED_PROJECTS[selection.project];

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;
    const { gsap, ScrollTrigger } = ensureGsapRegistered();
    const media = gsap.matchMedia();

    media.add(
      "(min-width: 1024px) and (min-height: 740px) and (prefers-reduced-motion: no-preference)",
      () => {
        const stories = Array.from(
          gallery.querySelectorAll<HTMLElement>(".project-showcase"),
        );
        const slides = Array.from(
          gallery.querySelectorAll<HTMLElement>(".work-preview-slide"),
        );
        if (!stories.length || stories.length !== slides.length) return;

        let lastProject = -1;
        let lastFeature = -1;
        const syncSelection = () => {
          const line = window.innerHeight * 0.5;
          const project = Math.max(
            0,
            stories.filter((story) => story.getBoundingClientRect().top <= line)
              .length - 1,
          );
          const rect = stories[project].getBoundingClientRect();
          const progress = gsap.utils.clamp(
            0,
            0.999,
            (window.innerHeight * 0.25 - rect.top) / rect.height,
          );
          const feature = Math.floor(
            progress * SELECTED_PROJECTS[project].features.length,
          );
          if (project !== lastProject || feature !== lastFeature) {
            lastProject = project;
            lastFeature = feature;
            setSelection({ project, feature });
          }
        };

        gsap.set(slides.slice(1), { clipPath: "inset(100% 0 0 0)" });

        // A hidden, clipped slide would otherwise remain lazy until its wipe begins.
        // Fetch the small, optimized previews as the gallery approaches the viewport.
        const preload = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            slides.forEach((slide) => {
              const image = slide.querySelector("img");
              if (image) image.loading = "eager";
            });
            preload.disconnect();
          },
          { rootMargin: "900px 0px" },
        );
        preload.observe(gallery);

        slides.forEach((slide, index) => {
          const story = stories[index];
          const image = slide.querySelector("img");
          if (index > 0) {
            gsap.fromTo(
              slide,
              { clipPath: "inset(100% 0 0 0)" },
              {
                clipPath: "inset(0% 0 0 0)",
                ease: "none",
                scrollTrigger: {
                  trigger: story,
                  start: "top 76%",
                  end: "top 24%",
                  scrub: true,
                },
              },
            );
          }

          // Move the camera across the real screenshot as the product story unfolds.
          gsap
            .timeline({
              scrollTrigger: {
                trigger: story,
                start: "top 28%",
                end: "bottom 44%",
                scrub: 0.35,
              },
            })
            .fromTo(
              image,
              { scale: 1 },
              { scale: 1.22, duration: 0.6, ease: "sine.inOut" },
            )
            .to(image, { scale: 1, duration: 0.4, ease: "sine.inOut" });
        });

        ScrollTrigger.create({
          trigger: gallery,
          start: "top bottom",
          end: "bottom top",
          onUpdate: syncSelection,
          onRefresh: syncSelection,
        });
        syncSelection();
        return () => preload.disconnect();
      },
    );
    return () => media.revert();
  }, []);

  return (
    <section id="work" className="dark-section section-spacing">
      <div className="shell">
        <div className="section-head">
          <div>
            <Label>Selected work / 2024–2025</Label>
            <h2>Built to be used.</h2>
          </div>
          <p>
            A selection of software products spanning AI automation, enterprise
            operations and everyday digital experiences.
          </p>
        </div>
        <div className="work-gallery" ref={galleryRef}>
          <div className="work-list">
            {SELECTED_PROJECTS.map((project, index) => (
              <article
                id={`project-${project.id}`}
                key={project.id}
                className={`project-showcase project-${index}`}
              >
                <div className="project-info">
                  <div className="project-meta">
                    <span>{project.domain}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3>{project.name}</h3>
                  <p className="project-tagline">{project.tagline}</p>
                  <p className="project-architecture">{project.role}</p>
                  <Stack values={project.stack} />
                  <a className="case-link" href={caseHref(project.id)}>
                    Explore case study <ArrowUpRight size={18} />
                  </a>
                  <ProjectLinks project={project} />
                </div>
                <a
                  href={caseHref(project.id)}
                  className="project-image-link work-inline-preview"
                  aria-label={`Read ${project.name} case study`}
                >
                  <ProjectImage project={project} />
                </a>
              </article>
            ))}
          </div>
          <aside
            className="work-preview"
            aria-label="Selected work product previews"
          >
            <div className="work-preview-top">
              <div className="work-preview-count">
                <span>{activeProject.index}</span>
                <span>
                  / {String(SELECTED_PROJECTS.length).padStart(2, "0")}
                </span>
              </div>
              <nav className="work-preview-nav" aria-label="Jump to project">
                {SELECTED_PROJECTS.map((project, index) => (
                  <a
                    key={project.id}
                    href={`#project-${project.id}`}
                    aria-label={`Project ${project.index}: ${project.name}`}
                    aria-current={
                      selection.project === index ? "location" : undefined
                    }
                  >
                    {project.index}
                  </a>
                ))}
              </nav>
            </div>
            <a
              className="work-preview-frame"
              href={caseHref(activeProject.id)}
              aria-label={`Read ${activeProject.name} case study: ${activeProject.imageAlt}`}
            >
              <div className="work-preview-slides" aria-hidden="true">
                {SELECTED_PROJECTS.map((project) => (
                  <div
                    key={project.id}
                    className="work-preview-slide"
                    data-project={project.id}
                  >
                    <ProjectImage project={project} showcase />
                  </div>
                ))}
              </div>
              <span className="work-preview-open" aria-hidden="true">
                <ArrowUpRight size={24} />
              </span>
            </a>
            <div className="work-preview-bottom">
              <div className="work-preview-feature">
                <span>
                  Product capability{" "}
                  {String(selection.feature + 1).padStart(2, "0")}
                </span>
                <p key={`${activeProject.id}-${selection.feature}`}>
                  {activeProject.features[selection.feature]}
                </p>
              </div>
              <div className="work-preview-steps" aria-hidden="true">
                {activeProject.features.map((feature, index) => (
                  <span
                    key={feature}
                    className={index <= selection.feature ? "is-active" : ""}
                  />
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export function Contact({ onResume }: { onResume: () => void }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);
  return (
    <section id="contact" className="contact-section section-spacing">
      <div className="shell">
        <Label>Contact</Label>
        <h2 className="contact-headline">
          <span className="contact-line">
            <span>Have something</span>
          </span>
          <span className="contact-line">
            <span>worth building?</span>
          </span>
          <span className="contact-line">
            <em>Let's talk.</em>
          </span>
        </h2>
        <div className="contact-bottom">
          <div>
            <p>
              For engineering roles, product collaborations, or ambitious
              software ideas.
            </p>
            <a className="contact-email" href={`mailto:${SITE_IDENTITY.email}`}>
              {SITE_IDENTITY.email} <ArrowUpRight size={22} />
            </a>
            <button
              className="copy-email"
              aria-label={copied ? "Email copied" : "Copy email"}
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(SITE_IDENTITY.email);
                  setCopied(true);
                } catch {
                  window.location.href = `mailto:${SITE_IDENTITY.email}`;
                }
              }}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span role="status">
                {copied ? "Email copied" : "Copy email"}
              </span>
            </button>
          </div>
          <div className="contact-channels">
            {SITE_IDENTITY.socials.map((s) => (
              <a key={s.label} href={s.href} {...socialAttrs}>
                {s.label}
                <ArrowUpRight size={18} />
              </a>
            ))}
            <button onClick={onResume}>
              Résumé <ArrowUpRight size={18} />
            </button>
            <a href={`tel:${SITE_IDENTITY.phone.replace(/\s+/g, "")}`}>
              {SITE_IDENTITY.phone}
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <a className="wordmark" href="#home">
          <span className="mark">
            a<span>.</span>
          </span>
          atharv.devx
        </a>
        <span>© {new Date().getFullYear()} Atharv Shelke</span>
        <a href="#home" className="text-action">
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}

export function CaseStudy({
  project,
  onTopic,
}: {
  project: EngineeringProject;
  onTopic: (id: string) => void;
}) {
  const architectureLayers: Record<string, string[]> = {
    leadcopilot: [
      "Webhook intake",
      "Redis task queue",
      "Gemini + Zod validation",
      "Slack / CRM dispatch",
    ],
    "enrich-hub": [
      "Next.js operator interface",
      "NextAuth role boundaries",
      "Prisma + MongoDB",
      "Inventory / billing workflows",
    ],
    "pc-builder-erp": [
      "React configurator",
      "Compatibility validation",
      "PostgreSQL stock transactions",
      "Razorpay / GST billing",
    ],
    obsidian: [
      "Biometric inputs",
      "TypeScript baseline calculations",
      "Gemini + Zod validation",
      "Protocol / PDF output",
    ],
    readr: [
      "Next.js reading interface",
      "TanStack Query + Zustand",
      "PostgreSQL / Supabase",
      "Catalog / reading progress",
    ],
  };
  const deliveredCapabilities: Record<string, string> = {
    leadcopilot:
      "The application brings incoming inquiries, qualification and routing into one automated workflow. Queued intake and validated outputs let the operator dashboard work with consistent lead records.",
    "enrich-hub":
      "Studio operators can manage stock, supplier orders, quotes and invoices through a centralized workflow with role-scoped reporting.",
    "pc-builder-erp":
      "Buyers can configure compatible hardware before checkout, while staff have a connected workflow for stock, purchasing and GST billing.",
    obsidian:
      "Users can generate structured training and nutrition protocols from calculated biometric baselines, then export the resulting plan as a PDF.",
    readr:
      "Readers can search the indexed catalog, manage personal collections and continue tracking reading progress through the responsive library interface.",
  };
  const next =
    SELECTED_PROJECTS[
      (SELECTED_PROJECTS.indexOf(project) + 1) % SELECTED_PROJECTS.length
    ];
  return (
    <article className="case-study">
      <section className="dark-section case-intro">
        <div className="shell">
          <a className="back-link" href="#work">
            ← Selected work
          </a>
          <Label>
            {project.domain} / {project.year}
          </Label>
          <h1>{project.name}</h1>
          <p className="case-lead">{project.tagline}</p>
          <ProjectLinks project={project} />
          <ProjectImage project={project} eager />
        </div>
      </section>
      <section className="light-section section-spacing">
        <div className="shell case-grid">
          <div>
            <Label>Context & objectives</Label>
            <h2>What needed to change.</h2>
          </div>
          <div>
            <p>{project.problem}</p>
            <h3>Product experience</h3>
            <p>{project.tagline}</p>
            <h3>My contribution</h3>
            <p>{project.role}</p>
            <Stack values={project.stack} />
          </div>
        </div>
      </section>
      <section className="dark-section section-spacing">
        <div className="shell case-grid">
          <div>
            <Label>Architecture</Label>
            <h2>Engineering the system.</h2>
          </div>
          <div>
            <p>{project.architecture}</p>
            <div className="case-architecture" aria-label="Architecture layers">
              {architectureLayers[project.id]?.map((layer) => (
                <div className="architecture-layer" key={layer}>
                  {layer}
                </div>
              ))}
            </div>
            <h3>Key workflows</h3>
            <ul>
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <h3>Decisions & trade-offs</h3>
            <ol>
              {project.decisions.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ol>
            <a
              className="case-link"
              href="#depth"
              onClick={() => onTopic(project.depthTopicId)}
            >
              Explore {project.depthTopicLabel} <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>
      <section className="light-section section-spacing">
        <div className="shell case-grid">
          <div>
            <Label>Final product</Label>
            <h2>Designed for the workflow.</h2>
          </div>
          <div>
            <p>{deliveredCapabilities[project.id]}</p>
            <ProjectLinks project={project} />
          </div>
        </div>
      </section>
      <a className="next-project" href={caseHref(next.id)}>
        <div className="shell">
          <span>Next case study</span>
          <strong>{next.name}</strong>
          <ArrowUpRight size={42} />
        </div>
      </a>
    </article>
  );
}
