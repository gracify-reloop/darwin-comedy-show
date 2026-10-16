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
      <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700">Payment</p>

      {/* Coupon code entry — light themed card */}
      <div className="rounded-2xl border border-slate-300 bg-white p-5 shadow-xs">
        <label className="text-xs font-bold text-slate-800 block mb-1.5">Coupon Code</label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Ticket className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={coupon}
              onChange={(e) => {
                setCoupon(e.target.value);
                if (applied) setApplied(false);
              }}
              placeholder="Enter promo code"
              className={`${inputClass} pl-10`}
            />
          </div>
          <button
            type="button"
            disabled={!coupon.trim() || applied}
            onClick={() => setApplied(true)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-bold bg-[#1E293B] text-white shadow-sm hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition whitespace-nowrap cursor-pointer"
          >
            {applied ? (
              <>
                <Check className="w-4 h-4 text-[#EE5D50]" />
                Applied
              </>
            ) : (
              "Apply"
            )}
          </button>
        </div>
        {applied && (
          <p className="text-xs text-[#EE5D50] mt-2 flex items-center gap-1 font-semibold">
            <Check className="w-3.5 h-3.5" />
            <span>Coupon applied successfully.</span>
          </p>
        )}
      </div>

      {/* Payment module — single column layout with clean white card */}
      <div className="rounded-2xl border border-slate-300 bg-white p-5 space-y-4 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-800 pb-3 border-b border-slate-200">
          <ShieldCheck className="w-4 h-4 text-[#EE5D50]" />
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

      <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-700">
        <HeartHandshake className="w-4 h-4 text-[#EE5D50]" />
        <span>100% of proceeds fund Darwin&apos;s 97 Seven Speak Life Appeal.</span>
      </div>
    </div>
  );
}
