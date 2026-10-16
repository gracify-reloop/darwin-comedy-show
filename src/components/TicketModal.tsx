import { useEffect, useRef, useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { TICKETS, SCHEDULE_SESSIONS } from "@/lib/event-data";
import { PaymentCheckoutBlock, isCheckoutReturn } from "@/integrations/payments";
import {
  Ticket,
  Check,
  ChevronRight,
  ChevronLeft,
  Plus,
  Minus,
  ShieldCheck,
  HeartHandshake,
  Clock,
  MapPin,
} from "lucide-react";

const SELECTION_KEY = "vibe.checkout.selection.v1";
const CONTACT_KEY = "vibe.checkout.contact.v1";

type ShowId = "early" | "late";
type Tier = "standard" | "vip";
type Step = 1 | 2 | 3 | 4;

interface TicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTicketId?: string | null;
}

const aud = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" });
const formatAUD = (n: number) => aud.format(n);

function tierTicket(session: ShowId, tier: Tier) {
  const prefix = tier === "standard" ? "std" : "vip";
  return TICKETS.find((t) => t.session === session && t.id.startsWith(prefix))!;
}

const tierOf = (ticketId: string): Tier => (ticketId.startsWith("vip") ? "vip" : "standard");

interface Contact {
  name: string;
  email: string;
  phone: string;
  line1: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
}

const EMPTY_CONTACT: Contact = {
  name: "",
  email: "",
  phone: "",
  line1: "",
  city: "",
  state: "",
  postcode: "",
  country: "Australia",
};

function validateContact(c: Contact): Partial<Record<keyof Contact, string>> {
  const e: Partial<Record<keyof Contact, string>> = {};
  if (!c.name.trim()) e.name = "Please enter your full name";
  if (!c.email.trim()) e.email = "Please enter your email";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email.trim()))
    e.email = "Enter a valid email address";
  if (!c.line1.trim()) e.line1 = "Required";
  if (!c.city.trim()) e.city = "Required";
  if (!c.state.trim()) e.state = "Required";
  if (!c.postcode.trim()) e.postcode = "Required";
  if (!c.country.trim()) e.country = "Required";
  return e;
}

export function TicketModal({ isOpen, onClose, initialTicketId }: TicketModalProps) {
  const [step, setStep] = useState<Step>(1);
  const [show, setShow] = useState<ShowId | null>(null);
  const [qty, setQty] = useState<{ standard: number; vip: number }>({
    standard: 0,
    vip: 0,
  });
  const [contact, setContact] = useState<Contact>(EMPTY_CONTACT);
  const [errors, setErrors] = useState<Partial<Record<keyof Contact, string>>>({});
  const [showErrors, setShowErrors] = useState(false);
  const initializedRef = useRef(false);

  const stdTicket = show ? tierTicket(show, "standard") : null;
  const vipTicket = show ? tierTicket(show, "vip") : null;

  const lines: { name: string; price: number; qty: number }[] = [];
  if (show && qty.standard > 0 && stdTicket)
    lines.push({ name: stdTicket.name, price: stdTicket.price, qty: qty.standard });
  if (show && qty.vip > 0 && vipTicket)
    lines.push({ name: vipTicket.name, price: vipTicket.price, qty: qty.vip });
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const totalTickets = qty.standard + qty.vip;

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

  // Initialize the wizard when the modal opens.
  useEffect(() => {
    if (!isOpen) {
      initializedRef.current = false;
      return;
    }
    if (initializedRef.current) return;
    initializedRef.current = true;

    if (isCheckoutReturn()) {
      // Returning from a redirect payment — restore selection + jump to payment.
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
      setStep(4);
    } else if (initialTicketId) {
      const t = TICKETS.find((x) => x.id === initialTicketId);
      if (t) {
        setShow(t.session);
        setQty({ standard: 0, vip: 0 });
        setQty((q) => ({ ...q, [tierOf(t.id)]: 1 }));
        setStep(2);
      } else {
        setStep(1);
      }
    } else {
      setStep(1);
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
      if (show) setStep(2);
      return;
    }
    if (step === 2) {
      if (totalTickets === 0) return;
      persistSelection();
      setStep(3);
      return;
    }
    if (step === 3) {
      const e = validateContact(contact);
      setErrors(e);
      setShowErrors(true);
      if (Object.keys(e).length > 0) return;
      persistSelection();
      setStep(4);
      return;
    }
  };

  const goBack = () => setStep((s) => (s > 1 ? ((s - 1) as Step) : s));

  const selectionKey = JSON.stringify(lines);
  const session = show ? SCHEDULE_SESSIONS.find((s) => s.id === show) : null;
  const stepLabels = ["Show", "Tickets", "Details", "Review & pay"];

  const inputClass =
    "w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 transition focus:outline-none focus:ring-2 focus:ring-primary";
  const fieldError = (name: keyof Contact) =>
    showErrors && errors[name] ? "border-destructive" : "border-border";

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl border-border bg-card text-foreground p-0 overflow-hidden sm:rounded-2xl max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-secondary/70 border-b border-border p-5 sm:p-6">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/20 text-primary border border-primary/30 mb-2">
            <Ticket className="w-3 h-3" />
            <span>Event registration</span>
          </div>
          <DialogTitle className="text-2xl font-bold tracking-tight text-foreground">
            Get your tickets
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground mt-1">
            Speak Life Comedy Fundraiser · Sat, Nov 21 · Darwin Baptist Church
          </DialogDescription>

          {/* Step indicator */}
          <div className="mt-4 flex items-center gap-1.5">
            {stepLabels.map((label, i) => {
              const n = (i + 1) as Step;
              const active = n === step;
              const done = n < step;
              return (
                <div key={label} className="flex items-center gap-1.5 min-w-0">
                  <div
                    className={`flex items-center justify-center w-6 h-6 rounded-full text-[11px] font-bold shrink-0 transition ${
                      active
                        ? "bg-primary text-primary-foreground"
                        : done
                          ? "bg-primary/20 text-primary border border-primary/40"
                          : "bg-secondary border border-border text-muted-foreground"
                    }`}
                  >
                    {done ? <Check className="w-3 h-3" /> : n}
                  </div>
                  <span
                    className={`text-xs hidden sm:inline ${active ? "text-foreground font-medium" : "text-muted-foreground"}`}
                  >
                    {label}
                  </span>
                  {i < stepLabels.length - 1 && (
                    <span className="text-muted-foreground/40 mx-0.5">·</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {/* STEP 1 — Select show */}
          {step === 1 && (
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Choose a show
              </p>
              {SCHEDULE_SESSIONS.map((s) => {
                const selected = show === (s.id as ShowId);
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleShowPick(s.id as ShowId)}
                    className={`w-full text-left p-4 rounded-xl border transition ${
                      selected
                        ? "border-primary bg-primary/10 ring-1 ring-primary"
                        : "border-border bg-secondary/30 hover:bg-secondary/50"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-primary shrink-0" />
                          <h4 className="font-semibold text-foreground">{s.title}</h4>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1.5">
                          {s.time} · {s.doors}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">{s.description}</p>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center transition ${
                          selected ? "border-primary bg-primary" : "border-muted-foreground/40"
                        }`}
                      >
                        {selected && <Check className="w-3 h-3 text-primary-foreground" />}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* STEP 2 — Select tickets */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Select tickets
                </p>
                {session && (
                  <span className="text-xs text-muted-foreground">
                    {session.title} · {session.time}
                  </span>
                )}
              </div>

              {[
                { ticket: stdTicket, tier: "standard" as Tier },
                { ticket: vipTicket, tier: "vip" as Tier },
              ]
                .filter(
                  (x): x is { ticket: NonNullable<typeof stdTicket>; tier: Tier } => !!x.ticket,
                )
                .map(({ ticket: t, tier }) => {
                  const count = qty[tier];
                  const selectedTier = count > 0;
                  return (
                    <div
                      key={t.id}
                      className={`rounded-xl border p-4 transition ${
                        selectedTier
                          ? "border-primary/60 bg-primary/5"
                          : "border-border bg-secondary/30"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold text-foreground text-sm">{t.name}</h4>
                            {t.badge && (
                              <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30">
                                {t.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5">{t.sessionTime}</p>
                          <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                            {t.description}
                          </p>
                          <ul className="mt-2.5 space-y-1">
                            {t.features.map((f) => (
                              <li
                                key={f}
                                className="flex items-start gap-1.5 text-xs text-muted-foreground"
                              >
                                <Check className="w-3 h-3 text-primary mt-0.5 shrink-0" />
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-lg font-bold text-foreground">
                            {formatAUD(t.price)}
                          </div>
                          <div className="text-[11px] text-muted-foreground">per ticket</div>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-3">
                        <span className="text-xs font-medium text-muted-foreground">Quantity</span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setTierQty(tier, count - 1)}
                            disabled={count === 0}
                            className="w-8 h-8 rounded-lg border border-border bg-background flex items-center justify-center text-foreground hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed transition"
                            aria-label={`Decrease ${t.name}`}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center font-semibold text-foreground tabular-nums">
                            {count}
                          </span>
                          <button
                            type="button"
                            onClick={() => setTierQty(tier, count + 1)}
                            disabled={count >= 99}
                            className="w-8 h-8 rounded-lg border border-border bg-background flex items-center justify-center text-foreground hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed transition"
                            aria-label={`Increase ${t.name}`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          )}

          {/* STEP 3 — Contact & billing details */}
          {step === 3 && (
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Contact &amp; billing details
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-foreground block mb-1.5">
                    Full name <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    value={contact.name}
                    onChange={(e) => setContact((c) => ({ ...c, name: e.target.value }))}
                    placeholder="Jane Doe"
                    className={`${inputClass} ${fieldError("name")}`}
                  />
                  {showErrors && errors.name && (
                    <p className="text-xs text-destructive mt-1">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label className="text-xs font-medium text-foreground block mb-1.5">
                    Email <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="email"
                    value={contact.email}
                    onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))}
                    placeholder="jane@example.com"
                    className={`${inputClass} ${fieldError("email")}`}
                  />
                  {showErrors && errors.email && (
                    <p className="text-xs text-destructive mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-foreground block mb-1.5">
                  Phone <span className="text-muted-foreground/60">(optional)</span>
                </label>
                <input
                  type="tel"
                  value={contact.phone}
                  onChange={(e) => setContact((c) => ({ ...c, phone: e.target.value }))}
                  placeholder="0412 345 678"
                  className={inputClass}
                />
              </div>

              <div className="pt-2 border-t border-border/60">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  Billing address
                </p>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-medium text-foreground block mb-1.5">
                      Address line 1 <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      value={contact.line1}
                      onChange={(e) => setContact((c) => ({ ...c, line1: e.target.value }))}
                      placeholder="123 Smith Street"
                      className={`${inputClass} ${fieldError("line1")}`}
                    />
                    {showErrors && errors.line1 && (
                      <p className="text-xs text-destructive mt-1">{errors.line1}</p>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium text-foreground block mb-1.5">
                        Suburb / City <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="text"
                        value={contact.city}
                        onChange={(e) => setContact((c) => ({ ...c, city: e.target.value }))}
                        placeholder="Ludmilla"
                        className={`${inputClass} ${fieldError("city")}`}
                      />
                      {showErrors && errors.city && (
                        <p className="text-xs text-destructive mt-1">{errors.city}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-xs font-medium text-foreground block mb-1.5">
                        State <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="text"
                        value={contact.state}
                        onChange={(e) => setContact((c) => ({ ...c, state: e.target.value }))}
                        placeholder="NT"
                        className={`${inputClass} ${fieldError("state")}`}
                      />
                      {showErrors && errors.state && (
                        <p className="text-xs text-destructive mt-1">{errors.state}</p>
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium text-foreground block mb-1.5">
                        Post code <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="text"
                        value={contact.postcode}
                        onChange={(e) => setContact((c) => ({ ...c, postcode: e.target.value }))}
                        placeholder="0820"
                        className={`${inputClass} ${fieldError("postcode")}`}
                      />
                      {showErrors && errors.postcode && (
                        <p className="text-xs text-destructive mt-1">{errors.postcode}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-xs font-medium text-foreground block mb-1.5">
                        Country <span className="text-destructive">*</span>
                      </label>
                      <select
                        value={contact.country}
                        onChange={(e) => setContact((c) => ({ ...c, country: e.target.value }))}
                        className={`${inputClass} ${fieldError("country")}`}
                      >
                        <option value="Australia">Australia</option>
                        <option value="New Zealand">New Zealand</option>
                        <option value="United States">United States</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4 — Order summary + payment */}
          {step === 4 && session && (
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Order summary
              </p>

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
                  <span className="text-lg font-bold text-primary tabular-nums">
                    {formatAUD(subtotal)}
                  </span>
                </div>
              </div>

              {/* Attendee confirmation */}
              <div className="rounded-xl border border-border/70 bg-background/60 p-4 space-y-1.5 text-xs">
                <div className="flex items-start gap-2 text-muted-foreground">
                  <MapPin className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                  <div className="text-foreground/90">
                    <div className="font-medium">{contact.name || "—"}</div>
                    <div>{contact.email || "—"}</div>
                    {contact.phone && <div>{contact.phone}</div>}
                    {contact.line1 && (
                      <div className="text-muted-foreground">
                        {contact.line1}, {contact.city}, {contact.state} {contact.postcode},{" "}
                        {contact.country}
                      </div>
                    )}
                  </div>
                </div>
              </div>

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
          )}
        </div>

        {/* Footer nav */}
        {step < 4 && (
          <div className="border-t border-border p-4 sm:px-6 flex items-center justify-between bg-secondary/30">
            <button
              type="button"
              onClick={goBack}
              disabled={step === 1}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/60 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>
            <div className="flex items-center gap-3">
              {step === 2 && totalTickets > 0 && (
                <span className="text-xs text-muted-foreground tabular-nums">
                  {formatAUD(subtotal)} · {totalTickets} {totalTickets === 1 ? "ticket" : "tickets"}
                </span>
              )}
              <button
                type="button"
                onClick={goNext}
                disabled={(step === 1 && !show) || (step === 2 && totalTickets === 0)}
                className="inline-flex items-center gap-1 px-5 py-2.5 rounded-lg text-sm font-bold bg-primary text-primary-foreground shadow hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                {step === 3 ? "Review & pay" : "Continue"}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
