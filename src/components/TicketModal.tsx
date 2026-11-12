import { useEffect, useRef, useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { TICKETS, SCHEDULE_SESSIONS } from "@/lib/event-data";
import { isCheckoutReturn } from "@/integrations/payments";
import { Ticket, ChevronRight, ChevronLeft, Lock } from "lucide-react";
import {
  SELECTION_KEY,
  CONTACT_KEY,
  tierTicket,
  tierOf,
  EMPTY_CONTACT,
  validateContact,
  formatAUD,
  type ShowId,
  type Tier,
  type Step,
  type Contact,
  type OrderLine,
} from "@/lib/checkout";
import { trackLead } from "@/lib/affiliate";
import { trackCartCapture, trackAbandonedCartBeacon, type CartDetails } from "@/lib/lead-tracking";
import { StepIndicator } from "@/components/ticket-modal/StepIndicator";
import { ShowStep } from "@/components/ticket-modal/ShowStep";
import { TicketsStep } from "@/components/ticket-modal/TicketsStep";
import { DetailsStep } from "@/components/ticket-modal/DetailsStep";
import { ReviewStep } from "@/components/ticket-modal/ReviewStep";
import { PaymentStep } from "@/components/ticket-modal/PaymentStep";

interface TicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTicketId?: string | null;
}

const STEP_LABELS = ["Show", "Tickets", "Details", "Review", "Pay"];

export function TicketModal({ isOpen, onClose, initialTicketId }: TicketModalProps) {
  const [step, setStep] = useState<Step>(1);
  const [maxStep, setMaxStep] = useState<Step>(1);
  const [show, setShow] = useState<ShowId | null>(null);
  const [qty, setQty] = useState<{ standard: number; vip: number }>({
    standard: 0,
    vip: 0,
  });
  const [contact, setContact] = useState<Contact>(EMPTY_CONTACT);
  const [errors, setErrors] = useState<Partial<Record<keyof Contact, string>>>({});
  const [showErrors, setShowErrors] = useState(false);
  const initializedRef = useRef(false);
  // True once the Pay step's checkout reports a successful payment; used to
  // distinguish a genuine abandonment (closed before paying) from a completed
  // purchase when the modal closes.
  const paidRef = useRef(false);
  // True once a "Started" cart-capture event has been sent for this session, so
  // we don't duplicate it on every Details re-validation.
  const cartCapturedRef = useRef(false);
  // Current step in a ref so the unload handler reads the latest value
  // without re-registering the listener on every step change.
  const stepRef = useRef<Step>(1);
  // Latest contact + cart snapshot so the pagehide/visibilitychange handler
  // always sends the current cart when the tab is closed mid-flow.
  const contactRef = useRef<Contact>(EMPTY_CONTACT);
  const cartSnapshotRef = useRef<CartDetails | null>(null);
  // De-dupe: only one abandonment beacon fires per modal session.
  const abandonedSentRef = useRef(false);

  const stdTicket = show ? tierTicket(show, "standard") : null;
  const vipTicket = show ? tierTicket(show, "vip") : null;

  const lines: OrderLine[] = [];
  if (show && qty.standard > 0 && stdTicket)
    lines.push({ name: stdTicket.name, price: stdTicket.price, qty: qty.standard });
  if (show && qty.vip > 0 && vipTicket)
    lines.push({ name: vipTicket.name, price: vipTicket.price, qty: qty.vip });
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const totalTickets = qty.standard + qty.vip;
  const contactValid = Object.keys(validateContact(contact)).length === 0;
  const session = show ? (SCHEDULE_SESSIONS.find((s) => s.id === show) ?? null) : null;
  const selectionKey = JSON.stringify(lines);

  // Build the cart details payload for CRM abandoned-cart capture.
  const buildCart = (status: CartDetails["status"]): CartDetails | null => {
    if (!session || lines.length === 0) return null;
    return {
      showTitle: session.title,
      lines: lines.map((l) => ({ name: l.name, qty: l.qty, price: l.price })),
      totalTickets,
      subtotal,
      status,
    };
  };

  const persistSelection = () => {
    if (!show) return;
    const items: { priceId: string; quantity: number }[] = [];
    if (qty.standard > 0 && stdTicket)
      items.push({ priceId: stdTicket.priceId, quantity: qty.standard });
    if (qty.vip > 0 && vipTicket) items.push({ priceId: vipTicket.priceId, quantity: qty.vip });
    try {
      localStorage.setItem(SELECTION_KEY, JSON.stringify({ items }));
    } catch {
      /* ignore storage errors */
    }
  };

  // Keep the persisted selection in sync whenever the picker changes.
  useEffect(() => {
    if (show && (qty.standard > 0 || qty.vip > 0)) persistSelection();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show, qty.standard, qty.vip]);

  // Persist contact details so they survive a redirect-payment return.
  useEffect(() => {
    try {
      localStorage.setItem(CONTACT_KEY, JSON.stringify(contact));
    } catch {
      /* ignore */
    }
  }, [contact]);

  // Keep refs in sync so the unload handler reads the latest values
  // without re-registering the listener on every step change.
  useEffect(() => {
    stepRef.current = step;
  }, [step]);

  useEffect(() => {
    contactRef.current = contact;
  }, [contact]);

  useEffect(() => {
    if (!session || lines.length === 0) {
      cartSnapshotRef.current = null;
      return;
    }
    cartSnapshotRef.current = {
      showTitle: session.title,
      lines: lines.map((l) => ({ name: l.name, qty: l.qty, price: l.price })),
      totalTickets,
      subtotal,
      status: "Started",
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session, selectionKey]);

  // Fire abandoned-cart capture on page unload (tab close, navigation
  // away) or when the tab becomes hidden (mobile app switch). The dialog's
  // onOpenChange handler only fires when the dialog is explicitly closed;
  // these listeners catch the case where the buyer closes the whole tab.
  useEffect(() => {
    if (!isOpen) return;

    const fireAbandoned = () => {
      if (abandonedSentRef.current) return;
      if (paidRef.current) return;
      if (!cartCapturedRef.current) return;
      // Fire on every step — including the Pay step. A buyer who closes the
      // tab while on the Pay step has genuinely abandoned the cart. A redirect
      // payment that actually completes is reconciled server-side by the Stripe
      // webhook (the Opportunity is marked paid), so a false-positive
      // "Abandoned" here is self-correcting; the alternative is losing the
      // abandoned-cart capture entirely (the previous behaviour).
      const cart = cartSnapshotRef.current;
      if (!cart) return;
      const c = contactRef.current;
      if (!c.email.trim()) return;
      abandonedSentRef.current = true;
      trackAbandonedCartBeacon(c, { ...cart, status: "Abandoned" });
    };

    const onPageHide = (e: Event) => {
      // bfcache: the page may be restored — don't mark as abandoned.
      if ((e as PageTransitionEvent).persisted) return;
      fireAbandoned();
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") fireAbandoned();
    };

    window.addEventListener("pagehide", onPageHide);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.removeEventListener("pagehide", onPageHide);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [isOpen]);

  const advance = (n: Step) => {
    setStep(n);
    setMaxStep((m) => (n > m ? n : m));
  };

  const canGoTo = (n: Step): boolean => {
    if (n <= step) return true;
    if (n >= 2 && !show) return false;
    if (n >= 3 && totalTickets === 0) return false;
    if (n >= 4 && !contactValid) return false;
    if (n === 5 && maxStep < 5) return false;
    return true;
  };

  const goToStep = (n: Step) => {
    if (n === step || !canGoTo(n)) return;
    setShowErrors(false);
    advance(n);
  };

  // Initialize the wizard when the modal opens.
  useEffect(() => {
    if (!isOpen) {
      initializedRef.current = false;
      return;
    }
    if (initializedRef.current) return;
    initializedRef.current = true;
    abandonedSentRef.current = false;

    if (isCheckoutReturn()) {
      try {
        const raw = localStorage.getItem(SELECTION_KEY);
        if (raw) {
          const items: { priceId: string; quantity: number }[] = JSON.parse(raw)?.items ?? [];
          for (const it of items) {
            const t = TICKETS.find((x) => x.priceId === it.priceId);
            if (t) {
              setShow(t.session);
              setQty((q) => ({ ...q, [tierOf(t.id)]: it.quantity }));
            }
          }
        }
        const c = localStorage.getItem(CONTACT_KEY);
        if (c) setContact({ ...EMPTY_CONTACT, ...JSON.parse(c) });
      } catch {
        /* ignore */
      }
      advance(5);
    } else if (initialTicketId) {
      const t = TICKETS.find((x) => x.id === initialTicketId);
      if (t) {
        setShow(t.session);
        setQty({ standard: 0, vip: 0 });
        setQty((q) => ({ ...q, [tierOf(t.id)]: 1 }));
        advance(2);
      } else {
        advance(1);
      }
    } else {
      advance(1);
    }
  }, [isOpen, initialTicketId]);

  const handleShowPick = (s: ShowId) => {
    setShow(s);
    setQty({ standard: 0, vip: 0 });
  };

  const setTierQty = (tier: Tier, value: number) => {
    setQty((q) => ({
      ...q,
      [tier]: Math.max(0, Math.min(99, Math.round(value))),
    }));
  };

  const goNext = () => {
    if (step === 1) {
      if (show) advance(2);
      return;
    }
    if (step === 2) {
      if (totalTickets === 0) return;
      persistSelection();
      advance(3);
      return;
    }
    if (step === 3) {
      const e = validateContact(contact);
      setErrors(e);
      setShowErrors(true);
      if (Object.keys(e).length > 0) return;
      persistSelection();
      // Report the lead to the affiliate manager once contact details validate.
      // Sales are tracked server-side via the Stripe webhook.
      trackLead({ name: contact.name, email: contact.email });
      // Capture the cart as "Started" under the "Ticket Registration" form submission
      // so your workflow triggering on "Ticket Registration" captures the contact,
      // all contact fields, UTM parameters, and the cart details.
      if (!cartCapturedRef.current) {
        const cart = buildCart("Started");
        if (cart) {
          trackCartCapture(contact, cart);
          cartCapturedRef.current = true;
        }
      }
      advance(4);
      return;
    }
    if (step === 4) {
      const e = validateContact(contact);
      setErrors(e);
      setShowErrors(true);
      if (Object.keys(e).length > 0) return;
      advance(5);
      return;
    }
  };

  const goBack = () => setStep((s) => (s > 1 ? ((s - 1) as Step) : s));

  const continueDisabled = (step === 1 && !show) || (step === 2 && totalTickets === 0);
  const continueLabel =
    step === 3 ? "Review order" : step === 4 ? "Continue to payment" : "Continue";

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          // If the buyer closes the form before completing payment, mark the
          // cart as abandoned so the CRM workflow can follow up. Only fires
          // if a "Started" capture was previously sent (we have a contact +
          // cart) and the purchase never completed.
          if (!paidRef.current && cartCapturedRef.current && contact.email.trim()) {
            const cart = buildCart("Abandoned");
            if (cart) {
              trackCartCapture(contact, cart);
              abandonedSentRef.current = true;
            }
          }
          cartCapturedRef.current = false;
          paidRef.current = false;
          onClose();
        }
      }}
    >
      <DialogContent className="max-w-2xl border-slate-200 bg-white text-slate-800 p-0 overflow-hidden sm:rounded-3xl max-h-[92vh] flex flex-col shadow-2xl">
        {/* Header matching screenshot styling: Appeal header with heart badge, dark blue bold title, clean subtitle */}
        <div className="bg-white border-b border-slate-100 p-6 sm:p-7 pb-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EE5D50] mb-2">
            <span className="text-sm">❤️</span>
            <span>DARWIN 97 SEVEN SPEAK LIFE APPEAL</span>
          </div>
          <DialogTitle className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B]">
            Speak Life Comedy Fundraiser
          </DialogTitle>
          <DialogDescription className="text-sm font-medium text-slate-700 mt-1.5 leading-relaxed">
            Every ticket reaches someone falling through the gaps: prayer, care, and a message of
            life.
          </DialogDescription>
          <StepIndicator step={step} labels={STEP_LABELS} canGoTo={canGoTo} onGoTo={goToStep} />
        </div>

        {/* Body */}
        <div className="p-6 sm:p-7 overflow-y-auto space-y-6 bg-slate-50/40">
          {step === 1 && <ShowStep show={show} onPick={handleShowPick} />}
          {step === 2 && show && <TicketsStep show={show} qty={qty} setTierQty={setTierQty} />}
          {step === 3 && (
            <DetailsStep
              contact={contact}
              setContact={setContact}
              showErrors={showErrors}
              errors={errors}
            />
          )}
          {step === 4 && session && (
            <ReviewStep
              session={session}
              lines={lines}
              subtotal={subtotal}
              contact={contact}
              setContact={setContact}
              showErrors={showErrors}
              errors={errors}
            />
          )}
          {step === 5 && session && (
            <PaymentStep
              selectionKey={selectionKey}
              contact={contact}
              onPaid={() => {
                paidRef.current = true;
              }}
            />
          )}
        </div>

        {/* Footer nav */}
        {step < 5 && (
          <div className="border-t border-slate-100 p-4 sm:px-7 flex items-center justify-between bg-white">
            <button
              type="button"
              onClick={goBack}
              disabled={step === 1}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>
            <div className="flex items-center gap-4">
              {step === 2 && totalTickets > 0 && (
                <span className="text-xs font-bold text-slate-700 tabular-nums">
                  {formatAUD(subtotal)} · {totalTickets} {totalTickets === 1 ? "ticket" : "tickets"}
                </span>
              )}
              <button
                type="button"
                onClick={goNext}
                disabled={continueDisabled}
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-sm font-bold bg-[#EE5D50] text-white shadow-sm hover:bg-[#E34A3C] disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
              >
                {continueLabel}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
        {step === 5 && (
          <div className="border-t border-slate-100 p-4 sm:px-7 flex items-center justify-between bg-white">
            <button
              type="button"
              onClick={goBack}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition"
            >
              <ChevronLeft className="w-4 h-4" />
              Back to review
            </button>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <Lock className="w-3.5 h-3.5 text-[#EE5D50]" />
              Secure 256-bit checkout
            </span>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
