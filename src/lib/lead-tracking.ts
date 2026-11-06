// CRM external form tracking for the ticket registration form.
// Fired from the ticket wizard's contact step (see src/components/TicketModal.tsx)
// once contact details validate. Sales themselves are tracked server-side via the
// Stripe webhook; this reports the lead/contact to the CRM. UTM/click-id
// attribution captured on first visit is folded into the payload so the
// resulting Opportunity carries the campaign/source fields.
import { getUtm } from "@/lib/utm";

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

  fetch("https://backend.leadconnectorhq.com/external-tracking/events", {
    method: "POST",
    headers: {
      version: "2021-07-28",
    },
    body,
    keepalive: true,
  }).catch(() => {}); // Fire-and-forget — don't block form ux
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
 * Report the ticket-registration contact submission to the CRM. Browser-only;
 * silently no-ops on the server during SSR.
 */
export function trackTicketLead(contact: LeadContact): void {
  if (typeof window === "undefined") return;

  const parts = contact.name.trim().split(/\s+/);
  const firstName = parts[0] ?? "";
  const lastName = parts.slice(1).join(" ");

  // Fold in first-visit UTM/click-id attribution so the resulting
  // Opportunity carries campaign/source fields.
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
    email: contact.email.trim(),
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

  const trackingPayload = {
    type: "external_form_submission",
    timestamp: Date.now(),
    // Do not change after publish — stable slug for workflow Form filter (use formName for display renames)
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
    postTrackingEvent(trackingPayload);
  } catch {
    /* tracking failures must never block checkout */
  }
}

/**
 * Report the cart state to the CRM so an abandoned-cart follow-up can be
 * triggered. Sends the contact details (creating/updating a contact) plus
 * the cart contents as custom fields. Browser-only; no-ops on the server.
 *
 * Fires when the Details step validates (status "Started") and again when
 * the modal is closed before payment completes (status "Abandoned"). The
 * server-side Stripe webhook marks the sale, which the workflow can use to
 * flip the status to "Completed".
 */
export function trackCartCapture(contact: LeadContact, cart: CartDetails): void {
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
    // Stable slug for the cart-capture form; the workflow Form filter keys on this.
    formId: "ticket-cart-capture",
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
      formName: "Ticket Cart Capture",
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
  } catch {
    /* tracking failures must never block checkout */
  }
}

const formatMoney = (n: number) =>
  `$${new Intl.NumberFormat("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)}`;
