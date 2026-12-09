import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  Terminal,
  FileText,
} from 'lucide-react';
import type Lenis from 'lenis';

interface ShowcaseProject {
  id: string;
  tabTitle: string;
  badge: string;
  title: string;
  client: string;
  impactMetric: string;
  impactSub: string;
  tech: string[];
  image: string;
  liveUrl: string;
  logLines: { text: string; type: 'success' | 'info' }[];
  timeline: string;
}

const SHOWCASE_SYSTEMS: ShowcaseProject[] = [
  {
    id: 'leadcopilot',
    tabTitle: 'Inbound AI',
    badge: 'Sub-120ms runtime',
    title: 'LeadCopilot — Autonomous Inbound AI & Attribution',
    client: 'Enterprise B2B SaaS',
    impactMetric: '10,000+ leads scored',
    impactSub: 'Sub-120ms intake, semantic intent scoring, and webhook dispatch',
    tech: ['Google Gemini 2.0', 'Next.js 16', 'Redis Queue', 'TypeScript', 'Webhooks'],
    image: '/project-images/lead-copilot.png',
    liveUrl: 'https://leadcopilot.vercel.app/',
    timeline: '1–2 weeks',
    logLines: [
      { text: '[WEBHOOK] Multi-channel intake event received (18ms)', type: 'info' },
      { text: '[ZOD-GUARD] Schema validation passed: DealScore = 94/100', type: 'success' },
      { text: '[DISPATCH] Routed to CRM and Slack deal desk (84ms)', type: 'success' },
    ],
  },
  {
    id: 'obsidian',
    tabTitle: 'Deterministic LLM',
    badge: 'Zero hallucination',
    title: 'OBSIDIAN — AI Biometric & Health Protocol Engine',
    client: 'HealthTech & Open Source',
    impactMetric: '5,000+ protocols generated',
    impactSub: 'Sub-1.4s generation with 100% Zod schema validation',
    tech: ['Google Gemini 2.0', 'Zod Validation', 'Next.js', 'React 19'],
    image: '/project-images/ai-fitness.png',
    liveUrl: 'https://obsidian-fitness.vercel.app/',
    timeline: '1–2 weeks',
    logLines: [
      { text: '[PROMPT] Injected biometric baselines (TDEE/BMR)', type: 'info' },
      { text: '[ZOD] Enforced strict JSON schema on nutrition payload', type: 'success' },
      { text: '[OUTPUT] Validated PDF protocol generated in 1.14s', type: 'success' },
    ],
  },
  {
    id: 'erp',
    tabTitle: 'Enterprise ERP',
    badge: 'In production',
    title: 'PC Builder & Enterprise Operations ERP',
    client: 'Hardware Retail',
    impactMetric: '₹10L+ inventory automated',
    impactSub: 'Automated purchase-to-sale invoicing and compatibility matrix',
    tech: ['Next.js 16', 'React 19', 'PostgreSQL', 'Prisma ORM', 'Razorpay'],
    image: '/project-images/ecommerce.png',
    liveUrl: 'https://ecommerce-md.vercel.app/',
    timeline: '3–4 weeks',
    logLines: [
      { text: '[DB] PostgreSQL connection pool active (4ms)', type: 'info' },
      { text: '[PRISMA] Serializable stock lock acquired', type: 'success' },
      { text: '[AUDIT] Generated GST tax invoice PDF in 240ms', type: 'info' },
    ],
  },
  {
    id: 'studio',
    tabTitle: 'Operations Hub',
    badge: 'Commercial use',
    title: 'Enrich Kitchen Studio Operations Hub',
    client: 'Enrich Furniture & Kitchens',
    impactMetric: '12+ spreadsheets replaced',
    impactSub: '92% fewer inventory discrepancies across regional depots',
    tech: ['React 19', 'TypeScript', 'PostgreSQL', 'Prisma', 'TanStack Table'],
    image: '/project-images/enrich.png',
    liveUrl: 'https://www.enrichfurniture.com/',
    timeline: '2–3 weeks',
    logLines: [
      { text: '[SYNC] Multi-warehouse ledger synced across 3 depots', type: 'success' },
      { text: '[RECON] Zero stock drift detected across 1,420 SKUs', type: 'success' },
      { text: '[PERF] Client quote generation completed in 1.1s', type: 'info' },
    ],
  },
];

interface HeroProps {
  onOpenBrochure?: () => void;
}

export default function Hero({ onOpenBrochure }: HeroProps) {
  const [activeSystemId, setActiveSystemId] = useState<string>('leadcopilot');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeSystem =
    SHOWCASE_SYSTEMS.find((s) => s.id === activeSystemId) || SHOWCASE_SYSTEMS[0];

  const scrollToSection = (
    sectionId: string,
    prefillSubject?: string,
    prefillMessage?: string
  ) => {
    if (prefillSubject || prefillMessage) {
      const subjectInput = document.getElementById('subject') as HTMLInputElement | null;
      const messageInput = document.getElementById('message') as HTMLTextAreaElement | null;
      if (subjectInput && prefillSubject) subjectInput.value = prefillSubject;
      if (messageInput && prefillMessage) messageInput.value = prefillMessage;
    }

    const element = document.getElementById(sectionId);
    if (!element) return;

    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) {
      lenis.scrollTo(element, { offset: -72, duration: 1.0 });
    } else {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('atharvshelke964@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <section
      id="home"
      className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column: Clear Value Proposition & Focused Actions */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 flex flex-col items-start text-left"
        >
          {/* Quiet Availability Line */}
          <div className="inline-flex items-center gap-2 text-xs font-mono text-text-muted mb-6">
            <span className="w-2 h-2 rounded-full bg-positive shrink-0" aria-hidden="true" />
            <span>AI Solutions Architect · Q2–Q3 engagements · &lt;4h response</span>
          </div>

          {/* Primary Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-display font-medium tracking-[-0.03em] leading-[1.06] text-text mb-6 text-balance">
            Production AI systems and enterprise platforms
          </h1>

          {/* Concise Problem + Solution Statement */}
          <p className="text-base sm:text-lg text-text-muted leading-relaxed max-w-[36rem] mb-8">
            For B2B SaaS founders and commercial retail operators replacing slow lead response,
            hallucinating AI wrappers, and manual spreadsheets with sub-120ms intake agents,
            Zod-verified Gemini pipelines, and PostgreSQL ERPs.
          </p>

          {/* Primary & Secondary Actions */}
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <button
              type="button"
              onClick={() =>
                scrollToSection(
                  'contact',
                  'Booking: 20-Minute Technical Architecture Scoping Session',
                  'Hi Atharv, I want to book a 20-minute technical architecture call to evaluate an AI solution for our operations.'
                )
              }
              className="h-11 px-5 rounded-lg bg-accent hover:bg-accent-hover text-bg font-medium text-sm inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer active:scale-[0.98]"
            >
              <span>Book 20-min scoping call</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>

            {onOpenBrochure && (
              <button
                type="button"
                onClick={onOpenBrochure}
                className="h-11 px-5 rounded-lg surface-raised surface-interactive text-text font-medium text-sm inline-flex items-center gap-2 cursor-pointer active:scale-[0.98]"
              >
                <FileText className="w-4 h-4 text-text-muted" strokeWidth={1.5} />
                <span>Capabilities brochure</span>
              </button>
            )}
          </div>

          {/* Direct Email Copy */}
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-text-subtle">
            <span>Direct:</span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg surface-panel surface-interactive text-text-muted hover:text-text cursor-pointer"
              aria-label="Copy email address atharvshelke964@gmail.com"
            >
              <span className="text-text">atharvshelke964@gmail.com</span>
              {copiedEmail ? (
                <Check className="w-3.5 h-3.5 text-positive" strokeWidth={1.5} />
              ) : (
                <Copy className="w-3.5 h-3.5 text-text-subtle" strokeWidth={1.5} />
              )}
            </button>
            {copiedEmail && (
              <span className="text-positive" role="status">
                Copied
              </span>
            )}
          </div>
        </motion.div>

        {/* Right Column: Interactive Production System Console */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 w-full"
        >
          <div className="rounded-2xl bg-surface border border-border overflow-hidden">
            {/* Console Header & Tabs */}
            <div className="px-4 pt-3 bg-bg-deep border-b border-border">
              <div className="flex items-center justify-between gap-3 pb-3">
                <span className="text-xs font-mono text-text-subtle">
                  Production systems
                </span>
                <span className="text-xs font-mono text-text-muted tabular-nums">
                  {activeSystem.timeline} deployment
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Production systems"
                className="flex gap-1 overflow-x-auto hide-scrollbar"
              >
                {SHOWCASE_SYSTEMS.map((system) => {
                  const isActive = system.id === activeSystemId;
                  return (
                    <button
                      key={system.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSystemId(system.id)}
                      className={`px-3 py-2 rounded-t-lg text-xs font-medium shrink-0 transition-colors duration-150 border-t border-x cursor-pointer ${
                        isActive
                          ? 'bg-surface border-border-strong text-text'
                          : 'bg-transparent border-transparent text-text-subtle hover:text-text-muted'
                      }`}
                    >
                      {system.tabTitle}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active System Content */}
            <div role="tabpanel" className="p-5 sm:p-6 space-y-4">
              {/* Screenshot Preview */}
              <div className="relative rounded-xl overflow-hidden border border-border aspect-[16/9] bg-bg-deep">
                <img
                  src={activeSystem.image}
                  alt={activeSystem.title}
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
              </div>

              {/* System Summary */}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <h2 className="text-base font-medium text-text">
                    {activeSystem.title}
                  </h2>
                  <p className="text-xs text-text-muted mt-0.5">
                    {activeSystem.impactSub}
                  </p>
                </div>
                <span className="text-xs font-mono text-accent tabular-nums shrink-0">
                  {activeSystem.impactMetric}
                </span>
              </div>

              {/* Telemetry Log */}
              <div className="p-3 rounded-lg bg-bg-deep border border-border font-mono text-xs space-y-1.5">
                <div className="flex items-center justify-between text-text-subtle pb-1.5 border-b border-border">
                  <span className="inline-flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Execution trace</span>
                  </span>
                  <span className="text-positive">Verified</span>
                </div>
                {activeSystem.logLines.map((log, idx) => (
                  <div
                    key={idx}
                    className={`truncate ${
                      log.type === 'success' ? 'text-positive' : 'text-text-muted'
                    }`}
                  >
                    {log.text}
                  </div>
                ))}
              </div>

              {/* Console Footer Actions */}
              <div className="flex items-center justify-between gap-3 pt-1">
                <a
                  href={activeSystem.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-text transition-colors"
                >
                  <span>Open live app</span>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>

                <button
                  type="button"
                  onClick={() =>
                    scrollToSection(
                      'contact',
                      `Build Request: ${activeSystem.title}`,
                      `Hi Atharv, I want to engineer a system with capabilities similar to ${activeSystem.title}. Target timeline: ${activeSystem.timeline}.`
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent-hover transition-colors cursor-pointer"
                >
                  <span>Request similar architecture</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
