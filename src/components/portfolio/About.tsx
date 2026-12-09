import { useEffect, useRef } from 'react';
import { FileText, ArrowUpRight } from 'lucide-react';
import { SITE_IDENTITY } from '../../data/portfolioData';
import { initSectionChoreography } from '../../lib/choreography';

interface AboutProps {
  onOpenResume: () => void;
}

export default function About({ onOpenResume }: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    return initSectionChoreography(el);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-20 sm:py-28 bg-surface bg-surface-depth border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <p
              data-reveal="eyebrow"
              className="text-xs font-mono uppercase tracking-widest text-accent"
            >
              07 · About
            </p>
            <h2
              data-reveal="heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.1] text-text"
            >
              Engineering products with ownership from first requirement to production.
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-text-muted leading-relaxed max-w-2xl">
              <p data-reveal="body">
                I am Atharv Shelke, an independent full-stack engineer and AI product developer based in Maharashtra, India. My work centers on turning messy operational workflows into structured, reliable web applications.
              </p>
              <p data-reveal="body">
                Over the past few years, I have worked directly with commercial operators, hardware retailers, and AI-focused teams to replace manual spreadsheets and fragile scripts with PostgreSQL-backed platforms, role-scoped internal tools, and schema-verified AI pipelines.
              </p>
              <p data-reveal="body">
                Currently, I am focused on multi-tenant SaaS architecture, Python and FastAPI backend services alongside Next.js, and practical RAG systems where accuracy and maintainability matter more than surface novelty.
              </p>
            </div>
          </div>

          {/* Right Engineering Dossier */}
          <div className="lg:col-span-5 border-t-2 border-accent pt-6 space-y-6">
            <div className="space-y-1">
              <p data-reveal="eyebrow" className="text-xs font-mono text-accent">
                {SITE_IDENTITY.handle}
              </p>
              <h3 data-reveal="heading" className="font-display text-2xl font-semibold text-text">
                {SITE_IDENTITY.name}
              </h3>
              <p data-reveal="body" className="text-sm text-text-muted">
                {SITE_IDENTITY.role}
              </p>
            </div>

            <dl className="divide-y divide-border border-t border-b border-border text-xs sm:text-sm">
              <div data-reveal="bullet" className="py-3.5 flex justify-between gap-4">
                <dt className="font-mono text-text-subtle">Location</dt>
                <dd className="text-text text-right">{SITE_IDENTITY.location}</dd>
              </div>
              <div data-reveal="bullet" className="py-3.5 flex justify-between gap-4">
                <dt className="font-mono text-text-subtle">Primary Stack</dt>
                <dd className="text-text text-right">Next.js · Python · PostgreSQL</dd>
              </div>
              <div data-reveal="bullet" className="py-3.5 flex justify-between gap-4">
                <dt className="font-mono text-text-subtle">Focus</dt>
                <dd className="text-text text-right">SaaS · Enterprise Apps · Applied AI</dd>
              </div>
            </dl>

            <div data-reveal="action" className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenResume}
                className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg bg-accent hover:bg-accent-hover text-text-dark font-medium text-xs transition-colors cursor-pointer active:scale-[0.98]"
              >
                <FileText className="w-4 h-4" />
                <span>Preview CV</span>
              </button>
              <a
                href={SITE_IDENTITY.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-lg bg-bg hover:bg-bg-deep border border-border text-text font-medium text-xs transition-colors"
              >
                <span>Open PDF</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
