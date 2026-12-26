import React from "react";
import { NoteText } from "@/components/NoteText";

interface ChordButtonProps {
  name: string;
  onClick: () => void;
  isActive: boolean;
}

const ChordButton: React.FC<ChordButtonProps> = ({
  name,
  onClick,
  isActive,
}) => {
  return (
    <button
      onClick={onClick}
      className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm gb-data whitespace-nowrap border transition-all duration-150 cursor-pointer ${
        isActive
          ? "bg-blue-500/20 text-cyan-200 border-cyan-400/50 shadow-[0_0_16px_-4px_rgba(0,240,255,0.45)]"
          : "bg-white/[0.04] text-slate-300 border-white/[0.08] hover:bg-white/[0.09] hover:border-white/[0.16] hover:text-white"
      }`}
    >
      <NoteText note={name} />
    </button>
  );
};

export default ChordButton;
