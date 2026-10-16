import {
  MapPin,
  Calendar,
  Clock,
  ChevronRight,
  ExternalLink,
  Mail,
  Globe,
  Sparkles,
  HelpCircle,
  Crown,
  Heart,
  Users,
  Ticket as TicketIcon,
  Search,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { EVENT_DETAILS, SCHEDULE_SESSIONS, SPEAKERS, FAQS, type Speaker } from "@/lib/event-data";
import { STORIES } from "@/components/FundraiserSections";
import { ChevronLeft } from "lucide-react";
import { useState, useEffect } from "react";

// Icon & badge mapping suited to each FAQ question (fixed-length, always has at least one entry)
const FAQ_ICON_MAP = [
  { icon: Clock, badge: "Schedule", badgeBg: "bg-[#EE5D50]" },
  { icon: Crown, badge: "VIP", badgeBg: "bg-[#FEBA20]" },
  { icon: Sparkles, badge: "Family", badgeBg: "bg-[#1E293B]" },
  { icon: Heart, badge: "Cause", badgeBg: "bg-[#EE5D50]" },
  { icon: Users, badge: "Groups", badgeBg: "bg-[#1E293B]" },
  { icon: TicketIcon, badge: "Passes", badgeBg: "bg-[#FEBA20]" },
] as const;

const COMEDIAN_SHOWCASE_IMAGES = [
  {
    url: "https://vibe.filesafe.space/1792120337530491806/attachments/8dda3861-ce28-478c-a1a8-8e35e3cfbc6e.jpg",
    name: "Comedian Showcase 1",
  },
  {
    url: "https://vibe.filesafe.space/1792120337530491806/attachments/54526dc1-5b23-4b04-bac4-ac65211cc5ce.jpg",
    name: "Comedian Showcase 2",
  },
  {
    url: "https://vibe.filesafe.space/1792120337530491806/attachments/e646b94e-858f-4eb2-9e04-213351489bc4.jpg",
    name: "Comedian Showcase 3",
  },
  {
    url: "https://vibe.filesafe.space/1792120337530491806/attachments/9afa26d1-0988-4d68-8d46-57e8dbaea6a3.jpg",
    name: "Comedian Showcase 4",
  },
] as const;

interface EventMainContentProps {
  onOpenTicketModal: (ticketId?: string) => void;
  onOpenSpeakerBio: (speaker: Speaker) => void;
  openFaqIndex: number | null;
  onToggleFaq: (idx: number) => void;
}

export function EventMainContent({
  onOpenTicketModal,
  onOpenSpeakerBio,
  openFaqIndex,
  onToggleFaq,
}: EventMainContentProps) {
  const [storyIndex, setStoryIndex] = useState(0);
  const [comedianImageIndex, setComedianImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setComedianImageIndex((prev) => (prev + 1) % COMEDIAN_SHOWCASE_IMAGES.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="lg:col-span-7 space-y-10">
      {/* Why Participate / Comedy Story Block matching Screenshot 2 */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#EE5D50]">
              WHY WE LAUGH &amp; GIVE
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-[#EE5D50] tracking-tight mt-1">
              Speak Life Comedy Fundraiser
            </h2>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-2xl bg-[#FFF1F0] border border-[#FCA5A5]/60 text-center shrink-0">
            <div className="px-3 py-1">
              <div className="text-base font-extrabold text-[#EE5D50]">6:30pm</div>
              <div className="text-[10px] uppercase font-bold text-slate-500">Early Show</div>
            </div>
            <div className="w-px h-8 bg-[#FCA5A5]/60" />
            <div className="px-3 py-1">
              <div className="text-base font-extrabold text-[#EE5D50]">8:30pm</div>
              <div className="text-[10px] uppercase font-bold text-slate-500">Late Show</div>
            </div>
            <div className="w-px h-8 bg-[#FCA5A5]/60" />
            <div className="px-3 py-1">
              <div className="text-base font-extrabold text-[#EE5D50]">90m</div>
              <div className="text-[10px] uppercase font-bold text-slate-500">Clean Comedy</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7 space-y-3.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            <p>
              A night of non-stop laughter, joy, and purpose in Darwin! Join top-tier national
              comedians for a 100% clean comedy show raising funds for Darwin's 97 Seven Speak Life
              Appeal. Two shows, pick your time.
            </p>
            <p>
              There is an early show at 6:30pm for those who need an early bed time and an 8:30pm
              late show for the night owls.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenTicketModal()}
                className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-[#EE5D50] hover:bg-[#E34A3C] text-white font-extrabold text-sm uppercase tracking-wider shadow-sm transition cursor-pointer"
              >
                <span>GET TICKETS NOW &rsaquo;</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-5 flex justify-center">
            <div className="relative rounded-2xl overflow-hidden p-2 bg-[#18263D] border border-slate-200/80 shadow-md max-w-xs w-full aspect-[9/16] sm:aspect-[3/4]">
              <div className="relative w-full h-full rounded-xl overflow-hidden bg-slate-900">
                {COMEDIAN_SHOWCASE_IMAGES.map((img, idx) => (
                  <img
                    key={img.url}
                    src={img.url}
                    alt={img.name}
                    className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-700 ease-in-out ${
                      comedianImageIndex === idx
                        ? "opacity-100 z-10"
                        : "opacity-0 z-0 pointer-events-none"
                    }`}
                  />
                ))}
              </div>
              {/* Subtle indicators for rotation */}
              <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5 z-20 pointer-events-none">
                {COMEDIAN_SHOWCASE_IMAGES.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      comedianImageIndex === idx ? "w-5 bg-[#EE5D50]" : "w-1.5 bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Quote Carousel from Screenshot 3 */}
      <section className="relative rounded-3xl bg-[#1E293B] text-white p-6 sm:p-8 shadow-xl overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 flex justify-center">
            <div className="p-2.5 rounded-3xl bg-[#EE5D50] shadow-lg max-w-[240px] w-full">
              <img
                src={STORIES[storyIndex]?.image ?? ""}
                alt={STORIES[storyIndex]?.author ?? "Community Ambassador"}
                className="w-full h-auto rounded-2xl object-cover aspect-square"
              />
            </div>
          </div>

          <div className="md:col-span-7 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#FEBA20]">
              COMMUNITY IMPACT STORY
            </div>
            <blockquote className="text-base sm:text-lg lg:text-xl font-extrabold uppercase leading-snug tracking-tight text-white">
              {STORIES[storyIndex]?.quote}
            </blockquote>
            <div className="text-xs font-semibold text-slate-300">
              — {STORIES[storyIndex]?.author}, {STORIES[storyIndex]?.role}
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => onOpenTicketModal()}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#EE5D50] hover:bg-[#E34A3C] text-white text-xs font-extrabold uppercase tracking-wider transition cursor-pointer"
              >
                <span>Read More &rsaquo;</span>
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStoryIndex((i) => (i === 0 ? STORIES.length - 1 : i - 1))}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
                  aria-label="Previous story"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {STORIES.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setStoryIndex(idx)}
                    className={`h-2 rounded-full transition-all ${
                      storyIndex === idx ? "w-6 bg-[#EE5D50]" : "w-2 bg-white/30"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
                <button
                  type="button"
                  onClick={() => setStoryIndex((i) => (i === STORIES.length - 1 ? 0 : i + 1))}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
                  aria-label="Next story"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comedians Section */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black text-[#1E293B] tracking-tight">Meet The Comedians</h2>
          <span className="text-xs text-slate-500">Click comedian for bio</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {SPEAKERS.map((speaker) => (
            <button
              key={speaker.id}
              type="button"
              onClick={() => onOpenSpeakerBio(speaker)}
              className="w-full text-left p-3.5 rounded-2xl bg-[#FCF9F6] hover:bg-[#FFF1F0] border border-slate-200 hover:border-[#FCA5A5] transition flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={speaker.image}
                  alt={speaker.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#EE5D50]/50 shrink-0 shadow-xs"
                />
                <div className="min-w-0">
                  <h4 className="font-bold text-[#1E293B] text-sm group-hover:text-[#EE5D50] transition truncate">
                    {speaker.name}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{speaker.role}</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#EE5D50] shrink-0 ml-2 transition" />
            </button>
          ))}
        </div>
      </section>

      {/* Schedule Section */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
        <h2 className="text-2xl font-black text-[#1E293B] tracking-tight">Show Schedule</h2>
        <div className="space-y-3">
          {SCHEDULE_SESSIONS.map((session) => (
            <div
              key={session.id}
              className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6 p-4 rounded-2xl bg-[#FCF9F6] border border-slate-200"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-[#EE5D50] sm:w-44 shrink-0">
                {session.time}
              </div>
              <div>
                <h4 className="font-bold text-[#1E293B] text-base">{session.title}</h4>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">{session.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Location Section */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
        <h2 className="text-2xl font-black text-[#1E293B] tracking-tight">Venue Location</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-2">
            <h3 className="font-extrabold text-lg text-[#1E293B]">{EVENT_DETAILS.venue}</h3>
            <p className="text-sm text-slate-500">{EVENT_DETAILS.address}</p>
            <div className="pt-2">
              <a
                href={EVENT_DETAILS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#EE5D50] hover:text-[#E34A3C] transition"
              >
                <span>Get directions on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative aspect-[4/3] group shadow-inner">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
              style={{
                backgroundImage: `url('https://www.google.com/maps/vt?pb=!1m5!1m4!1i15!2i28293!3i17525!4i256!2m3!1e0!2sm!3i799565400!2m3!1e2!2sspotlit!5i1!3m13!2sen-US!3sUS!5e289!12m5!1e68!2m2!1sset!2sRoadmap!4e2!12m3!1e37!2m1!1ssmartmaps!4e0!5m1!1e3!23i47083502!27m15!299174093m14!14m13!1m8!1m2!1y3224739896423582859!2y10715168315897825036!2s%2Fg%2F1tdg002x!4m2!1x4170644488!2x1308490509!15sgcid%3Abaptist_church!2b0!6b0!8b0!9b0&key=AIzaSyCmL18misQw9KdwqGaw3zHkitj8vG6QF2Y&token=14802')`,
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-9 h-9 rounded-full bg-[#EE5D50] border-2 border-white flex items-center justify-center shadow-lg animate-bounce">
                <MapPin className="w-4 h-4 text-white" />
              </div>
            </div>
            <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md rounded-xl p-2.5 border border-slate-200 flex items-center justify-between text-xs">
              <div>
                <div className="font-bold text-slate-800">Darwin Baptist Church</div>
                <div className="text-slate-500 text-[11px]">Ludmilla, NT</div>
              </div>
              <a
                href={EVENT_DETAILS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 rounded-lg bg-[#EE5D50] text-white font-bold hover:bg-[#E34A3C] transition"
              >
                View Map
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Host Section */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
        <h2 className="text-2xl font-black text-[#1E293B] tracking-tight">Event Host</h2>
        <div className="p-5 rounded-2xl bg-[#FCF9F6] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={EVENT_DETAILS.organizer.logo}
              alt={EVENT_DETAILS.organizer.name}
              className="w-14 h-14 rounded-full object-cover border border-slate-200 bg-white"
            />
            <div>
              <h3 className="font-extrabold text-[#1E293B] text-base">
                {EVENT_DETAILS.organizer.name}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Darwin's Christian Community Radio Station · 97.7 FM
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <a
              href={`mailto:${EVENT_DETAILS.organizer.email}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold transition"
            >
              <Mail className="w-3.5 h-3.5 text-[#EE5D50]" />
              <span>{EVENT_DETAILS.organizer.email}</span>
            </a>
            <a
              href={EVENT_DETAILS.organizer.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold transition"
            >
              <Globe className="w-3.5 h-3.5 text-[#EE5D50]" />
              <span>darwins97seven.com</span>
            </a>
          </div>
        </div>
      </section>

      {/* FAQs styled with dark navy card, category pill, search & icon cards matching screenshot */}
      <section className="rounded-3xl bg-[#152238] text-white p-6 sm:p-8 shadow-xl space-y-6">
        <div className="text-center space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-white/90 border border-white/20">
            <HelpCircle className="w-3.5 h-3.5 text-[#FEBA20]" />
            <span>GOT QUESTIONS? WE'VE GOT ANSWERS</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
            Everything you need to know about tickets, showtimes, VIP perks, and supporting Darwin's
            97 Seven.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            const meta = FAQ_ICON_MAP[idx % FAQ_ICON_MAP.length]!;
            const IconComponent = meta.icon;

            return (
              <div
                key={idx}
                className="rounded-2xl bg-white text-slate-800 shadow-sm overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => onToggleFaq(idx)}
                  className="w-full text-left p-3.5 sm:p-4 flex items-center gap-3.5 sm:gap-4 hover:bg-slate-50/80 transition cursor-pointer"
                >
                  <div
                    className={`w-11 h-11 rounded-full ${meta.badgeBg} text-white font-extrabold flex items-center justify-center shrink-0 shadow-xs`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-sm sm:text-base text-[#1E293B] leading-snug">
                      {faq.question}
                    </div>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 text-slate-600 transition">
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#EE5D50]" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
