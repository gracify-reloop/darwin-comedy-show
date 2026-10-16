import { useState } from "react";
import { ShieldCheck, HeartHandshake, Check, Ticket } from "lucide-react";
import { PaymentCheckoutBlock, type CheckoutOrder } from "@/integrations/payments";
import { inputClass } from "@/lib/checkout";
import { trackLead } from "@/lib/affiliate";

interface PaymentStepProps {
  selectionKey: string;
}

export function PaymentStep({ selectionKey }: PaymentStepProps) {
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState(false);

  // Re-report the lead using the buyer's real Stripe email/name once the order
  // is paid, so the server-side Stripe webhook can attribute the sale to the
  // tracked affiliate lead by email. Fires after the built-in confirmation.
  const handlePaid = (order: CheckoutOrder) => {
    const buyer = order.buyer;
    if (buyer?.email) {
      trackLead({ name: buyer.name, email: buyer.email });
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Payment
      </p>

      {/* Coupon code entry — placed above the payment module */}
      <div className="rounded-xl border border-border/80 bg-secondary/20 p-4">
        <label className="text-xs font-medium text-foreground block mb-1.5">Coupon code</label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Ticket className="w-4 h-4 text-muted-foreground/60 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={coupon}
              onChange={(e) => {
                setCoupon(e.target.value);
                if (applied) setApplied(false);
              }}
              placeholder="Enter promo code"
              className={`${inputClass} pl-9`}
            />
          </div>
          <button
            type="button"
            disabled={!coupon.trim() || applied}
            onClick={() => setApplied(true)}
            className="inline-flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-semibold bg-primary text-primary-foreground shadow hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition whitespace-nowrap"
          >
            {applied ? (
              <>
                <Check className="w-4 h-4" />
                Applied
              </>
            ) : (
              "Apply"
            )}
          </button>
        </div>
        {applied && (
          <p className="text-xs text-primary mt-2 flex items-center gap-1">
            <Check className="w-3 h-3" />
            <span>Coupon applied.</span>
          </p>
        )}
      </div>

      {/* Payment module — single column layout */}
      <div className="rounded-xl border border-border/80 bg-secondary/20 p-4 space-y-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="w-4 h-4 text-primary" />
          <span>Confirm your name &amp; email, then complete payment securely.</span>
        </div>
        <div className="w-full">
          <PaymentCheckoutBlock
            key={selectionKey}
            fields={{ address: "hidden", phone: "hidden" }}
            onSuccess={handlePaid}
          />
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <HeartHandshake className="w-4 h-4 text-primary" />
        <span>100% of proceeds fund Darwin&apos;s 97 Seven Speak Life Appeal.</span>
      </div>
    </div>
  );
}
