export interface PhilosophyPrinciple {
  index: string;
  title: string;
  summary: string;
  detail: string;
  artifactLabel: string;
}

export interface CapabilityCategory {
  index: string;
  title: string;
  enables: string;
  description: string;
  practices: string[];
  stack: string[];
  relatedProjects: { id: string; name: string }[];
}

export interface EngineeringProject {
  id: string;
  index: string;
  name: string;
  tagline: string;
  domain: string;
  year: string;
  image: string;
  imageAlt: string;
  problem: string;
  role: string;
  architecture: string;
  decisions: string[];
  features: string[];
  stack: string[];
  depthTopicId: string;
  depthTopicLabel: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface TechnicalDepthTopic {
  id: string;
  label: string;
  title: string;
  summary: string;
  layers: { name: string; detail: string }[];
  tradeoff: string;
  codeTitle: string;
  codeSnippet: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  context: string;
  responsibilities: string[];
  technologies: string[];
}

export const SITE_IDENTITY = {
  name: 'Atharv Shelke',
  handle: 'atharv.devx',
  role: 'Full-Stack Engineer & AI Product Developer',
  location: 'Maharashtra, India · Remote worldwide',
  availability: 'Available for select engineering roles & product builds',
  email: 'atharvshelke964@gmail.com',
  phone: '+91 75176 16955',
  cvUrl: '/Atharv_CV.pdf',
  socials: [
    { label: 'GitHub', href: 'https://github.com/AtharvShelke' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/atharvdevx/' },
    { label: 'X', href: 'https://x.com/Atharvdevx' },
    { label: 'Instagram', href: 'https://www.instagram.com/atharv.devx/' },
  ],
};

export const PHILOSOPHY_PRINCIPLES: PhilosophyPrinciple[] = [
  {
    index: '01',
    title: 'Understand the problem before writing code.',
    summary: 'Every technical decision starts with operational reality.',
    detail:
      'Before choosing a framework or designing a table, I map out the actual workflow bottlenecks, failure modes, and business rules. Clear problem framing prevents over-engineering and ensures the software solves the right constraint.',
    artifactLabel: 'Domain modeling & workflow mapping',
  },
  {
    index: '02',
    title: 'Build systems rather than disconnected features.',
    summary: 'Data integrity, auth boundaries, and interfaces move together.',
    detail:
      'Features fail when they are bolted onto fragile foundations. I design cohesive systems where database schemas, API contracts, background queues, and frontend state share strict types and predictable failure recovery.',
    artifactLabel: 'End-to-end contracts & state boundaries',
  },
  {
    index: '03',
    title: 'Use technology and AI where they create measurable value.',
    summary: 'Deterministic engineering over novelty.',
    detail:
      'AI is treated as a structured component inside a reliable pipeline—never as an unverified black box. When an LLM is used for classification, extraction, or retrieval, outputs are schema-validated and grounded in real data.',
    artifactLabel: 'Schema-enforced AI & pragmatic tooling',
  },
];

export const CAPABILITIES: CapabilityCategory[] = [
  {
    index: '01',
    title: 'Product Engineering',
    enables: 'Turns ambiguous operational needs into shippable, maintainable software.',
    description:
      'Translating business requirements into clear technical specifications, data models, and iterative delivery milestones without handoff drift.',
    practices: [
      'Requirements decomposition and scope definition',
      'End-to-end ownership from architecture to production release',
      'Designing interfaces around real daily operator workflows',
    ],
    stack: ['TypeScript', 'Figma', 'System Design'],
    relatedProjects: [
      { id: 'enrich-hub', name: 'Enrich Kitchen Studio Hub' },
      { id: 'pc-builder-erp', name: 'PC Builder & Retail ERP' },
    ],
  },
  {
    index: '02',
    title: 'Full-stack Development',
    enables: 'Delivers fast, accessible interfaces backed by cohesive server logic.',
    description:
      'Building modern web applications with server-rendered routes, predictable client state, and responsive layouts across desktop and mobile.',
    practices: [
      'Server-first rendering and optimistic UI transitions',
      'Accessible, keyboard-navigable component primitives',
      'End-to-end type safety from database query to form validation',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    relatedProjects: [
      { id: 'leadcopilot', name: 'LeadCopilot' },
      { id: 'readr', name: 'Readr' },
    ],
  },
  {
    index: '03',
    title: 'AI Integration and Automation',
    enables: 'Automates classification, retrieval, and document generation reliably.',
    description:
      'Embedding LLM capabilities into production workflows with strict runtime schema validation, RAG pipelines, and resilient task queues.',
    practices: [
      'Deterministic structured outputs enforced via Zod schemas',
      'Vector search and retrieval-augmented generation (RAG)',
      'Asynchronous webhook ingestion and retry-safe job queues',
    ],
    stack: ['Google Gemini SDK', 'OpenAI API', 'pgvector', 'Redis'],
    relatedProjects: [
      { id: 'leadcopilot', name: 'LeadCopilot' },
      { id: 'obsidian', name: 'OBSIDIAN' },
    ],
  },
  {
    index: '04',
    title: 'Backend and Database Architecture',
    enables: 'Protects transactional integrity under concurrent multi-user workloads.',
    description:
      'Designing normalized relational schemas, REST/RPC APIs, and multi-tenant data boundaries built for accuracy and low-latency queries.',
    practices: [
      'Relational schema design, migrations, and transaction locks',
      'High-throughput API services and background workers',
      'Multi-tenant isolation and role-based access control',
    ],
    stack: ['Python', 'FastAPI', 'Node.js', 'PostgreSQL', 'Prisma'],
    relatedProjects: [
      { id: 'pc-builder-erp', name: 'PC Builder & Retail ERP' },
      { id: 'enrich-hub', name: 'Enrich Kitchen Studio Hub' },
    ],
  },
  {
    index: '05',
    title: 'Infrastructure & Enterprise Integrations',
    enables: 'Connects core applications with payments, messaging, and external systems.',
    description:
      'Integrating third-party APIs, authentication providers, and webhook-driven workflows so internal tools stay synchronized with external services.',
    practices: [
      'Payment gateways, invoice generation, and webhook verification',
      'OAuth, JWT, and session-based authentication flows',
      'CRM, Slack, and automated notification dispatchers',
    ],
    stack: ['REST / Webhooks', 'NextAuth.js', 'Razorpay', 'Docker'],
    relatedProjects: [
      { id: 'leadcopilot', name: 'LeadCopilot' },
      { id: 'pc-builder-erp', name: 'PC Builder & Retail ERP' },
    ],
  },
  {
    index: '06',
    title: 'Interactive Frontend Experiences',
    enables: 'Makes complex product workflows responsive, accessible, and clear.',
    description: 'Designing responsive interfaces that connect predictable client state with reliable server workflows.',
    practices: [
      'Accessible component design and responsive layouts',
      'Optimistic data fetching and client state synchronization',
      'Purposeful motion and scroll-driven storytelling in this portfolio',
    ],
    stack: ['React', 'TypeScript', 'TanStack Query', 'Zustand', 'GSAP', 'Motion'],
    relatedProjects: [
      { id: 'readr', name: 'Readr' },
      { id: 'pc-builder-erp', name: 'PC Builder & Retail ERP' },
    ],
  },
];

export const SELECTED_PROJECTS: EngineeringProject[] = [
  {
    id: 'leadcopilot',
    index: '01',
    name: 'LeadCopilot',
    tagline: 'Autonomous inbound lead attribution, qualification, and CRM routing engine.',
    domain: 'AI Workflow & B2B SaaS',
    year: '2025',
    image: '/project-images/lead-copilot.png',
    imageAlt: 'LeadCopilot product website with a lead qualification and routing demonstration',
    problem:
      'Inbound B2B inquiries from multiple forms and channels often sit unreviewed in spreadsheets, causing delayed responses and manual qualification overhead.',
    role: 'Sole Full-Stack & AI Engineer — designed the ingestion pipeline, AI scoring contracts, Redis queue handling, and operator dashboard.',
    architecture:
      'Webhook intake routes incoming payloads into a Redis-backed task queue, runs semantic intent classification via Google Gemini 2.0 Flash with Zod validation, and dispatches qualified records to Slack and CRM endpoints.',
    decisions: [
      'Separated webhook acknowledgment from LLM evaluation using Redis queues so traffic spikes never drop incoming leads.',
      'Enforced strict Zod schema contracts on model responses so downstream CRM routing always receives deterministic fields.',
    ],
    features: [
      'Multi-channel webhook ingestion and payload normalization',
      'Automated buyer intent scoring and company context enrichment',
      'Instant Slack and CRM dispatch with retry handling',
    ],
    stack: ['Next.js 16', 'TypeScript', 'Google Gemini 2.0', 'Redis Queue', 'Zod', 'Tailwind CSS'],
    depthTopicId: 'api-integrations',
    depthTopicLabel: 'API & Integrations',
    liveUrl: 'https://leadcopilot.vercel.app/',
    githubUrl: 'https://github.com/AtharvShelke/lead-copilot',
  },
  {
    id: 'enrich-hub',
    index: '02',
    name: 'Enrich Kitchen Studio Hub',
    tagline: 'Multi-warehouse inventory, supplier ordering, and client billing operations platform.',
    domain: 'Enterprise Operations & ERP',
    year: '2024',
    image: '/project-images/enrich.png',
    imageAlt: 'Enrich Kitchen Studio public-facing furniture and interiors website',
    problem:
      'A growing custom furniture and kitchen studio tracked raw materials, supplier orders, and client quotes across disconnected spreadsheets, creating stock mismatches and slow invoicing.',
    role: 'Full-Stack Software Engineer — led requirement discovery with studio operators, designed the data model, RBAC permissions, and billing workflows.',
    architecture:
      'Next.js App Router application backed by Prisma ORM and MongoDB with NextAuth.js role-based access control separating designers, floor managers, and executives.',
    decisions: [
      'Centralized quote-to-invoice generation directly against live warehouse stock records to prevent double-allocation of materials.',
      'Implemented granular RBAC boundaries so studio staff only access workflows relevant to their operational role.',
    ],
    features: [
      'Real-time multi-warehouse hardware and material tracking',
      'Automated quote-to-invoice generation and PDF export',
      'Supplier order management and role-scoped reporting dashboards',
    ],
    stack: ['Next.js', 'React', 'Prisma ORM', 'MongoDB', 'NextAuth.js', 'Recharts'],
    depthTopicId: 'auth-rbac',
    depthTopicLabel: 'Auth & Authorization',
    liveUrl: 'https://www.enrichfurniture.com/',
  },
  {
    id: 'pc-builder-erp',
    index: '03',
    name: 'PC Builder & Retail ERP',
    tagline: 'Dual-sided hardware storefront with real-time compatibility validation and warehouse ERP.',
    domain: 'E-Commerce & Inventory Systems',
    year: '2024',
    image: '/project-images/ecommerce.png',
    imageAlt: 'PC Builder computer hardware storefront',
    problem:
      'Hardware buyers frequently ordered incompatible components (socket, wattage, or physical clearance mismatches), while back-office staff struggled with manual stock sync and GST invoicing.',
    role: 'Full-Stack Engineer (Commercial Contract) — architected both the customer-facing configurator and the internal inventory/billing console.',
    architecture:
      'Next.js 16 + React 19 storefront connected to PostgreSQL via Prisma ORM, with transactional stock locks, Razorpay payment verification, and automated GST invoice generation.',
    decisions: [
      'Evaluated component compatibility rules deterministically on structured hardware attributes instead of relying on manual post-order checks.',
      'Used serializable database transactions during checkout to prevent overselling limited-stock SKUs across warehouses.',
    ],
    features: [
      'Real-time PC component compatibility matrix (socket, power, clearance)',
      'Multi-depot inventory reconciliation and supplier purchase orders',
      'Razorpay checkout integration and automated GST tax invoicing',
    ],
    stack: ['Next.js 16', 'React 19', 'PostgreSQL', 'Prisma ORM', 'Razorpay', 'TypeScript'],
    depthTopicId: 'database-modeling',
    depthTopicLabel: 'Database Modeling',
    liveUrl: 'https://ecommerce-md.vercel.app/',
    githubUrl: 'https://github.com/AtharvShelke/pc-builder-ecommerce',
  },
  {
    id: 'obsidian',
    index: '04',
    name: 'OBSIDIAN',
    tagline: 'Deterministic biometric calculation and structured nutrition protocol engine.',
    domain: 'Applied AI & HealthTech',
    year: '2025',
    image: '/project-images/ai-fitness.png',
    imageAlt: 'OBSIDIAN biometric protocol generator interface',
    problem:
      'Unconstrained LLM prompts in wellness tools often produce inconsistent caloric math, malformed structures, or unsafe recommendations.',
    role: 'Creator & Full-Stack Engineer — built the metabolic computation layer, schema-enforced AI generation pipeline, and PDF export workflow.',
    architecture:
      'Next.js App Router frontend computing deterministic TDEE/BMR baselines before invoking Google Gemini with strict Zod runtime validation and fallback guards.',
    decisions: [
      'Computed all metabolic and caloric baselines in deterministic TypeScript code before passing constraints to the LLM.',
      'Validated every generated regimen against Zod schemas prior to rendering or exporting to PDF.',
    ],
    features: [
      'Biometric baseline calculation (BMR / TDEE) prior to AI synthesis',
      'Schema-validated weekly workout and meal protocol generation',
      'Formatted PDF protocol export with error recovery safeguards',
    ],
    stack: ['Next.js', 'React 19', 'Google Gemini SDK', 'Zod', 'Tailwind CSS v4'],
    depthTopicId: 'ai-rag',
    depthTopicLabel: 'AI / RAG Pipelines',
    liveUrl: 'https://obsidian-fitness.vercel.app/',
    githubUrl: 'https://github.com/AtharvShelke/ai-fitness-nextjs',
  },
  {
    id: 'readr',
    index: '05',
    name: 'Readr',
    tagline: 'Indexed digital library platform with instant search and reading analytics.',
    domain: 'Knowledge Platform & SaaS',
    year: '2024',
    image: '/project-images/readr-library.png',
    imageAlt: 'Readr digital library with reading progress and AI reading companion',
    problem:
      'Large digital catalogs often suffer from sluggish search queries and fragmented reading progress state across sessions.',
    role: 'Full-Stack Engineer — designed the PostgreSQL indexing strategy, client state synchronization, and responsive reading interface.',
    architecture:
      'Next.js and TypeScript application backed by PostgreSQL (Supabase) with TanStack Query caching and Zustand local state management.',
    decisions: [
      'Combined database-level indexing with optimistic client caching so catalog filtering feels instantaneous.',
      'Decoupled reading progress state into lightweight mutations to keep UI interactions responsive.',
    ],
    features: [
      'Fast catalog search and filtering across 15,000+ indexed titles',
      'Personal collections and reading goal progress tracking',
      'Offline-resilient state caching',
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase', 'TanStack Query', 'Zustand'],
    depthTopicId: 'multi-tenant',
    depthTopicLabel: 'Multi-Tenant Architecture',
    liveUrl: 'https://readr-blond.vercel.app/',
    githubUrl: 'https://github.com/AtharvShelke/readr-library',
  },
];

export const TECHNICAL_DEPTH_TOPICS: TechnicalDepthTopic[] = [
  {
    id: 'multi-tenant',
    label: 'Multi-Tenant Architecture',
    title: 'Strict tenant isolation at the data and query layer',
    summary:
      'Multi-tenant SaaS systems fail when tenant scoping is left to ad-hoc controller checks. Tenant context must be resolved once per request and enforced across every read, write, and background job.',
    layers: [
      { name: 'Request Context', detail: 'Resolve organization ID from verified session claims or signed API token.' },
      { name: 'Scoped Data Access', detail: 'Require tenantId in composite indexes and Prisma query wrappers.' },
      { name: 'Asset & Queue Isolation', detail: 'Namespace Redis job payloads and storage keys by tenant boundary.' },
    ],
    tradeoff:
      'Shared-database with row-level tenantId scoping balances operational simplicity and migration speed while preserving strict query isolation.',
    codeTitle: 'tenant-guard.ts',
    codeSnippet: `export async function withTenantScope<T>(
  session: VerifiedSession,
  handler: (tenantId: string) => Promise<T>
): Promise<T> {
  if (!session.tenantId) {
    throw new AuthorizationError('Missing tenant boundary');
  }
  return handler(session.tenantId);
}`,
  },
  {
    id: 'auth-rbac',
    label: 'Auth & Authorization',
    title: 'Role-based access control beyond simple login checks',
    summary:
      'Authentication proves identity; authorization enforces what each role can mutate. Sensitive operations require server-side role verification at both route handlers and database mutations.',
    layers: [
      { name: 'Session Verification', detail: 'HTTP-only signed sessions or short-lived JWTs with rotation.' },
      { name: 'RBAC Policy Map', detail: 'Explicit permission matrix per role (executive, manager, operator).' },
      { name: 'Audit Trail', detail: 'Record actor ID and timestamp on inventory, billing, and role changes.' },
    ],
    tradeoff:
      'Centralized permission maps are easier to audit and test than scattering role string checks across UI components and API routes.',
    codeTitle: 'rbac-policy.ts',
    codeSnippet: `const ROLE_PERMISSIONS = {
  executive: ['inventory:read', 'inventory:write', 'invoice:issue'],
  manager:   ['inventory:read', 'inventory:write'],
  designer:  ['inventory:read'],
} as const;

export function assertPermission(role: keyof typeof ROLE_PERMISSIONS, perm: string) {
  if (!ROLE_PERMISSIONS[role].includes(perm as never)) {
    throw new ForbiddenError(\`Role \${role} lacks \${perm}\`);
  }
}`,
  },
  {
    id: 'api-integrations',
    label: 'API & Integrations',
    title: 'Idempotent webhooks and resilient third-party sync',
    summary:
      'External providers (payment gateways, CRMs, messaging APIs) retry webhooks and experience transient latency. Endpoints must verify signatures, deduplicate events, and acknowledge fast.',
    layers: [
      { name: 'Signature Check', detail: 'Validate HMAC headers before parsing or trusting webhook payloads.' },
      { name: 'Fast Acknowledge', detail: 'Enqueue heavy processing in Redis and return 202 immediately.' },
      { name: 'Idempotency Key', detail: 'Store processed event IDs to prevent duplicate invoices or alerts.' },
    ],
    tradeoff:
      'Decoupling ingestion from execution adds a queue hop but protects user-facing latency and prevents dropped webhooks during spikes.',
    codeTitle: 'webhook-handler.ts',
    codeSnippet: `export async function handleInboundWebhook(req: Request) {
  const signature = req.headers.get('x-webhook-signature');
  const rawBody = await req.text();
  verifyHmacSignature(rawBody, signature);

  const event = WebhookSchema.parse(JSON.parse(rawBody));
  await queue.enqueue('process-event', event, { jobId: event.id });
  return Response.json({ accepted: true }, { status: 202 });
}`,
  },
  {
    id: 'ai-rag',
    label: 'AI / RAG Pipelines',
    title: 'Deterministic LLM outputs and grounded retrieval',
    summary:
      'Production AI cannot rely on free-form text parsing. Domain math is computed deterministically in code, retrieval is grounded in indexed sources, and model outputs are validated against strict schemas.',
    layers: [
      { name: 'Deterministic Pre-Compute', detail: 'Calculate hard constraints (e.g., BMR/TDEE, pricing) before prompting.' },
      { name: 'Vector Retrieval', detail: 'Query pgvector with metadata filters for source-backed context.' },
      { name: 'Schema Enforcement', detail: 'Parse model JSON through Zod with automatic fallback recovery.' },
    ],
    tradeoff:
      'Strict schema validation adds a thin verification step on every inference call, eliminating malformed payloads in downstream databases.',
    codeTitle: 'structured-inference.ts',
    codeSnippet: `const IntentSchema = z.object({
  score: z.number().int().min(0).max(100),
  tier: z.enum(['high', 'medium', 'low']),
  summary: z.string().max(280),
});

export async function classifyLead(payload: LeadInput) {
  const raw = await gemini.generateStructured(payload);
  return IntentSchema.parse(raw);
}`,
  },
  {
    id: 'database-modeling',
    label: 'Database Modeling',
    title: 'Relational integrity and transactional stock safety',
    summary:
      'Operational software breaks when concurrent requests read stale balances. Critical mutations use database transactions, foreign key constraints, and explicit locking.',
    layers: [
      { name: 'Normalized Schema', detail: 'Separate orders, line items, stock ledgers, and invoices cleanly.' },
      { name: 'Atomic Transactions', detail: 'Wrap stock deduction and order creation in one serializable transaction.' },
      { name: 'Targeted Indexing', detail: 'Composite indexes on tenant, status, and timestamp columns.' },
    ],
    tradeoff:
      'Strict relational constraints catch invalid states at the database boundary rather than discovering silent data drift weeks later.',
    codeTitle: 'stock-transaction.ts',
    codeSnippet: `await prisma.$transaction(async (tx) => {
  const updated = await tx.inventory.updateMany({
    where: { skuId, warehouseId, available: { gte: qty } },
    data: { available: { decrement: qty } },
  });
  if (updated.count === 0) {
    throw new InsufficientStockError(skuId);
  }
  return tx.orderItem.create({ data: { orderId, skuId, qty } });
});`,
  },
  {
    id: 'reliability',
    label: 'Production Reliability',
    title: 'Graceful degradation, retries, and predictable recovery',
    summary:
      'Reliable systems assume external dependencies will fail. Timeouts, dead-letter queues, and strict runtime validation keep core workflows operational when third-party APIs degrade.',
    layers: [
      { name: 'Bounded Timeouts', detail: 'Abort hung external requests early instead of exhausting worker pools.' },
      { name: 'Exponential Backoff', detail: 'Retry transient 5xx/rate-limit errors with jittered delays.' },
      { name: 'Fallback Paths', detail: 'Preserve user input and surface clear recovery states on failure.' },
    ],
    tradeoff:
      'Explicit failure boundaries require more upfront engineering than happy-path code, but prevent silent data loss in production.',
    codeTitle: 'retry-policy.ts',
    codeSnippet: `export async function dispatchWithRetry(job: DispatchJob) {
  try {
    await sendNotification(job.payload, { timeoutMs: 4000 });
  } catch (err) {
    if (job.attempts < 3) {
      await queue.requeue(job, { delayMs: 2 ** job.attempts * 1000 });
      return;
    }
    await deadLetterStore.record(job, err);
  }
}`,
  },
];

export const EXPERIENCE_HISTORY: ExperienceItem[] = [
  {
    id: 'discoverrlabs',
    period: '2024 – Present',
    role: 'AI Solutions & Full-Stack Engineer',
    organization: 'DiscoverrLabs.AI',
    context: 'Engineering production AI document generation platforms, verified LLM workflows, and enterprise automation tools.',
    responsibilities: [
      'Engineered automated document generation pipelines using Google Gemini AI with strict rule verification to eliminate hallucinations.',
      'Built responsive web interfaces using Next.js 16, React 19, and Tailwind CSS.',
      'Implemented multi-tenant data boundaries and automated background processing for enterprise clients.',
    ],
    technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Google Gemini AI', 'Zod', 'Tailwind CSS'],
  },
  {
    id: 'enrich',
    period: '2024',
    role: 'Full-Stack Software Engineer',
    organization: 'Enrich Kitchen Studio',
    context: 'Architected a centralized cloud operations system replacing fragmented spreadsheets for a commercial furniture and kitchen studio.',
    responsibilities: [
      'Designed a real-time multi-warehouse inventory system for daily studio operations.',
      'Implemented role-based staff access, supplier order tracking, and automated client invoice generation.',
      'Integrated PostgreSQL and MongoDB with interactive reporting dashboards for leadership.',
    ],
    technologies: ['Next.js', 'React', 'Prisma ORM', 'MongoDB', 'PostgreSQL', 'NextAuth.js'],
  },
  {
    id: 'hardware-retail',
    period: '2023 – 2024',
    role: 'Full-Stack Engineer (Commercial Contract)',
    organization: 'Hardware Retail Client',
    context: 'Built a dual-sided e-commerce storefront and enterprise management system for a computer hardware retailer.',
    responsibilities: [
      'Built a real-time PC configurator validating component compatibility before checkout.',
      'Integrated Razorpay payment processing and automated WhatsApp order notifications.',
      'Developed multi-warehouse inventory control, supplier purchase orders, and automated GST billing.',
    ],
    technologies: ['Next.js', 'React', 'PostgreSQL', 'Prisma ORM', 'Razorpay', 'TypeScript'],
  },
];

export const EDUCATION_ENTRY = {
  period: '2022 – 2026',
  degree: 'B.E. Computer Science Engineering',
  institution: 'MGM University, Aurangabad',
  focus: 'Distributed Software Architecture & Human-Computer Interaction (HCI).',
};
