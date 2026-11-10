// CRM external form tracking for the ticket registration form.
// Fired from the ticket wizard's contact step (see src/components/TicketModal.tsx)
// once contact details validate. Sales themselves are tracked server-side via the
// Stripe webhook; this reports the lead/contact to the CRM. UTM/click-id
// attribution captured on first visit is folded into the payload so the
// resulting Opportunity carries the campaign/source fields.
import { getUtm, type UtmParams } from "@/lib/utm";

// trackingPayload.formData/formLabels are only for standard CRM field keys.
// Non-standard/custom fields must go through customFields/fileFields/imageDataFields
// using the id returned by register_custom_field. Labels stay human-readable.
type StandardTrackingFieldKey = string;
type RegisteredCustomFieldId = string;
type TrackingCustomField = { value?: unknown; label: string };
type TrackingFileField = { file?: File; label: string };
type TrackingImageDataField = { dataUrl?: string; label: string };

const TRACKING_ID = "tk_7f2198044dd84c679b6d0736fd172ae3";
const LOCATION_ID = "R3WWfPdPV5R9V55l4OmR";
const PROJECT_ID = "1792120337530491806";

// Workflow webhook for abandoned-cart follow-up. Fired alongside the
// external-tracking submission when the cart status is "Abandoned" so the
// CRM workflow can trigger the follow-up sequence.
const ABANDONED_CART_WEBHOOK =
  "https://services.leadconnectorhq.com/hooks/R3WWfPdPV5R9V55l4OmR/webhook-trigger/3fc7316c-2e55-4538-9555-53f36b930da7";

const postTrackingEvent = (
  trackingPayload: Record<string, unknown> & {
    formData: Record<StandardTrackingFieldKey, unknown>;
    formLabels: Record<StandardTrackingFieldKey, string>;
  },
  options: {
    customFields?: Record<RegisteredCustomFieldId, TrackingCustomField>;
    fileFields?: Record<RegisteredCustomFieldId, TrackingFileField>;
    imageDataFields?: Record<RegisteredCustomFieldId, TrackingImageDataField>;
  } = {},
) => {
  const { customFields = {}, fileFields = {}, imageDataFields = {} } = options;
  const eventPayload = {
    ...trackingPayload,
    formData: { ...trackingPayload.formData },
    formLabels: { ...trackingPayload.formLabels },
  };
  const body = new FormData();

  for (const [key, field] of Object.entries(customFields)) {
    if (field.value === undefined) continue;
    eventPayload.formData[key] = field.value;
    eventPayload.formLabels[key] = field.label;
  }

  for (const [key, field] of Object.entries(imageDataFields)) {
    const dataUrl = field.dataUrl;
    if (!dataUrl) continue;
    if (!dataUrl.startsWith("data:image/")) {
      throw new Error("Image data field must be a data:image/* base64 string");
    }
    eventPayload.formData[key] = dataUrl;
    eventPayload.formLabels[key] = field.label;
  }

  for (const [key, field] of Object.entries(fileFields)) {
    const file = field.file;
    if (!file) continue;
    if (file.size > 50 * 1024 * 1024) {
      throw new Error("File must be 50 MB or smaller");
    }
    eventPayload.formData[key] = {
      filename: file.name,
      size: file.size,
      type: file.type || "application/octet-stream",
    };
    eventPayload.formLabels[key] = field.label;
    body.append(key, file, file.name);
  }

  for (const key of Object.keys(eventPayload.formData)) {
    eventPayload.formLabels[key] ||= key;
  }

  body.append("event", JSON.stringify(eventPayload));

  const endpoint = "https://backend.leadconnectorhq.com/external-tracking/events";
  const utmKeys = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "fbclid",
    "gclid",
  ];
  logApiSend("external-tracking", endpoint, {
    formId: trackingPayload["formId"],
    contactEmail: eventPayload.formData["email"],
    cartStatus: eventPayload.formData[CART_FIELD.status] ?? "(none)",
    customFields: Object.fromEntries(Object.entries(customFields).map(([k, v]) => [k, v.value])),
    utm: Object.fromEntries(
      utmKeys
        .map((k) => [k, eventPayload.formData[k]])
        .filter(([, v]) => typeof v === "string" && (v as string).length > 0),
    ),
  });

  fetch(endpoint, {
    method: "POST",
    headers: {
      version: "2021-07-28",
    },
    body,
    keepalive: true,
  })
    .then(async (res) => {
      const text = await res.text().catch(() => "");
      logApiResponse("external-tracking", endpoint, res.status, text);
    })
    .catch((err) => logApiError("external-tracking", endpoint, err)); // Fire-and-forget — don't block form ux
};

// Reuse the published site's analytics session (set by /__vibe/analytics.js) so the
// submission joins the visit's page views; fall back to a fresh id when it is absent
// or unreadable (document.cookie throws in a sandboxed iframe).
const getTrackingSessionId = () => {
  try {
    const sid = document.cookie.match(/(?:^|;\s*)__vibe_sid=([0-9a-f-]{36})(?:;|$)/)?.[1];
    if (sid) return sid;
  } catch {}
  return crypto.randomUUID();
};

interface LeadContact {
  name: string;
  email: string;
  phone: string;
  line1: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
}

// Custom-field IDs returned by register_custom_field for the cart details
// that are not standard CRM fields. Standard fields (name/email/phone/address
// + UTM/click-ids) are sent via formData; these go through customFields.
const CART_FIELD = {
  show: "TrTJXnjWyARTNPliutvs", // Show Selected (TEXT)
  selection: "tOJEsfApTCDiL5JViMIP", // Ticket Selection (LARGE_TEXT)
  totalTickets: "v7lLjFzKfZKl5kqd1GwD", // Total Tickets (NUMERICAL)
  subtotal: "EU5qyiJriFYWVWKnN6ea", // Cart Subtotal (MONETORY)
  status: "p4sP53RqAuOFhPFOEKK3", // Cart Status (SINGLE_OPTIONS)
} as const;

export interface CartDetails {
  showTitle: string;
  lines: { name: string; qty: number; price: number }[];
  totalTickets: number;
  subtotal: number;
  status: "Started" | "Abandoned" | "Completed";
}

/**
 * Report the cart state to the CRM so an abandoned-cart follow-up can be
 * triggered. Sends the contact details (creating/updating a contact) plus
 * the cart contents as custom fields under the "Ticket Registration" formId
 * so workflows triggering on "Ticket Registration" capture both the contact
 * and the cart details.
 *
 * Fires when the Details step validates (status "Started") and again when
 * the modal is closed before payment completes (status "Abandoned").
 */
export function trackCartCapture(contact: LeadContact, cart: CartDetails, useBeacon = false): void {
  if (typeof window === "undefined") return;
  const email = contact.email.trim();
  if (!email) return; // email is the contact match key

  const parts = contact.name.trim().split(/\s+/);
  const firstName = parts[0] ?? "";
  const lastName = parts.slice(1).join(" ");

  const utm = getUtm();
  const utmLabels: Record<string, string> = {
    utm_source: "UTM Source",
    utm_medium: "UTM Medium",
    utm_campaign: "UTM Campaign",
    utm_content: "UTM Content",
    utm_term: "UTM Term",
    fbclid: "Facebook Click ID",
    gclid: "Google Click ID",
  };

  const formData: Record<string, unknown> = {
    first_name: firstName,
    last_name: lastName,
    email,
    phone: contact.phone.trim(),
    address: contact.line1.trim(),
    city: contact.city.trim(),
    state: contact.state.trim(),
    country: contact.country.trim(),
    postal_code: contact.postcode.trim(),
  };
  const formLabels: Record<string, string> = {
    first_name: "First name",
    last_name: "Last name",
    email: "Email",
    phone: "Phone",
    address: "Address line 1",
    city: "Suburb / City",
    state: "State",
    country: "Country",
    postal_code: "Post code",
  };
  for (const [k, v] of Object.entries(utm)) {
    if (typeof v === "string" && v.length > 0) {
      formData[k] = v;
      formLabels[k] = utmLabels[k] ?? k;
    }
  }

  const selectionText = cart.lines
    .map((l) => `${l.qty} × ${l.name} (${formatMoney(l.price)})`)
    .join("\n");

  const trackingPayload = {
    type: "external_form_submission",
    timestamp: Date.now(),
    // Keep formId as "ticket-registration" so the submission matches the
    // "Ticket Registration" form in CRM workflow triggers.
    formId: "ticket-registration",
    formData,
    formLabels,
    url: window.location.href,
    title: document.title,
    path: window.location.pathname,
    userAgent: navigator.userAgent,
    trackingId: TRACKING_ID,
    locationId: LOCATION_ID,
    projectId: PROJECT_ID,
    sessionId: getTrackingSessionId(),
    properties: {
      deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop",
      source: "ai_studio",
      projectId: PROJECT_ID,
      formName: "Ticket Registration",
    },
  };

  try {
    postTrackingEvent(trackingPayload, {
      customFields: {
        [CART_FIELD.show]: { value: cart.showTitle, label: "Show Selected" },
        [CART_FIELD.selection]: { value: selectionText, label: "Ticket Selection" },
        [CART_FIELD.totalTickets]: { value: cart.totalTickets, label: "Total Tickets" },
        [CART_FIELD.subtotal]: { value: cart.subtotal, label: "Cart Subtotal" },
        [CART_FIELD.status]: { value: cart.status, label: "Cart Status" },
      },
    });

    // Fire the abandoned-cart workflow webhook so the follow-up sequence
    // triggers. Only fires when the buyer closes the form without paying.
    if (cart.status === "Abandoned") {
      postAbandonedCartWebhook(contact, cart, utm, useBeacon);
    }
  } catch {
    /* tracking failures must never block checkout */
  }
}

/**
 * Fire the abandoned-cart capture using sendBeacon for reliable delivery
 * during page unload (tab close, navigation away, mobile app switch).
 * Delegates to trackCartCapture with useBeacon=true so the webhook is
 * sent via sendBeacon (with a fetch(keepalive) fallback) and the
 * external-tracking event via fetch(keepalive). Fire-and-forget.
 */
export function trackAbandonedCartBeacon(contact: LeadContact, cart: CartDetails): void {
  trackCartCapture(contact, cart, true);
}

/**
 * Post the abandoned cart to the CRM workflow webhook so the follow-up
 * sequence can trigger. Fire-and-forget; never blocks checkout. Sends the
 * contact details, cart contents, UTM/click-id attribution, and visit meta.
 */
function postAbandonedCartWebhook(
  contact: LeadContact,
  cart: CartDetails,
  utm: UtmParams,
  useBeacon = false,
): void {
  if (typeof window === "undefined") return;

  const parts = contact.name.trim().split(/\s+/);
  const payload = {
    contact: {
      firstName: parts[0] ?? "",
      lastName: parts.slice(1).join(" "),
      email: contact.email.trim(),
      phone: contact.phone.trim(),
      address: contact.line1.trim(),
      city: contact.city.trim(),
      state: contact.state.trim(),
      country: contact.country.trim(),
      postalCode: contact.postcode.trim(),
    },
    cart: {
      show: cart.showTitle,
      selection: cart.lines.map((l) => `${l.qty} × ${l.name} (${formatMoney(l.price)})`).join("\n"),
      totalTickets: cart.totalTickets,
      subtotal: cart.subtotal,
      status: cart.status,
    },
    utm,
    meta: {
      url: window.location.href,
      title: document.title,
      path: window.location.pathname,
      timestamp: Date.now(),
      userAgent: navigator.userAgent,
      sessionId: getTrackingSessionId(),
      locationId: LOCATION_ID,
      projectId: PROJECT_ID,
    },
  };

  logApiSend("abandoned-cart-webhook", ABANDONED_CART_WEBHOOK, payload);

  const json = JSON.stringify(payload);

  // sendBeacon survives page unload (tab close, navigation, mobile app
  // switch) reliably; fall back to fetch(keepalive) when unavailable.
  if (useBeacon && typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
    try {
      const blob = new Blob([json], { type: "application/json" });
      if (navigator.sendBeacon(ABANDONED_CART_WEBHOOK, blob)) {
        logApiResponse("abandoned-cart-webhook", ABANDONED_CART_WEBHOOK, 200, "beacon queued");
        return;
      }
    } catch (err) {
      logApiError("abandoned-cart-webhook", ABANDONED_CART_WEBHOOK, err);
    }
  }

  fetch(ABANDONED_CART_WEBHOOK, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: json,
    keepalive: true,
  })
    .then(async (res) => {
      const text = await res.text().catch(() => "");
      logApiResponse("abandoned-cart-webhook", ABANDONED_CART_WEBHOOK, res.status, text);
    })
    .catch((err) => logApiError("abandoned-cart-webhook", ABANDONED_CART_WEBHOOK, err));
}

const formatMoney = (n: number) =>
  `$${new Intl.NumberFormat("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)}`;

// ── API send logging ────────────────────────────────────────────────────────
// Structured console logs for every tracking send so submissions can be
// fact-checked against the CRM. Each send logs the request payload, the HTTP
// response status + body, and any network error. Look for the 🔵/🟢/🔴
// markers in the browser console (DevTools → Console) or the platform's
// network-requests log.

type LogSource = "external-tracking" | "abandoned-cart-webhook";

const LOG_TAG = "[Speak Life Tracking]";

function logApiSend(source: LogSource, endpoint: string, payload: unknown): void {
  // eslint-disable-next-line no-console
  console.log(`${LOG_TAG} 🔵 SEND (${source})`, {
    endpoint,
    timestamp: new Date().toISOString(),
    payload,
  });
}

function logApiResponse(source: LogSource, endpoint: string, status: number, body: string): void {
  const ok = status >= 200 && status < 300;
  // eslint-disable-next-line no-console
  console[ok ? "log" : "warn"](`${LOG_TAG} ${ok ? "🟢 OK" : "🟡 NON-2xx"} (${source})`, {
    endpoint,
    status,
    body: body.slice(0, 500),
    timestamp: new Date().toISOString(),
  });
}

function logApiError(source: LogSource, endpoint: string, err: unknown): void {
  // eslint-disable-next-line no-console
  console.error(`${LOG_TAG} 🔴 ERROR (${source})`, {
    endpoint,
    error: err instanceof Error ? err.message : String(err),
    timestamp: new Date().toISOString(),
  });
}
