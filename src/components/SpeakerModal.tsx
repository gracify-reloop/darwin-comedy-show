import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { type Speaker } from "@/lib/event-data";
import { Mic2, X } from "lucide-react";

interface SpeakerModalProps {
  speaker: Speaker | null;
  onClose: () => void;
}

export function SpeakerModal({ speaker, onClose }: SpeakerModalProps) {
  if (!speaker) return null;

  return (
    <Dialog open={!!speaker} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md border-slate-200 bg-white text-slate-800 p-0 overflow-hidden sm:rounded-3xl shadow-2xl">
        <div className="relative h-44 bg-gradient-to-br from-[#1E293B] via-[#0F172A] to-[#1E293B] p-6 flex flex-col justify-end">
          <div className="absolute top-4 right-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#EE5D50] text-white shadow-sm">
              <Mic2 className="w-3.5 h-3.5" />
              <span>Headlining Comedian</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <img
              src={speaker.image}
              alt={speaker.name}
              className="w-20 h-20 rounded-full object-cover border-3 border-[#EE5D50] ring-4 ring-black/30 shadow-xl"
            />
            <div>
              <DialogTitle className="text-xl font-extrabold text-white">
                {speaker.name}
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-300 mt-0.5 leading-snug">
                {speaker.role}
              </DialogDescription>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-4 bg-white">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              About the Artist
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed">{speaker.bio}</p>
          </div>

          <div className="bg-[#FFF1F0] border border-[#FCA5A5]/60 rounded-xl p-3 text-xs text-[#1E293B] flex items-center justify-between">
            <span className="font-medium">Performing in both Early &amp; Late Shows</span>
            <span className="font-bold text-[#EE5D50]">Sat, Nov 21</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-sm font-bold text-slate-800 transition"
          >
            Close Bio
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
