import React from "react";
import { Chord } from "@/types";
import ChordButton from "@/components/ChordBank/ChordButton";

interface ChordListProps {
  chords: Chord[];
  onSelectChord: (chordName: string) => void;
  selectedChordName: string | null;
}

const ChordList: React.FC<ChordListProps> = ({
  chords,
  onSelectChord,
  selectedChordName,
}) => {
  return (
    <div className="overflow-x-auto pb-1">
      <ul className="flex items-center gap-1.5 min-w-fit">
        {chords.map((chord) => (
          <li key={chord.name}>
            <ChordButton
              name={chord.name}
              onClick={() => onSelectChord(chord.name)}
              isActive={selectedChordName === chord.name}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ChordList;
