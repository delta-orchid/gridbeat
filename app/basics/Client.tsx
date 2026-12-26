"use client";

import ContentCard from "@/components/ContentCard";
import Grid from "@/components/Grid";
import { NOTES } from "@/constants";
import * as Tone from "tone";
import { usePreferences } from "@/contexts/PreferencesContext";
import { useInstrument } from "@/hooks/useInstrument";
import LoadingSpinner from "@/components/LoadingSpinner";
import { NoteText } from "@/components/NoteText";
import {
  AdjustmentsHorizontalIcon,
  MusicalNoteIcon,
  SparklesIcon,
  Squares2X2Icon,
} from "@heroicons/react/24/outline";

export default function NotesClient() {
  const { preferences } = usePreferences();
  const { instrument, isLoading } = useInstrument(preferences.synthType);

  const playNote = async (noteName: string) => {
    await Tone.start();

    if (instrument) {
      const standardNoteName = noteName.replace("♯", "#");
      const noteWithOctave = `${standardNoteName}4`;
      instrument.triggerAttackRelease(noteWithOctave, "16n");
    }
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <ContentCard
        title="What are Notes"
        icon={<MusicalNoteIcon className="w-5 h-5" />}
        headingLevel="h1"
      >
        <ul className="list-disc list-inside text-base sm:text-lg space-y-2 marker:text-cyan-400/70">
          <li>
            Notes are simply <strong className="text-white">symbols</strong>{" "}
            that represent sounds.
          </li>
          <li>
            Western music uses 12 distinct notes to represent unique sounds.
          </li>
        </ul>

        <div className="inline-flex flex-wrap gap-2 mt-6 mb-8 p-2.5 rounded-2xl bg-[#070a0f] border border-white/[0.08]">
          {NOTES.map((note) => (
            <button
              key={note.alias}
              className="w-10 h-10 flex items-center justify-center rounded-lg gb-data text-sm font-medium bg-white/[0.05] border border-white/[0.12] text-slate-200 cursor-pointer hover:bg-white/[0.12] hover:border-cyan-400/40 active:scale-95 transition-all select-none"
              onClick={() => playNote(note.name)}
            >
              {note.alias}
            </button>
          ))}
        </div>

        <ul className="list-disc list-inside text-base sm:text-lg space-y-2 marker:text-cyan-400/70">
          <li>Notes can be represented by letters instead of numbers.</li>
          <li>Think of it as a musical alphabet for easy reference.</li>
        </ul>

        <div className="inline-flex flex-wrap gap-2 mt-6 p-2.5 rounded-2xl bg-[#070a0f] border border-white/[0.08]">
          {NOTES.map((note) => (
            <button
              key={note.name}
              className="w-10 h-10 flex items-center justify-center rounded-lg gb-data text-sm font-semibold border border-black/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_2px_4px_rgba(0,0,0,0.45)] cursor-pointer hover:scale-105 hover:saturate-150 active:scale-95 transition-transform select-none"
              style={{
                backgroundColor: note.color,
                color: note.textColor,
              }}
              onClick={() => playNote(note.name)}
            >
              <NoteText note={note.name} />
            </button>
          ))}
        </div>
      </ContentCard>

      <ContentCard
        title="Sharps and Flats"
        icon={<AdjustmentsHorizontalIcon className="w-5 h-5" />}
        headingLevel="h2"
      >
        <ul className="list-disc list-inside text-base sm:text-lg space-y-2 marker:text-blue-400/70">
          <li>The notes with the hash sign (♯) are called sharps.</li>
          <li>The notes without sharps are called natural notes.</li>
          <li>Sharps notes (♯) have alternate names known as flats (♭).</li>
          <li>For example, C♯ is equivalent to D♭.</li>
        </ul>

        <div className="inline-flex flex-wrap gap-2 mt-6 p-2.5 rounded-2xl bg-[#070a0f] border border-white/[0.08]">
          {NOTES.map((note) => (
            <button
              key={note.name}
              className={`w-10 h-10 flex items-center justify-center rounded-lg gb-data text-sm font-medium border cursor-pointer hover:scale-105 active:scale-95 transition-transform select-none ${
                !note.natural
                  ? "bg-[#131a24] border-white/[0.15] text-slate-200"
                  : "bg-slate-100 border-black/20 text-slate-900"
              }`}
              onClick={() => playNote(note.name)}
            >
              <NoteText note={note.name} />
            </button>
          ))}
        </div>
      </ContentCard>

      <ContentCard
        title="The Octaves"
        icon={<Squares2X2Icon className="w-5 h-5" />}
        headingLevel="h2"
      >
        <ul className="list-disc list-inside text-base sm:text-lg space-y-2 marker:text-violet-400/70">
          <li>
            The grid controller lays out notes from{" "}
            <strong className="text-white">bottom left to top right</strong>.
          </li>
          <li>It starts with C, progresses to B, and repeats the cycle.</li>
          <li>
            The span from C to B is called an{" "}
            <strong className="text-white">Octave</strong>.
          </li>
          <li>Every time the pattern repeats a new Octave begins.</li>
        </ul>

        <div className="mt-6 overflow-x-auto">
          <Grid props={{ visible: true, width: 8 }} />
        </div>
      </ContentCard>

      <ContentCard
        title="Take Your Time"
        icon={<SparklesIcon className="w-5 h-5" />}
        headingLevel="h2"
      >
        <ul className="list-disc list-inside text-base sm:text-lg space-y-2 marker:text-cyan-400/70">
          <li>
            Using a grid controller is similar to mastering a computer keyboard.
          </li>
          <li>
            Initially, {"you'll"} rely on looking at the controller to find the
            right notes.
          </li>
          <li>
            With practice, your muscle memory will guide you, and {"you'll"}{" "}
            intuitively know which button produces which sound.
          </li>
        </ul>
      </ContentCard>
    </div>
  );
}
