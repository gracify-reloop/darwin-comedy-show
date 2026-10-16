import { Sparkles } from "lucide-react";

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
