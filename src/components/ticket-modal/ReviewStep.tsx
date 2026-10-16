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
    <div className="space-y-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Review your order
      </p>

      {/* Order summary */}
      <div className="rounded-xl border border-border bg-secondary/30 p-4 space-y-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="w-4 h-4 text-primary" />
          <span>
            {session.title} · {session.time} · {session.doors}
          </span>
        </div>
        <div className="border-t border-border/60 pt-3 space-y-2.5">
          {lines.map((l) => (
            <div key={l.name} className="flex items-center justify-between text-sm">
              <div className="min-w-0">
                <span className="font-medium text-foreground">{l.name}</span>
                <span className="text-muted-foreground"> × {l.qty}</span>
              </div>
              <span className="font-semibold text-foreground tabular-nums">
                {formatAUD(l.price * l.qty)}
              </span>
            </div>
          ))}
          {lines.length === 0 && (
            <p className="text-sm text-muted-foreground">No tickets selected.</p>
          )}
        </div>
        <div className="border-t border-border/60 pt-3 flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">Total due</span>
          <span className="text-lg font-bold text-primary tabular-nums">{formatAUD(subtotal)}</span>
        </div>
      </div>

      {/* Editable contact information — auto-filled from the Details step */}
      <div className="rounded-xl border border-border/70 bg-background/60 p-4">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
          <Pencil className="w-3.5 h-3.5 text-primary" />
          <span>
            Contact information is pre-filled from your details &mdash; edit anything below if it
            needs updating.
          </span>
        </div>
        <DetailsStep
          contact={contact}
          setContact={setContact}
          showErrors={showErrors}
          errors={errors}
        />
      </div>

      <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground rounded-xl border border-dashed border-border/70 bg-secondary/20 p-3">
        <Lock className="w-3.5 h-3.5 text-primary shrink-0" />
        <span>Need to change something? Tap any step above to edit it. Payment is next.</span>
      </div>
    </div>
  );
}
