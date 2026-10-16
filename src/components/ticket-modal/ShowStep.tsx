import { Clock, Check } from "lucide-react";
import { SCHEDULE_SESSIONS } from "@/lib/event-data";
import type { ShowId } from "@/lib/checkout";

interface ShowStepProps {
  show: ShowId | null;
  onPick: (s: ShowId) => void;
}

export function ShowStep({ show, onPick }: ShowStepProps) {
  return (
    <div className="space-y-3">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Choose a show
      </p>
      {SCHEDULE_SESSIONS.map((s) => {
        const selected = show === (s.id as ShowId);
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => onPick(s.id as ShowId)}
            className={`w-full text-left p-4 rounded-xl border transition ${
              selected
                ? "border-primary bg-primary/10 ring-1 ring-primary"
                : "border-border bg-secondary/30 hover:bg-secondary/50"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary shrink-0" />
                  <h4 className="font-semibold text-foreground">{s.title}</h4>
                </div>
                <p className="text-xs text-muted-foreground mt-1.5">
                  {s.time} · {s.doors}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">{s.description}</p>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center transition ${
                  selected ? "border-primary bg-primary" : "border-muted-foreground/40"
                }`}
              >
                {selected && <Check className="w-3 h-3 text-primary-foreground" />}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
