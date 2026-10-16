// LeadConnector affiliate manager integration.
// The init script (am.js) is injected on the client; lead capture fires from
// the ticket wizard's contact step (see src/components/TicketModal.tsx).
// Sales are tracked server-side via the Stripe webhook; trackLead reports the
// lead when a guest submits their contact details.

const AM_ID = "R3WWfPdPV5R9V55l4OmR";
const AM_BACKEND = "https://backend.leadconnectorhq.com";
const AM_DOMAIN = ".events.darwins977.com";
const AM_SRC = "https://l.darwins97seven.com/js/am.js";

interface AffiliateManager {
  init: (id: string, backend: string, domain: string) => void;
  trackLead: (
    data: { firstName: string; lastName: string; email: string; uid?: string },
    cb?: () => void,
  ) => void;
}

declare global {
  interface Window {
    affiliateManager?: AffiliateManager;
  }
}

/**
 * Inject the affiliate manager loader into the document head. Safe to call
 * repeatedly — it de-dupes by element id. Runs only in the browser.
 */
export function initAffiliate(): void {
  if (typeof document === "undefined") return;
  if (document.getElementById("am-affiliate-script")) return;

  const s = document.createElement("script");
  s.type = "text/javascript";
  s.async = true;
  s.src = AM_SRC;
  s.id = "am-affiliate-script";
  s.onload = () => {
    try {
      window.affiliateManager?.init(AM_ID, AM_BACKEND, AM_DOMAIN);
    } catch {
      /* affiliate init is best-effort */
    }
  };

  const firstScript = document.getElementsByTagName("script")[0];
  firstScript?.parentNode?.insertBefore(s, firstScript);
}

/**
 * Report a lead to the affiliate manager once contact details are captured.
 * Uses the buyer's email as the identifier (the Stripe customer id is not yet
 * known at lead-capture time). Silently no-ops before am.js has loaded.
 */
export function trackLead(contact: { name: string; email: string }): void {
  if (typeof window === "undefined") return;
  const am = window.affiliateManager;
  if (!am || typeof am.trackLead !== "function") return;

  const parts = contact.name.trim().split(/\s+/);
  const firstName = parts[0] ?? "";
  const lastName = parts.slice(1).join(" ");

  try {
    am.trackLead(
      { firstName, lastName, email: contact.email.trim() },
      () => {
        /* lead captured */
      },
    );
  } catch {
    /* tracking failures must never block checkout */
  }
}