import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { TICKETS, type TicketType } from "@/lib/event-data";
import { PaymentCheckoutBlock } from "@/integrations/payments";
import { Check, Ticket, X, ShieldCheck, HeartHandshake, Sparkles } from "lucide-react";

interface TicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTicketId?: string | null;
}

export function TicketModal({ isOpen, onClose, initialTicketId }: TicketModalProps) {
  const [selectedTicket, setSelectedTicket] = useState<TicketType>(
    () => TICKETS.find((t) => t.id === initialTicketId) ?? TICKETS[0]!,
  );
  const [quantity, setQuantity] = useState<number>(2);
  const [orderComplete, setOrderComplete] = useState<boolean>(false);
  const [buyerName, setBuyerName] = useState<string>("");
  const [buyerEmail, setBuyerEmail] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Sync if initialTicketId changes
  const activeTicket = TICKETS.find((t) => t.id === initialTicketId) || selectedTicket;

  const handleSelectTicket = (t: TicketType) => {
    setSelectedTicket(t);
  };

  const handleSimulateCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName || !buyerEmail) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setOrderComplete(true);
    }, 800);
  };

  const totalPrice = (activeTicket.price * quantity).toFixed(2);

  const resetModal = () => {
    setOrderComplete(false);
    setBuyerName("");
    setBuyerEmail("");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && resetModal()}>
      <DialogContent className="max-w-3xl border-border bg-card text-foreground p-0 overflow-hidden sm:rounded-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-secondary/70 border-b border-border p-6 flex items-start justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/20 text-primary border border-primary/30 mb-2">
              <Ticket className="w-3 h-3" />
              <span>Event Registration</span>
            </div>
            <DialogTitle className="text-2xl font-bold tracking-tight text-foreground">
              Select Your Tickets
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground mt-1">
              Speak Life Comedy Fundraiser • Sat, Nov 21 @ Darwin Baptist Church
            </DialogDescription>
          </div>
        </div>

        {orderComplete ? (
          <div className="p-8 text-center space-y-5 overflow-y-auto">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30">
              <Check className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-foreground">You're All Set!</h3>
              <p className="text-muted-foreground text-sm mt-1 max-w-md mx-auto">
                Thank you, <strong className="text-foreground">{buyerName}</strong>! A confirmation
                email has been sent to <strong className="text-foreground">{buyerEmail}</strong>.
              </p>
            </div>

            <div className="bg-secondary/40 border border-border rounded-xl p-5 text-left max-w-md mx-auto space-y-3">
              <div className="flex justify-between items-center text-sm border-b border-border/60 pb-2">
                <span className="text-muted-foreground">Ticket Type</span>
                <span className="font-semibold text-foreground">{activeTicket.name}</span>
              </div>
              <div className="flex justify-between items-center text-sm border-b border-border/60 pb-2">
                <span className="text-muted-foreground">Session</span>
                <span className="font-semibold text-foreground">{activeTicket.sessionTime}</span>
              </div>
              <div className="flex justify-between items-center text-sm border-b border-border/60 pb-2">
                <span className="text-muted-foreground">Quantity</span>
                <span className="font-semibold text-foreground">{quantity} tickets</span>
              </div>
              <div className="flex justify-between items-center text-base pt-1">
                <span className="font-medium text-foreground">Total Paid</span>
                <span className="font-bold text-primary">A${totalPrice}</span>
              </div>
            </div>

            <div className="text-xs text-muted-foreground max-w-md mx-auto flex items-center justify-center gap-1.5">
              <HeartHandshake className="w-4 h-4 text-primary" />
              <span>100% of proceeds fund Darwin's 97 Seven Speak Life Appeal.</span>
            </div>

            <Button onClick={resetModal} className="w-full max-w-md mx-auto">
              Done
            </Button>
          </div>
        ) : (
          <div className="p-6 overflow-y-auto space-y-6">
            {/* Step 1: Pick Ticket Type */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 block">
                1. Select Show & Ticket Tier
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {TICKETS.map((t) => {
                  const isSelected = activeTicket.id === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => handleSelectTicket(t)}
                      className={`relative text-left p-4 rounded-xl border transition-all ${
                        isSelected
                          ? "border-primary bg-primary/10 ring-1 ring-primary"
                          : "border-border bg-secondary/30 hover:border-border/80 hover:bg-secondary/50"
                      }`}
                    >
                      {t.badge && (
                        <span className="absolute top-3 right-3 text-[11px] font-medium px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30">
                          {t.badge}
                        </span>
                      )}
                      <div className="font-semibold text-foreground text-sm pr-12">{t.name}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{t.sessionTime}</div>
                      <div className="mt-2 flex items-baseline gap-1">
                        <span className="text-lg font-bold text-foreground">
                          {t.formattedPrice}
                        </span>
                        <span className="text-[11px] text-muted-foreground">/ person</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Quantity Selector */}
            <div className="bg-secondary/30 border border-border rounded-xl p-4 flex items-center justify-between">
              <div>
                <div className="font-medium text-sm text-foreground">Number of Tickets</div>
                <div className="text-xs text-muted-foreground">General admission or VIP access</div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded-lg border border-border bg-card flex items-center justify-center font-bold text-foreground hover:bg-accent transition"
                >
                  -
                </button>
                <span className="font-semibold text-foreground min-w-[1.5rem] text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  className="w-8 h-8 rounded-lg border border-border bg-card flex items-center justify-center font-bold text-foreground hover:bg-accent transition"
                >
                  +
                </button>
              </div>
            </div>

            {/* Step 3: Checkout block or Instant Lead form */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  2. Attendee Registration
                </label>
                <span className="text-xs text-muted-foreground">Secure & Instant</span>
              </div>

              {/* Integrated Cloud Payments Block (standalone 'all' mode) */}
              <div className="rounded-xl border border-border/80 bg-secondary/20 p-4">
                <div className="mb-4">
                  <div className="text-xs text-muted-foreground mb-1">
                    Payments Integration Ready:
                  </div>
                  <PaymentCheckoutBlock checkoutMode="all" />
                </div>

                <div className="relative my-4">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-border" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">
                      Or Register Your Seats Below
                    </span>
                  </div>
                </div>

                {/* Direct quick registration */}
                <form onSubmit={handleSimulateCheckout} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium text-foreground block mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={buyerName}
                        onChange={(e) => setBuyerName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full px-3 py-2 rounded-lg bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-foreground block mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={buyerEmail}
                        onChange={(e) => setBuyerEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full px-3 py-2 rounded-lg bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between border-t border-border mt-3">
                    <div>
                      <div className="text-xs text-muted-foreground">Order Total</div>
                      <div className="text-xl font-bold text-primary">A${totalPrice}</div>
                    </div>

                    <Button type="submit" disabled={isSubmitting} className="px-6 py-2">
                      {isSubmitting ? (
                        "Processing..."
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 mr-1.5" />
                          Reserve {quantity} {quantity === 1 ? "Ticket" : "Tickets"}
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </div>

              <div className="mt-3 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>100% Tax-Deductible Appeal Donation Included • Clean Comedy Guarantee</span>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
