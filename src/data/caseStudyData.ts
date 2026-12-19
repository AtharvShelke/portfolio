import {
  ArrowRight,
  Braces,
  Check,
  Database,
  Layers3,
  PanelsTopLeft,
  Sparkles,
} from "lucide-react";
import type { DiagramStep } from "../components/portfolio/ArchitectureFlow";

interface CaseNarrative {
  workflows: string[];
  architecture: DiagramStep[];
  delivered: string;
}

export const CASE_NARRATIVES: Record<string, CaseNarrative> = {
  leadcopilot: {
    workflows: [
      "Incoming webhook payloads are normalized before heavy processing moves into the Redis-backed queue, keeping intake responsive.",
      "Gemini classifies semantic buyer intent and enriches company context. Zod validates structured outputs for downstream systems.",
      "Qualified, validated records are dispatched to Slack and CRM endpoints with retry handling.",
    ],
    architecture: [
      {
        name: "Webhook intake",
        tool: "Next.js / TypeScript",
        detail:
          "Normalize multi-channel inbound payloads and acknowledge webhook requests before running LLM evaluation.",
        icon: Braces,
      },
      {
        name: "Redis task queue",
        tool: "Redis",
        detail:
          "Decouple ingestion from semantic classification so workloads can be processed asynchronously during traffic spikes.",
        icon: Layers3,
      },
      {
        name: "Semantic scoring",
        tool: "Gemini / Zod",
        detail:
          "Classify buyer intent and validate every model response against a strict schema for predictable routing fields.",
        icon: Sparkles,
      },
      {
        name: "CRM dispatch",
        tool: "Slack / CRM",
        detail:
          "Dispatch qualified records to connected endpoints and retry transient delivery failures.",
        icon: ArrowRight,
      },
    ],
    delivered:
      "The application brings incoming inquiries, qualification and routing into one automated workflow. Queued intake and validated outputs let the operator dashboard work with consistent lead records.",
  },
  "enrich-hub": {
    workflows: [
      "A centralized operations platform tracks hardware and material stock across warehouse locations, keeping allocation tied to live records.",
      "The quote-to-invoice workflow connects billing directly to stock availability and supports PDF export for client documentation.",
      "Supplier orders and reporting are scoped by role so designers, floor managers and executives access the workflows relevant to their responsibilities.",
    ],
    architecture: [
      {
        name: "Operator interface",
        tool: "Next.js / React",
        detail:
          "Provide studio staff with centralized workflows for material tracking, supplier orders, quotes and reporting.",
        icon: PanelsTopLeft,
      },
      {
        name: "Role boundaries",
        tool: "NextAuth.js",
        detail:
          "Enforce granular access permissions for designers, floor managers and executives.",
        icon: Braces,
      },
      {
        name: "Data access",
        tool: "Prisma / MongoDB",
        detail:
          "Connect the application to its warehouse, order and billing records through a central data model.",
        icon: Database,
      },
      {
        name: "Operations workflows",
        tool: "Inventory / invoicing",
        detail:
          "Generate quotes and invoices against live stock records, with role-scoped reporting and PDF export.",
        icon: Layers3,
      },
    ],
    delivered:
      "Studio operators can manage stock, supplier orders, quotes and invoices through a centralized workflow with role-scoped reporting.",
  },
  "pc-builder-erp": {
    workflows: [
      "The configurator evaluates structured hardware attributes such as socket, wattage and physical clearance before checkout.",
      "Back-office inventory and purchasing workflows consume consistent warehouse stock records; serializable transactions protect limited-stock SKUs.",
      "Razorpay payment verification and automated GST invoice generation connect the checkout and billing workflows.",
    ],
    architecture: [
      {
        name: "Hardware configurator",
        tool: "Next.js / React",
        detail:
          "Provide a customer-facing storefront and structured PC configuration experience.",
        icon: PanelsTopLeft,
      },
      {
        name: "Compatibility rules",
        tool: "TypeScript",
        detail:
          "Evaluate component compatibility deterministically from socket, power and clearance attributes.",
        icon: Check,
      },
      {
        name: "Stock transactions",
        tool: "PostgreSQL / Prisma",
        detail:
          "Use transactional stock locks to prevent overselling during concurrent checkout and warehouse operations.",
        icon: Database,
      },
      {
        name: "Payments & billing",
        tool: "Razorpay / GST",
        detail:
          "Verify checkout payments and connect successful orders to automated GST invoicing.",
        icon: Layers3,
      },
    ],
    delivered:
      "Buyers can configure compatible hardware before checkout, while staff have a connected workflow for stock, purchasing and GST billing.",
  },
  obsidian: {
    workflows: [
      "BMR and TDEE baselines are computed deterministically before AI synthesis, giving the generation pipeline explicit biometric constraints.",
      "Gemini produces structured workout and meal plans, with Zod validation before the application renders the generated regimen.",
      "The structured protocol can be formatted as a PDF with error recovery safeguards for export.",
    ],
    architecture: [
      {
        name: "Biometric inputs",
        tool: "React / Next.js",
        detail:
          "Collect the biometric inputs required to establish the calculation baseline for a requested protocol.",
        icon: PanelsTopLeft,
      },
      {
        name: "Baseline calculation",
        tool: "TypeScript",
        detail:
          "Calculate BMR and TDEE deterministically before passing hard constraints to the model.",
        icon: Braces,
      },
      {
        name: "AI validation",
        tool: "Gemini / Zod",
        detail:
          "Generate the structured regimen and enforce its schema with fallback guards before rendering.",
        icon: Sparkles,
      },
      {
        name: "Protocol output",
        tool: "PDF export",
        detail:
          "Present the validated workout and meal protocol and provide a formatted PDF export.",
        icon: Check,
      },
    ],
    delivered:
      "Users can generate structured training and nutrition protocols from calculated biometric baselines, then export the resulting plan as a PDF.",
  },
  readr: {
    workflows: [
      "Database-level indexing and optimistic client caching support responsive catalog search and filtering.",
      "Lightweight mutations synchronize collection and reading-progress state, preserving a responsive reading interface.",
      "TanStack Query caching and Zustand local state provide offline-resilient state handling across the library experience.",
    ],
    architecture: [
      {
        name: "Reading interface",
        tool: "Next.js / TypeScript",
        detail:
          "Provide the responsive digital library, search, personal collections and reading-progress interface.",
        icon: PanelsTopLeft,
      },
      {
        name: "Client state",
        tool: "TanStack Query / Zustand",
        detail:
          "Cache catalog queries and synchronize lightweight reading-progress mutations with client state.",
        icon: Layers3,
      },
      {
        name: "Indexed catalog",
        tool: "PostgreSQL / Supabase",
        detail:
          "Back catalog search with database indexes for responsive filtering across the indexed library.",
        icon: Database,
      },
      {
        name: "Reading progress",
        tool: "State synchronization",
        detail:
          "Maintain progress and goal tracking through lightweight mutations, preserving responsive interactions.",
        icon: Check,
      },
    ],
    delivered:
      "Readers can search the indexed catalog, manage personal collections and continue tracking reading progress through the responsive library interface.",
  },
};
