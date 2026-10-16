import { type Dispatch, type SetStateAction } from "react";
import { Clock, Lock, Pencil } from "lucide-react";
import { formatAUD, type OrderLine, type ScheduleSession, type Contact } from "@/lib/checkout";
import { DetailsStep } from "@/components/ticket-modal/DetailsStep";

interface ReviewStepProps {
  session: ScheduleSession;
  lines: OrderLine[];
  subtotal: number;
  contact: Contact;
  setContact: Dispatch<SetStateAction<Contact>>;
  showErrors: boolean;
  errors: Partial<Record<keyof Contact, string>>;
}

export function ReviewStep({
  session,
  lines,
  subtotal,
  contact,
  setContact,
  showErrors,
  errors,
}: ReviewStepProps) {
  return (
    <div className="space-y-5">
      <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
        Review Your Order
      </p>

      {/* Order summary card matching screenshot palette */}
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

      {/* Editable contact information card */}
      <div className="rounded-2xl border border-slate-300 bg-white p-5 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-700 mb-4 pb-3 border-b border-slate-200">
          <Pencil className="w-3.5 h-3.5 text-[#EE5D50]" />
          <span>
            Pre-filled from your details &mdash; edit directly below if anything needs updating.
          </span>
        </div>
        <DetailsStep
          contact={contact}
          setContact={setContact}
          showErrors={showErrors}
          errors={errors}
        />
      </div>

      <div className="flex items-center justify-center gap-2 text-xs font-medium text-slate-700 rounded-xl border border-dashed border-slate-300 bg-white/80 p-3">
        <Lock className="w-3.5 h-3.5 text-[#EE5D50] shrink-0" />
        <span>Need to adjust your tickets? Click any step above to edit. Payment is next.</span>
      </div>
    </div>
  );
}
