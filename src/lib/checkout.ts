import { TICKETS, SCHEDULE_SESSIONS } from "@/lib/event-data";

export type ShowId = "early" | "late";
export type Tier = "standard" | "vip";
export type Step = 1 | 2 | 3 | 4 | 5;

export const SELECTION_KEY = "vibe.checkout.selection.v1";
export const CONTACT_KEY = "vibe.checkout.contact.v1";

export type ScheduleSession = (typeof SCHEDULE_SESSIONS)[number];

export const formatAUD = (n: number) =>
  `$${new Intl.NumberFormat("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)}`;

export const tierOf = (ticketId: string): Tier => (ticketId.startsWith("vip") ? "vip" : "standard");

export function tierTicket(session: ShowId, tier: Tier) {
  const prefix = tier === "standard" ? "std" : "vip";
  return TICKETS.find((t) => t.session === session && t.id.startsWith(prefix))!;
}

export interface Contact {
  name: string;
  email: string;
  phone: string;
  line1: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
}

export const EMPTY_CONTACT: Contact = {
  name: "",
  email: "",
  phone: "",
  line1: "",
  city: "",
  state: "",
  postcode: "",
  country: "Australia",
};

export function validateContact(c: Contact): Partial<Record<keyof Contact, string>> {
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

export interface OrderLine {
  name: string;
  price: number;
  qty: number;
}

export const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 shadow-xs transition focus:outline-hidden focus:border-[#EE5D50] focus:ring-2 focus:ring-[#EE5D50]/20";
