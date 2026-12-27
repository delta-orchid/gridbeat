import type { Metadata } from "next";
import Link from "next/link";
import { Geist, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { PreferencesProvider } from "@/contexts/PreferencesContext";
import { Menu } from "@/components/Menu";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GridBeat — Interactive Tools to Learn & Practice Music Faster",
  description:
    "Learn music better and faster with GridBeat's open-source suite: practice chords, scales, and grid basics across every instrument, jam and loop with Time Circle, Pento Beat, and Loop Bro, and accelerate your progress with AI-powered Music MCPs.",
  icons: {
    icon: [
      {
        url: "/favicon.ico",
      },
      {
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
      },
    ],
    other: [
      {
        rel: "android-chrome-192x192",
        url: "/android-chrome-192x192.png",
      },
      {
        rel: "android-chrome-512x512",
        url: "/android-chrome-512x512.png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${geistSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex flex-col min-h-screen bg-[var(--background)] text-[var(--foreground)] font-sans antialiased selection:bg-cyan-500/30 selection:text-cyan-100">
        <PreferencesProvider>
          <Menu />
          <main className="flex-1 pt-16 hidden md:block">{children}</main>
        </PreferencesProvider>
        <footer className="hidden md:block border-t border-white/[0.08] py-6 px-6 text-xs text-slate-500">
          <div className="mx-auto max-w-5xl flex items-center justify-between gap-4">
            <p>
              © 2027{" "}
              <a
                href="https://www.macron1.io/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400 transition-colors"
              >
                Leonid Medovyy
              </a>
            </p>
            <Link
              href="/about"
              className="hover:text-cyan-400 transition-colors"
            >
              About
            </Link>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
