import { Sparkles, Gift, Trophy, Award, Search } from "lucide-react";
import { useState } from "react";

export const SUPPORTER_TICKER = [
  { name: "Emily Kirby", amount: "$10", time: "1 hour ago", note: '"From Arth and Peewee"' },
  { name: "Brown & Bird", amount: "$100", time: "1 hour ago", note: '"Full day support"' },
  { name: "Noelene Jorgensen", amount: "$20", time: "1 hour ago", note: "" },
  {
    name: "Anonymous Walker",
    amount: "$150",
    time: "2 hours ago",
    note: '"1 Hour On-Air message funded!"',
  },
  { name: "Axel Friedrich", amount: "$100", time: "18 mins ago", note: '"Backing the Careline!"' },
  { name: "Leeanne Rough", amount: "$20", time: "28 mins ago", note: "" },
  {
    name: "Darwin City Church",
    amount: "$250",
    time: "45 mins ago",
    note: '"Standing with Darwin"',
  },
  { name: "Sarah & David", amount: "$97.70", time: "3 hours ago", note: '"Double VIP tickets!"' },
];

export const STORIES = [
  {
    quote:
      "WE PUT THE AMBASSADOR MESSAGE OUT TO OUR FAMILY AND WERE BLOWN AWAY — PEOPLE WANT TO BACK CAUSES THAT BRING REAL CARE TO ISOLATED TERRITORIANS.",
    author: "Sarah & David",
    role: "Community Ambassadors",
    image:
      "https://vibe.filesafe.space/1792120337530491806/attachments/41950d8d-1c28-45a0-8776-815e2c7b33ff.png",
  },
  {
    quote:
      "CLEAN COMEDY AND LAUGHTER BREAK DOWN EVERY BARRIER. WE ARE BRINGING OUR WHOLE WORK TEAM TO THE EARLY SHOW TO SUPPORT 97 SEVEN'S CARELINE.",
    author: "Marcus & Leanne",
    role: "Darwin Small Business Owners",
    image:
      "https://vibe.filesafe.space/1792120337530491806/attachments/48f07c76-e94e-47fe-aa19-067cd9ab11eb.png",
  },
];

const LEADERBOARD_INDIVIDUALS = [
  { name: "Cassandra Peacock", initials: "CP", amount: "$3,552", pct: 92, color: "bg-[#EE5D50]" },
  { name: "Emily McNalty", initials: "EM", amount: "$1,615", pct: 60, color: "bg-[#1E293B]" },
  {
    name: "Tamsin Fraser-Crooks",
    initials: "TF",
    amount: "$1,402",
    pct: 52,
    color: "bg-[#FEBA20]",
  },
  { name: "Jean King", initials: "JK", amount: "$1,313", pct: 48, color: "bg-[#EE5D50]" },
  { name: "Amanda Bell", initials: "AB", amount: "$1,120", pct: 40, color: "bg-[#1E293B]" },
];

const LEADERBOARD_TEAMS = [
  {
    name: "Colour The Conversation",
    initials: "CC",
    amount: "$3,737",
    pct: 95,
    color: "bg-[#EE5D50]",
  },
  {
    name: "31 Days of Speak Life",
    initials: "31",
    amount: "$2,399",
    pct: 72,
    color: "bg-[#FEBA20]",
  },
  {
    name: "Women @ Darwin97Seven",
    initials: "W7",
    amount: "$1,950",
    pct: 64,
    color: "bg-[#1E293B]",
  },
  { name: "Careline Crew", initials: "CL", amount: "$1,756", pct: 58, color: "bg-[#EE5D50]" },
  { name: "We Rise Networking", initials: "WR", amount: "$1,480", pct: 46, color: "bg-[#1E293B]" },
];

export function SupporterTicker() {
  return (
    <div className="border-t border-white/10 bg-[#0A101A]/95 backdrop-blur-md py-4 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-3 text-xs">
          <div className="flex items-center gap-2 font-extrabold uppercase tracking-wider text-[#FEBA20]">
            <Sparkles className="w-4 h-4" />
            <span>Live Supporter Ticker</span>
          </div>
          <span className="text-slate-400 text-[11px] hidden sm:inline">
            Together raising hope and prayer for Darwin this November
          </span>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none">
          {SUPPORTER_TICKER.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 shrink-0 text-xs min-w-[210px]"
            >
              <span className="px-2 py-1 rounded-md bg-[#EE5D50] text-white font-extrabold text-xs">
                {item.amount}
              </span>
              <div className="min-w-0">
                <div className="font-bold text-white truncate">{item.name}</div>
                <div className="text-[10px] text-slate-400">{item.note || item.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function RewardsSection({ onSelect }: { onSelect: (id?: string) => void }) {
  return (
    <section className="space-y-4">
      <div className="text-center space-y-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FFF1F0] text-[#EE5D50] border border-[#FCA5A5]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>COMMUNITY GIVING REWARDS</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#1E293B]">
          Give More. <span className="text-[#EE5D50]">Impact More.</span>
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto">
          Every dollar raised unlocks real hope. The more we raise together, the more life we speak
          over Darwin.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <div className="rounded-3xl p-5 bg-white border border-slate-200 border-t-4 border-t-[#EE5D50] shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#EE5D50] text-white flex items-center justify-center font-bold shadow-xs">
                <Gift className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase text-slate-400">GIFT TICKET</div>
                <div className="text-lg font-black text-[#1E293B]">$35.00</div>
              </div>
            </div>
            <h4 className="font-bold text-sm text-[#1E293B]">1x Standard Seat</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Fund an evening of uplifting comedy and hope for a local community member or
              volunteer.
            </p>
          </div>
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-500">
            <span>SEAT SPONSOR</span>
            <button
              type="button"
              onClick={() => onSelect("std-early")}
              className="text-[#EE5D50] hover:underline cursor-pointer"
            >
              Gift &rsaquo;
            </button>
          </div>
        </div>

        <div className="rounded-3xl p-5 bg-[#FEF9E7] border-2 border-[#FEBA20] shadow-sm flex flex-col justify-between relative">
          <div className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#FEBA20] text-[#1E293B]">
            MOST POPULAR
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FEBA20] text-[#1E293B] flex items-center justify-center font-bold shadow-xs">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase text-slate-500">DOUBLE IMPACT</div>
                <div className="text-lg font-black text-[#1E293B]">$97.70</div>
              </div>
            </div>
            <h4 className="font-bold text-sm text-[#1E293B]">2× VIP Comedy Tickets</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              The campaign frequency number. Includes 2x priority reserved seats and post-show Meet
              &amp; Greet.
            </p>
          </div>
          <div className="pt-4 border-t border-[#FDE68A] flex items-center justify-between text-xs font-bold text-slate-600">
            <span>97.7 SUPPORTER</span>
            <button
              type="button"
              onClick={() => onSelect("vip-early")}
              className="text-[#1E293B] font-extrabold hover:underline cursor-pointer"
            >
              Select &rsaquo;
            </button>
          </div>
        </div>

        <div className="rounded-3xl p-5 bg-white border border-slate-200 border-t-4 border-t-[#1E293B] shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#1E293B] text-white flex items-center justify-center font-bold shadow-xs">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase text-slate-400">ANNUAL SUPPORT</div>
                <div className="text-lg font-black text-[#1E293B]">$365</div>
              </div>
            </div>
            <h4 className="font-bold text-sm text-[#1E293B]">A Year of Life</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              A dollar a day for a year of life. Funds 365 days of radio airwaves and prayer
              support.
            </p>
          </div>
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-500">
            <span>CHAMPION</span>
            <button
              type="button"
              onClick={() => onSelect()}
              className="text-[#EE5D50] hover:underline cursor-pointer"
            >
              Support &rsaquo;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LeaderboardSection() {
  const [indivSearch, setIndivSearch] = useState("");
  const [teamSearch, setTeamSearch] = useState("");

  const filteredIndividuals = LEADERBOARD_INDIVIDUALS.filter((p) =>
    p.name.toLowerCase().includes(indivSearch.toLowerCase()),
  );
  const filteredTeams = LEADERBOARD_TEAMS.filter((t) =>
    t.name.toLowerCase().includes(teamSearch.toLowerCase()),
  );

  return (
    <section className="rounded-3xl bg-[#152238] text-white p-6 sm:p-8 shadow-xl space-y-6">
      <div className="text-center space-y-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-white/90 border border-white/20">
          <Trophy className="w-3.5 h-3.5 text-[#FEBA20]" />
          <span>TOP SUPPORTERS &amp; DONORS</span>
        </div>
        <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white">
          FUNDRAISER LEADERBOARD
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
          See who's leading the charge to speak life and joy over Darwin this November.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        <div className="space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={indivSearch}
              onChange={(e) => setIndivSearch(e.target.value)}
              placeholder="Search Individuals"
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white text-slate-800 text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#EE5D50]"
            />
          </div>

          <div className="space-y-2.5">
            {filteredIndividuals.map((p, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white p-3 sm:p-3.5 text-slate-800 shadow-sm flex items-center gap-3"
              >
                <div
                  className={`w-10 h-10 rounded-full ${p.color} text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-xs`}
                >
                  {p.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-sm text-[#1E293B] truncate">{p.name}</div>
                  <div className="font-extrabold text-xs text-[#EE5D50]">{p.amount}</div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5 mt-1.5 overflow-hidden">
                    <div
                      className="bg-[#EE5D50] h-1.5 rounded-full"
                      style={{ width: `${p.pct}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={teamSearch}
              onChange={(e) => setTeamSearch(e.target.value)}
              placeholder="Search Teams and Organisations"
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white text-slate-800 text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#EE5D50]"
            />
          </div>

          <div className="space-y-2.5">
            {filteredTeams.map((t, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white p-3 sm:p-3.5 text-slate-800 shadow-sm flex items-center gap-3"
              >
                <div
                  className={`w-10 h-10 rounded-full ${t.color} text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-xs`}
                >
                  {t.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-sm text-[#1E293B] truncate">{t.name}</div>
                  <div className="font-extrabold text-xs text-[#EE5D50]">{t.amount}</div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5 mt-1.5 overflow-hidden">
                    <div
                      className="bg-[#EE5D50] h-1.5 rounded-full"
                      style={{ width: `${t.pct}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
