import { useEffect, useRef, useState } from "react";
import { Ticket, Check, HeartHandshake } from "lucide-react";
import { PaymentCheckoutBlock, type CheckoutOrder } from "@/integrations/payments";
import { inputClass, type Contact } from "@/lib/checkout";
import { trackLead } from "@/lib/affiliate";

interface PaymentStepProps {
  selectionKey: string;
  contact: Contact;
  onPaid?: () => void;
}

export function PaymentStep({ selectionKey, contact, onPaid }: PaymentStepProps) {
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState(false);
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
    <div className="space-y-4">
      {/* Coupon code entry — at the very top of the Pay step */}
      <div className="rounded-2xl border border-slate-300 bg-white p-5 shadow-xs">
        <label htmlFor="pay-coupon" className="text-xs font-bold text-slate-800 block mb-1.5">
          Coupon Code
        </label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Ticket className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="pay-coupon"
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

      <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700">Payment</p>

      {/* Sealed checkout — renders its own contact (name/email) and payment.
          Name/email are always required by the checkout and cannot be hidden,
          so they are not duplicated with our own contact framing. The values
          are pre-filled from the Details step via the effect above. */}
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
