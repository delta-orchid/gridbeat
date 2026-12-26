"use client";

import React, { useState } from "react";
import { usePreferences } from "@/contexts/PreferencesContext";
import { ChordView } from "@/components/ChordBank/ChordView";
import { useInstrument } from "@/hooks/useInstrument";
import { getChordNotes, playChord, isFavoriteChord } from "@/utils/chordUtils";
import { NOTES, CHORDS, SCALES } from "@/constants";
import { Note, Chord, Scale } from "@/types";
import ChordButton from "@/components/ChordBank/ChordButton";
import { NoteText } from "@/components/NoteText";

const ScaleList: React.FC<{
  scales: Scale[];
  selectedScale: string;
  onSelectScale: (scaleName: string) => void;
}> = ({ scales, selectedScale, onSelectScale }) => {
  return (
    <div className="flex items-center gap-1.5 min-w-fit">
      {scales.map((scale) => (
        <ChordButton
          key={scale.name}
          name={scale.name}
          onClick={() => onSelectScale(scale.name)}
          isActive={selectedScale === scale.name}
        />
      ))}
    </div>
  );
};

const RootNoteList: React.FC<{
  notes: Note[];
  selectedNote: string;
  onSelectNote: (noteName: string) => void;
}> = ({ notes, selectedNote, onSelectNote }) => {
  return (
    <div className="flex items-center gap-1.5 min-w-fit">
      {notes.map((note) => (
        <ChordButton
          key={note.name}
          name={note.name}
          onClick={() => onSelectNote(note.name)}
          isActive={selectedNote === note.name}
        />
      ))}
    </div>
  );
};

function getScaleDegreeChordQualities(scale: Scale): Chord[] {
  const chordQualities: Chord[] = [];

  for (let i = 0; i < scale.pattern.length; i++) {
    const thirdInterval =
      scale.pattern[i % scale.pattern.length] +
      scale.pattern[(i + 1) % scale.pattern.length];

    const fifthInterval =
      thirdInterval +
      (scale.pattern[(i + 2) % scale.pattern.length] +
        scale.pattern[(i + 3) % scale.pattern.length]);

    let chordQuality: Chord;
    if (thirdInterval === 4 && fifthInterval === 7) {
      chordQuality = CHORDS.find((chord) => chord.name === "Major")!;
    } else if (thirdInterval === 3 && fifthInterval === 7) {
      chordQuality = CHORDS.find((chord) => chord.name === "Minor")!;
    } else if (thirdInterval === 3 && fifthInterval === 6) {
      chordQuality = CHORDS.find((chord) => chord.name === "Diminished")!;
    } else if (thirdInterval === 4 && fifthInterval === 8) {
      chordQuality = CHORDS.find((chord) => chord.name === "Augmented")!;
    } else {
      chordQuality = CHORDS.find((chord) => chord.name === "Major")!;
    }

    chordQualities.push(chordQuality);
  }

  return chordQualities;
}

export default function ScalesClient() {
  const { preferences, updatePreferences } = usePreferences();
  const { instrument, isLoading } = useInstrument(preferences.synthType);
  const [selectedScale, setSelectedScale] = useState<Scale>(SCALES[0]);
  const [selectedRoot, setSelectedRoot] = useState<Note>(NOTES[0]);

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

  const generateScaleChords = () => {
    const chords: { rootNote: Note; chord: Chord }[] = [];
    let currentNote = selectedRoot;
    const chordQualities = getScaleDegreeChordQualities(selectedScale);

    selectedScale.pattern.forEach((interval, index) => {
      chords.push({
        rootNote: currentNote,
        chord: chordQualities[index],
      });

      const nextNoteIndex =
        (NOTES.findIndex((n) => n.name === currentNote.name) + interval) % 12;
      currentNote = NOTES[nextNoteIndex];
    });

    return chords;
  };

  return (
    <>
      <div className="fixed top-16 left-0 right-0 bg-[#090d14]/85 backdrop-blur-xl border-b border-white/[0.08] z-40">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 py-3 flex flex-col gap-2">
          <div className="overflow-x-auto pb-0.5">
            <ScaleList
              scales={SCALES}
              selectedScale={selectedScale.name}
              onSelectScale={(scaleName) => {
                const newScale = SCALES.find((s) => s.name === scaleName);
                if (newScale) setSelectedScale(newScale);
              }}
            />
          </div>
          <div className="overflow-x-auto pb-0.5">
            <RootNoteList
              notes={NOTES}
              selectedNote={selectedRoot.name}
              onSelectNote={(noteName) => {
                const newRoot = NOTES.find((n) => n.name === noteName);
                if (newRoot) setSelectedRoot(newRoot);
              }}
            />
          </div>
        </div>
      </div>

      <div className="pt-28 pb-16 mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="gb-display-title text-2xl sm:text-3xl text-white flex items-baseline gap-2">
              <NoteText note={selectedRoot.name} className="font-semibold" />
              <span className="font-normal text-slate-300">
                {selectedScale.name}
              </span>
            </h1>
            <span className="gb-data text-xs bg-white/[0.06] border border-white/[0.1] px-2.5 py-1 rounded-full text-cyan-300">
              {selectedScale.pattern.join(" - ")}
            </span>
          </div>
          <p className="text-sm sm:text-base text-slate-400 max-w-[60ch] leading-relaxed">
            {selectedScale.description}
          </p>
        </div>

        <div>
          {generateScaleChords().map((chord, index) => {
            const chordNotes = getChordNotes(
              parseInt(chord.rootNote.alias),
              chord.chord.pattern,
            );

            return (
              <ChordView
                key={index}
                note={chord.rootNote}
                chord={chord.chord}
                chordNotes={chordNotes}
                onPlay={handlePlayChord}
                onToggleFavorite={() =>
                  toggleFavorite(chord.rootNote, chord.chord)
                }
                isFavorite={isFavoriteChord(
                  preferences.favoriteChords,
                  chord.rootNote,
                  chord.chord,
                )}
                isLoading={isLoading}
                scale={selectedScale}
                scaleRootNote={parseInt(selectedRoot.alias)}
              />
            );
          })}
        </div>
      </div>
    </>
  );
}
