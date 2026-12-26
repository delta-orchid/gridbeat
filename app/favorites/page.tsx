import type { Metadata } from "next";
import FavoritesClient from "./Client";

export const metadata: Metadata = {
    title: "Favorite Chords — Personal Practice Library | GridBeat",
    description: "Access your personalized collection of favorite chords to build progressions and practice daily.",
    alternates: {
        canonical: "https://www.gridbeat.wiki/favorites",
    },
}

export default function FavoritesPage() {
    return <FavoritesClient />;
}
