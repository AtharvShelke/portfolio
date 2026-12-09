import { useState } from 'react';
import {
  Users,
  AlertTriangle,
  Cpu,
  ShieldCheck,
  Calendar,
  ArrowRight,
  Check,
  FileText,
} from 'lucide-react';
import type Lenis from 'lenis';

interface ExecutiveClarityBriefProps {
  onOpenBrochure?: () => void;
}

interface QuestionItem {
  id: string;
  number: string;
  question: string;
  shortLabel: string;
  icon: typeof Users;
  answerSummary: string;
  detailedPoints: string[];
  proofBadge: string;
}

const FIVE_QUESTIONS: QuestionItem[] = [
  {
    id: 'who',
    number: '01',
    question: 'Who do you help?',
    shortLabel: 'Target clients',
    icon: Users,
    answerSummary:
      'B2B SaaS founders, commercial retail operators, and product leaders who need production web systems and deterministic AI without agency overhead.',
    detailedPoints: [
      'B2B SaaS teams needing autonomous inbound lead qualification and CRM routing',
      'Retail and showroom operators replacing disconnected operational spreadsheets',
      'Product teams requiring schema-validated Gemini or OpenAI pipelines',
      'Founders who want direct collaboration with the principal engineer from day one',
    ],
    proofBadge: 'Direct architect collaboration',
  },
  {
    id: 'problem',
    number: '02',
    question: 'What expensive problem do you solve?',
    shortLabel: 'Core problem',
    icon: AlertTriangle,
    answerSummary:
      'Lost sales from slow inbound response (>40% drop-off), fragile AI wrappers that hallucinate in production, and inventory discrepancies that erode margins.',
    detailedPoints: [
      'Pipeline loss: leads cooling before sales reps manually review form submissions',
      'AI wrapper risk: brittle prompts that break JSON contracts and database writes',
      'Operational drift: disconnected spreadsheets causing stock and billing errors',
      'Slow delivery: months spent on agency retainers without shipped software',
    ],
    proofBadge: 'Eliminates operational bleed',
  },
  {
    id: 'solution',
    number: '03',
    question: 'What does the solution do?',
    shortLabel: 'Architecture',
    icon: Cpu,
    answerSummary:
      'Deploys sub-120ms autonomous intake agents, deterministic Gemini pipelines with 100% Zod schema validation, and high-concurrency enterprise ERPs.',
    detailedPoints: [
      'LeadCopilot: ingests, qualifies, and routes leads to Slack and CRM in under 120ms',
      'Deterministic LLMs: converts structured inputs into validated PDFs with 0% hallucination',
      'Custom ERPs: multi-warehouse stock sync, rule engines, and automated GST invoicing',
      'Type-safe stack: Next.js 16, React 19, PostgreSQL, and Prisma transaction isolation',
    ],
    proofBadge: 'Sub-120ms P95 · Zod validated',
  },
  {
    id: 'evidence',
    number: '04',
    question: 'What evidence supports your claims?',
    shortLabel: 'Production proof',
    icon: ShieldCheck,
    answerSummary:
      '10,000+ leads ingested with 0% drop-off, 5,000+ AI protocols generated with 100% schema adherence, ₹10L+ inventory automated, and 99.9% uptime.',
    detailedPoints: [
      '10,000+ inbound invocations on LeadCopilot at <120ms P95 latency',
      '5,000+ biometric protocols generated via OBSIDIAN with zero prompt retries',
      '12+ spreadsheets replaced for Enrich Kitchen Studio (-92% stock discrepancy)',
      '₹10L+ hardware inventory processed with automated purchase-to-sale invoicing',
    ],
    proofBadge: 'Verified in production',
  },
  {
    id: 'book',
    number: '05',
    question: 'How does a prospect book a conversation?',
    shortLabel: 'Book scoping',
    icon: Calendar,
    answerSummary:
      'One-click technical inquiry with pre-filled architecture scope, <4-hour response SLA, or a 20-minute scoping call directly with Atharv.',
    detailedPoints: [
      'Pre-filled technical inquiry form below with instant scope configuration',
      'Under 4-hour response SLA during active business hours',
      'Direct email access at atharvshelke964@gmail.com with no gatekeepers',
      '20-minute technical scoping call focused on architecture and timeline',
    ],
    proofBadge: '<4hr response SLA',
  },
];

export default function ExecutiveClarityBrief({ onOpenBrochure }: ExecutiveClarityBriefProps) {
  const [activeQuestionId, setActiveQuestionId] = useState<string>('who');

  const activeQuestion =
    FIVE_QUESTIONS.find((q) => q.id === activeQuestionId) || FIVE_QUESTIONS[0];

  const scrollToContact = (customMessage?: string) => {
    const contactSection = document.getElementById('contact');
    if (!contactSection) return;

    if (customMessage) {
      const messageInput = document.getElementById('message') as HTMLTextAreaElement | null;
      const subjectInput = document.getElementById('subject') as HTMLInputElement | null;
      if (messageInput) messageInput.value = customMessage;
      if (subjectInput) subjectInput.value = '20-Minute Technical Architecture Scoping Session';
    }

    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) {
      lenis.scrollTo(contactSection, { offset: -72, duration: 1.0 });
    } else {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="rounded-2xl surface-panel p-6 sm:p-8 lg:p-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-border">
          <div>
            <p className="text-xs font-mono text-text-subtle mb-2">
              Executive brief
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-text">
              Five questions every founder asks before scoping
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {onOpenBrochure && (
              <button
                type="button"
                onClick={onOpenBrochure}
                className="h-9 px-3.5 rounded-lg surface-raised surface-interactive text-xs font-medium text-text-muted hover:text-text inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Brochure</span>
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                scrollToContact(
                  'Hi Atharv, I reviewed your Executive Brief and would like to schedule a 20-minute architecture scoping call.'
                )
              }
              className="h-9 px-4 rounded-lg bg-accent hover:bg-accent-hover text-bg text-xs font-medium inline-flex items-center gap-1.5 transition-colors duration-150 cursor-pointer active:scale-[0.98]"
            >
              <span>Book scoping call</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Question Tabs */}
        <div
          role="tablist"
          aria-label="Executive brief questions"
          className="grid grid-cols-2 sm:grid-cols-5 gap-2 my-6"
        >
          {FIVE_QUESTIONS.map((item) => {
            const isSelected = item.id === activeQuestionId;
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveQuestionId(item.id)}
                className={`p-3 rounded-xl text-left transition-colors duration-150 flex flex-col justify-between gap-2 border cursor-pointer ${
                  isSelected
                    ? 'bg-surface-hover border-border-strong text-text'
                    : 'bg-bg-deep/50 border-border text-text-muted hover:text-text hover:bg-surface-hover/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-mono tabular-nums ${
                      isSelected ? 'text-accent' : 'text-text-subtle'
                    }`}
                  >
                    {item.number}
                  </span>
                  <Icon
                    className={`w-4 h-4 ${isSelected ? 'text-accent' : 'text-text-subtle'}`}
                    strokeWidth={1.5}
                  />
                </div>
                <span className="text-xs font-medium leading-snug truncate">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Question Panel */}
        <div
          role="tabpanel"
          className="p-5 sm:p-6 rounded-xl bg-bg-deep border border-border"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                <span className="text-accent tabular-nums">
                  {activeQuestion.number} / 05
                </span>
                <span className="text-text-subtle">·</span>
                <span className="text-text-muted">{activeQuestion.proofBadge}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-medium text-text">
                {activeQuestion.question}
              </h3>

              <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                {activeQuestion.answerSummary}
              </p>

              <ul className="space-y-2 pt-2">
                {activeQuestion.detailedPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-text-muted"
                  >
                    <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 p-5 rounded-xl bg-surface border border-border space-y-4">
              <p className="text-xs font-mono text-text-subtle">
                Engagement baseline
              </p>

              <dl className="space-y-2.5 text-xs font-mono">
                <div className="flex justify-between gap-4 py-1.5 border-b border-border">
                  <dt className="text-text-muted">Response SLA</dt>
                  <dd className="text-text tabular-nums">&lt; 4 hours</dd>
                </div>
                <div className="flex justify-between gap-4 py-1.5 border-b border-border">
                  <dt className="text-text-muted">Sprint turnaround</dt>
                  <dd className="text-text tabular-nums">1–3 weeks</dd>
                </div>
                <div className="flex justify-between gap-4 py-1.5 border-b border-border">
                  <dt className="text-text-muted">Production volume</dt>
                  <dd className="text-text tabular-nums">10k+ leads · 5k+ plans</dd>
                </div>
                <div className="flex justify-between gap-4 py-1.5">
                  <dt className="text-text-muted">Schema validation</dt>
                  <dd className="text-positive tabular-nums">100% Zod enforced</dd>
                </div>
              </dl>

              <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    scrollToContact(
                      `Hi Atharv, regarding "${activeQuestion.question}" — I would like to explore how this applies to our roadmap.`
                    )
                  }
                  className="flex-1 h-9 px-4 rounded-lg bg-accent hover:bg-accent-hover text-bg text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer active:scale-[0.98]"
                >
                  <span>Discuss this</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>

                <a
                  href="mailto:atharvshelke964@gmail.com"
                  className="h-9 px-3.5 rounded-lg surface-raised surface-interactive text-xs font-medium text-text-muted hover:text-text inline-flex items-center justify-center"
                >
                  Email directly
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
