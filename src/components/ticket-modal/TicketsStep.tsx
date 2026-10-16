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
        <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
          Select Tickets
        </p>
        {session && (
          <span className="text-xs font-bold text-slate-800 bg-white border border-slate-300 px-2.5 py-0.5 rounded-full">
            {session.title}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {[
          { ticket: stdTicket, tier: "standard" as Tier },
          { ticket: vipTicket, tier: "vip" as Tier },
        ].map(({ ticket: t, tier }) => {
          const count = qty[tier];
          const selectedTier = count > 0;
          return (
            <div
              key={t.id}
              className={`rounded-2xl border p-4.5 transition-all flex flex-col justify-between ${
                selectedTier
                  ? "border-[#EE5D50] bg-[#FFF1F0] ring-2 ring-[#EE5D50]/20 shadow-sm"
                  : "border-slate-300 bg-white hover:border-slate-400"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h4 className="font-extrabold text-[#1E293B] text-base">{t.name}</h4>
                      {t.badge && (
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#FFF1F0] text-[#EE5D50] border border-[#FCA5A5]">
                          {t.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-semibold text-slate-700 mt-0.5">{t.sessionTime}</p>
                  </div>
                  {selectedTier && (
                    <span className="w-5 h-5 rounded-full bg-[#EE5D50] text-white flex items-center justify-center shrink-0 shadow-xs">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                  )}
                </div>

                <div className="mt-3">
                  <div className="text-2xl font-extrabold text-[#1E293B] tracking-tight">
                    {formatAUD(t.price)}
                  </div>
                  <div className="text-xs text-slate-700 font-bold">per ticket</div>
                </div>

                {t.features.length > 0 && (
                  <ul className="mt-3 space-y-1.5 pt-2.5 border-t border-slate-200">
                    {t.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-1.5 text-xs font-semibold text-slate-700"
                      >
                        <Check className="w-3.5 h-3.5 text-[#EE5D50] mt-0.5 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
                <span className="text-xs font-bold text-slate-800">Quantity</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTierQty(tier, count - 1)}
                    disabled={count === 0}
                    className="w-8 h-8 rounded-lg border border-slate-300 bg-white flex items-center justify-center text-slate-800 hover:bg-slate-50 hover:border-slate-400 disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
                    aria-label={`Decrease ${t.name}`}
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-7 text-center font-extrabold text-[#1E293B] tabular-nums text-sm">
                    {count}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTierQty(tier, count + 1)}
                    disabled={count >= 99}
                    className="w-8 h-8 rounded-lg border border-slate-300 bg-white flex items-center justify-center text-slate-800 hover:bg-slate-50 hover:border-slate-400 disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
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

      {/* Impact banner matching screenshot style */}
      <div className="rounded-2xl border border-[#FDE68A] bg-[#FEF3C7]/60 p-4">
        <div className="flex items-start gap-2.5">
          <span className="text-base leading-none mt-0.5">✨</span>
          <div className="text-xs text-amber-900 leading-relaxed">
            <p className="font-bold text-amber-950 mb-0.5">Your Impact</p>
            Every ticket purchase directly supports Darwin&apos;s 97 Seven Careline, prayer
            ministry, and broadcasting the message of hope across the Top End.
          </div>
        </div>
      </div>
    </div>
  );
}
