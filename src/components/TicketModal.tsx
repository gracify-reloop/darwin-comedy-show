import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { TICKETS } from "@/lib/event-data";
import { PaymentCheckoutBlock } from "@/integrations/payments";
import { Ticket, HeartHandshake, Sparkles, Check } from "lucide-react";

const SELECTION_KEY = "vibe.checkout.selection.v1";

interface TicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTicketId?: string | null;
}

function persistSelection(priceId: string) {
  try {
    localStorage.setItem(SELECTION_KEY, JSON.stringify({ items: [{ priceId, quantity: 1 }] }));
  } catch {
    /* ignore storage errors */
  }
}

export function TicketModal({ isOpen, onClose, initialTicketId }: TicketModalProps) {
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(initialTicketId ?? null);

  // Reflect the ticket the buyer clicked when (re)opening
  useEffect(() => {
    if (initialTicketId) setSelectedTicketId(initialTicketId);
  }, [initialTicketId]);

  // On open, restore any persisted selection (handles redirect payment returns
  // where no initialTicketId is passed but a selection exists in storage).
  useEffect(() => {
    if (!isOpen || selectedTicketId) return;
    try {
      const raw = localStorage.getItem(SELECTION_KEY);
      if (raw) {
        const priceId = JSON.parse(raw)?.items?.[0]?.priceId;
        if (priceId) {
          const ticket = TICKETS.find((t) => t.priceId === priceId);
          if (ticket) setSelectedTicketId(ticket.id);
        }
      }
    } catch {
      /* ignore */
    }
  }, [isOpen, selectedTicketId]);

  const selectedTicket = TICKETS.find((t) => t.id === selectedTicketId) ?? null;

  // Keep the persisted selection in sync so the checkout block reads it on mount
  useEffect(() => {
    if (selectedTicket) persistSelection(selectedTicket.priceId);
  }, [selectedTicket]);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl border-border bg-card text-foreground p-0 overflow-hidden sm:rounded-2xl max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-secondary/70 border-b border-border p-6">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/20 text-primary border border-primary/30 mb-2">
            <Ticket className="w-3 h-3" />
            <span>Event Registration</span>
          </div>
          <DialogTitle className="text-2xl font-bold tracking-tight text-foreground">
            Get Your Tickets
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground mt-1">
            Speak Life Comedy Fundraiser • Sat, Nov 21 @ Darwin Baptist Church
          </DialogDescription>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {/* Step 1: Pick ticket tier */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 block">
              Select Show & Ticket Tier
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {TICKETS.map((t) => {
                const isSelected = selectedTicketId === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setSelectedTicketId(t.id);
                      persistSelection(t.priceId);
                    }}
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
                      <span className="text-lg font-bold text-foreground">{t.formattedPrice}</span>
                      <span className="text-[11px] text-muted-foreground">/ person</span>
                    </div>
                    {isSelected && (
                      <div className="absolute bottom-3 right-3 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                        <Check className="w-3 h-3 text-primary-foreground" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Secure checkout — the block owns quantity, removal & payment */}
          {selectedTicket ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Checkout
                </label>
                <span className="text-xs text-muted-foreground">
                  {selectedTicket.name} · {selectedTicket.formattedPrice}
                </span>
              </div>
              <div className="rounded-xl border border-border/80 bg-secondary/20 p-4">
                <PaymentCheckoutBlock key={selectedTicket.priceId} />
              </div>
              <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <HeartHandshake className="w-4 h-4 text-primary" />
                <span>100% of proceeds fund Darwin's 97 Seven Speak Life Appeal.</span>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-border/60 p-8 text-center">
              <Sparkles className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">
                Pick a show and tier above to start checkout.
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
