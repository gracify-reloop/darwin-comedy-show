import { Clock } from "lucide-react";
import { formatAUD, type OrderLine, type ScheduleSession } from "@/lib/checkout";

interface OrderSummaryProps {
  session: ScheduleSession;
  lines: OrderLine[];
  subtotal: number;
}

export function OrderSummary({ session, lines, subtotal }: OrderSummaryProps) {
  return (
    <div className="rounded-2xl border border-slate-300 bg-white p-5 space-y-3.5 shadow-xs">
      <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
        <Clock className="w-4 h-4 text-[#EE5D50]" />
        <span>
          {session.title} · {session.time} · {session.doors}
        </span>
      </div>
      <div className="border-t border-slate-200 pt-3.5 space-y-2.5">
        {lines.map((l) => (
          <div key={l.name} className="flex items-center justify-between text-sm">
            <div className="min-w-0">
              <span className="font-extrabold text-[#1E293B]">{l.name}</span>
              <span className="text-slate-700 font-semibold"> × {l.qty}</span>
            </div>
            <span className="font-extrabold text-[#1E293B] tabular-nums">
              {formatAUD(l.price * l.qty)}
            </span>
          </div>
        ))}
        {lines.length === 0 && (
          <p className="text-sm font-medium text-slate-700">No tickets selected.</p>
        )}
      </div>
      <div className="border-t border-slate-200 pt-3.5 flex items-center justify-between">
        <span className="text-sm font-extrabold text-slate-800">Total due</span>
        <span className="text-2xl font-black text-[#EE5D50] tabular-nums tracking-tight">
          {formatAUD(subtotal)}
        </span>
      </div>
    </div>
  );
}
