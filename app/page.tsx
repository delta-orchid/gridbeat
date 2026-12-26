import type { Metadata } from "next";
import Link from "next/link";
import { NOTES } from "@/constants";
import { NoteText } from "@/components/NoteText";
import {
  ArrowRightIcon,
  ArrowTopRightOnSquareIcon,
  ClockIcon,
  CpuChipIcon,
  HandRaisedIcon,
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
            <span>Open-Source Chord &amp; Scale Visualizer</span>
          </div>

          <h1 className="gb-display-hero text-white mb-6">
            See music on{" "}
            <span className="gb-accent-text">every grid.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-400 leading-[1.68] max-w-[54ch] mx-auto mb-9">
            Visualize chords, scales, and finger patterns across Launchpad,
            Ableton Push, piano, guitar, and ukulele—with real-time Web Audio
            synthesis right in your browser.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            <Link
              href="/chords"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all shadow-[0_0_28px_-6px_rgba(0,132,255,0.8)] hover:shadow-[0_0_32px_-4px_rgba(0,240,255,0.7)]"
            >
              <span>Explore Chord Bank</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link
              href="/scales"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-slate-200 hover:text-white text-sm font-medium transition-colors"
            >
              <span>Browse Scales</span>
            </Link>
            <Link
              href="/notes"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-transparent hover:bg-white/[0.05] border border-white/[0.08] text-slate-300 hover:text-white text-sm font-medium transition-colors"
            >
              <span>Learn Notes</span>
            </Link>
          </div>

          {/* Chromatic 12-note hardware strip preview */}
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-2.5 rounded-2xl bg-[#0b0f16]/90 border border-white/[0.08] shadow-2xl shadow-black/50 backdrop-blur-sm">
            {NOTES.map((note) => (
              <Link
                key={note.name}
                href="/notes"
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

        {/* Philosophy Bento Grid */}
        <section className="mt-20">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="gb-eyebrow text-cyan-400 mb-2">
                Why GridBeat
              </p>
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

        {/* Companion Tools & Ecosystem Bento Grid */}
        <section className="mt-20">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="gb-eyebrow text-violet-400 mb-2">
                Ecosystem
              </p>
              <h2 className="gb-display-title text-2xl sm:text-3xl text-white">
                Companion tools &amp; AI integrations
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Time Circle */}
            <article className="flex flex-col rounded-2xl bg-[#0d1118]/90 border border-white/[0.08] p-7 hover:border-cyan-400/30 transition-all group">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/15 to-blue-500/15 border border-white/[0.1] text-cyan-300 mb-5">
                <ClockIcon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-white mb-2">
                Time Circle
              </h3>
              <p className="text-[15px] text-slate-300 mb-4 leading-relaxed">
                Algorithmic harmony and backing track generator built in Rust
                and WebAssembly with procedural SoundFont audio and MIDI export.
              </p>
              <ul className="space-y-2 text-[14px] leading-relaxed text-slate-200/90 list-disc list-outside pl-4 marker:text-cyan-400/75 mb-6 flex-1">
                <li>17 presets across Blues, Pop/Rock, and Soul/R&amp;B.</li>
                <li>Radial clockwork wheel with dynamic harmonic mutation.</li>
                <li>Multi-track rhythm section (chords, bass, drums).</li>
              </ul>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 border-t border-white/[0.06] text-sm font-medium">
                <Link
                  href="/time-circle"
                  className="inline-flex items-center gap-1 whitespace-nowrap text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  Learn More <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="https://time-circle.gridbeat.wiki/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 whitespace-nowrap text-slate-300 hover:text-white transition-colors"
                >
                  Live App <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>

            {/* Pento Beat */}
            <article className="flex flex-col rounded-2xl bg-[#0d1118]/90 border border-white/[0.08] p-7 hover:border-blue-400/30 transition-all group">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 border border-white/[0.1] text-blue-300 mb-5">
                <HandRaisedIcon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-white mb-2">
                Pento Beat
              </h3>
              <p className="text-[15px] text-slate-300 mb-4 leading-relaxed">
                Train your rhythmic pocket and internalize pentatonic scales
                using webcam hand tracking powered by MediaPipe and Tone.js.
              </p>
              <ul className="space-y-2 text-[14px] leading-relaxed text-slate-200/90 list-disc list-outside pl-4 marker:text-blue-400/75 mb-6 flex-1">
                <li>100% in-browser hand landmark computer vision.</li>
                <li>Major, Minor, and Egyptian Pentatonic voicings.</li>
                <li>Millisecond timing evaluator + keyboard fallback.</li>
              </ul>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 border-t border-white/[0.06] text-sm font-medium">
                <Link
                  href="/pento-beat"
                  className="inline-flex items-center gap-1 whitespace-nowrap text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  Learn More <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="https://pentobeat.gridbeat.wiki/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 whitespace-nowrap text-slate-300 hover:text-white transition-colors"
                >
                  Live App <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://github.com/delta-orchid/pento-beat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 whitespace-nowrap text-slate-300 hover:text-white transition-colors"
                >
                  GitHub <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>

            {/* AI & Music MCPs */}
            <article className="flex flex-col rounded-2xl bg-[#0d1118]/90 border border-white/[0.08] p-7 hover:border-violet-400/30 transition-all group">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/15 to-cyan-500/15 border border-white/[0.1] text-violet-300 mb-5">
                <CpuChipIcon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-white mb-2">
                AI &amp; Music MCPs
              </h3>
              <p className="text-[15px] text-slate-300 mb-4 leading-relaxed">
                Connect Claude, Cursor, Antigravity, and Windsurf directly to
                deterministic chord math and generative rhythm engines via MCP.
              </p>
              <ul className="space-y-2 text-[14px] leading-relaxed text-slate-200/90 list-disc list-outside pl-4 marker:text-violet-400/75 mb-6 flex-1">
                <li>GridBeat MCP: exact chord shapes &amp; PDF sheets.</li>
                <li>Time Circle MCP: 15 harmony &amp; MIDI export tools.</li>
                <li>Zero-hallucination music theory with live sync.</li>
              </ul>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 border-t border-white/[0.06] text-sm font-medium">
                <Link
                  href="/mcps"
                  className="inline-flex items-center gap-1 whitespace-nowrap text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  Explore MCPs <ArrowRightIcon className="w-3.5 h-3.5" />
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
      </div>
    </div>
  );
}
