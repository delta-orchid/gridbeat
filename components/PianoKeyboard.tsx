"use client";

import React from "react";
import { NOTES } from "@/constants";
import { Note, Interval, SynthType } from "@/types";
import { getNoteHighlight } from "@/utils/NoteHighlighter";
import { usePreferences } from "@/contexts/PreferencesContext";
import { useInstrument } from "@/hooks/useInstrument";
import * as Tone from "tone";
import LoadingSpinner from "@/components/LoadingSpinner";
import { NoteText } from "@/components/NoteText";

interface PianoKeyProps {
  note: Note;
  octave: number;
  pattern?: Interval;
  rootNote?: number;
  onPlay: (note: Note, octave: number) => void;
}

const PianoKey: React.FC<PianoKeyProps> = ({
  note,
  octave,
  pattern,
  rootNote,
  onPlay,
}) => {
  const isBlack = !note.natural;

  const highlight =
    pattern && rootNote !== undefined
      ? getNoteHighlight(note, pattern, rootNote)
      : { opacity: 1 };

  return (
    <div
      className={`
        ${
          isBlack
            ? "h-32 w-8 -mx-4 z-10 pl-1 pt-16 rounded-b-md shadow-[0_6px_12px_rgba(0,0,0,0.65)]"
            : "h-48 w-12 pl-4 pt-36 rounded-b-md"
        }
        relative border border-black/50 gb-data text-xs font-semibold cursor-pointer select-none transition-all duration-100 hover:saturate-[1.5] active:translate-y-[1px]
      `}
      data-note={`${note.name}${octave}`}
      style={{
        background: isBlack
          ? `linear-gradient(to bottom, #0b0e14 0%, #0b0e14 30%, ${note.color} 30%, ${note.color} 100%)`
          : note.color,
        color: note.textColor,
        opacity: isBlack ? "" : highlight.opacity,
        filter: highlight.filter,
      }}
      onClick={() => onPlay(note, octave + 2)}
    >
      <NoteText note={note.name} />
    </div>
  );
};

interface PianoKeyboardProps {
  pattern?: Interval;
  rootNote?: number;
  synthType?: SynthType;
}

const PianoKeyboard: React.FC<PianoKeyboardProps> = ({
  pattern,
  rootNote,
  synthType: propsSynthType = undefined,
}) => {
  const { preferences } = usePreferences();
  const activeSynthType = propsSynthType ?? preferences.synthType;
  const { instrument, isLoading } = useInstrument(activeSynthType);

  if (!preferences.visibleInstruments.includes("piano")) {
    return null;
  }

  if (isLoading) {
    return <LoadingSpinner />;
  }

  const playNote = async (note: Note, octave: number) => {
    await Tone.start();

    if (instrument) {
      const standardNoteName = note.name.replace("♯", "#");
      const noteWithOctave = `${standardNoteName}${octave}`;
      instrument.triggerAttackRelease(noteWithOctave, "8n");
    }
  };

  const createKeys = () => {
    const keys = [];
    const octaves = preferences.octaves;

    for (let octave = 0; octave < octaves; octave++) {
      NOTES.forEach((note) => {
        keys.push({ note, octave });
      });
    }

    keys.push({ note: NOTES[0], octave: octaves });

    return keys;
  };

  const keys = createKeys();

  return (
    <div className="inline-block max-w-full overflow-x-auto p-2.5 rounded-2xl bg-[#070a0f] border border-white/[0.09] shadow-inner shadow-black/70">
      <div className="flex relative min-w-fit rounded-lg overflow-hidden">
        {keys.map((key, index) => (
          <PianoKey
            key={index}
            note={key.note}
            octave={key.octave}
            pattern={pattern}
            rootNote={rootNote}
            onPlay={playNote}
          />
        ))}
      </div>
    </div>
  );
};

export default PianoKeyboard;
