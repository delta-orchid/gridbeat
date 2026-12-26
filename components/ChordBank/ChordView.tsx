import React from "react";
import { Chord, Note, Scale } from "@/types";
import Grid from "@/components/Grid";
import PianoKeyboard from "@/components/PianoKeyboard";
import Guitar from "@/components/Guitar";
import Ukulele from "@/components/Ukulele";
import { usePreferences } from "@/contexts/PreferencesContext";

import {
  PlayIcon,
  StarIcon as StarIconSolid,
} from "@heroicons/react/24/solid";
import { StarIcon as StarIconOutline } from "@heroicons/react/24/outline";
import { NoteText } from "@/components/NoteText";

interface ChordViewProps {
  note: Note;
  chord: Chord;
  chordNotes: string[];
  onPlay: (notes: string[]) => void;
  onToggleFavorite: () => void;
  isFavorite: boolean;
  isLoading?: boolean;
  scale?: Scale;
  scaleRootNote?: number;
}

export const ChordView: React.FC<ChordViewProps> = ({
  note,
  chord,
  chordNotes,
  onPlay,
  onToggleFavorite,
  isFavorite,
  isLoading = false,
  scale,
  scaleRootNote,
}) => {
  const { preferences } = usePreferences();
  const hasVisibleInstruments = preferences.visibleInstruments.length > 0;
  const rootNoteNumber = parseInt(note.alias);
  const showGridHeaders =
    preferences.visibleInstruments.includes("launchpad") &&
    preferences.visibleInstruments.includes("push");

  return (
    <div
      id={`chord-${note.name}`}
      className={
        hasVisibleInstruments
          ? "rounded-2xl bg-[#0d1118]/75 border border-white/[0.08] p-5 sm:p-6 mb-6 shadow-lg shadow-black/25"
          : "rounded-xl bg-[#0d1118]/50 border border-white/[0.06] px-4 py-3 mb-2.5"
      }
    >
      <div
        className={`flex flex-wrap items-center gap-3 ${
          hasVisibleInstruments ? "mb-5 pb-4 border-b border-white/[0.06]" : ""
        }`}
      >
        <div className="flex items-center gap-2.5 mr-auto">
          <span
            className="w-7 h-7 rounded-md flex items-center justify-center gb-data text-xs font-semibold border border-black/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] shrink-0"
            style={{
              backgroundColor: note.color,
              color: note.textColor,
            }}
          >
            <NoteText note={note.name} />
          </span>
          <h3 className="font-display text-xl tracking-[-0.02em] text-white flex items-baseline gap-1.5">
            <NoteText note={note.name} className="font-semibold" />
            <span className="font-normal text-slate-300 text-lg">
              {chord.name}
            </span>
          </h3>
          <span className="gb-data text-xs text-slate-400 bg-white/[0.04] border border-white/[0.08] px-2.5 py-0.5 rounded-md">
            {chordNotes.map((cn, idx) => (
              <React.Fragment key={cn}>
                {idx > 0 && <span className="text-slate-600 mx-1">·</span>}
                <NoteText note={cn} />
              </React.Fragment>
            ))}
          </span>
        </div>

        <button
          onClick={() => onPlay(chordNotes)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white text-xs font-mono font-medium transition-all shadow-[0_0_20px_-6px_rgba(0,132,255,0.75)] disabled:opacity-50 cursor-pointer"
          disabled={isLoading}
        >
          <PlayIcon className="h-3.5 w-3.5" />
          <span>Play</span>
        </button>

        <button
          onClick={onToggleFavorite}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium border transition-all cursor-pointer ${
            isFavorite
              ? "bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border-amber-400/40 shadow-[0_0_16px_-6px_rgba(245,158,11,0.5)]"
              : "bg-white/[0.04] hover:bg-white/[0.09] text-slate-300 hover:text-white border-white/[0.08]"
          }`}
        >
          {isFavorite ? (
            <>
              <StarIconSolid className="h-3.5 w-3.5 text-amber-400" />
              <span>Favorited</span>
            </>
          ) : (
            <>
              <StarIconOutline className="h-3.5 w-3.5" />
              <span>Favorite</span>
            </>
          )}
        </button>
      </div>

      {hasVisibleInstruments && (
        <div className="flex flex-wrap gap-5 items-start">
          <div className="shrink-0 flex flex-col gap-5 max-w-full">
            <div className="overflow-x-auto">
              <PianoKeyboard
                pattern={chord.pattern}
                rootNote={rootNoteNumber}
              />
            </div>
            <div className="flex flex-wrap gap-5 max-w-full">
              <div className="overflow-x-auto shrink-0 min-w-0">
                <Guitar pattern={chord.pattern} rootNote={rootNoteNumber} />
              </div>
              <div className="overflow-x-auto shrink-0 min-w-0">
                <Ukulele pattern={chord.pattern} rootNote={rootNoteNumber} />
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-5 grow">
            <Grid
              controller="launchpad"
              pattern={chord.pattern}
              rootNote={rootNoteNumber}
              showHeader={showGridHeaders}
            />
            <Grid
              controller="push"
              pattern={chord.pattern}
              rootNote={rootNoteNumber}
              scale={scale}
              scaleRootNote={scaleRootNote}
              showHeader={showGridHeaders}
            />
          </div>
        </div>
      )}
    </div>
  );
};
