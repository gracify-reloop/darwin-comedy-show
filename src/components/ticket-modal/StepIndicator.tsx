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
    <div className="mt-5 flex items-center gap-2 flex-wrap">
      {labels.map((label, i) => {
        const n = (i + 1) as Step;
        const active = n === step;
        const done = n < step;
        const reachable = canGoTo(n);
        return (
          <div key={label} className="flex items-center gap-2 min-w-0">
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
                    ? "bg-[#EE5D50] text-white shadow-sm"
                    : done
                      ? "bg-[#FFF1F0] text-[#EE5D50] border border-[#FCA5A5]"
                      : "bg-slate-100 border border-slate-200 text-slate-400"
                } ${
                  reachable && !active
                    ? "group-hover:border-[#EE5D50]/60 group-hover:text-[#EE5D50]"
                    : ""
                }`}
              >
                {done ? <Check className="w-3.5 h-3.5 stroke-[2.5]" /> : n}
              </span>
              <span
                className={`text-xs hidden sm:inline ${
                  active
                    ? "text-[#1E293B] font-bold"
                    : done
                      ? "text-slate-600 font-medium"
                      : "text-slate-400"
                }`}
              >
                {label}
              </span>
            </button>
            {i < labels.length - 1 && <span className="text-slate-300 mx-0.5">·</span>}
          </div>
        );
      })}
    </div>
  );
}
