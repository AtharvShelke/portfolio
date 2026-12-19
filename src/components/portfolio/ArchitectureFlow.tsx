import { useId } from "react";
import {
  ArrowRight,
  Braces,
  Check,
  Layers3,
  type LucideIcon,
} from "lucide-react";

const nodeIcons = [Layers3, Braces, Check];

export type DiagramStep = {
  name: string;
  detail: string;
  tool?: string;
  icon?: LucideIcon;
};

export default function ArchitectureFlow({
  steps,
  active,
  onSelect,
  label,
}: {
  steps: DiagramStep[];
  active: number;
  onSelect: (step: number) => void;
  label: string;
}) {
  const detailId = useId();
  return (
    <div className="architecture-flow" role="group" aria-label={label}>
      <div className="architecture-flow-nodes" data-columns={steps.length}>
        {steps.map((step, index) => {
          const Icon = step.icon || nodeIcons[index % nodeIcons.length];
          return (
            <div className="flow-segment" key={step.name}>
              <button
                type="button"
                className="architecture-node"
                aria-pressed={active === index}
                aria-controls={detailId}
                onClick={() => onSelect(index)}
              >
                <span className="architecture-node-symbol">
                  <Icon aria-hidden="true" size={23} strokeWidth={1.5} />
                </span>
                <span className="architecture-node-name">{step.name}</span>
                {step.tool && <small>{step.tool}</small>}
              </button>
              {index < steps.length - 1 && (
                <span
                  className={`architecture-connector ${active > index ? "is-passed" : ""}`}
                  data-edge={index}
                  data-current={active === index}
                  aria-hidden="true"
                >
                  <ArrowRight size={15} />
                </span>
              )}
            </div>
          );
        })}
      </div>
      <div
        className="architecture-node-detail"
        id={detailId}
        key={steps[active].name}
      >
        <span>
          Step {String(active + 1).padStart(2, "0")} /{" "}
          {String(steps.length).padStart(2, "0")}
        </span>
        <h4>{steps[active].name}</h4>
        <p>{steps[active].detail}</p>
      </div>
    </div>
  );
}
