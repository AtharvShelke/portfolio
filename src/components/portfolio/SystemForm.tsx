import { useState } from "react";
import {
  ArrowUpRight,
  Braces,
  Database,
  Layers3,
  PanelsTopLeft,
  Sparkles,
} from "lucide-react";
import type { CSSProperties } from "react";

const layers = [
  {
    id: "interface",
    label: "Product interface",
    stack: "React / Next.js",
    description:
      "Responsive product experiences built around real user workflows.",
    icon: PanelsTopLeft,
    href: "#capabilities",
  },
  {
    id: "service",
    label: "Application logic",
    stack: "TypeScript / APIs",
    description:
      "Typed application logic, authorization and integrations connecting the product.",
    icon: Braces,
    href: "#depth",
    topic: "auth-rbac",
  },
  {
    id: "intelligence",
    label: "Intelligence layer",
    stack: "Gemini / Zod / RAG",
    description:
      "Grounded AI workflows with schema-validated outputs and predictable behavior.",
    icon: Sparkles,
    href: "#depth",
    topic: "ai-rag",
  },
  {
    id: "data",
    label: "Data & infrastructure",
    stack: "PostgreSQL / Redis",
    description:
      "Reliable storage, transactional integrity and asynchronous processing.",
    icon: Database,
    href: "#depth",
    topic: "database-modeling",
  },
] as const;

export default function SystemArchitecture({
  onTopic,
}: {
  onTopic: (id: string) => void;
}) {
  const [active, setActive] = useState(0);
  const selected = layers[active];

  return (
    <div
      className="system-architecture"
      aria-label="Interactive software architecture"
    >
      <div className="architecture-heading">
        <span>
          <Layers3 size={15} aria-hidden="true" /> Full-stack architecture
        </span>
        <span className="architecture-scroll-label">
          <span className="architecture-motion-hint">Scroll to unfold</span>
          <span className="architecture-static-hint">Explore the layers</span>
        </span>
      </div>
      <div className="architecture-stage">
        <div className="architecture-scene" aria-hidden="true">
          <div className="architecture-camera">
            <div className="architecture-spine" />
            {layers.map((layer, index) => {
              const Icon = layer.icon;
              return (
                <div
                  key={layer.id}
                  className="architecture-plane"
                  data-active={active === index}
                  style={{ "--level": 1.5 - index } as CSSProperties}
                  onClick={() => setActive(index)}
                >
                  <div className="layer-plate">
                    <span className="plate-core">
                      <Icon strokeWidth={1.35} />
                    </span>
                    <span className="plate-trace plate-trace-left" />
                    <span className="plate-trace plate-trace-right" />
                    <span className="plate-contact plate-contact-left" />
                    <span className="plate-contact plate-contact-right" />
                    <span className="plate-mark" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="architecture-controls">
          {layers.map((layer, index) => (
            <button
              type="button"
              key={layer.id}
              className={`system-layer system-layer-${layer.id}`}
              aria-pressed={active === index}
              aria-controls="architecture-detail"
              onClick={() => setActive(index)}
            >
              <span className="system-layer-label">
                <span>{layer.label}</span>
                <small>{layer.stack}</small>
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="architecture-detail" id="architecture-detail">
        <p aria-live="polite">{selected.description}</p>
        <a
          href={selected.href}
          onClick={() => {
            if ("topic" in selected) onTopic(selected.topic);
          }}
          aria-label={`Explore ${selected.label}`}
        >
          <ArrowUpRight size={20} />
        </a>
      </div>
    </div>
  );
}
