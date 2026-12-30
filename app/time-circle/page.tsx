import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowTopRightOnSquareIcon,
  CodeBracketIcon,
  CpuChipIcon,
  PlayIcon,
} from "@heroicons/react/24/outline";

export const metadata: Metadata = {
  title: "Time Circle: Instant Browser Backing Band & Chord Wheel | GridBeat",
  description:
    "Open a tab and start jamming. Time Circle is a free, zero-download browser chord wheel and backing track generator with instant piano, bass, drums, and multi-track MIDI export.",
  alternates: {
    canonical: "https://www.gridbeat.wiki/time-circle",
  },
};

export default function TimeCirclePage() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-x-clip pb-28">
      {/* Ambient background glow + subtle dot-grid matching /about */}
      <div className="pointer-events-none absolute inset-0 gb-grid-bg [mask-image:radial-gradient(ellipse_at_top,black_28%,transparent_72%)]" />
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[380px] w-[680px] rounded-full bg-gradient-to-tr from-cyan-500/15 via-blue-600/12 to-violet-600/15 blur-3xl" />

      <article className="relative mx-auto max-w-5xl px-6 pt-16 md:pt-20">
        {/* Hero */}
        <header className="max-w-3xl">
          <p className="gb-eyebrow text-cyan-400 mb-5">
            Tools · Free Browser App · No Download Needed
          </p>

          <h1 className="gb-display-hero text-white mb-6">
            Your instant browser backing band.{" "}
            <span className="gb-accent-text">
              Open a tab and start jamming.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-[1.75] max-w-[60ch] mb-8">
            <strong className="text-white font-semibold">Time Circle</strong> is
            an interactive chord wheel and groove generator that plays piano,
            bass, and drums straight from your browser. No downloads, no
            installers, and no sign-up. Just pick a groove, hit play, and hear
            harmony come alive in seconds.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://time-circle.gridbeat.wiki/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all shadow-[0_0_28px_-6px_rgba(0,132,255,0.8)] hover:shadow-[0_0_32px_-4px_rgba(0,240,255,0.7)]"
            >
              <PlayIcon className="w-4 h-4" />
              <span>Try Time Circle in Browser</span>
              <ArrowTopRightOnSquareIcon className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/delta-orchid/time-circle"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-slate-200 hover:text-white text-sm font-medium transition-colors"
            >
              <span>View on GitHub</span>
              <ArrowTopRightOnSquareIcon className="w-4 h-4" />
            </a>
          </div>
        </header>

        {/* Full-width Screenshot Showcase */}
        <figure className="mt-12 md:mt-14">
          <a
            href="https://time-circle.gridbeat.wiki/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block overflow-hidden rounded-2xl border border-white/[0.1] bg-slate-950/60 shadow-[0_24px_80px_-24px_rgba(0,132,255,0.35)] transition-all duration-300 hover:border-cyan-400/40 hover:shadow-[0_28px_90px_-20px_rgba(0,240,255,0.4)]"
          >
            <Image
              src="/time-circle-preview.png"
              alt="Time Circle interface showing a 12-bar blues chord wheel in A with comping piano, walking bass, Chicago shuffle drums, and spice controls"
              width={2000}
              height={1500}
              priority
              className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.01]"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-slate-950/80 px-5 py-3 text-xs sm:text-sm text-slate-300">
              <span>
                Click to launch Time Circle live. It runs 100% in your browser with no
                download required.
              </span>
              <span className="inline-flex items-center gap-1.5 text-cyan-400 font-medium group-hover:text-cyan-300 transition-colors">
                <span>Open live app</span>
                <ArrowTopRightOnSquareIcon className="w-4 h-4" />
              </span>
            </div>
          </a>
        </figure>

        {/* 01 · Instant Browser Jam */}
        <section className="border-t border-white/[0.08] pt-14 mt-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">
              01 · Instant Browser Jam
            </p>
            <h2 className="gb-display-title text-2xl text-white">
              No downloads. No plugins. Just press Play.
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <p>
              Most music tools make you download gigabytes of samples, configure
              audio drivers, or spin up a full DAW before you play a single
              note.{" "}
              <strong className="text-white font-semibold">Time Circle</strong>{" "}
              skips all of that. It runs directly in your browser via WebAssembly
              with a built-in procedural SoundFont engine (
              <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded">
                .sf2
              </code>
              ) generated in memory.
            </p>
            <p>
              The moment the tab opens, you have a responsive rhythm section
              ready to loop any progression while you practice guitar, keys,
              bass, or improvisation. Zero installs, zero accounts, zero
              friction.
            </p>

            <div className="pt-2">
              <a
                href="https://time-circle.gridbeat.wiki/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-cyan-300 transition-colors"
              >
                <span>Start jamming in your browser</span>
                <ArrowTopRightOnSquareIcon className="w-4 h-4 text-cyan-400" />
              </a>
            </div>
          </div>
        </section>

        {/* 02 · How It Works */}
        <section className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">02 · How It Works</p>
            <h2 className="gb-display-title text-2xl text-white">
              From blank tab to full groove in 4 steps
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <ol className="space-y-4 list-decimal list-outside pl-5 marker:text-cyan-400 marker:font-semibold">
              <li>
                <strong className="text-white font-semibold">
                  Pick a Form &amp; Key:
                </strong>{" "}
                Jump right in with 17 curated templates across Blues (Standard
                12-bar, Bird Blues, Chicago Slow Blues with{" "}
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded">
                  #IVdim7
                </code>
                ), Pop &amp; Rock (Pop Axis, 50s Doo-Wop, Andalusian cadence),
                and Soul &amp; R&amp;B (Royal Road, Neo-Soul gospel climbs,
                Motown grooves).
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Click the Wheel to Shape Chords:
                </strong>{" "}
                Tap any bar on the radial wheel to swap chord degrees, explore
                16 chord qualities (triads, 7ths, 9ths, 13ths, 7alt, m7b5), or
                subdivide a measure into 1, 2, or 4 chords.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Dial In Spice &amp; Turnarounds:
                </strong>{" "}
                Turn up the Spice slider and hit Mutate to inject secondary
                dominants, tritone substitutions, and altered tensions, or toggle
                authentic 2-bar turnarounds to keep the loop fresh.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Mix the Band &amp; Export MIDI:
                </strong>{" "}
                Customize piano/guitar comping, walking or electric bass, and
                drum grooves with swing from 50% straight to 75% heavy shuffle.
                When a groove clicks, export a multi-track{" "}
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded">
                  .mid
                </code>{" "}
                file straight into your DAW.
              </li>
            </ol>
          </div>
        </section>

        {/* 03 · Built for Real Practice */}
        <section className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">
              03 · Built for Real Practice
            </p>
            <h2 className="gb-display-title text-2xl text-white">
              A visual harmony lab under the hood
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <ul className="space-y-4">
              <li>
                <strong className="text-white font-semibold">
                  Interactive Clockwork Wheel:
                </strong>{" "}
                See 4, 8, 12, or 16 bars at a glance with harmonic color-coding
                and a real-time rotating playhead so you always feel where the
                turnaround is coming.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Dynamic Arranger Engine:
                </strong>{" "}
                Walking bass lines, Chicago shuffles, funk backbeats, neo-soul
                pocket comping, and automated drum fills that adapt to your
                changes in real time.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Studio-Grade MIDI Export:
                </strong>{" "}
                One-click Standard MIDI Files (SMF Format 1) with separate
                Conductor, Chords, Bass, and Drum tracks ready for Ableton,
                Logic, or any DAW.
              </li>
              <li>
                <Link
                  href="/ai"
                  className="text-cyan-400 hover:text-cyan-300 underline decoration-cyan-400/30 underline-offset-4 transition-colors font-semibold"
                >
                  AI &amp; MCP Integration:
                </Link>{" "}
                Connect Time Circle to AI assistants like Antigravity, Claude
                Desktop, or Cursor via the Model Context Protocol to compose and
                audition progressions together.
              </li>
            </ul>
          </div>
        </section>

        {/* 04 · Open Source & Beyond */}
        <section className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">
              04 · Open Source &amp; Beyond
            </p>
            <h2 className="gb-display-title text-2xl text-white">
              MIT licensed, desktop-ready, AI-connected
            </h2>
          </div>

          <div className="md:col-span-8 space-y-6 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <p>
              The browser edition is the fastest way to play, with no download needed.
              Everything is 100% open source under the MIT License, and if you
              ever want an offline studio tool, the exact same Rust engine also
              builds as a native 60 FPS desktop app for macOS, Linux, and
              Windows.
            </p>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              <a
                href="https://time-circle.gridbeat.wiki/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-white"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <PlayIcon className="w-5 h-5 text-cyan-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      Launch Time Circle Live
                    </p>
                    <p className="text-sm text-slate-400 truncate">
                      Instant browser web app, with no download or sign-up required
                    </p>
                  </div>
                </div>
                <ArrowTopRightOnSquareIcon className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 shrink-0 transition-colors" />
              </a>

              <a
                href="https://github.com/delta-orchid/time-circle"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-white"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <CodeBracketIcon className="w-5 h-5 text-blue-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      GitHub Repository
                    </p>
                    <p className="text-sm text-slate-400 truncate">
                      MIT open-source Rust/Wasm code &amp; optional native
                      desktop build
                    </p>
                  </div>
                </div>
                <ArrowTopRightOnSquareIcon className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 shrink-0 transition-colors" />
              </a>

              <Link
                href="/ai"
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-white"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <CpuChipIcon className="w-5 h-5 text-violet-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      Explore Music MCPs
                    </p>
                    <p className="text-sm text-slate-400 truncate">
                      Connect Time Circle to AI coding assistants &amp; DAW
                      workflows
                    </p>
                  </div>
                </div>
                <ArrowRightIcon className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 shrink-0 transition-colors" />
              </Link>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
