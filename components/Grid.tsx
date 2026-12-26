"use client";

import React, { useEffect } from "react";
import { Interval, SynthType, Scale } from "@/types";
import { usePreferences } from "@/contexts/PreferencesContext";
import { getNoteHighlight } from "@/utils/NoteHighlighter";
import { PianoSamplerSingleton } from "@/utils/PianoSamplerSingleton";
import * as Tone from "tone";
import { useInstrument } from "@/hooks/useInstrument";
import LoadingSpinner from "@/components/LoadingSpinner";
import { NoteText } from "@/components/NoteText";
import {
  GridCell,
  buildLaunchpadGrid,
  buildPushGrid,
  getCellPitch,
} from "@/utils/gridUtils";

interface GridProps {
  pattern?: Interval;
  rootNote?: number;
  synthType?: SynthType;
  controller?: "launchpad" | "push";
  scale?: Scale;
  scaleRootNote?: number;
  showHeader?: boolean;
  props?: {
    visible?: boolean;
    width?: number;
  };
}

const Grid: React.FC<GridProps> = ({
  pattern,
  rootNote,
  synthType: propsSynthType = undefined,
  controller = "launchpad",
  scale,
  scaleRootNote,
  showHeader = false,
  props,
}) => {
  const { preferences } = usePreferences();
  const activeSynthType = propsSynthType ?? preferences.synthType;
  const { instrument, isLoading } = useInstrument(activeSynthType);

  useEffect(() => {
    PianoSamplerSingleton.getInstance();
  }, []);

  const playNote = async (cell: GridCell) => {
    await Tone.start();

    if (instrument) {
      const noteWithOctave = getCellPitch(cell);
      instrument.triggerAttackRelease(noteWithOctave, "8n");
    }
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  const isVisible =
    props?.visible ?? preferences.visibleInstruments.includes(controller);

  if (!isVisible) {
    return null;
  }

  const grid =
    controller === "push"
      ? buildPushGrid({
          pushMode: preferences.pushMode,
          pushLayout: preferences.pushLayout,
          rootNote,
          scaleRootNote,
          scale,
          pattern,
        })
      : buildLaunchpadGrid(props?.width ?? preferences.gridWidth);

  const headerLabel = controller === "push" ? "Push" : "Launchpad";

  return (
    <div className="inline-flex flex-col">
      {showHeader && (
        <div className="gb-eyebrow text-[10px] text-slate-400 mb-1.5 ml-1">
          {headerLabel}
        </div>
      )}
      <div className="inline-flex flex-col gap-1.5 p-3 rounded-2xl bg-[#070a0f] border border-white/[0.09] shadow-inner shadow-black/70">
        {[...grid].reverse().map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-1.5">
            {row.map((cell, columnIndex) => {
              const highlight =
                pattern && rootNote !== undefined
                  ? getNoteHighlight(cell.note, pattern, rootNote)
                  : { opacity: 1 };

              return (
                <button
                  type="button"
                  key={`${rowIndex}-${columnIndex}`}
                  className="w-12 h-12 flex items-center justify-center rounded-lg border border-black/30 gb-data text-xs font-semibold cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_2px_4px_rgba(0,0,0,0.45)] transition-transform duration-100 hover:scale-[1.04] hover:saturate-[1.5] active:scale-[0.95] select-none"
                  style={{
                    backgroundColor: cell.note.color,
                    color: cell.note.textColor,
                    opacity: highlight.opacity,
                    filter: highlight.filter,
                  }}
                  onClick={() => playNote(cell)}
                >
                  <NoteText note={cell.note.name} />
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Grid;
