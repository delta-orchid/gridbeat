import React from "react";

interface NoteTextProps {
  note: string;
  className?: string;
}

/**
 * Renders musical note strings with optically sized/raised accidentals (♯, ♭)
 * while keeping the underlying DOM text identical for copy/paste and screen readers.
 */
export function NoteText({ note, className = "" }: NoteTextProps) {
  if (!note.includes("♯") && !note.includes("♭") && !note.includes("#")) {
    return <span className={className}>{note}</span>;
  }

  const parts = note.split(/([♯♭#])/);
  return (
    <span className={className}>
      {parts.map((part, i) =>
        part === "♯" || part === "♭" || part === "#" ? (
          <span key={i} className="gb-accidental">
            {part}
          </span>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        ),
      )}
    </span>
  );
}
