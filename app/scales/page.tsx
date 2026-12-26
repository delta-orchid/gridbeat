import type { Metadata } from "next";
import ScalesClient from "./Client";

export const metadata: Metadata = {
    title: "Practice Scales & Diatonic Chords | GridBeat",
    description: "Practice musical scales and their matching diatonic chords across grid controllers, piano, guitar, and ukulele.",
    alternates: {
        canonical: "https://www.gridbeat.wiki/scales",
    },
}

export default function ScalesPage() {
    return <ScalesClient />;
}
