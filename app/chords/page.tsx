import ChordBank from "@/components/ChordBank";
import type {Metadata} from "next";

export const metadata: Metadata = {
    title: "Practice Chords — Interactive Chord Bank | GridBeat",
    description: "Practice and master musical chords across Launchpad, Push, piano, guitar, and ukulele with real-time audio and favorites.",
    alternates: {
        canonical: "https://www.gridbeat.wiki/chords",
    },
}


export default function ChordsHome() {
  return (
    <div>
      <ChordBank />
    </div>
  );
}
