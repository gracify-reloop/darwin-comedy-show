import { Clock, Check } from "lucide-react";
import { SCHEDULE_SESSIONS } from "@/lib/event-data";
import type { ShowId } from "@/lib/checkout";

interface ShowStepProps {
  show: ShowId | null;
  onPick: (s: ShowId) => void;
}

export function ShowStep({ show, onPick }: ShowStepProps) {
  return (
    <div className="space-y-3.5">
      <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
        Select Session
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {SCHEDULE_SESSIONS.map((s) => {
          const selected = show === (s.id as ShowId);
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onPick(s.id as ShowId)}
              className={`relative text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                selected
                  ? "border-[#EE5D50] bg-[#FFF1F0] ring-2 ring-[#EE5D50]/20 shadow-sm"
                  : "border-slate-300 bg-white hover:border-slate-400 hover:shadow-xs"
              }`}
            >
              {selected && (
                <span className="absolute top-3.5 right-3.5 w-5 h-5 rounded-full bg-[#EE5D50] text-white flex items-center justify-center shadow-xs">
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
              )}
              <div className="flex items-center gap-2 mb-1">
                <Clock className="w-4 h-4 text-[#EE5D50] shrink-0" />
                <h4 className="font-extrabold text-[#1E293B] text-base">{s.title}</h4>
              </div>
              <p className="text-xs font-bold text-slate-800 mt-1">{s.time}</p>
              <p className="text-xs font-semibold text-slate-700 mt-0.5">{s.doors}</p>
              <p className="text-xs font-medium text-slate-700 mt-2 leading-relaxed">
                {s.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
