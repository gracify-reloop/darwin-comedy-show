import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Calendar, MapPin, Clock, Ticket, Sparkles, Heart } from "lucide-react";
import { EVENT_DETAILS, TICKETS, type Speaker } from "@/lib/event-data";
import { TicketModal } from "@/components/TicketModal";
import { SpeakerModal } from "@/components/SpeakerModal";
import { Button } from "@/components/ui/button";
import { isCheckoutReturn } from "@/integrations/payments";
import { EventMainContent } from "@/components/EventMainContent";

export const Route = createFileRoute("/2026-speak-life-comedy-fundraiser")({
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
          "https://vibe.filesafe.space/1792120337530491806/attachments/aac215b2-8d04-4d00-a565-02633d14622f.jpg",
      },
      {
        name: "twitter:image",
        content:
          "https://vibe.filesafe.space/1792120337530491806/attachments/aac215b2-8d04-4d00-a565-02633d14622f.jpg",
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

  const handleOpenTicketModal = (ticketId?: string) => {
    setSelectedTicketId(ticketId ?? null);
    setTicketModalOpen(true);
  };

  // Reopen the checkout modal after a redirect payment so the block can finish.
  useEffect(() => {
    if (!isCheckoutReturn()) return;
    setTicketModalOpen(true);
  }, []);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  return (
    <div className="min-h-screen bg-[#FCF9F6] text-[#1E293B] antialiased selection:bg-[#EE5D50] selection:text-white">
      {/* Top Navbar matching screenshot 1 */}
      <header className="w-full bg-white border-b border-slate-200/80 sticky top-0 z-40 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <a
            href="https://darwins97seven.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2"
          >
            <img
              src="https://assetsdrm.clientclub.net/images/events-management/gcs_crm-events-production/location/R3WWfPdPV5R9V55l4OmR/events-management/cover-images/2023dc54-20d8-4bb4-8978-74291a7738c6.png?fmt=webp&qlt=80&rsz=fit&wdt=160"
              alt="Darwin's 97 Seven"
              className="h-10 w-auto object-contain"
            />
            <span className="text-xl sm:text-2xl font-black tracking-tight text-[#EE5D50] uppercase ml-1">
              SPEAK LIFE
            </span>
          </a>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => handleOpenTicketModal()}
              className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 rounded-full border-2 border-[#1E293B] text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#1E293B] hover:bg-[#1E293B] hover:text-white transition cursor-pointer"
            >
              Get Tickets
            </button>
            <button
              type="button"
              onClick={() => handleOpenTicketModal()}
              className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-6 py-2.5 rounded-full bg-[#EE5D50] hover:bg-[#E34A3C] text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-sm transition cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Donate &amp; Tickets &rsaquo;</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section — bold coral-on-navy with cutout comedian lineup seamlessly blending into navy */}
      <section className="relative overflow-hidden bg-[#18263D] min-h-[520px] lg:min-h-[620px] xl:min-h-[660px] flex items-stretch">
        {/* Comedians image container: anchored to right side and spans full section height */}
        <div className="absolute inset-y-0 right-0 w-full sm:w-[65%] md:w-[58%] lg:w-[52%] xl:w-[50%] pointer-events-none select-none overflow-hidden flex items-stretch justify-end">
          <img
            src="https://vibe.filesafe.space/1792120337530491806/attachments/aac215b2-8d04-4d00-a565-02633d14622f.jpg"
            alt="Speak Life Comedy Fundraiser Lineup"
            aria-hidden="true"
            className="w-full h-full object-cover object-bottom"
          />
          {/* Angled, gradual left blend — starts near the container's left edge (~50% of screen) and fades slowly */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(96deg, #18263D 0%, rgba(24,38,61,0.9) 14%, rgba(24,38,61,0.6) 34%, rgba(24,38,61,0.28) 58%, rgba(24,38,61,0.06) 82%, rgba(24,38,61,0) 100%)",
            }}
          />
        </div>

        {/* Soft bottom vignette for cohesive transition into the next block */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#18263D] via-[#18263D]/40 to-transparent pointer-events-none z-10" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20">
          <div className="max-w-xl lg:max-w-2xl space-y-6 text-center lg:text-left">
            {/* Badge pill */}
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EE5D50]/10 border border-[#EE5D50]/20 text-[#EE5D50] font-extrabold text-xs uppercase tracking-wider backdrop-blur-sm">
              <MapPin className="w-3.5 h-3.5" />
              <span>Speak Life Appeal</span>
            </span>

            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.08] drop-shadow-lg">
              LAUGH. GIVE. <br />
              <span className="text-gradient-coral font-black">SPEAK LIFE</span> <br />
              OVER DARWIN
            </h1>

            {/* Subline */}
            <p className="text-lg sm:text-xl md:text-2xl font-bold text-white/90 leading-snug max-w-xl mx-auto lg:mx-0 drop-shadow-md">
              Join top Australian comedians for a night of 100% clean comedy, non-stop joy, and
              purpose to raise funds for Darwin's 97 Seven Careline &amp; Speak Life Appeal.
            </p>

            {/* Event-detail pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EE5D50] text-white font-extrabold text-xs uppercase tracking-wide shadow-md">
                <Calendar className="w-3.5 h-3.5" />
                <span>Sat 21 Nov · 6:30PM &amp; 8:30PM</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 text-white font-extrabold text-xs uppercase tracking-wide drop-shadow">
                <Clock className="w-3.5 h-3.5" />
                <span>Two Shows</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 text-white font-extrabold text-xs uppercase tracking-wide drop-shadow">
                <MapPin className="w-3.5 h-3.5" />
                <span>Darwin Baptist Church</span>
              </span>
            </div>

            {/* Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={() => handleOpenTicketModal()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#EE5D50] hover:bg-[#E34A3C] text-white font-black text-base px-8 py-7 rounded-xl shadow-xl hover:scale-105 transition-all cursor-pointer"
              >
                <Ticket className="w-5 h-5" />
                <span>Get Tickets Now &rsaquo;</span>
              </button>
              <button
                type="button"
                onClick={() => handleOpenTicketModal()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-white bg-white/10 backdrop-blur-sm hover:bg-white hover:text-[#152238] text-white font-black text-base px-8 py-7 rounded-xl shadow-md hover:scale-105 transition-all cursor-pointer"
              >
                <Heart className="w-5 h-5 text-[#EE5D50] fill-[#EE5D50]" />
                <span>Donate &rsaquo;</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout: Two-Column Event Page */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column */}
          <EventMainContent
            onOpenTicketModal={handleOpenTicketModal}
            onOpenSpeakerBio={(s) => setActiveSpeaker(s)}
            openFaqIndex={openFaqIndex}
            onToggleFaq={toggleFaq}
          />

          {/* Right Column: Sticky Ticket Selection Card (5 cols on lg) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            {/* Top Registration Summary Card */}
            <div className="rounded-3xl bg-white border-2 border-[#1E293B] p-6 shadow-xl space-y-5">
              <div className="flex items-baseline justify-between">
                <div>
                  <div className="text-xs uppercase tracking-wider font-extrabold text-[#EE5D50]">
                    TICKET REGISTRATION
                  </div>
                  <div className="text-3xl font-black text-[#1E293B] mt-1">
                    {EVENT_DETAILS.priceRange}
                  </div>
                </div>
                <span className="text-xs text-[#EE5D50] font-extrabold bg-[#FFF1F0] border border-[#FCA5A5] px-3 py-1 rounded-full">
                  100% Fundraiser
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                <Clock className="w-3.5 h-3.5 text-[#EE5D50]" />
                <span>{EVENT_DETAILS.dateShort} · Darwin Baptist Church</span>
              </div>

              <Button
                onClick={() => handleOpenTicketModal()}
                className="w-full py-6 text-base font-black uppercase tracking-wider bg-[#EE5D50] hover:bg-[#E34A3C] text-white rounded-2xl shadow-lg transition cursor-pointer"
              >
                <Ticket className="w-5 h-5 mr-2" />
                GET TICKETS NOW &rsaquo;
              </Button>

              <div className="text-center text-xs text-slate-500 font-medium">
                Hosted by Darwin's 97 Seven · Careline Prayer Appeal
              </div>
            </div>

            {/* Ticket Options List matching screenshot cards */}
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-lg font-black text-[#1E293B] tracking-tight">
                  Available Passes
                </h3>
                <span className="text-xs text-slate-500 font-medium">Select to book</span>
              </div>

              <div className="space-y-3">
                {TICKETS.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="rounded-2xl bg-white border border-slate-200 p-4 hover:border-[#EE5D50] shadow-sm transition flex items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-extrabold text-[#1E293B] text-sm">{ticket.name}</h4>
                        {ticket.badge && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FEF9E7] text-[#1E293B] border border-[#FDE68A]">
                            {ticket.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-500">{ticket.sessionTime}</div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="font-black text-[#1E293B] text-sm sm:text-base">
                        {ticket.formattedPrice}
                      </div>
                      <Button
                        size="sm"
                        onClick={() => handleOpenTicketModal(ticket.id)}
                        className="bg-[#EE5D50] hover:bg-[#E34A3C] text-white text-xs font-bold px-3.5 py-1.5 h-auto rounded-xl cursor-pointer"
                      >
                        Select
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reassurance banner */}
            <div className="rounded-2xl bg-[#FFF1F0] border border-[#FCA5A5]/60 p-4 text-xs text-slate-700 space-y-2">
              <div className="flex items-center gap-2 text-[#EE5D50] font-extrabold">
                <Sparkles className="w-4 h-4 text-[#EE5D50]" />
                <span>100% Clean Comedy Guarantee</span>
              </div>
              <p className="leading-relaxed">
                Great laughs with zero crude language. Suitable for teenagers, couples, seniors, and
                church communities.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer matching screenshot aesthetic */}
      <footer className="w-full border-t border-slate-200 bg-[#0D1624] text-white py-10 text-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-lg font-black tracking-tight text-[#EE5D50]">SPEAK LIFE</span>
            <span className="text-slate-400">· Darwin's 97 Seven Radio &amp; Careline</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://darwins97seven.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white transition"
            >
              darwins97seven.com
            </a>
            <span>•</span>
            <button
              type="button"
              onClick={() => handleOpenTicketModal()}
              className="text-[#EE5D50] hover:underline font-bold transition cursor-pointer"
            >
              Book Tickets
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
