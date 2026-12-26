"use client";

import * as Tone from "tone";
import { NOTES } from "@/constants";
import { NoteText } from "@/components/NoteText";
import { usePreferences } from "@/contexts/PreferencesContext";
import { useInstrument } from "@/hooks/useInstrument";

export default function PlayableNoteStrip() {
  const { preferences } = usePreferences();
  const { instrument } = useInstrument(preferences.synthType);

  const playNote = async (noteName: string) => {
    await Tone.start();

    if (instrument) {
      const standardNoteName = noteName.replace("♯", "#");
      instrument.triggerAttackRelease(`${standardNoteName}4`, "16n");
    }
  };

  return (
    <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-2.5 rounded-2xl bg-[#0b0f16]/90 border border-white/[0.08] shadow-2xl shadow-black/50 backdrop-blur-sm">
      {NOTES.map((note) => (
        <button
          key={note.name}
          type="button"
          title={`Play ${note.name}`}
          aria-label={`Play ${note.name}`}
          onClick={() => playNote(note.name)}
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center gb-data text-xs font-semibold border border-black/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_2px_4px_rgba(0,0,0,0.45)] cursor-pointer transition-transform duration-150 hover:-translate-y-0.5 hover:scale-105 hover:saturate-150 active:scale-95 select-none"
          style={{
            backgroundColor: note.color,
            color: note.textColor,
          }}
        >
          <NoteText note={note.name} />
        </button>
      ))}
    </div>
  );
}
