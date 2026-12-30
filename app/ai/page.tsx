import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowTopRightOnSquareIcon,
} from "@heroicons/react/24/outline";

export const metadata: Metadata = {
  title: "AI Music Tools & MCPs: Learn Faster with AI | GridBeat",
  description:
    "Get better at music faster with AI. Connect Claude, Cursor, Antigravity, or Windsurf to GridBeat and Time Circle MCP servers for zero-hallucination chord shapes, printable PDF practice sheets, custom backing tracks, and MIDI export.",
  alternates: {
    canonical: "https://www.gridbeat.wiki/ai",
  },
};

export default function AIPage() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-x-clip pb-28">
      {/* Ambient background glow + subtle dot-grid matching /about */}
      <div className="pointer-events-none absolute inset-0 gb-grid-bg [mask-image:radial-gradient(ellipse_at_top,black_28%,transparent_72%)]" />
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[380px] w-[680px] rounded-full bg-gradient-to-tr from-cyan-500/15 via-blue-600/12 to-violet-600/15 blur-3xl" />

      <article className="relative mx-auto max-w-5xl px-6 pt-16 md:pt-20">
        {/* Hero */}
        <header className="max-w-3xl">
          <p className="gb-eyebrow text-cyan-400 mb-5">
            AI Music Tools · Model Context Protocol
          </p>

          <h1 className="gb-display-hero text-white mb-6">
            Learn music faster with AI.{" "}
            <span className="gb-accent-text">
              Zero hallucinated frets, real audio, instant PDFs.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-[1.75] max-w-[60ch] mb-8">
            AI assistants are great at explaining concepts, but on their own
            they frequently hallucinate guitar frets, invent impossible piano
            fingerings, and can&apos;t play audio.{" "}
            <strong className="text-white font-semibold">
              GridBeat&apos;s Music MCPs
            </strong>{" "}
            connect Claude, Cursor, Antigravity, and Windsurf to deterministic
            music theory engines, turning your AI into a reliable, hands-on
            practice partner.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/delta-orchid/gridbeat-mcp"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all shadow-[0_0_28px_-6px_rgba(0,132,255,0.8)] hover:shadow-[0_0_32px_-4px_rgba(0,240,255,0.7)]"
            >
              <span>GridBeat MCP on GitHub</span>
              <ArrowTopRightOnSquareIcon className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/delta-orchid/time-circle-mcp"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-slate-200 hover:text-white text-sm font-medium transition-colors"
            >
              <span>Time Circle MCP on GitHub</span>
              <ArrowTopRightOnSquareIcon className="w-4 h-4" />
            </a>
          </div>
        </header>

        {/* 01 · What You Can Ask */}
        <section className="border-t border-white/[0.08] pt-14 mt-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">
              01 · What You Can Ask
            </p>
            <h2 className="gb-display-title text-2xl text-white">
              Plain English in. Practice material out.
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <p>
              Once connected, ask your AI assistant in natural language to build
              tailored practice material in seconds:
            </p>

            <ul className="space-y-3">
              <li className="border-l-2 border-cyan-400/50 pl-4 italic text-slate-200">
                &ldquo;Generate a printable PDF chord sheet for Autumn Leaves on
                Novation Launchpad and Guitar.&rdquo;
              </li>
              <li className="border-l-2 border-cyan-400/50 pl-4 italic text-slate-200">
                &ldquo;Show me exact finger positions for a Cmaj9 chord across
                Ableton Push, piano, and ukulele.&rdquo;
              </li>
              <li className="border-l-2 border-cyan-400/50 pl-4 italic text-slate-200">
                &ldquo;Build a 12-bar blues backing track in G with walking
                bass, add harmonic spice, and export a multi-track MIDI
                file.&rdquo;
              </li>
              <li className="border-l-2 border-cyan-400/50 pl-4 italic text-slate-200">
                &ldquo;Turn this pop progression into a neo-soul turnaround and
                play it live in Time Circle.&rdquo;
              </li>
            </ul>
          </div>
        </section>

        {/* 02 · GridBeat MCP */}
        <section className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">02 · GridBeat MCP</p>
            <h2 className="gb-display-title text-2xl text-white">
              Deterministic chord shapes &amp; printable PDFs
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <p>
              <strong className="text-white font-semibold">gridbeat-mcp</strong>{" "}
              connects Claude Desktop, Cursor, Antigravity, and Windsurf
              directly to the GridBeat Chord Shapes engine, replacing guessed
              voicings with exact calculations and publication-ready vector PDF
              sheets.
            </p>

            <ul className="space-y-4">
              <li>
                <strong className="text-white font-semibold">
                  Deterministic Multi-Instrument Lookup:
                </strong>{" "}
                Query exact note intervals, pitches, and active finger
                coordinates via{" "}
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  get_chord_shapes
                </code>{" "}
                across 8×8 pad matrices (Novation Launchpad, Ableton Push in
                chromatic and scale-locked inKey modes), fretboards (Guitar,
                Ukulele), and piano keyboards.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Space-Maximized Vector PDF Engine:
                </strong>{" "}
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  generate_chord_sheet_pdf
                </code>{" "}
                uses a dynamic 2D layout optimizer to maximize diagram size and
                eliminate wasted margins.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Chord Deduplication &amp; Progression Headers:
                </strong>{" "}
                Repeated chords are automatically deduplicated into unique
                diagrams while keeping the full progression sequence clear in
                the header.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Studio &amp; Print Themes:
                </strong>{" "}
                Render crisp charts in full color, ink-saving black &amp; white,
                or high-contrast dark themes for US Letter or A4 paper.
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm">
              <a
                href="https://github.com/delta-orchid/gridbeat-mcp"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
              >
                <span>GridBeat MCP GitHub</span>
                <ArrowTopRightOnSquareIcon className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/delta-orchid/gridbeat/blob/main/API.md"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
              >
                <span>Chord Shapes API Docs</span>
                <ArrowTopRightOnSquareIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* 03 · Time Circle MCP */}
        <section className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">
              03 · Time Circle MCP
            </p>
            <h2 className="gb-display-title text-2xl text-white">
              AI-driven harmony, backing tracks &amp; MIDI
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <p>
              <strong className="text-white font-semibold">
                time-circle-mcp
              </strong>{" "}
              bridges AI assistants with{" "}
              <Link
                href="/time-circle"
                className="text-cyan-400 hover:text-cyan-300 underline decoration-cyan-400/30 underline-offset-4 transition-colors font-medium"
              >
                Time Circle
              </Link>
              , giving agents 15 specialized tools, 3 structured resources, and 3
              workflow prompts for chord progression composition, groove
              arranging, and multi-track MIDI export.
            </p>

            <ul className="space-y-4">
              <li>
                <strong className="text-white font-semibold">
                  Algorithmic Harmony &amp; Form Presets:
                </strong>{" "}
                Choose from 17 curated templates across Blues, Pop &amp; Rock,
                and Soul &amp; R&amp;B. Subdivide measures, edit 16 chord
                qualities, and transpose keys on the fly.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Dynamic Harmonic Mutation &amp; Turnarounds:
                </strong>{" "}
                Dial in harmonic spice (0.0 to 1.0) to inject secondary
                dominants, tritone substitutions, and altered tensions, or
                trigger authentic 2-bar turnarounds.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Multi-Track Virtual Rhythm Section:
                </strong>{" "}
                Arrange 10 keyboard and guitar comping instruments across 8
                styles, upright and electric bass lines, and 9 drum grooves with
                variable swing (50% straight to 75% shuffle).
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Live Visual Bridge &amp; Headless Mode:
                </strong>{" "}
                Run headless for fast background tasks or connect over WebSocket
                (
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  ws://127.0.0.1:3847
                </code>
                ) to the live browser app for synchronized wheel display and
                low-latency audio playback.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Studio-Grade MIDI Export:
                </strong>{" "}
                Render Standard MIDI Files (SMF Format 1) with dedicated
                Conductor, Harmony, Bass, and Drum tracks straight to disk for
                any DAW.
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm">
              <a
                href="https://github.com/delta-orchid/time-circle-mcp"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
              >
                <span>Time Circle MCP GitHub</span>
                <ArrowTopRightOnSquareIcon className="w-4 h-4" />
              </a>
              <Link
                href="/time-circle"
                className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
              >
                <span>Learn About Time Circle</span>
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </Link>
              <a
                href="https://time-circle.gridbeat.wiki/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
              >
                <span>Launch Time Circle Live</span>
                <ArrowTopRightOnSquareIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
