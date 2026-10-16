import { Check, Plus, Minus } from "lucide-react";
import { SCHEDULE_SESSIONS } from "@/lib/event-data";
import { tierTicket, formatAUD, type ShowId, type Tier } from "@/lib/checkout";

interface TicketsStepProps {
  show: ShowId;
  qty: { standard: number; vip: number };
  setTierQty: (tier: Tier, value: number) => void;
}

export function TicketsStep({ show, qty, setTierQty }: TicketsStepProps) {
  const session = SCHEDULE_SESSIONS.find((s) => s.id === show);
  const stdTicket = tierTicket(show, "standard");
  const vipTicket = tierTicket(show, "vip");

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Select tickets
        </p>
        {session && (
          <span className="text-xs text-muted-foreground">
            {session.title} · {session.time}
          </span>
        )}
      </div>

      {[
        { ticket: stdTicket, tier: "standard" as Tier },
        { ticket: vipTicket, tier: "vip" as Tier },
      ].map(({ ticket: t, tier }) => {
        const count = qty[tier];
        const selectedTier = count > 0;
        return (
          <div
            key={t.id}
            className={`rounded-xl border p-4 transition ${
              selectedTier ? "border-primary/60 bg-primary/5" : "border-border bg-secondary/30"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-foreground text-sm">{t.name}</h4>
                  {t.badge && (
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30">
                      {t.badge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{t.sessionTime}</p>
                <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                  {t.description}
                </p>
                <ul className="mt-2.5 space-y-1">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-1.5 text-xs text-muted-foreground">
                      <Check className="w-3 h-3 text-primary mt-0.5 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="text-right shrink-0">
                <div className="text-lg font-bold text-foreground">{formatAUD(t.price)}</div>
                <div className="text-[11px] text-muted-foreground">per ticket</div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-3">
              <span className="text-xs font-medium text-muted-foreground">Quantity</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTierQty(tier, count - 1)}
                  disabled={count === 0}
                  className="w-8 h-8 rounded-lg border border-border bg-background flex items-center justify-center text-foreground hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed transition"
                  aria-label={`Decrease ${t.name}`}
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center font-semibold text-foreground tabular-nums">
                  {count}
                </span>
                <button
                  type="button"
                  onClick={() => setTierQty(tier, count + 1)}
                  disabled={count >= 99}
                  className="w-8 h-8 rounded-lg border border-border bg-background flex items-center justify-center text-foreground hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed transition"
                  aria-label={`Increase ${t.name}`}
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
