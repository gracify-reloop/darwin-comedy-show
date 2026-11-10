// LeadConnector affiliate manager integration.
// The init script (am.js) is injected on the client; lead capture fires from
// the ticket wizard's contact step (see src/components/TicketModal.tsx) and
// again on a successful payment using the buyer's Stripe email (see
// src/components/ticket-modal/PaymentStep.tsx) so the server-side Stripe
// webhook can attribute the sale to the tracked lead by email.
//
// am.js loads asynchronously, so a lead fired before it is ready is queued and
// flushed once init() has run. This fixes the race where an early submit was
// silently dropped and no opt-in conversion / activity was recorded.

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

type PendingLead = {
  firstName: string;
  lastName: string;
  email: string;
  uid?: string;
};

let booted = false;
let inited = false;
let ready = false;
const queue: PendingLead[] = [];

const flush = () => {
  if (!ready) return;
  const am = window.affiliateManager;
  if (!am || typeof am.trackLead !== "function") return;
  while (queue.length) {
    const lead = queue.shift()!;
    // eslint-disable-next-line no-console
    console.log("[Speak Life Tracking] 🔵 SEND (affiliate-trackLead)", {
      endpoint: "window.affiliateManager.trackLead",
      timestamp: new Date().toISOString(),
      payload: { firstName: lead.firstName, lastName: lead.lastName, email: lead.email },
    });
    try {
      am.trackLead({ ...lead }, () => {
        // eslint-disable-next-line no-console
        console.log("[Speak Life Tracking] 🟢 OK (affiliate-trackLead)", {
          endpoint: "window.affiliateManager.trackLead",
          timestamp: new Date().toISOString(),
          email: lead.email,
        });
      });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("[Speak Life Tracking] 🔴 ERROR (affiliate-trackLead)", {
        endpoint: "window.affiliateManager.trackLead",
        error: err instanceof Error ? err.message : String(err),
        timestamp: new Date().toISOString(),
      });
      /* tracking failures must never block checkout */
    }
  }
};

// Run init() exactly once the SDK is on the page, then flip `ready` and flush.
const ensureReady = () => {
  if (ready) return;
  const am = window.affiliateManager;
  if (!am) return;
  if (!inited) {
    try {
      am.init(AM_ID, AM_BACKEND, AM_DOMAIN);
    } catch {
      /* affiliate init is best-effort */
    }
    inited = true;
  }
  if (typeof am.trackLead === "function") {
    ready = true;
    flush();
  }
};

// Poll briefly in case onload never fires (script cached, blocked, slow CDN).
const waitForReady = () => {
  if (ready) return;
  let tries = 0;
  const tick = () => {
    ensureReady();
    if (ready) return;
    if (++tries < 80) setTimeout(tick, 250); // up to ~20s
  };
  tick();
};

/**
 * Inject the affiliate manager loader into the document head. Safe to call
 * repeatedly — it de-dupes by element id. Runs only in the browser.
 */
export function initAffiliate(): void {
  if (typeof document === "undefined") return;
  if (booted) {
    waitForReady();
    return;
  }
  booted = true;

  if (document.getElementById("am-affiliate-script")) {
    waitForReady();
    return;
  }

  const s = document.createElement("script");
  s.type = "text/javascript";
  s.async = true;
  s.src = AM_SRC;
  s.id = "am-affiliate-script";
  s.onload = () => {
    ensureReady();
    waitForReady();
  };

  const firstScript = document.getElementsByTagName("script")[0];
  firstScript?.parentNode?.insertBefore(s, firstScript);

  waitForReady();
}

/**
 * Report a lead to the affiliate manager. If am.js is still loading, the lead
 * is queued and flushed once init() has run, instead of being dropped.
 * Silently no-ops on the server.
 */
export function trackLead(contact: { name: string; email: string }): void {
  if (typeof window === "undefined") return;
  const email = contact.email.trim();
  if (!email) return; // email is the match key for the server-side webhook

  const parts = contact.name.trim().split(/\s+/);
  const firstName = parts[0] ?? "";
  const lastName = parts.slice(1).join(" ");

  queue.push({ firstName, lastName, email });
  if (ready) flush();
  else waitForReady();
}
