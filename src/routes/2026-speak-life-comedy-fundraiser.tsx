import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Calendar, Share2, Clock, Ticket, Sparkles, Heart } from "lucide-react";
import { EVENT_DETAILS, TICKETS, type Speaker } from "@/lib/event-data";
import { TicketModal } from "@/components/TicketModal";
import { SpeakerModal } from "@/components/SpeakerModal";
import { Button } from "@/components/ui/button";
import { isCheckoutReturn } from "@/integrations/payments";
import { SupporterTicker } from "@/components/FundraiserSections";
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
    setSelectedTicketId(ticketId ?? null);
    setTicketModalOpen(true);
  };

  // Reopen the checkout modal after a redirect payment so the block can finish.
  useEffect(() => {
    if (!isCheckoutReturn()) return;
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

      {/* Hero Section matching Screenshot 1 */}
      <section className="relative w-full bg-[#0D1624] text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40 scale-102"
          style={{
            backgroundImage: `url('https://vibe.filesafe.space/1792120337530491806/attachments/b02af43b-d92b-4d3d-94e2-73dac03248e5.png')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D1624] via-[#0D1624]/85 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1624] via-transparent to-black/30" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-12 sm:pb-16 z-10">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-white/90 border border-white/20 backdrop-blur-md">
              <span className="text-[#EE5D50]">❤️</span>
              <span>SPEAK LIFE APPEAL</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[1.05]">
              LAUGH. GIVE. <br />
              <span className="text-[#EE5D50]">SPEAK LIFE</span> <br />
              <span className="text-[#FEBA20]">OVER DARWIN</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-200 font-medium leading-relaxed">
              Join top Australian comedians for a night of 100% clean comedy, non-stop joy, and
              purpose to raise funds for Darwin's 97 Seven Careline &amp; Speak Life Appeal.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EE5D50] text-white shadow-sm">
                <Calendar className="w-3.5 h-3.5" />
                <span>SAT 21 NOV · 6:30PM &amp; 8:30PM</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-white/15 text-white backdrop-blur-md border border-white/20">
                <Clock className="w-3.5 h-3.5" />
                <span>TWO SHOWS</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-white/15 text-white backdrop-blur-md border border-white/20">
                <span>DARWIN BAPTIST CHURCH</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <button
                type="button"
                onClick={() => handleOpenTicketModal()}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#EE5D50] hover:bg-[#E34A3C] text-white text-sm sm:text-base font-black uppercase tracking-wider shadow-lg hover:shadow-xl transition transform active:scale-95 cursor-pointer"
              >
                <Ticket className="w-4 h-4" />
                <span>GET TICKETS NOW &rsaquo;</span>
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm sm:text-base font-bold tracking-wide border border-white/25 backdrop-blur-md transition cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>{copiedShare ? "Link Copied!" : "Share Event"}</span>
              </button>
            </div>
          </div>
        </div>

        <SupporterTicker />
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
