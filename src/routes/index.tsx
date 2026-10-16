import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  MapPin,
  Calendar,
  Share2,
  Clock,
  ChevronRight,
  Plus,
  Minus,
  Check,
  Ticket,
  ExternalLink,
  Mail,
  Globe,
  HelpCircle,
  Users,
  Sparkles,
} from "lucide-react";
import {
  EVENT_DETAILS,
  SCHEDULE_SESSIONS,
  TICKETS,
  SPEAKERS,
  FAQS,
  type Speaker,
  type TicketType,
} from "@/lib/event-data";
import { TicketModal } from "@/components/TicketModal";
import { SpeakerModal } from "@/components/SpeakerModal";
import { Button } from "@/components/ui/button";
import { isCheckoutReturn } from "@/integrations/payments";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Speak Life Comedy Fundraiser | Darwin's 97 Seven" },
      {
        name: "description",
        content:
          "A night of non-stop laughter, joy, and purpose in Darwin! 100% clean comedy shows raising funds for Darwin's 97 Seven Speak Life Appeal. Sat, Nov 21 at Darwin Baptist Church.",
      },
      { property: "og:title", content: "Speak Life Comedy Fundraiser" },
      {
        property: "og:description",
        content:
          "A night of non-stop laughter, joy, and purpose in Darwin! 100% clean comedy shows raising funds for Darwin's 97 Seven Speak Life Appeal.",
      },
      {
        property: "og:image",
        content:
          "https://assetsdrm.clientclub.net/images/events-management/gcs_crm-events-production/location/R3WWfPdPV5R9V55l4OmR/events-management/cover-images/935e8422-58f1-4add-a0c4-4a215424cb59.png?fmt=webp&qlt=80&rsz=fit&wdt=1920",
      },
      {
        name: "twitter:image",
        content:
          "https://assetsdrm.clientclub.net/images/events-management/gcs_crm-events-production/location/R3WWfPdPV5R9V55l4OmR/events-management/cover-images/935e8422-58f1-4add-a0c4-4a215424cb59.png?fmt=webp&qlt=80&rsz=fit&wdt=1920",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [activeSpeaker, setActiveSpeaker] = useState<Speaker | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);

  const handleOpenTicketModal = (ticketId?: string) => {
    if (ticketId && typeof window !== "undefined") {
      const ticket = TICKETS.find((t) => t.id === ticketId);
      if (ticket) {
        try {
          localStorage.setItem(
            "vibe.checkout.selection.v1",
            JSON.stringify({ items: [{ priceId: ticket.priceId, quantity: 1 }] }),
          );
        } catch {
          /* ignore storage errors */
        }
      }
    }
    setSelectedTicketId(ticketId ?? null);
    setTicketModalOpen(true);
  };

  // Reopen the checkout modal after a redirect payment so the block can finish.
  useEffect(() => {
    if (!isCheckoutReturn()) return;
    try {
      const raw = localStorage.getItem("vibe.checkout.selection.v1");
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
    setTicketModalOpen(true);
  }, []);

  const handleShare = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  return (
    <div className="min-h-screen bg-[#0B111B] text-[#F2F4F7] antialiased">
      {/* Hero Banner Section */}
      <div className="w-full bg-[#080d15] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-4">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 aspect-[16/9] max-h-[500px] w-full bg-[#101828]">
            {/* Blurry ambient backdrop */}
            <div
              className="absolute inset-0 bg-cover bg-center blur-2xl opacity-40 scale-105"
              style={{ backgroundImage: `url(${EVENT_DETAILS.coverImage})` }}
            />
            {/* Main banner image */}
            <img
              src={EVENT_DETAILS.coverImage}
              alt={EVENT_DETAILS.title}
              className="relative w-full h-full object-cover object-center"
            />
          </div>

          {/* Hero Subbar: Share action */}
          <div className="flex justify-end items-center pt-3 pb-1">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white/80 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copiedShare ? "Link Copied!" : "Share"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Layout: Two-Column Event Page */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Event details (7 cols on lg) */}
          <div className="lg:col-span-7 space-y-12">
            {/* Event Summary & Title */}
            <section className="space-y-4">
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/10 text-white/90 border border-white/15">
                {EVENT_DETAILS.tag}
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                {EVENT_DETAILS.title}
              </h1>

              <p className="text-base text-[#98A2B3] leading-relaxed">{EVENT_DETAILS.headline}</p>

              {/* Host avatar block */}
              <div className="flex items-center gap-3 pt-2">
                <img
                  src={EVENT_DETAILS.organizer.logo}
                  alt={EVENT_DETAILS.organizer.name}
                  className="w-10 h-10 rounded-full object-cover border border-white/15 bg-white/5"
                />
                <div className="text-sm">
                  <span className="text-[#7E899D]">Hosted by </span>
                  <strong className="text-white font-semibold">
                    {EVENT_DETAILS.organizer.name}
                  </strong>
                </div>
              </div>

              {/* Quick Meta: Venue & Date */}
              <div className="space-y-2 pt-4 border-t border-white/10 text-sm text-[#98A2B3]">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#7E899D] shrink-0" />
                  <span>{EVENT_DETAILS.venue} · Ludmilla, NT</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Calendar className="w-4 h-4 text-[#7E899D] shrink-0" />
                  <span>{EVENT_DETAILS.dateFormatted}</span>
                </div>
              </div>
            </section>

            {/* About this event */}
            <section className="space-y-4 pt-6 border-t border-white/10">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                About this event
              </h2>
              <div className="space-y-3 text-[#98A2B3] text-sm sm:text-base leading-relaxed">
                {EVENT_DETAILS.aboutText.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>

            {/* Schedule Section */}
            <section className="space-y-4 pt-6 border-t border-white/10">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Schedule</h2>
              <div className="space-y-4">
                {SCHEDULE_SESSIONS.map((session) => (
                  <div
                    key={session.id}
                    className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6 p-4 rounded-xl bg-[#101828] border border-white/10"
                  >
                    <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 sm:w-44 shrink-0">
                      {session.time}
                    </div>
                    <div>
                      <h4 className="font-semibold text-white text-base">{session.title}</h4>
                      <p className="text-xs sm:text-sm text-[#98A2B3] mt-1">
                        {session.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Location & Map */}
            <section className="space-y-4 pt-6 border-t border-white/10">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Location</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="space-y-2">
                  <h3 className="font-bold text-lg text-white">{EVENT_DETAILS.venue}</h3>
                  <p className="text-sm text-[#98A2B3]">{EVENT_DETAILS.address}</p>
                  <div className="pt-2">
                    <a
                      href={EVENT_DETAILS.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300 transition"
                    >
                      <span>Get directions</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Interactive-looking Styled Map Preview */}
                <div className="rounded-xl overflow-hidden border border-white/10 bg-[#161F2D] relative aspect-[4/3] group shadow-inner">
                  {/* Google maps satellite/road embed graphic */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{
                      backgroundImage: `url('https://www.google.com/maps/vt?pb=!1m5!1m4!1i15!2i28293!3i17525!4i256!2m3!1e0!2sm!3i799565400!2m3!1e2!2sspotlit!5i1!3m13!2sen-US!3sUS!5e289!12m5!1e68!2m2!1sset!2sRoadmap!4e2!12m3!1e37!2m1!1ssmartmaps!4e0!5m1!1e3!23i47083502!27m15!299174093m14!14m13!1m8!1m2!1y3224739896423582859!2y10715168315897825036!2s%2Fg%2F1tdg002x!4m2!1x4170644488!2x1308490509!15sgcid%3Abaptist_church!2b0!6b0!8b0!9b0&key=AIzaSyCmL18misQw9KdwqGaw3zHkitj8vG6QF2Y&token=14802')`,
                    }}
                  />
                  {/* Map Pin marker badge */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="flex flex-col items-center animate-bounce">
                      <div className="w-8 h-8 rounded-full bg-blue-600 border-2 border-white flex items-center justify-center shadow-lg">
                        <MapPin className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>
                  {/* Map overlay card */}
                  <div className="absolute bottom-3 left-3 right-3 bg-[#0B111B]/90 backdrop-blur-md rounded-lg p-2.5 border border-white/10 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-semibold text-white">Darwin Baptist Church</div>
                      <div className="text-[#98A2B3] text-[11px]">Ludmilla, NT</div>
                    </div>
                    <a
                      href={EVENT_DETAILS.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded bg-blue-600 text-white font-medium hover:bg-blue-500 transition"
                    >
                      View Map
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* Performers / Speakers */}
            <section className="space-y-4 pt-6 border-t border-white/10">
              <div className="flex items-center justify-between">
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Performers
                </h2>
                <span className="text-xs text-[#98A2B3]">Click any comedian for bio</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SPEAKERS.map((speaker) => (
                  <button
                    key={speaker.id}
                    type="button"
                    onClick={() => setActiveSpeaker(speaker)}
                    className="w-full text-left p-3.5 rounded-xl bg-[#101828] hover:bg-[#161F2D] border border-white/10 hover:border-white/20 transition flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={speaker.image}
                        alt={speaker.name}
                        className="w-12 h-12 rounded-full object-cover border border-white/15 shrink-0"
                      />
                      <div className="min-w-0">
                        <h4 className="font-semibold text-white text-sm group-hover:text-blue-400 transition truncate">
                          {speaker.name}
                        </h4>
                        <p className="text-xs text-[#98A2B3] line-clamp-1 mt-0.5">{speaker.role}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#7E899D] group-hover:text-white shrink-0 ml-2" />
                  </button>
                ))}
              </div>
            </section>

            {/* Hosted by section */}
            <section className="space-y-4 pt-6 border-t border-white/10">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Hosted by</h2>
              <div className="p-5 rounded-xl bg-[#101828] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src={EVENT_DETAILS.organizer.logo}
                    alt={EVENT_DETAILS.organizer.name}
                    className="w-14 h-14 rounded-full object-cover border border-white/15 bg-white/5"
                  />
                  <div>
                    <h3 className="font-bold text-white text-base">
                      {EVENT_DETAILS.organizer.name}
                    </h3>
                    <p className="text-xs text-[#98A2B3] mt-0.5">
                      Darwin's Christian Community Radio Station
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <a
                    href={`mailto:${EVENT_DETAILS.organizer.email}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/90 transition"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{EVENT_DETAILS.organizer.email}</span>
                  </a>
                  <a
                    href={EVENT_DETAILS.organizer.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/90 transition"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>darwins97seven.com</span>
                  </a>
                </div>
              </div>
            </section>

            {/* Frequently Asked Questions */}
            <section className="space-y-4 pt-6 border-t border-white/10">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Frequently asked questions
              </h2>

              <div className="space-y-2">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={idx}
                      className="rounded-xl border border-white/10 bg-[#101828] overflow-hidden transition"
                    >
                      <button
                        type="button"
                        onClick={() => toggleFaq(idx)}
                        className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 text-sm font-semibold text-white hover:text-blue-300 transition"
                      >
                        <span>{faq.question}</span>
                        <span className="text-[#7E899D] text-lg font-light shrink-0">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-4 text-xs sm:text-sm text-[#98A2B3] leading-relaxed border-t border-white/5 pt-3">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right Column: Sticky Ticket Selection & Checkout Card (5 cols on lg) */}
          <div className="lg:col-span-5 lg:sticky lg:top-8 space-y-6">
            {/* Top Registration summary card */}
            <div className="rounded-2xl bg-[#101828] border border-white/10 p-6 shadow-xl space-y-5">
              <div className="flex items-baseline justify-between">
                <div>
                  <div className="text-xs uppercase tracking-wider font-semibold text-[#98A2B3]">
                    Registration
                  </div>
                  <div className="text-2xl font-extrabold text-white mt-1">
                    {EVENT_DETAILS.priceRange}
                  </div>
                </div>
                <span className="text-xs text-blue-400 font-medium bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 rounded-full">
                  100% Tax Deductible
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#98A2B3]">
                <Clock className="w-3.5 h-3.5" />
                <span>{EVENT_DETAILS.dateShort}</span>
              </div>

              <Button
                onClick={() => handleOpenTicketModal()}
                className="w-full py-6 text-base font-bold bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-lg transition"
              >
                <Ticket className="w-5 h-5 mr-2" />
                Get tickets
              </Button>

              <div className="text-center text-xs text-[#7E899D]">Hosted by Darwin's 97 Seven</div>
            </div>

            {/* Ticket Options List (Matching Screenshot) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-lg font-bold text-white tracking-tight">Tickets</h3>
                <span className="text-xs text-[#98A2B3]">Choose session</span>
              </div>

              <div className="space-y-3">
                {TICKETS.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="rounded-xl bg-[#101828] border border-white/10 p-4 hover:border-white/20 transition flex items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-white text-sm">{ticket.name}</h4>
                        {ticket.badge && (
                          <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-blue-500/15 text-blue-400 border border-blue-500/30">
                            {ticket.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-[#98A2B3]">{ticket.sessionTime}</div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="font-bold text-white text-sm sm:text-base">
                        {ticket.formattedPrice}
                      </div>
                      <Button
                        size="sm"
                        onClick={() => handleOpenTicketModal(ticket.id)}
                        className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-3.5 py-1.5 h-auto rounded-lg"
                      >
                        Select
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reassurance banner */}
            <div className="rounded-xl bg-[#161F2D]/60 border border-white/5 p-4 text-xs text-[#98A2B3] space-y-2">
              <div className="flex items-center gap-2 text-white font-semibold">
                <Sparkles className="w-4 h-4 text-blue-400" />
                <span>100% Clean Comedy Promise</span>
              </div>
              <p className="leading-relaxed">
                Great laughs with zero crude language. Perfect for families, youth groups, couples,
                and seniors.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-white/10 bg-[#080d15] py-8 text-center text-xs text-[#7E899D]">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>Hosted by Darwin's 97 Seven · Supporting the Speak Life Appeal</p>
          <div className="flex items-center gap-4">
            <a
              href="https://darwins97seven.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              darwins97seven.com
            </a>
            <span>•</span>
            <button
              type="button"
              onClick={() => handleOpenTicketModal()}
              className="text-blue-400 hover:text-blue-300 font-medium transition"
            >
              Get Tickets
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <TicketModal
        isOpen={ticketModalOpen}
        onClose={() => setTicketModalOpen(false)}
        initialTicketId={selectedTicketId}
      />
      <SpeakerModal speaker={activeSpeaker} onClose={() => setActiveSpeaker(null)} />
    </div>
  );
}
