import { ShieldCheck, Compass, ArrowUpRight, FileText } from 'lucide-react';

interface AboutProps {
  onOpenResume?: () => void;
}

export default function About({ onOpenResume }: AboutProps) {
  return (
    <section id="about" className="py-20 sm:py-24 bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Philosophy */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-xs font-mono text-text-subtle mb-2">
                Engineering principles
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.12] text-text">
                Architectures where interface clarity meets deterministic reliability
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-bg border border-border space-y-3">
                <ShieldCheck className="w-5 h-5 text-accent" strokeWidth={1.5} />
                <h3 className="text-lg font-medium text-text">Resilient systems</h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  Strict schema contracts with Zod and Prisma, isolated database transactions, and predictable state management.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-bg border border-border space-y-3">
                <Compass className="w-5 h-5 text-accent" strokeWidth={1.5} />
                <h3 className="text-lg font-medium text-text">Direct engineering</h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  Direct collaboration with the solutions architect. No agency layers, no handoff drift, rapid release cycles.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Profile Summary */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-bg border border-border space-y-6">
            <div>
              <p className="text-xs font-mono text-accent mb-1">
                AI Solutions Architect
              </p>
              <h3 className="text-2xl font-medium text-text">Atharv</h3>
            </div>

            <p className="text-sm text-text-muted leading-relaxed">
              Specialized in production generative AI pipelines, autonomous inbound agents, deterministic LLMs, and high-concurrency enterprise platforms. Partnering with founders and operations teams to turn manual friction into reliable software.
            </p>

            <dl className="space-y-3 pt-4 border-t border-border text-xs font-mono">
              <div className="flex justify-between items-center gap-4">
                <dt className="text-text-subtle">Academic baseline</dt>
                <dd className="text-text">B.E. Computer Science @ MGM</dd>
              </div>
              <div className="flex justify-between items-center gap-4">
                <dt className="text-text-subtle">Core stack</dt>
                <dd className="text-text">Gemini 2.0 · Next.js 16 · PostgreSQL</dd>
              </div>
              <div className="flex justify-between items-center gap-4">
                <dt className="text-text-subtle">Deployment standard</dt>
                <dd className="text-positive">Zero-downtime edge releases</dd>
              </div>
            </dl>

            <div className="pt-2">
              {onOpenResume ? (
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="w-full h-10 px-4 rounded-lg bg-accent hover:bg-accent-hover text-bg font-medium text-xs inline-flex items-center justify-center gap-2 transition-colors cursor-pointer active:scale-[0.98]"
                >
                  <FileText className="w-4 h-4" strokeWidth={1.5} />
                  <span>Preview CV</span>
                </button>
              ) : (
                <a
                  href="/Atharv_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-10 px-4 rounded-lg surface-raised surface-interactive text-text font-medium text-xs inline-flex items-center justify-center gap-2"
                >
                  <span>Download CV</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
