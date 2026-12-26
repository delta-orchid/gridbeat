import type { Metadata } from "next";
import Link from "next/link";
import { NOTES } from "@/constants";
import { NoteText } from "@/components/NoteText";
import {
  AcademicCapIcon,
  ArrowRightIcon,
  ArrowTopRightOnSquareIcon,
  CpuChipIcon,
  FireIcon,
  MusicalNoteIcon,
  SparklesIcon,
  Squares2X2Icon,
} from "@heroicons/react/24/outline";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.gridbeat.wiki",
  },
};

export default function Home() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-x-clip pb-24">
      {/* Ambient background glow + subtle dot-grid */}
      <div className="pointer-events-none absolute inset-0 gb-grid-bg [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full bg-gradient-to-tr from-cyan-500/18 via-blue-600/15 to-violet-600/18 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 pt-16 md:pt-20">
        {/* Hero */}
        <section className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] px-3.5 py-1.5 gb-eyebrow text-cyan-300 mb-6 backdrop-blur-sm">
            <SparklesIcon className="w-3.5 h-3.5" />
            <span>Interactive Music Learning &amp; Practice Suite</span>
          </div>

          <h1 className="gb-display-hero text-white mb-6">
            Learn music faster.{" "}
            <span className="gb-accent-text">Practice smarter.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-400 leading-[1.68] max-w-[58ch] mx-auto mb-9">
            Open-source tools built to make you a better musician—master theory
            with visual grid tools and Time Circle, practice daily with chords,
            scales, and Pento Beat, and accelerate your progress with AI-powered
            Music MCPs.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            <Link
              href="/chords"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all shadow-[0_0_28px_-6px_rgba(0,132,255,0.8)] hover:shadow-[0_0_32px_-4px_rgba(0,240,255,0.7)]"
            >
              <span>Start Practicing</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link
              href="/basics"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-slate-200 hover:text-white text-sm font-medium transition-colors"
            >
              <span>Explore Basics</span>
            </Link>
            <Link
              href="/mcps"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-transparent hover:bg-white/[0.05] border border-white/[0.08] text-slate-300 hover:text-white text-sm font-medium transition-colors"
            >
              <span>Learn with AI</span>
            </Link>
          </div>

          {/* Chromatic 12-note hardware strip preview */}
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-2.5 rounded-2xl bg-[#0b0f16]/90 border border-white/[0.08] shadow-2xl shadow-black/50 backdrop-blur-sm">
            {NOTES.map((note) => (
              <Link
                key={note.name}
                href="/basics"
                title={`Explore ${note.name}`}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center gb-data text-xs font-semibold border border-black/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_2px_4px_rgba(0,0,0,0.45)] transition-transform duration-150 hover:-translate-y-0.5 hover:scale-105 select-none"
                style={{
                  backgroundColor: note.color,
                  color: note.textColor,
                }}
              >
                <NoteText note={note.name} />
              </Link>
            ))}
          </div>
        </section>

        {/* 3-Pillar Interactive Suite */}
        <section className="mt-20">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="gb-eyebrow text-cyan-400 mb-2">
                The Learning Suite
              </p>
              <h2 className="gb-display-title text-2xl sm:text-3xl text-white">
                Everything you need to improve
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Pillar 1: Master Theory */}
            <article className="relative flex flex-col rounded-2xl bg-[#0d1118]/90 border border-white/[0.08] p-7 hover:border-cyan-400/30 transition-all overflow-hidden">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/15 to-blue-500/15 border border-cyan-400/20 text-cyan-300 mb-5">
                <AcademicCapIcon className="w-5 h-5" />
              </div>
              <p className="gb-eyebrow text-cyan-400 mb-1.5">01 · Theory</p>
              <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-white mb-2">
                Master Theory Visually
              </h3>
              <p className="text-[15px] text-slate-300 mb-4 leading-relaxed">
                See how notes, intervals, and chord progressions actually work
                using interactive grid layouts and the{" "}
                <strong className="text-white">Time Circle</strong> harmony
                wheel.
              </p>
              <ul className="space-y-2 text-[14px] leading-relaxed text-slate-200/90 list-disc list-outside pl-4 marker:text-cyan-400/75 mb-6 flex-1">
                <li>
                  Interactive 12-note grid foundations, sharps, flats, and
                  octaves.
                </li>
                <li>
                  Time Circle radial wheel with 17 Blues, Pop, and Soul presets.
                </li>
                <li>
                  Real-time Web Audio playback, harmonic spice, and MIDI export.
                </li>
              </ul>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 border-t border-white/[0.06] text-sm font-medium">
                <Link
                  href="/basics"
                  className="inline-flex items-center gap-1 whitespace-nowrap text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  Learn Basics <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/time-circle"
                  className="inline-flex items-center gap-1 whitespace-nowrap text-slate-300 hover:text-white transition-colors"
                >
                  Time Circle <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="https://time-circle.gridbeat.wiki/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 whitespace-nowrap text-slate-400 hover:text-white transition-colors"
                >
                  Live App <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>

            {/* Pillar 2: Daily Practice */}
            <article className="relative flex flex-col rounded-2xl bg-[#0d1118]/90 border border-white/[0.08] p-7 hover:border-blue-400/30 transition-all overflow-hidden">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent" />
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 border border-blue-400/20 text-blue-300 mb-5">
                <FireIcon className="w-5 h-5" />
              </div>
              <p className="gb-eyebrow text-blue-400 mb-1.5">02 · Practice</p>
              <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-white mb-2">
                Build Daily Muscle Memory
              </h3>
              <p className="text-[15px] text-slate-300 mb-4 leading-relaxed">
                Turn theory into reflexes with multi-instrument{" "}
                <strong className="text-white">Chords</strong> &amp;{" "}
                <strong className="text-white">Scales</strong> plus{" "}
                <strong className="text-white">Pento Beat</strong> rhythm
                training.
              </p>
              <ul className="space-y-2 text-[14px] leading-relaxed text-slate-200/90 list-disc list-outside pl-4 marker:text-blue-400/75 mb-6 flex-1">
                <li>
                  Practice shapes across Launchpad, Push, Piano, Guitar, and
                  Ukulele.
                </li>
                <li>
                  Pento Beat webcam hand-tracking locks in timing and pentatonic
                  scales.
                </li>
                <li>
                  Bookmark your go-to voicings in a personal Favorites library.
                </li>
              </ul>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 border-t border-white/[0.06] text-sm font-medium">
                <Link
                  href="/chords"
                  className="inline-flex items-center gap-1 whitespace-nowrap text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  Chords <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/scales"
                  className="inline-flex items-center gap-1 whitespace-nowrap text-slate-300 hover:text-white transition-colors"
                >
                  Scales <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/pento-beat"
                  className="inline-flex items-center gap-1 whitespace-nowrap text-slate-300 hover:text-white transition-colors"
                >
                  Pento Beat <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>

            {/* Pillar 3: Learn Faster with AI */}
            <article className="relative flex flex-col rounded-2xl bg-[#0d1118]/90 border border-white/[0.08] p-7 hover:border-violet-400/30 transition-all overflow-hidden">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/30 to-transparent" />
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/15 to-cyan-500/15 border border-violet-400/20 text-violet-300 mb-5">
                <CpuChipIcon className="w-5 h-5" />
              </div>
              <p className="gb-eyebrow text-violet-400 mb-1.5">
                03 · AI Tools
              </p>
              <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-white mb-2">
                Get Better Faster with AI
              </h3>
              <p className="text-[15px] text-slate-300 mb-4 leading-relaxed">
                Connect Claude, Cursor, Antigravity, or Windsurf to
                deterministic Music MCPs—turning AI into an accurate practice
                partner.
              </p>
              <ul className="space-y-2 text-[14px] leading-relaxed text-slate-200/90 list-disc list-outside pl-4 marker:text-violet-400/75 mb-6 flex-1">
                <li>
                  Zero-hallucination chord shapes and fingerings for every
                  instrument.
                </li>
                <li>
                  Generate printable vector PDF chord sheets from plain English.
                </li>
                <li>
                  Build custom backing tracks and export multi-track MIDI to
                  your DAW.
                </li>
              </ul>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 border-t border-white/[0.06] text-sm font-medium">
                <Link
                  href="/mcps"
                  className="inline-flex items-center gap-1 whitespace-nowrap text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  Explore AI Tools <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="https://github.com/delta-orchid/gridbeat-mcp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 whitespace-nowrap text-slate-300 hover:text-white transition-colors"
                >
                  gridbeat-mcp{" "}
                  <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://github.com/delta-orchid/time-circle-mcp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 whitespace-nowrap text-slate-300 hover:text-white transition-colors"
                >
                  time-circle-mcp{" "}
                  <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* Philosophy Bento Grid */}
        <section className="mt-20">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="gb-eyebrow text-violet-400 mb-2">Why GridBeat</p>
              <h2 className="gb-display-title text-2xl sm:text-3xl text-white">
                Built for intuition, not memorization
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <article className="relative rounded-2xl bg-[#0d1118]/90 border border-white/[0.08] p-7 hover:border-white/[0.16] transition-colors overflow-hidden">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent" />
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/12 border border-cyan-400/20 text-cyan-300 mb-5">
                <MusicalNoteIcon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-white mb-2.5">
                The Truth About Music
              </h3>
              <p className="text-[15px] text-slate-300 mb-4 leading-relaxed">
                Just like human language, music is an{" "}
                <a
                  href="https://www.amazon.com/Language-Instinct-How-Mind-Creates/dp/1491514981"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-cyan-300 underline decoration-cyan-400/30 underline-offset-4"
                >
                  instinct
                </a>
                . Anyone can learn to play, regardless of age or background.
              </p>
              <ul className="space-y-2 text-[14px] leading-relaxed text-slate-200/90 list-disc list-outside pl-4 marker:text-cyan-400/80">
                <li>Music unifies and equalizes people everywhere.</li>
                <li>Learning is simpler than it seems—just start.</li>
                <li>Treat it as a marathon, not a sprint.</li>
              </ul>
            </article>

            <article className="relative rounded-2xl bg-[#0d1118]/90 border border-white/[0.08] p-7 hover:border-white/[0.16] transition-colors overflow-hidden">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/25 to-transparent" />
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/12 border border-blue-400/20 text-blue-300 mb-5">
                <SparklesIcon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-white mb-2.5">
                Start With Electronic Music
              </h3>
              <p className="text-[15px] text-slate-300 mb-4 leading-relaxed">
                Separate music theory from mechanical instrument hurdles so you
                can make music right away.
              </p>
              <ul className="space-y-2 text-[14px] leading-relaxed text-slate-200/90 list-disc list-outside pl-4 marker:text-blue-400/80">
                <li>Learn one layout, play hundreds of instruments.</li>
                <li>Build rhythm, looping, and sound design skills fast.</li>
                <li>Transfer theory directly to guitar and piano.</li>
              </ul>
            </article>

            <article className="relative rounded-2xl bg-[#0d1118]/90 border border-white/[0.08] p-7 hover:border-white/[0.16] transition-colors overflow-hidden">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/25 to-transparent" />
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/12 border border-violet-400/20 text-violet-300 mb-5">
                <Squares2X2Icon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-white mb-2.5">
                Use Grid Controllers
              </h3>
              <p className="text-[15px] text-slate-300 mb-4 leading-relaxed">
                Isomorphic pads like the Novation Launchpad turn chords into
                repeatable geometric shapes.
              </p>
              <ul className="space-y-2 text-[14px] leading-relaxed text-slate-200/90 list-disc list-outside pl-4 marker:text-violet-400/80">
                <li>
                  Affordable from{" "}
                  <a
                    href="https://us.novationmusic.com/products/launchpad-mini-mk3"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:text-cyan-300 underline decoration-cyan-400/30 underline-offset-4"
                  >
                    $99
                  </a>{" "}
                  to{" "}
                  <a
                    href="https://us.novationmusic.com/products/launchpad-pro-mk3"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:text-cyan-300 underline decoration-cyan-400/30 underline-offset-4"
                  >
                    $299
                  </a>{" "}
                  new.
                </li>
                <li>Familiar grid layout if you already type.</li>
                <li>Play keys, strings, and drums on one surface.</li>
              </ul>
            </article>
          </div>
        </section>
      </div>
    </div>
  );
}
