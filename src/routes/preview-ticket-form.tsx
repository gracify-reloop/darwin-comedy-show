import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Ticket, ChevronRight, ChevronLeft, Lock, Heart } from "lucide-react";
import { TICKETS, SCHEDULE_SESSIONS } from "@/lib/event-data";
import {
  SELECTION_KEY,
  EMPTY_CONTACT,
  tierTicket,
  tierOf,
  formatAUD,
  type ShowId,
  type Tier,
  type Step,
  type Contact,
  type OrderLine,
} from "@/lib/checkout";
import { StepIndicator } from "@/components/ticket-modal/StepIndicator";
import { ShowStep } from "@/components/ticket-modal/ShowStep";
import { TicketsStep } from "@/components/ticket-modal/TicketsStep";
import { DetailsStep } from "@/components/ticket-modal/DetailsStep";
import { ReviewStep } from "@/components/ticket-modal/ReviewStep";
import { PaymentStep } from "@/components/ticket-modal/PaymentStep";

export const Route = createFileRoute("/preview-ticket-form")({
  head: () => ({
    meta: [
      { title: "Preview · Ticket Form Steps | Darwin's 97 Seven" },
      {
        name: "description",
        content:
          "Internal preview of every step of the Speak Life Comedy Fundraiser ticket form. Not indexed.",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: PreviewTicketForm,
});

const STEP_LABELS = ["Show", "Tickets", "Details", "Review", "Pay"];

/** Demo contact so the Details/Review steps render populated. */
const DEMO_CONTACT: Contact = {
  ...EMPTY_CONTACT,
  name: "Jane Doe",
  email: "jane@example.com",
  phone: "0412 345 678",
  line1: "123 Smith Street",
  city: "Ludmilla",
  state: "NT",
  postcode: "0820",
  country: "Australia",
};

function PreviewTicketForm() {
  const [show, setShow] = useState<ShowId | null>("early");
  const [qty, setQty] = useState<{ standard: number; vip: number }>({
    standard: 2,
    vip: 1,
  });
  const [contact, setContact] = useState<Contact>(DEMO_CONTACT);
  const [showErrors] = useState(false);
  const [errors] = useState<Partial<Record<keyof Contact, string>>>({});

  const stdTicket = show ? tierTicket(show, "standard") : null;
  const vipTicket = show ? tierTicket(show, "vip") : null;

  const lines: OrderLine[] = [];
  if (show && qty.standard > 0 && stdTicket)
    lines.push({ name: stdTicket.name, price: stdTicket.price, qty: qty.standard });
  if (show && qty.vip > 0 && vipTicket)
    lines.push({ name: vipTicket.name, price: vipTicket.price, qty: qty.vip });
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const totalTickets = qty.standard + qty.vip;
  const session = show ? (SCHEDULE_SESSIONS.find((s) => s.id === show) ?? null) : null;
  const selectionKey = JSON.stringify(lines);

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

  // Persist the demo selection so the Pay step's sealed checkout block
  // reads it, exactly like the live TicketModal does.
  useEffect(() => {
    if (show && (qty.standard > 0 || qty.vip > 0)) persistSelection();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show, qty.standard, qty.vip]);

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

  const canGoTo = () => true;
  const goToStep = () => {};

  const modalShell =
    "max-w-2xl mx-auto border-slate-200 bg-white text-slate-800 overflow-hidden sm:rounded-3xl flex flex-col shadow-2xl";

  const renderHeader = (step: Step) => (
    <div className="bg-white border-b border-slate-100 p-6 sm:p-7 pb-5">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EE5D50] mb-2">
        <span className="text-sm">❤️</span>
        <span>DARWIN 97 SEVEN SPEAK LIFE APPEAL</span>
      </div>
      <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B]">
        Speak Life Comedy Fundraiser
      </h2>
      <p className="text-sm font-medium text-slate-700 mt-1.5 leading-relaxed">
        Every ticket reaches someone falling through the gaps: prayer, care, and a message of life.
      </p>
      <StepIndicator step={step} labels={STEP_LABELS} canGoTo={canGoTo} onGoTo={goToStep} />
    </div>
  );

  const renderFooter = (step: Step) => {
    const continueLabel =
      step === 3 ? "Review order" : step === 4 ? "Continue to payment" : "Continue";
    const continueDisabled = (step === 1 && !show) || (step === 2 && totalTickets === 0);
    if (step === 5) {
      return (
        <div className="border-t border-slate-100 p-4 sm:px-7 flex items-center justify-between bg-white">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition cursor-not-allowed"
            disabled
          >
            <ChevronLeft className="w-4 h-4" />
            Back to review
          </button>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
            <Lock className="w-3.5 h-3.5 text-[#EE5D50]" />
            Secure 256-bit checkout
          </span>
        </div>
      );
    }
    return (
      <div className="border-t border-slate-100 p-4 sm:px-7 flex items-center justify-between bg-white">
        <button
          type="button"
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
            disabled={continueDisabled}
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-sm font-bold bg-[#EE5D50] text-white shadow-sm hover:bg-[#E34A3C] disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
          >
            {continueLabel}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  };

  const stepCard = (step: Step, label: string, body: React.ReactNode, note?: string) => (
    <section key={step} className="space-y-3">
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#1E293B] text-white text-xs font-black">
          {step}
        </span>
        <h3 className="text-lg font-black text-[#1E293B] tracking-tight">{label}</h3>
        {note && (
          <span className="text-xs font-semibold text-slate-500 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full">
            {note}
          </span>
        )}
      </div>
      <div className={modalShell}>
        {renderHeader(step)}
        <div className="p-6 sm:p-7 overflow-y-auto space-y-6 bg-slate-50/40">{body}</div>
        {renderFooter(step)}
      </div>
    </section>
  );

  return (
    <div className="min-h-screen bg-[#FCF9F6] text-[#1E293B] antialiased">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
        {/* Preview intro */}
        <header className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EE5D50]">
            <Ticket className="w-4 h-4" />
            <span>Internal Preview · Not Indexed</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-[#1E293B]">
            Ticket Form — All Steps
          </h1>
          <p className="text-sm font-medium text-slate-600 leading-relaxed max-w-xl">
            A live, exact replica of every step of the Speak Life Comedy Fundraiser ticket form.
            These are the real step components — any future change to the form updates here
            automatically. The Show, Tickets and Details fields below are interactive; the Pay step
            mounts the live checkout block reading the demo selection.
          </p>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-white border border-slate-200 px-3 py-1.5 rounded-full">
            <Heart className="w-3.5 h-3.5 text-[#EE5D50] fill-[#EE5D50]" />
            Reuses ShowStep · TicketsStep · DetailsStep · ReviewStep · PaymentStep
          </div>
        </header>

        {stepCard(
          1,
          "Show",
          <ShowStep show={show} onPick={handleShowPick} />,
          show ? `selected: ${session?.title}` : "none selected",
        )}

        {stepCard(
          2,
          "Tickets",
          show ? (
            <TicketsStep show={show} qty={qty} setTierQty={setTierQty} />
          ) : (
            <p className="text-sm text-slate-500">
              Select a show on Step 1 to populate ticket options.
            </p>
          ),
          totalTickets > 0 ? `${totalTickets} selected` : undefined,
        )}

        {stepCard(
          3,
          "Details",
          <DetailsStep
            contact={contact}
            setContact={setContact}
            showErrors={showErrors}
            errors={errors}
          />,
        )}

        {stepCard(
          4,
          "Review",
          session ? (
            <ReviewStep
              session={session}
              lines={lines}
              subtotal={subtotal}
              contact={contact}
              setContact={setContact}
              showErrors={showErrors}
              errors={errors}
            />
          ) : (
            <p className="text-sm text-slate-500">Select a show to populate the review.</p>
          ),
        )}

        {stepCard(
          5,
          "Pay",
          session ? (
            <PaymentStep selectionKey={selectionKey} contact={contact} />
          ) : (
            <p className="text-sm text-slate-500">Select a show to populate payment.</p>
          ),
          "live checkout block",
        )}

        <footer className="pt-4 text-center text-xs font-medium text-slate-500">
          This page is a noindex internal preview and is excluded from the sitemap.
        </footer>
      </div>
    </div>
  );
}
