import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowDownRight,
  ArrowRight,
  Layers,
  Shield,
  Cpu,
  Database,
} from 'lucide-react';
import type Lenis from 'lenis';
import { SITE_IDENTITY } from '../../data/portfolioData';
import { EASE_EDITORIAL, MOTION_DURATION } from '../../lib/motionTokens';
import { ensureGsapRegistered, prefersReducedMotion } from '../../lib/gsapSetup';
import Magnetic from './Magnetic';

interface ArchitectureNode {
  id: string;
  step: string;
  label: string;
  role: string;
  guarantee: string;
  detail: string;
  protocols: string[];
  depthTopicId: string;
  icon: typeof Layers;
}

const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: 'interface',
    step: '01',
    label: 'Interface & Edge',
    role: 'React · Next.js · TypeScript',
    guarantee: 'Type-safe UI contracts',
    detail:
      'Server-rendered routes, accessible primitives, and optimistic client state synchronized directly with backend schemas.',
    protocols: ['App Router', 'TypeScript', 'WCAG AA'],
    depthTopicId: 'api-integrations',
    icon: Layers,
  },
  {
    id: 'api',
    step: '02',
    label: 'API & Auth Boundary',
    role: 'FastAPI · Node.js · RBAC',
    guarantee: 'Verified request scope',
    detail:
      'Role-scoped endpoints, HMAC-verified webhooks, and strict payload validation enforced before any mutation executes.',
    protocols: ['Python / FastAPI', 'REST / Webhooks', 'RBAC & JWT'],
    depthTopicId: 'auth-rbac',
    icon: Shield,
  },
  {
    id: 'intelligence',
    step: '03',
    label: 'Intelligence & Queues',
    role: 'LLM + Zod · RAG · Redis',
    guarantee: 'Schema-enforced outputs',
    detail:
      'Deterministic AI inference validated with Zod, grounded pgvector retrieval, and retry-safe Redis task queues.',
    protocols: ['Gemini / OpenAI', 'Zod Contracts', 'Redis Queues'],
    depthTopicId: 'ai-rag',
    icon: Cpu,
  },
  {
    id: 'data',
    step: '04',
    label: 'Relational Core',
    role: 'PostgreSQL · Multi-Tenant',
    guarantee: 'Transactional isolation',
    detail:
      'Normalized relational schemas, serializable stock/order transactions, and row-level tenant boundaries.',
    protocols: ['PostgreSQL', 'Prisma ORM', 'ACID Locks'],
    depthTopicId: 'database-modeling',
    icon: Database,
  },
];

const HERO_HEADLINE_WORDS = 'I build digital products that solve real problems.'.split(' ');

interface HeroProps {
  onSelectDepthTopic?: (topicId: string) => void;
}

export default function Hero({ onSelectDepthTopic }: HeroProps) {
  const [activeId, setActiveId] = useState<string>('interface');
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number } | null>(null);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });

  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  const activeIndex = ARCHITECTURE_NODES.findIndex((n) => n.id === activeId);
  const activeNode = ARCHITECTURE_NODES[activeIndex] ?? ARCHITECTURE_NODES[0];

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      // Coordinated above-the-fold entrance sequence
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-identity',
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.35, clearProps: 'transform,opacity' },
        0.04
      )
        .fromTo(
          '.hero-word',
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.042,
            clearProps: 'transform,opacity',
          },
          0.08
        )
        .fromTo(
          '.hero-sub',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.45, clearProps: 'transform,opacity' },
          0.28
        )
        .fromTo(
          '.hero-cta',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, clearProps: 'transform,opacity' },
          0.36
        )
        .fromTo(
          '.hero-discipline',
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.35, stagger: 0.055, clearProps: 'transform,opacity' },
          0.44
        )
        .fromTo(
          '.hero-schematic',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.55, clearProps: 'transform,opacity' },
          0.18
        )
        .fromTo(
          '.hero-node',
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, duration: 0.36, stagger: 0.065, clearProps: 'transform,opacity' },
          0.32
        );

      // Multi-layer scroll parallax on desktop only
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        if (bgLayerRef.current) {
          gsap.to(bgLayerRef.current, {
            y: 48,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
        if (leftColRef.current) {
          gsap.to(leftColRef.current, {
            y: -22,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
        if (rightColRef.current) {
          gsap.to(rightColRef.current, {
            y: -44,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    const element = document.getElementById(id);
    if (!element) return;
    if (lenis) {
      lenis.scrollTo(element, { offset: -64, duration: 0.95 });
    } else {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const stepNextNode = () => {
    const nextIdx = (activeIndex + 1) % ARCHITECTURE_NODES.length;
    setActiveId(ARCHITECTURE_NODES[nextIdx].id);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveId(ARCHITECTURE_NODES[(idx + 1) % ARCHITECTURE_NODES.length].id);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveId(
        ARCHITECTURE_NODES[(idx - 1 + ARCHITECTURE_NODES.length) % ARCHITECTURE_NODES.length].id
      );
    }
  };

  const handleSchematicPointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setPointerPos({ x, y });

    if (prefersReducedMotion() || window.matchMedia('(pointer: coarse)').matches) return;
    const nx = (x / rect.width - 0.5) * 2;
    const ny = (y / rect.height - 0.5) * 2;
    setTilt({
      rx: Number((-ny * 2.8).toFixed(2)),
      ry: Number((nx * 2.8).toFixed(2)),
    });
  };

  const handleSchematicPointerLeave = () => {
    setPointerPos(null);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative bg-bg border-b border-border overflow-hidden"
    >
      {/* Layer 1: Parallax Atmospheric Grid */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-12 bg-grid-architect will-change-transform"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Layer 2: Left Editorial Positioning */}
          <div ref={leftColRef} className="lg:col-span-6 space-y-8 will-change-transform">
            {/* Identity & Availability */}
            <div className="hero-identity flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-mono">
              <span className="text-text font-medium">{SITE_IDENTITY.name}</span>
              <span className="text-text-subtle" aria-hidden="true">
                /
              </span>
              <span className="inline-flex items-center gap-2 text-text-muted">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                </span>
                <span>{SITE_IDENTITY.availability}</span>
              </span>
            </div>

            {/* Split-Word Masked Headline */}
            <div className="space-y-5">
              <h1
                aria-label="I build digital products that solve real problems."
                className="font-display text-[2.5rem] sm:text-5xl lg:text-[3.65rem] font-semibold tracking-[-0.03em] leading-[1.06] text-text"
              >
                {HERO_HEADLINE_WORDS.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.04em]"
                  >
                    <span className="hero-word inline-block">{word}</span>
                  </span>
                ))}
              </h1>
              <p className="hero-sub text-base sm:text-lg text-text-muted max-w-xl leading-relaxed">
                Full-stack engineer focused on building scalable applications, intelligent systems, and practical AI-powered products.
              </p>
            </div>

            {/* CTAs with Magnetic Primary Action */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <div className="hero-cta">
                <Magnetic>
                  <button
                    type="button"
                    onClick={() => scrollToSection('work')}
                    className="inline-flex items-center gap-2.5 h-12 px-6 rounded-lg bg-accent hover:bg-accent-hover text-text-dark font-medium text-sm transition-colors cursor-pointer active:scale-[0.98]"
                  >
                    <span>Explore my work</span>
                    <ArrowDownRight className="w-4 h-4" strokeWidth={2} />
                  </button>
                </Magnetic>
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="hero-cta inline-flex items-center gap-2 h-12 px-5 rounded-lg border border-border hover:border-border-strong text-text-muted hover:text-text font-medium text-sm transition-colors cursor-pointer active:scale-[0.98]"
              >
                <span>Get in touch</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>

            {/* Core Disciplines Strip */}
            <div className="pt-7 border-t border-border grid grid-cols-2 sm:grid-cols-4 gap-5 text-xs">
              <div className="hero-discipline">
                <p className="font-mono text-text-subtle mb-1">Frontend</p>
                <p className="text-text font-medium">React · Next.js</p>
              </div>
              <div className="hero-discipline">
                <p className="font-mono text-text-subtle mb-1">Backend</p>
                <p className="text-text font-medium">Python · FastAPI · Node</p>
              </div>
              <div className="hero-discipline">
                <p className="font-mono text-text-subtle mb-1">Database</p>
                <p className="text-text font-medium">PostgreSQL · Prisma</p>
              </div>
              <div className="hero-discipline">
                <p className="font-mono text-text-subtle mb-1">Systems</p>
                <p className="text-text font-medium">Multi-Tenant · RAG</p>
              </div>
            </div>
          </div>

          {/* Layer 3: Right Spatial 3D Systems Schematic */}
          <div ref={rightColRef} className="lg:col-span-6 will-change-transform">
            <div
              onMouseMove={handleSchematicPointerMove}
              onMouseLeave={handleSchematicPointerLeave}
              style={{
                transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="hero-schematic relative rounded-xl bg-surface/90 border border-border overflow-hidden shadow-2xl will-change-transform"
            >
              {/* Localized spotlight */}
              {pointerPos && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(280px circle at ${pointerPos.x}px ${pointerPos.y}px, rgba(217,249,157,0.07), transparent 75%)`,
                  }}
                />
              )}

              {/* Schematic Top Bar */}
              <div className="relative z-10 px-5 py-3 bg-bg-deep border-b border-border flex items-center justify-between text-[11px] font-mono">
                <span className="text-text-muted">
                  ARCHITECTURE_SCHEMATIC // {SITE_IDENTITY.handle}
                </span>
                <button
                  type="button"
                  onClick={stepNextNode}
                  className="text-accent hover:text-accent-hover transition-colors cursor-pointer inline-flex items-center gap-1"
                >
                  <span>Trace flow</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              {/* 2x2 Connected System Matrix */}
              <div className="p-5 sm:p-6 relative z-10">
                <svg
                  className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  <line
                    x1="30%"
                    y1="30%"
                    x2="70%"
                    y2="30%"
                    stroke={activeIndex >= 1 ? 'rgba(217,249,157,0.35)' : 'rgba(248,249,250,0.12)'}
                    strokeWidth="1.25"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="70%"
                    y1="30%"
                    x2="30%"
                    y2="70%"
                    stroke={activeIndex >= 2 ? 'rgba(217,249,157,0.35)' : 'rgba(248,249,250,0.12)'}
                    strokeWidth="1.25"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="30%"
                    y1="70%"
                    x2="70%"
                    y2="70%"
                    stroke={activeIndex >= 3 ? 'rgba(217,249,157,0.35)' : 'rgba(248,249,250,0.12)'}
                    strokeWidth="1.25"
                    strokeDasharray="3 3"
                  />
                </svg>

                <div
                  className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5"
                  role="tablist"
                  aria-label="System architecture layers"
                >
                  {ARCHITECTURE_NODES.map((node, idx) => {
                    const Icon = node.icon;
                    const isActive = node.id === activeId;

                    return (
                      <button
                        key={node.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveId(node.id)}
                        onKeyDown={(e) => handleTabKeyDown(e, idx)}
                        className={`hero-node text-left p-4 rounded-lg border transition-all cursor-pointer flex flex-col justify-between gap-4 min-h-[114px] active:scale-[0.99] ${
                          isActive
                            ? 'bg-bg border-accent/70 text-text'
                            : 'bg-bg-deep/85 border-border hover:border-border-strong text-text-muted hover:text-text'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[11px] font-mono tabular-nums px-1.5 py-0.5 rounded transition-colors ${
                              isActive
                                ? 'bg-accent text-text-dark font-semibold'
                                : 'bg-surface text-text-subtle'
                            }`}
                          >
                            {node.step}
                          </span>
                          <Icon
                            className={`w-4 h-4 transition-colors ${
                              isActive ? 'text-accent' : 'text-text-subtle'
                            }`}
                            strokeWidth={1.6}
                          />
                        </div>

                        <div>
                          <p className="font-display text-sm font-semibold text-text">
                            {node.label}
                          </p>
                          <p className="text-[11px] font-mono text-text-subtle mt-0.5 truncate">
                            {node.role}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Animated Active Node Readout */}
              <div className="relative z-10 px-5 sm:px-6 py-4 bg-bg-deep border-t border-border min-h-[138px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeNode.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: MOTION_DURATION.micro, ease: EASE_EDITORIAL }}
                    className="space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-mono text-accent">
                        {activeNode.step} · {activeNode.label}
                      </span>
                      <span className="text-[11px] font-mono text-text-subtle">
                        Guarantee: {activeNode.guarantee}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                      {activeNode.detail}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                      <div className="flex flex-wrap gap-1.5">
                        {activeNode.protocols.map((protocol) => (
                          <span
                            key={protocol}
                            className="px-2 py-0.5 rounded bg-surface border border-border text-[11px] font-mono text-text-muted"
                          >
                            {protocol}
                          </span>
                        ))}
                      </div>

                      {onSelectDepthTopic && (
                        <button
                          type="button"
                          onClick={() => {
                            onSelectDepthTopic(activeNode.depthTopicId);
                            scrollToSection('depth');
                          }}
                          className="text-[11px] font-mono text-text-muted hover:text-accent transition-colors cursor-pointer"
                        >
                          See pattern ↓
                        </button>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
