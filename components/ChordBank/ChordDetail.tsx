import React from "react";
import { Chord, Note } from "@/types";
import { NOTES } from "@/constants";
import { ChordView } from "@/components/ChordBank/ChordView";
import { usePreferences } from "@/contexts/PreferencesContext";
import { useInstrument } from "@/hooks/useInstrument";
import { getChordNotes, playChord, isFavoriteChord } from "@/utils/chordUtils";

interface ChordDetailProps {
  chord: Chord;
}

const ChordDetail: React.FC<ChordDetailProps> = ({ chord }) => {
  const { preferences, updatePreferences } = usePreferences();
  const { instrument, isLoading } = useInstrument(preferences.synthType);

  const handlePlayChord = (chordNotes: string[]) => {
    playChord(instrument, chordNotes);
  };

  const toggleFavorite = (rootNote: Note, chord: Chord) => {
    const isCurrentlyFavorite = isFavoriteChord(
      preferences.favoriteChords,
      rootNote,
      chord,
    );

    if (isCurrentlyFavorite) {
      const updatedFavorites = preferences.favoriteChords.filter(
        (fc) =>
          !(fc.rootNote.name === rootNote.name && fc.chord.name === chord.name),
      );
      updatePreferences({ favoriteChords: updatedFavorites });
    } else {
      const updatedFavorites = [
        ...preferences.favoriteChords,
        { rootNote, chord },
      ];
      updatePreferences({ favoriteChords: updatedFavorites });
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
      <div className="mb-8 flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="gb-display-title text-2xl sm:text-3xl text-white">
            {chord.name} Chords
          </h1>
          <span className="gb-data text-xs bg-white/[0.06] border border-white/[0.1] px-2.5 py-1 rounded-full text-cyan-300">
            {chord.pattern.join(" - ")}
          </span>
        </div>
        <p className="text-sm sm:text-base text-slate-400 max-w-[60ch] leading-relaxed">
          {chord.description}
        </p>
      </div>

      {NOTES.map((note, index) => {
        const chordNotes = getChordNotes(parseInt(note.alias), chord.pattern);
        const favorite = isFavoriteChord(
          preferences.favoriteChords,
          note,
          chord,
        );

        return (
          <ChordView
            key={index}
            note={note}
            chord={chord}
            chordNotes={chordNotes}
            onPlay={handlePlayChord}
            onToggleFavorite={() => toggleFavorite(note, chord)}
            isFavorite={favorite}
            isLoading={isLoading}
          />
        );
      })}
    </div>
  );
};

export default ChordDetail;
