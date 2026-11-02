/**
 * UTM + click-id capture and persistence.
 *
 * Captures attribution params from the first-visit URL (utm_source,
 * utm_medium, utm_campaign, utm_content, utm_term, fbclid, gclid) and
 * persists them to sessionStorage so they survive client-side navigation
 * and modal re-opens. Re-captures only if the current URL carries fresh
 * values (so a returning visit via a new ad link overwrites the prior set).
 *
 * These values are appended to embedded CRM form iframe URLs so the form's
 * hidden opportunity fields (utm_source, utm_medium, …, fbclid, gclid)
 * populate on submission. They complement the External Tracking iframe
 * relay (data-iframe-tracking="true"); both can run together.
 */

export const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "gclid",
] as const;

const STORAGE_KEY = "vibe.utm.v1";

export type UtmParams = Partial<Record<(typeof UTM_KEYS)[number], string>>;

function readFromUrl(): UtmParams {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const out: UtmParams = {};
  for (const key of UTM_KEYS) {
    const val = params.get(key);
    if (val) out[key] = val;
  }
  return out;
}

function readStored(): UtmParams {
  if (typeof window === "undefined") return {};
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as UtmParams) : {};
  } catch {
    return {};
  }
}

function writeStored(params: UtmParams): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(params));
  } catch {
    /* sessionStorage unavailable — non-fatal */
  }
}

/**
 * Capture UTMs on first visit and merge with any fresh values on later
 * navigations. Returns the full persisted set. Safe to call repeatedly.
 */
export function captureUtm(): UtmParams {
  const fresh = readFromUrl();
  const stored = readStored();
  const merged = { ...stored, ...fresh };
  if (Object.keys(merged).length > 0) writeStored(merged);
  return merged;
}

/**
 * Returns the persisted UTM set (without re-capturing from the URL).
 */
export function getUtm(): UtmParams {
  return readStored();
}

/**
 * Appends captured UTM/click-id params as query string to a base URL.
 * Used for embedded CRM form iframes so hidden opportunity fields populate.
 */
export function withUtm(baseUrl: string): string {
  const params = getUtm();
  const entries = Object.entries(params).filter(([, v]) => typeof v === "string" && v.length > 0);
  if (entries.length === 0) return baseUrl;
  const url = new URL(baseUrl);
  for (const [k, v] of entries) url.searchParams.set(k, v as string);
  return url.toString();
}
