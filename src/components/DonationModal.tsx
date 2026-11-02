import React, { useEffect, useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Heart, Sparkles } from "lucide-react";
import { withUtm } from "@/lib/utm";

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTierAmount?: number;
  onSuccess?: () => void;
}

const FORMS = {
  once: {
    url: "https://l.darwins97seven.com/widget/form/aGRZPEtYGHCRsuQ0DDHy",
    title: "Once-Off Gift",
  },
  monthly: {
    url: "https://l.darwins97seven.com/widget/form/blnGjLD0mRy1nnA6FE2u",
    title: "Monthly Partner",
  },
} as const;

export const DonationModal: React.FC<DonationModalProps> = ({ isOpen, onClose }) => {
  const [donationFrequency, setDonationType] = useState<"once" | "monthly">("once");
  // exact height reported by the form itself (null until the first message)
  const [frameHeight, setFrameHeight] = useState<number | null>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const form = FORMS[donationFrequency];

  // listen for the form's height messages
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.source !== iframeRef.current?.contentWindow) return;
      const d = e.data;
      if (d && d.type === "donation-form-height" && typeof d.height === "number" && d.height > 0) {
        setFrameHeight(Math.ceil(d.height));
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  // new form (tab switch) or reopened modal -> wait for fresh measurement
  useEffect(() => {
    setFrameHeight(null);
  }, [donationFrequency, isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl w-[92vw] max-h-[92vh] overflow-y-auto p-5 md:p-7 bg-white text-[#1E293B] border-2 border-[#EE5D50]/30 rounded-3xl sm:rounded-3xl">
        <DialogHeader>
          <div className="flex items-center gap-2 text-[#EE5D50] font-bold text-xs uppercase tracking-wider mb-1">
            <Heart className="w-4 h-4 fill-[#EE5D50] text-[#EE5D50]" />
            <span>Darwin 97 Seven Speak Life Appeal</span>
          </div>
          <DialogTitle className="text-xl md:text-2xl font-black text-[#1E293B]">
            Donate to the Speak Life Appeal for Darwin's 97 Seven
          </DialogTitle>
          <DialogDescription className="text-slate-600 text-sm">
            Every dollar reaches someone falling through the gaps: prayer, care, and a message of
            life.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          {/* Donation Frequency Toggle */}
          <div className="flex rounded-xl bg-slate-100 p-1 border border-slate-200">
            <button
              type="button"
              onClick={() => setDonationType("once")}
              className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all cursor-pointer ${
                donationFrequency === "once"
                  ? "bg-[#EE5D50] text-white shadow-md"
                  : "text-slate-600 hover:text-[#1E293B]"
              }`}
            >
              Once-Off Gift
            </button>
            <button
              type="button"
              onClick={() => setDonationType("monthly")}
              className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                donationFrequency === "monthly"
                  ? "bg-[#EE5D50] text-white shadow-md"
                  : "text-slate-600 hover:text-[#1E293B]"
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Monthly Partner</span>
            </button>
          </div>

          {/* Embedded form: remounts with the tab via key.
              UTM/click-id params are appended to the iframe src so the form's
              hidden opportunity fields (utm_source, utm_medium, …, fbclid,
              gclid) populate on submission. Height = what the form reports
              (button bottom + fixed gap). Fallback height classes while the
              measurement arrives. */}
          <iframe
            ref={iframeRef}
            key={donationFrequency}
            src={withUtm(form.url)}
            title={form.title}
            scrolling="no"
            className="block w-full border-0 overflow-hidden min-h-[900px] h-[1550px] min-[500px]:h-[1350px] md:h-[1250px] transition-[height] duration-200 rounded-xl"
            style={frameHeight ? { height: `${frameHeight}px` } : undefined}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};
