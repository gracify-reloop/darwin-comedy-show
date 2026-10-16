import { ShieldCheck, HeartHandshake } from "lucide-react";
import { PaymentCheckoutBlock } from "@/integrations/payments";

interface PaymentStepProps {
  selectionKey: string;
}

export function PaymentStep({ selectionKey }: PaymentStepProps) {
  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Payment
      </p>

      {/* Payment module - single column layout with Coupon Code placed cleanly */}
      <div className="rounded-xl border border-border/80 bg-secondary/20 p-4 space-y-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="w-4 h-4 text-primary" />
          <span>Confirm your name &amp; email, then complete payment securely.</span>
        </div>
        <div className="w-full">
          <PaymentCheckoutBlock
            key={selectionKey}
            fields={{ address: "hidden", phone: "hidden" }}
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
