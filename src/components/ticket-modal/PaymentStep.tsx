import { HeartHandshake } from "lucide-react";
import { PaymentCheckoutBlock, type CheckoutOrder } from "@/integrations/payments";
import { trackLead } from "@/lib/affiliate";

interface PaymentStepProps {
  selectionKey: string;
}

export function PaymentStep({ selectionKey }: PaymentStepProps) {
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

      {/* Sealed checkout — renders its own contact (name/email), coupon, and payment.
          Name/email are always required by the checkout and cannot be hidden,
          so we no longer duplicate them with our own contact framing. */}
      <div className="w-full">
        <PaymentCheckoutBlock
          key={selectionKey}
          fields={{ address: "hidden", phone: "hidden" }}
          onSuccess={handlePaid}
        />
      </div>

      <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-700">
        <HeartHandshake className="w-4 h-4 text-[#EE5D50]" />
        <span>100% of proceeds fund Darwin&apos;s 97 Seven Speak Life Appeal.</span>
      </div>
    </div>
  );
}
