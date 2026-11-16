import { useEffect, useRef } from "react";
import { HeartHandshake } from "lucide-react";
import { PaymentCheckoutBlock, type CheckoutOrder } from "@/integrations/payments";
import { type Contact, type OrderLine, type ScheduleSession } from "@/lib/checkout";
import { trackLead } from "@/lib/affiliate";
import { OrderSummary } from "@/components/ticket-modal/OrderSummary";

interface PaymentStepProps {
  selectionKey: string;
  contact: Contact;
  session: ScheduleSession;
  lines: OrderLine[];
  subtotal: number;
  onPaid?: () => void;
}

export function PaymentStep({
  selectionKey,
  contact,
  session,
  lines,
  subtotal,
  onPaid,
}: PaymentStepProps) {
  const checkoutRef = useRef<HTMLDivElement | null>(null);

  // Re-report the lead using the buyer's real Stripe email/name once the order
  // is paid, so the server-side Stripe webhook can attribute the sale to the
  // tracked affiliate lead by email. Fires after the built-in confirmation.
  const handlePaid = (order: CheckoutOrder) => {
    const buyer = order.buyer;
    if (buyer?.email) {
      trackLead({ name: buyer.name, email: buyer.email });
    }
    onPaid?.();
  };

  // Auto-populate the sealed checkout's "Full name" and "Email" fields from the
  // values captured on the Details step. The block renders its own inputs, so
  // we set them through the DOM using the native value setter + an `input`
  // event so the hosted checkout picks the change up. Only fills empty fields,
  // so a buyer who edits a field after mount is never clobbered.
  useEffect(() => {
    if (!contact.name && !contact.email) return;
    const root = checkoutRef.current;
    if (!root) return;

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const setValue = (el: HTMLInputElement, value: string) => {
      const desc = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value");
      if (desc?.set) desc.set.call(el, value);
      else el.value = value;
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    };

    const findInputs = () => {
      const inputs = Array.from(root.querySelectorAll<HTMLInputElement>("input"));
      const emailInput = inputs.find((i) => i.type === "email");
      const nameInput = inputs.find((i) => i.type === "text");
      return { emailInput, nameInput };
    };

    const fill = () => {
      if (cancelled) return;
      const { emailInput, nameInput } = findInputs();
      if (!emailInput && !nameInput) {
        timer = setTimeout(fill, 300);
        return;
      }
      if (emailInput && contact.email && !emailInput.value) setValue(emailInput, contact.email);
      if (nameInput && contact.name && !nameInput.value) setValue(nameInput, contact.name);
    };

    fill();

    // Re-fill if the hosted checkout re-renders and clears the fields.
    const observer = new MutationObserver(() => {
      if (cancelled) return;
      const { emailInput, nameInput } = findInputs();
      if (emailInput && contact.email && !emailInput.value) setValue(emailInput, contact.email);
      if (nameInput && contact.name && !nameInput.value) setValue(nameInput, contact.name);
    });
    observer.observe(root, { childList: true, subtree: true, attributes: true });

    return () => {
      cancelled = true;
      observer.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [contact.name, contact.email, selectionKey]);

  return (
    <div className="space-y-5">
      <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
        Order Summary & Payment
      </p>

      {/* Order summary shown directly above the payment block. */}
      <OrderSummary session={session} lines={lines} subtotal={subtotal} />

      {/* Sealed checkout — renders its own contact (name/email), coupon code
          field (which actually applies discounts), and payment card.
          Name/email are always required by the checkout and cannot be hidden,
          so they are not duplicated with our own contact framing. The values
          are pre-filled from the Details step via the effect above.
          The built-in coupon field is intentionally visible so promo codes
          apply a real discount — do not hide .ghl-payment-checkout__coupon. */}
      <div ref={checkoutRef} className="w-full">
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
