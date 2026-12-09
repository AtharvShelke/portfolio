import { useState, useEffect } from 'react';
import {
  ExternalLink,
  Github,
  X,
  ArrowRight,
  LayoutGrid,
  Layers,
  Check,
} from 'lucide-react';
import { PROJECTS, Project } from '../constants.js';
import type Lenis from 'lenis';

const CATEGORIES = [
  'All Systems',
  'AI & Autonomous Systems',
  'ERP & Operations',
  'Multi-Tenant Platforms',
] as const;

const WindowChrome = ({ title, url }: { title: string; url?: string }) => {
  let hostname = title;
  if (url) {
    try {
      hostname = new URL(url).hostname;
    } catch {
      hostname = title;
    }
  }
  return (
    <div className="flex items-center justify-between px-4 py-2.5 bg-bg-deep border-b border-border select-none">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
      </div>
      <span className="text-xs font-mono text-text-subtle truncate max-w-[220px] sm:max-w-xs">
        {hostname}
      </span>
      <div className="w-8" aria-hidden="true" />
    </div>
  );
};

const ShowcaseCard = ({
  project,
  index,
  onInspect,
}: {
  project: Project;
  index: number;
  onInspect: (p: Project) => void;
}) => {
  return (
    <article
      className={`flex flex-col ${
        index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
      } gap-8 lg:gap-10 items-stretch rounded-2xl surface-panel p-5 sm:p-8`}
    >
      {/* Screenshot Frame */}
      <button
        type="button"
        onClick={() => onInspect(project)}
        className="w-full lg:w-7/12 flex flex-col rounded-xl overflow-hidden bg-bg-deep border border-border hover:border-border-strong transition-colors text-left cursor-pointer group"
        aria-label={`Inspect architecture for ${project.title}`}
      >
        <WindowChrome title={project.title} url={project.link} />
        <div className="relative aspect-[16/10] overflow-hidden bg-bg-deep">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </button>

      {/* Narrative & Metrics */}
      <div className="w-full lg:w-5/12 flex flex-col justify-between gap-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2 text-xs font-mono">
            <span className="text-text-subtle">{project.client}</span>
            <span className="text-accent tabular-nums">0{index + 1}</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-medium text-text leading-snug">
            <button
              type="button"
              onClick={() => onInspect(project)}
              className="text-left hover:text-accent transition-colors cursor-pointer"
            >
              {project.title}
            </button>
          </h3>

          <p className="text-sm text-text-muted leading-relaxed">
            {project.description}
          </p>

          <p className="text-xs text-text leading-relaxed p-3.5 rounded-lg bg-bg-deep border border-border">
            <span className="font-mono text-accent block mb-1">Production impact</span>
            {project.impact}
          </p>

          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border">
            {project.metrics.map((m) => (
              <div key={m.label} className="p-2.5 rounded-lg bg-bg-deep border border-border">
                <p className="text-sm font-medium text-text tabular-nums">{m.value}</p>
                <p className="text-xs text-text-subtle truncate mt-0.5">{m.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 3).map((t) => (
              <span
                key={t}
                className="px-2 py-1 text-xs font-mono text-text-muted bg-bg-deep border border-border rounded-md"
              >
                {t}
              </span>
            ))}
            {project.tech.length > 3 && (
              <span className="px-2 py-1 text-xs font-mono text-text-subtle">
                +{project.tech.length - 3}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onInspect(project)}
              className="h-9 px-3.5 rounded-lg surface-raised surface-interactive text-xs font-medium text-text cursor-pointer"
            >
              Architecture
            </button>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View source code for ${project.title}`}
                className="w-9 h-9 rounded-lg surface-raised surface-interactive flex items-center justify-center text-text-muted hover:text-text"
              >
                <Github className="w-4 h-4" strokeWidth={1.5} />
              </a>
            )}
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 px-3.5 rounded-lg bg-text text-bg hover:bg-white transition-colors text-xs font-medium inline-flex items-center gap-1.5"
            >
              <span>Live</span>
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};

const GridCard = ({
  project,
  index,
  onInspect,
}: {
  project: Project;
  index: number;
  onInspect: (p: Project) => void;
}) => {
  return (
    <article className="flex flex-col justify-between rounded-2xl surface-panel overflow-hidden">
      <div>
        <button
          type="button"
          onClick={() => onInspect(project)}
          className="w-full text-left bg-bg-deep border-b border-border overflow-hidden block cursor-pointer"
        >
          <WindowChrome title={project.title} url={project.link} />
          <div className="aspect-[16/10] overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </button>

        <div className="p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-text-subtle">{project.category}</span>
            <span className="text-accent tabular-nums">0{index + 1}</span>
          </div>

          <h3 className="text-lg font-medium text-text line-clamp-1">
            <button
              type="button"
              onClick={() => onInspect(project)}
              className="text-left hover:text-accent transition-colors cursor-pointer"
            >
              {project.title}
            </button>
          </h3>

          <p className="text-text-muted text-sm line-clamp-2 leading-relaxed">
            {project.description}
          </p>

          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border">
            {project.metrics.map((m) => (
              <div key={m.label} className="p-2 rounded-lg bg-bg-deep">
                <p className="text-xs font-medium text-text tabular-nums">{m.value}</p>
                <p className="text-[11px] text-text-subtle truncate">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-5 pt-0 flex items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, 2).map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 text-xs font-mono text-text-muted bg-bg-deep border border-border rounded"
            >
              {t}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onInspect(project)}
          className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:text-accent-hover cursor-pointer"
        >
          <span>Inspect</span>
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
        </button>
      </div>
    </article>
  );
};

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<string>('All Systems');
  const [viewMode, setViewMode] = useState<'showcase' | 'grid'>('showcase');

  const filteredProjects =
    activeTab === 'All Systems'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeTab);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="work" className="py-20 sm:py-24 bg-bg border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-border pb-8">
          <div>
            <p className="text-xs font-mono text-text-subtle mb-2">
              Production case studies
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-text">
              Featured AI systems
            </h2>
            <p className="text-text-muted text-sm sm:text-base mt-3 max-w-xl leading-relaxed">
              Autonomous inbound lead attribution engines, deterministic Gemini LLM pipelines, and high-concurrency enterprise ERPs operating in production.
            </p>
          </div>

          {/* Filter & View Controls */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-1.5"
            >
              {CATEGORIES.map((tab) => {
                const count =
                  tab === 'All Systems'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === tab).length;
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab)}
                    className={`h-8 px-3 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-2 cursor-pointer ${
                      isActive
                        ? 'bg-accent text-bg'
                        : 'surface-panel text-text-muted hover:text-text'
                    }`}
                  >
                    <span>{tab}</span>
                    <span
                      className={`font-mono tabular-nums ${
                        isActive ? 'text-bg/80' : 'text-text-subtle'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              role="group"
              aria-label="View layout"
              className="hidden sm:flex items-center p-1 rounded-lg bg-surface border border-border"
            >
              <button
                type="button"
                onClick={() => setViewMode('showcase')}
                aria-label="Showcase view"
                aria-pressed={viewMode === 'showcase'}
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'showcase'
                    ? 'bg-surface-hover text-text'
                    : 'text-text-subtle hover:text-text'
                }`}
              >
                <Layers className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-surface-hover text-text'
                    : 'text-text-subtle hover:text-text'
                }`}
              >
                <LayoutGrid className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Projects List / Grid */}
        {viewMode === 'showcase' ? (
          <div className="space-y-8">
            {filteredProjects.map((project, index) => (
              <ShowcaseCard
                key={project.id}
                project={project}
                index={index}
                onInspect={setSelectedProject}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <GridCard
                key={project.id}
                project={project}
                index={index}
                onInspect={setSelectedProject}
              />
            ))}
          </div>
        )}
      </div>

      {/* Architectural Deep-Dive Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto custom-scrollbar bg-surface border border-border-strong rounded-2xl flex flex-col"
          >
            {/* Header Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-4 bg-surface/95 backdrop-blur-md border-b border-border">
              <div className="min-w-0">
                <p className="text-xs font-mono text-accent">{selectedProject.tag}</p>
                <h3
                  id="modal-project-title"
                  className="text-lg sm:text-xl font-medium text-text truncate"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="w-9 h-9 rounded-lg surface-raised surface-interactive flex items-center justify-center text-text-muted hover:text-text shrink-0 cursor-pointer"
                aria-label="Close architecture modal"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Preview Image */}
            <div className="bg-bg-deep border-b border-border">
              <div className="aspect-[16/8] max-h-[320px] overflow-hidden">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {selectedProject.metrics.map((m) => (
                  <div key={m.label} className="p-4 rounded-xl bg-bg-deep border border-border">
                    <p className="text-xl font-medium text-text tabular-nums">{m.value}</p>
                    <p className="text-xs font-mono text-text-muted mt-1">{m.label}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-5">
                  <div>
                    <h4 className="text-sm font-medium text-text mb-2">
                      System problem &amp; engineering blueprint
                    </h4>
                    <p className="text-sm text-text-muted leading-relaxed whitespace-pre-line">
                      {selectedProject.fullDescription}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-bg-deep border border-border space-y-1.5">
                    <p className="text-xs font-mono text-accent flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>Verified outcome</span>
                    </p>
                    <p className="text-sm text-text leading-relaxed">
                      {selectedProject.impact}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-bg-deep border border-border space-y-3">
                    <h4 className="text-xs font-mono text-text-subtle">
                      Technology stack
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.granularTech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs font-mono text-text-muted bg-surface border border-border rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        const projectTitle = selectedProject.title;
                        setSelectedProject(null);
                        const subjectBox = document.getElementById('subject') as HTMLInputElement | null;
                        const messageBox = document.getElementById('message') as HTMLTextAreaElement | null;
                        if (subjectBox) subjectBox.value = `Architecture Inquiry: ${projectTitle}`;
                        if (messageBox) {
                          messageBox.value = `Hi Atharv, I reviewed "${projectTitle}" and would like to build a system with similar specifications. Let's schedule technical scoping.`;
                        }
                        const contactSection = document.getElementById('contact');
                        if (contactSection) {
                          const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
                          if (lenis) {
                            lenis.scrollTo(contactSection, { offset: -72, duration: 1.0 });
                          } else {
                            contactSection.scrollIntoView({ behavior: 'smooth' });
                          }
                        }
                      }}
                      className="h-10 px-4 rounded-lg bg-accent hover:bg-accent-hover text-bg font-medium text-xs inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>Inquire about similar system</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </button>

                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-10 px-4 rounded-lg surface-raised surface-interactive text-text font-medium text-xs inline-flex items-center justify-center gap-2"
                    >
                      <span>Open live site</span>
                      <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </a>

                    {selectedProject.github && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-9 px-4 rounded-lg bg-bg-deep border border-border hover:border-border-strong text-text-muted hover:text-text font-mono text-xs inline-flex items-center justify-center gap-2 transition-colors"
                      >
                        <span>View source</span>
                        <Github className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
