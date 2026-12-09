import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Github,
  X,
  Layers,
  GitBranch,
  Check,
  Maximize2,
  ChevronDown,
} from 'lucide-react';
import type Lenis from 'lenis';
import { ensureGsapRegistered, prefersReducedMotion } from '../../lib/gsapSetup';
import { initSectionChoreography } from '../../lib/choreography';
import { SELECTED_PROJECTS, EngineeringProject } from '../../data/portfolioData';
import { EASE_EDITORIAL, MOTION_DURATION } from '../../lib/motionTokens';

interface SelectedWorkProps {
  onSelectDepthTopic?: (topicId: string) => void;
}

function ProjectImage({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className={`w-full h-full bg-bg-deep flex items-center justify-center p-6 ${className}`}>
        <span className="text-xs font-mono text-text-subtle">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover object-top ${className}`}
    />
  );
}

function ProjectFrame({
  project,
  aspectClass = 'aspect-[16/10]',
  onInspect,
}: {
  project: EngineeringProject;
  aspectClass?: string;
  onInspect: (p: EngineeringProject) => void;
}) {
  const frameRef = useRef<HTMLButtonElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { clipPath: 'inset(8% 0% 0% 0%)', opacity: 0.7 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: frameRef.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        if (mediaWrapRef.current && frameRef.current) {
          gsap.fromTo(
            mediaWrapRef.current,
            { yPercent: -3.5, scale: 1.07 },
            {
              yPercent: 3.5,
              scale: 1.07,
              ease: 'none',
              scrollTrigger: {
                trigger: frameRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });
    }, frameRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion() || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({
      rx: Number((-ny * 1.8).toFixed(2)),
      ry: Number((nx * 1.8).toFixed(2)),
    });
  };

  return (
    <button
      ref={frameRef}
      type="button"
      onClick={() => onInspect(project)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms ease',
      }}
      className="w-full text-left group rounded-xl overflow-hidden bg-surface border border-border hover:border-border-strong cursor-pointer relative will-change-transform"
      aria-label={`Inspect technical case study for ${project.name}`}
    >
      <div className="px-4 py-2.5 bg-bg-deep border-b border-border flex items-center justify-between text-[11px] font-mono text-text-subtle relative z-10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-white/15 group-hover:bg-accent transition-colors" aria-hidden="true" />
          <span>
            {project.index} // {project.domain}
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-text-muted group-hover:text-accent transition-colors">
          <span className="hidden sm:inline">Inspect</span>
          <Maximize2 className="w-3 h-3" />
        </span>
      </div>
      <div className={`${aspectClass} overflow-hidden bg-bg-deep`}>
        <div ref={mediaWrapRef} className="w-full h-full will-change-transform">
          <ProjectImage
            src={project.image}
            alt={project.imageAlt}
            className="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </div>
      </div>
    </button>
  );
}

function InlineDetailsToggle({
  project,
  onJumpToDepth,
}: {
  project: EngineeringProject;
  onJumpToDepth: (topicId: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="pt-1">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="inline-flex items-center gap-1.5 text-xs font-mono text-text-muted hover:text-accent transition-colors cursor-pointer"
      >
        <span>{expanded ? 'Hide implementation notes' : 'Show implementation notes'}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            expanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: MOTION_DURATION.fast, ease: EASE_EDITORIAL }}
            className="overflow-hidden"
          >
            <div className="mt-4 p-4 rounded-lg bg-surface/60 border border-border space-y-3">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-accent mb-1">
                  Role &amp; Ownership
                </p>
                <p className="text-xs text-text-muted leading-relaxed">{project.role}</p>
              </div>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-text-subtle mb-1">
                  Features Implemented
                </p>
                <ul className="space-y-1">
                  {project.features.map((f) => (
                    <li key={f} className="text-xs text-text-muted flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-2 border-t border-border">
                <button
                  type="button"
                  onClick={() => onJumpToDepth(project.depthTopicId)}
                  className="text-[11px] font-mono text-accent hover:text-accent-hover transition-colors cursor-pointer"
                >
                  Explore {project.depthTopicLabel} pattern ↓
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProjectDetailModal({
  project,
  onClose,
  onSelectProject,
  onJumpToDepth,
}: {
  project: EngineeringProject | null;
  onClose: () => void;
  onSelectProject: (p: EngineeringProject) => void;
  onJumpToDepth: (topicId: string) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const currentIdx = project
    ? SELECTED_PROJECTS.findIndex((p) => p.id === project.id)
    : -1;
  const prevProject =
    currentIdx > 0 ? SELECTED_PROJECTS[currentIdx - 1] : SELECTED_PROJECTS[SELECTED_PROJECTS.length - 1];
  const nextProject =
    currentIdx >= 0 ? SELECTED_PROJECTS[(currentIdx + 1) % SELECTED_PROJECTS.length] : SELECTED_PROJECTS[0];

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-xs"
          />

          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: 16, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            data-lenis-prevent
            className="relative z-10 w-full max-w-4xl max-h-[88vh] overflow-y-auto custom-scrollbar rounded-xl bg-surface border border-border-strong shadow-2xl"
          >
            <div className="sticky top-0 z-20 px-6 py-4 bg-surface/95 backdrop-blur-md border-b border-border flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-xs font-mono text-accent tabular-nums">
                  {project.index}
                </span>
                <h3
                  id="project-modal-title"
                  className="font-display text-lg sm:text-xl font-semibold text-text truncate"
                >
                  {project.name}
                </h3>
                <span className="hidden sm:inline text-xs font-mono text-text-subtle">
                  · {project.domain}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="w-8 h-8 rounded-lg bg-bg border border-border hover:border-border-strong flex items-center justify-center text-text-muted hover:text-text transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              <div className="aspect-[16/9] rounded-lg overflow-hidden border border-border bg-bg-deep">
                <ProjectImage src={project.image} alt={project.imageAlt} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-lg bg-bg border border-border space-y-2">
                  <p className="text-xs font-mono uppercase tracking-wider text-accent">
                    Problem Addressed
                  </p>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                <div className="p-5 rounded-lg bg-bg border border-border space-y-2">
                  <p className="text-xs font-mono uppercase tracking-wider text-accent">
                    Role &amp; Responsibilities
                  </p>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {project.role}
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-lg bg-bg border border-border space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-text-subtle">
                    <Layers className="w-3.5 h-3.5 text-accent" />
                    <span>Technical Architecture</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onJumpToDepth(project.depthTopicId);
                    }}
                    className="text-xs font-mono text-accent hover:text-accent-hover transition-colors cursor-pointer"
                  >
                    See {project.depthTopicLabel} pattern ↓
                  </button>
                </div>
                <p className="text-sm text-text leading-relaxed">
                  {project.architecture}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-text-subtle">
                    <GitBranch className="w-3.5 h-3.5 text-accent" />
                    <span>Key Engineering Decisions</span>
                  </div>
                  <ul className="space-y-2.5">
                    {project.decisions.map((decision) => (
                      <li
                        key={decision}
                        className="text-sm text-text-muted leading-relaxed flex items-start gap-2.5"
                      >
                        <span className="text-accent mt-0.5" aria-hidden="true">
                          —
                        </span>
                        <span>{decision}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-mono uppercase tracking-wider text-text-subtle">
                    Features Implemented
                  </p>
                  <ul className="space-y-2.5">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="text-sm text-text-muted leading-relaxed flex items-start gap-2.5"
                      >
                        <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" strokeWidth={1.75} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded bg-bg border border-border text-xs font-mono text-text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-bg border border-border hover:border-border-strong text-xs font-medium text-text transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Source</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-accent hover:bg-accent-hover text-xs font-medium text-text-dark transition-colors"
                    >
                      <span>Live Deployment</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Previous / Next Case Study Navigation */}
              <div className="pt-4 border-t border-border flex items-center justify-between gap-4 text-xs font-mono">
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  className="inline-flex items-center gap-2 text-text-muted hover:text-text transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>
                    {prevProject.index} {prevProject.name}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="inline-flex items-center gap-2 text-text-muted hover:text-accent transition-colors cursor-pointer"
                >
                  <span>
                    {nextProject.index} {nextProject.name}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default function SelectedWork({ onSelectDepthTopic }: SelectedWorkProps) {
  const [selectedProject, setSelectedProject] = useState<EngineeringProject | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    return initSectionChoreography(el);
  }, []);

  const handleJumpToDepth = (topicId: string) => {
    onSelectDepthTopic?.(topicId);
    const el = document.getElementById('depth');
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) {
      lenis.scrollTo(el, { offset: -64, duration: 0.95 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const flagship = SELECTED_PROJECTS[0];
  const splitProjects = SELECTED_PROJECTS.slice(1, 3);
  const duoProjects = SELECTED_PROJECTS.slice(3, 5);

  return (
    <section ref={sectionRef} id="work" className="py-20 sm:py-28 bg-bg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-border">
          <div className="space-y-3">
            <p
              data-reveal="eyebrow"
              className="text-xs font-mono uppercase tracking-widest text-accent"
            >
              04 · Selected Work
            </p>
            <h2
              data-reveal="heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.08] text-text"
            >
              Production systems &amp; product builds.
            </h2>
          </div>

          <p
            data-reveal="body"
            className="text-sm sm:text-base text-text-muted max-w-md leading-relaxed"
          >
            Each build addresses a concrete operational problem, engineered end-to-end from relational schema to user interface.
          </p>
        </div>

        {/* 1. FLAGSHIP FULL-WIDTH FEATURE (01 LeadCopilot) */}
        {flagship && (
          <article
            id={`project-${flagship.id}`}
            className="py-14 sm:py-20 border-b border-border space-y-10"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div data-reveal="eyebrow" className="flex items-center gap-3 text-xs font-mono">
                  <span className="text-accent tabular-nums">{flagship.index}</span>
                  <span className="text-text-subtle">· Flagship System · {flagship.domain}</span>
                </div>
                <h3
                  data-reveal="heading"
                  className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-text"
                >
                  {flagship.name}
                </h3>
                <p data-reveal="body" className="text-base text-text-muted leading-relaxed">
                  {flagship.tagline}
                </p>
              </div>

              <div data-reveal="action" className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setSelectedProject(flagship)}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-surface hover:bg-surface-hover border border-border hover:border-border-strong text-xs font-medium text-text transition-colors cursor-pointer active:scale-[0.98]"
                >
                  Inspect Architecture
                </button>
                {flagship.liveUrl && (
                  <a
                    href={flagship.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-accent hover:bg-accent-hover text-xs font-medium text-text-dark transition-colors active:scale-[0.98]"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {flagship.githubUrl && (
                  <a
                    href={flagship.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${flagship.name} GitHub repository`}
                    className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg border border-border hover:border-border-strong text-xs font-medium text-text-muted hover:text-text transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Code</span>
                  </a>
                )}
              </div>
            </div>

            <ProjectFrame
              project={flagship}
              aspectClass="aspect-[16/10] lg:aspect-[16/8.5]"
              onInspect={setSelectedProject}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
              <div className="space-y-2">
                <p data-reveal="eyebrow" className="text-xs font-mono text-text-subtle uppercase tracking-wider">
                  Problem
                </p>
                <p data-reveal="body" className="text-sm text-text-muted leading-relaxed">
                  {flagship.problem}
                </p>
              </div>

              <div className="space-y-2">
                <p data-reveal="eyebrow" className="text-xs font-mono text-text-subtle uppercase tracking-wider">
                  Architecture &amp; Role
                </p>
                <p data-reveal="body" className="text-sm text-text-muted leading-relaxed">
                  {flagship.architecture}
                </p>
              </div>

              <div className="space-y-3">
                <p data-reveal="eyebrow" className="text-xs font-mono text-text-subtle uppercase tracking-wider">
                  Key Decisions &amp; Stack
                </p>
                <ul className="space-y-1.5">
                  {flagship.decisions.map((decision) => (
                    <li
                      key={decision}
                      data-reveal="bullet"
                      className="text-sm text-text-muted leading-relaxed flex items-start gap-2"
                    >
                      <span className="text-accent mt-0.5" aria-hidden="true">
                        —
                      </span>
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {flagship.stack.map((tech) => (
                    <span
                      key={tech}
                      data-reveal="tag"
                      className="px-2 py-0.5 rounded bg-surface border border-border text-[11px] font-mono text-text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <InlineDetailsToggle project={flagship} onJumpToDepth={handleJumpToDepth} />
              </div>
            </div>
          </article>
        )}

        {/* 2. ASYMMETRIC SPLIT CASE STUDIES (02 & 03) */}
        <div className="divide-y divide-border border-b border-border">
          {splitProjects.map((project, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <article
                key={project.id}
                id={`project-${project.id}`}
                className="py-14 sm:py-20"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                    <ProjectFrame project={project} onInspect={setSelectedProject} />
                  </div>

                  <div className={`lg:col-span-5 space-y-6 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="space-y-2">
                      <div data-reveal="eyebrow" className="flex items-center justify-between text-xs font-mono text-text-subtle">
                        <span>{project.domain}</span>
                        <span className="text-accent tabular-nums">{project.index}</span>
                      </div>
                      <h3 data-reveal="heading" className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-text">
                        {project.name}
                      </h3>
                      <p data-reveal="body" className="text-sm sm:text-base text-text-muted leading-relaxed">
                        {project.tagline}
                      </p>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-border text-sm">
                      <div>
                        <p data-reveal="eyebrow" className="text-xs font-mono text-text-subtle uppercase tracking-wider mb-1">
                          Problem
                        </p>
                        <p data-reveal="body" className="text-text-muted leading-relaxed">{project.problem}</p>
                      </div>

                      <div>
                        <p data-reveal="eyebrow" className="text-xs font-mono text-text-subtle uppercase tracking-wider mb-1">
                          Architecture &amp; Role
                        </p>
                        <p data-reveal="body" className="text-text-muted leading-relaxed">{project.architecture}</p>
                      </div>

                      <div>
                        <p data-reveal="eyebrow" className="text-xs font-mono text-text-subtle uppercase tracking-wider mb-1.5">
                          Key Decisions
                        </p>
                        <ul className="space-y-1.5">
                          {project.decisions.map((decision) => (
                            <li
                              key={decision}
                              data-reveal="bullet"
                              className="text-xs sm:text-sm text-text-muted flex items-start gap-2"
                            >
                              <span className="text-accent mt-0.5" aria-hidden="true">
                                —
                              </span>
                              <span>{decision}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          data-reveal="tag"
                          className="px-2 py-0.5 rounded bg-surface border border-border text-[11px] font-mono text-text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <InlineDetailsToggle project={project} onJumpToDepth={handleJumpToDepth} />

                    <div data-reveal="action" className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-surface hover:bg-surface-hover border border-border hover:border-border-strong text-xs font-medium text-text transition-colors cursor-pointer active:scale-[0.98]"
                      >
                        Inspect Architecture
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-accent hover:bg-accent-hover text-xs font-medium text-text-dark transition-colors active:scale-[0.98]"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.name} GitHub repository`}
                          className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg border border-border hover:border-border-strong text-xs font-medium text-text-muted hover:text-text transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* 3. DUAL EDITORIAL PAIR (04 & 05) */}
        {duoProjects.length > 0 && (
          <div className="pt-14 sm:pt-20 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            {duoProjects.map((project) => (
              <article
                key={project.id}
                id={`project-${project.id}`}
                className="flex flex-col justify-between gap-6"
              >
                <div className="space-y-6">
                  <ProjectFrame project={project} onInspect={setSelectedProject} />

                  <div className="space-y-2">
                    <div data-reveal="eyebrow" className="flex items-center justify-between text-xs font-mono text-text-subtle">
                      <span>{project.domain}</span>
                      <span className="text-accent tabular-nums">{project.index}</span>
                    </div>
                    <h3 data-reveal="heading" className="font-display text-2xl font-semibold tracking-tight text-text">
                      {project.name}
                    </h3>
                    <p data-reveal="body" className="text-sm text-text-muted leading-relaxed">
                      {project.tagline}
                    </p>
                  </div>

                  <p data-reveal="body" className="text-sm text-text-muted leading-relaxed pt-3 border-t border-border">
                    {project.architecture}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        data-reveal="tag"
                        className="px-2 py-0.5 rounded bg-surface border border-border text-[11px] font-mono text-text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <InlineDetailsToggle project={project} onJumpToDepth={handleJumpToDepth} />

                  <div data-reveal="action" className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg bg-surface hover:bg-surface-hover border border-border hover:border-border-strong text-xs font-medium text-text transition-colors cursor-pointer active:scale-[0.98]"
                    >
                      Inspect Architecture
                    </button>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-accent hover:bg-accent-hover text-xs font-medium text-text-dark transition-colors active:scale-[0.98]"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} GitHub repository`}
                        className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-border hover:border-border-strong text-xs font-medium text-text-muted hover:text-text transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
        onJumpToDepth={handleJumpToDepth}
      />
    </section>
  );
}
