"use client";

import React from "react";
import Link from "next/link";
import { usePreferences } from "@/contexts/PreferencesContext";
import { ChordView } from "@/components/ChordBank/ChordView";
import ContentCard from "@/components/ContentCard";
import { useInstrument } from "@/hooks/useInstrument";
import { getChordNotes, playChord } from "@/utils/chordUtils";
import { ArrowRightIcon, StarIcon } from "@heroicons/react/24/outline";

export default function FavoritesClient() {
  const { preferences, updatePreferences } = usePreferences();
  const { instrument, isLoading } = useInstrument(preferences.synthType);

  const handlePlayChord = (chordNotes: string[]) => {
    playChord(instrument, chordNotes);
  };

  const toggleFavorite = (index: number) => {
    const updatedFavorites = preferences.favoriteChords.filter(
      (_, i) => i !== index,
    );
    updatePreferences({ favoriteChords: updatedFavorites });
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 py-10">
      {preferences.favoriteChords.length === 0 ? (
        <div className="mx-auto max-w-2xl mt-8">
          <ContentCard
            title="No Favorites Yet"
            icon={<StarIcon className="w-5 h-5" />}
            headingLevel="h1"
          >
            <p className="text-base text-slate-400 mb-5">
              Your favorite chords collection is currently empty. Save chords
              from the Chord Bank or Scales workbench to build your personal
              reference sheet.
            </p>
            <Link
              href="/chords"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all shadow-[0_0_24px_-6px_rgba(0,132,255,0.75)]"
            >
              <span>Browse Chord Bank</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </ContentCard>
        </div>
      ) : (
        <div>
          <div className="mb-8 flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Favorite Chords
            </h1>
            <span className="font-mono text-xs bg-white/[0.06] border border-white/[0.1] px-2.5 py-1 rounded-full text-amber-300">
              {preferences.favoriteChords.length} saved
            </span>
          </div>
          {preferences.favoriteChords.map((favorite, index) => {
            const chordNotes = getChordNotes(
              parseInt(favorite.rootNote.alias),
              favorite.chord.pattern,
            );

            return (
              <ChordView
                key={index}
                note={favorite.rootNote}
                chord={favorite.chord}
                chordNotes={chordNotes}
                onPlay={handlePlayChord}
                onToggleFavorite={() => toggleFavorite(index)}
                isFavorite={true}
                isLoading={isLoading}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
