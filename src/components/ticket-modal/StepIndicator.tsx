import { Check } from "lucide-react";
import type { Step } from "@/lib/checkout";

interface StepIndicatorProps {
  step: Step;
  labels: string[];
  canGoTo: (n: Step) => boolean;
  onGoTo: (n: Step) => void;
}

export function StepIndicator({ step, labels, canGoTo, onGoTo }: StepIndicatorProps) {
  return (
    <div className="mt-4 flex items-center gap-1.5 flex-wrap">
      {labels.map((label, i) => {
        const n = (i + 1) as Step;
        const active = n === step;
        const done = n < step;
        const reachable = canGoTo(n);
        return (
          <div key={label} className="flex items-center gap-1.5 min-w-0">
            <button
              type="button"
              disabled={!reachable}
              onClick={() => onGoTo(n)}
              aria-label={`Go to ${label} step`}
              aria-current={active ? "step" : undefined}
              className={`group flex items-center gap-1.5 rounded-full py-0.5 transition ${
                reachable ? "cursor-pointer" : "cursor-not-allowed"
              }`}
            >
              <span
                className={`flex items-center justify-center w-6 h-6 rounded-full text-[11px] font-bold shrink-0 transition ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : done
                      ? "bg-primary/20 text-primary border border-primary/40"
                      : "bg-secondary border border-border text-muted-foreground"
                } ${
                  reachable && !active
                    ? "group-hover:border-primary/60 group-hover:text-primary"
                    : ""
                }`}
              >
                {done ? <Check className="w-3 h-3" /> : n}
              </span>
              <span
                className={`text-xs hidden sm:inline ${
                  active ? "text-foreground font-medium" : "text-muted-foreground"
                }`}
              >
                {label}
              </span>
            </button>
            {i < labels.length - 1 && <span className="text-muted-foreground/40 mx-0.5">·</span>}
          </div>
        );
      })}
    </div>
  );
}
