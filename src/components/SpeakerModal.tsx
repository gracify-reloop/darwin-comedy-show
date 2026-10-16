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
      <DialogContent className="max-w-md border-border bg-card text-foreground p-0 overflow-hidden sm:rounded-2xl">
        <div className="relative h-48 bg-gradient-to-br from-blue-900/60 to-purple-900/40 p-6 flex flex-col justify-end">
          <div className="absolute top-4 right-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-background/60 backdrop-blur-md text-foreground border border-border">
              <Mic2 className="w-3.5 h-3.5 text-primary" />
              <span>Headlining Performer</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <img
              src={speaker.image}
              alt={speaker.name}
              className="w-20 h-20 rounded-full object-cover border-2 border-primary ring-4 ring-black/40 shadow-xl"
            />
            <div>
              <DialogTitle className="text-xl font-bold text-foreground">
                {speaker.name}
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground mt-0.5 leading-snug">
                {speaker.role}
              </DialogDescription>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
              About the Artist
            </h4>
            <p className="text-sm text-foreground/90 leading-relaxed">{speaker.bio}</p>
          </div>

          <div className="bg-secondary/40 border border-border rounded-xl p-3 text-xs text-muted-foreground flex items-center justify-between">
            <span>Performing in both Early & Late Shows</span>
            <span className="font-semibold text-primary">Sat, Nov 21</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-secondary/60 transition text-foreground"
          >
            Close Bio
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
