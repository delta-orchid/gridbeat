import type { Metadata } from "next";
import NotesClient from "./Client";

export const metadata: Metadata = {
    title: "Music Basics — Notes & Grid Fundamentals | GridBeat",
    description: "Build your music theory foundation with interactive notes, sharps, flats, octaves, and visual grid layouts with playable Web Audio.",
    alternates: {
        canonical: "https://www.gridbeat.wiki/basics",
    },
}

export default function NotesPage() {
    return <NotesClient />;
}
