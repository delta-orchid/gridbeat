import type { Metadata } from "next";
import Link from "next/link";
import PlayableNoteStrip from "@/components/PlayableNoteStrip";
import {
  ArrowRightIcon,
  ArrowTopRightOnSquareIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.gridbeat.wiki",
  },
};

const PRACTICE_ITEMS = [
  {
    href: "/basics",
    title: "Basics",
    description:
      "Interactive 12-note grid foundations, sharps, flats, and octaves.",
  },
  {
    href: "/chords",
    title: "Chords",
    description:
      "Multi-instrument chord bank with live audio across Launchpad, Push, Piano, Guitar, and Ukulele.",
  },
  {
    href: "/scales",
    title: "Scales",
    description:
      "Interactive scale explorer and diatonic chord progressions for every key.",
  },
  {
    href: "/favorites",
    title: "Favorites",
    description:
      "Bookmark your go-to chord voicings in a personal practice library.",
  },
] as const;

interface ToolItem {
  href: string;
  title: string;
  badge: string;
  description: string;
  externalHref?: string;
  externalLabel?: string;
}

const TOOL_ITEMS: readonly ToolItem[] = [
  {
    href: "/time-circle",
    title: "Time Circle",
    badge: "Browser App",
    description:
      "Instant browser backing band and chord wheel with piano, bass, drums, and MIDI export.",
    externalHref: "https://time-circle.gridbeat.wiki/",
    externalLabel: "Live App",
  },
  {
    href: "/pento-beat",
    title: "Pento Beat",
    badge: "Browser App",
    description:
      "Webcam rhythm and pentatonic trainer that turns 1–5 fingers into quantized piano riffs.",
    externalHref: "https://pentobeat.gridbeat.wiki/",
    externalLabel: "Live App",
  },
  {
    href: "/loop-bro",
    title: "Loop Bro",
    badge: "VST3 / AU / macOS",
    description:
      "Hands-free, auto-triggered audio looper built for Ableton Live and Push 3.",
    externalHref: "https://github.com/delta-orchid/loop-bro",
    externalLabel: "GitHub",
  },
  {
    href: "/groovebox",
    title: "Groovebox",
    badge: "Max for Live · Push",
    description:
      "Four Max for Live tools (DrumBud, Pattern King, SuperArp, and MasterDJFX) built for real-time freestyle jamming on Ableton Push.",
  },
  {
    href: "/scratch-tools",
    title: "Scratch Tools",
    badge: "Max for Live",
    description:
      "Lightweight, low-latency 1-shot scratch instrument with 4 MIDI-mappable slices and instant choke groups.",
    externalHref: "https://github.com/delta-orchid/scratch-tools",
    externalLabel: "GitHub",
  },
  {
    href: "/groover",
    title: "Groover",
    badge: "macOS / Linux / Windows",
    description:
      "Native Rust Auto DJ mixer with automatic BPM detection, 15 DSP transitions, and background MP3 export.",
    externalHref: "https://github.com/delta-orchid/groover",
    externalLabel: "GitHub",
  },
];

const AI_ITEMS = [
  {
    href: "https://github.com/delta-orchid/gridbeat-mcp",
    title: "GridBeat MCP",
    code: "gridbeat-mcp",
    description:
      "Deterministic multi-instrument chord shapes and space-maximized printable vector PDF sheets.",
  },
  {
    href: "https://github.com/delta-orchid/time-circle-mcp",
    title: "Time Circle MCP",
    code: "time-circle-mcp",
    description:
      "AI-driven chord progressions, virtual rhythm section backing tracks, and multi-track MIDI export.",
  },
] as const;

export default function Home() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-x-clip pb-28">
      {/* Ambient background glow + subtle dot-grid matching /about and /ai */}
      <div className="pointer-events-none absolute inset-0 gb-grid-bg [mask-image:radial-gradient(ellipse_at_top,black_28%,transparent_72%)]" />
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[380px] w-[680px] rounded-full bg-gradient-to-tr from-cyan-500/15 via-blue-600/12 to-violet-600/15 blur-3xl" />

      <article className="relative mx-auto max-w-5xl px-6 pt-16 md:pt-20">
        {/* Centered Hero */}
        <header className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] px-3.5 py-1.5 gb-eyebrow text-cyan-300 mb-6 backdrop-blur-sm">
            <SparklesIcon className="w-3.5 h-3.5" />
            <span>Open-Source Music Learning &amp; Practice Suite</span>
          </div>

          <h1 className="gb-display-hero text-white mb-6">
            Learn music faster.{" "}
            <span className="gb-accent-text">Practice smarter.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-[1.75] max-w-[60ch] mx-auto mb-9">
            Open-source tools built to make you a better musician. Practice
            chords, scales, and grid basics across every instrument, jam and
            loop with Time Circle, Pento Beat, and Loop Bro, and accelerate your
            progress with AI-powered Music MCPs.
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
              href="/ai"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-transparent hover:bg-white/[0.05] border border-white/[0.08] text-slate-300 hover:text-white text-sm font-medium transition-colors"
            >
              <span>Learn with AI</span>
            </Link>
          </div>

          {/* Playable chromatic 12-note hardware strip */}
          <PlayableNoteStrip />
        </header>

        {/* 01 · Practice */}
        <section className="border-t border-white/[0.08] pt-14 mt-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">01 · Practice</p>
            <h2 className="gb-display-title text-2xl text-white">
              Build daily muscle memory across every instrument
            </h2>
          </div>

          <div className="md:col-span-8 space-y-6 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <p>
              Visualize notes, intervals, chords, and scales side by side across{" "}
              <strong className="text-white font-semibold">
                Novation Launchpad, Ableton Push, Piano, Guitar, and Ukulele
              </strong>
              , with instant Web Audio playback in your browser.
            </p>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {PRACTICE_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-white"
                >
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      {item.title}
                    </p>
                    <p className="text-sm text-slate-400 mt-0.5">
                      {item.description}
                    </p>
                  </div>
                  <ArrowRightIcon className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 shrink-0 transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 02 · Tools */}
        <section className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">02 · Tools</p>
            <h2 className="gb-display-title text-2xl text-white">
              Standalone apps for jamming, rhythm, and looping
            </h2>
          </div>

          <div className="md:col-span-8 space-y-6 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <p>
              Free, open-source apps built to turn practice sessions into real
              music, whether you&apos;re jamming in a browser tab or looping
              hands-free in Ableton Live.
            </p>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {TOOL_ITEMS.map((tool) => (
                <div
                  key={tool.href}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4"
                >
                  <Link href={tool.href} className="group min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <p className="font-display font-semibold text-white group-hover:text-cyan-300 transition-colors">
                        {tool.title}
                      </p>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 bg-white/[0.04] border border-white/[0.08] px-2 py-0.5 rounded">
                        {tool.badge}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 mt-0.5">
                      {tool.description}
                    </p>
                  </Link>

                  <div className="flex items-center gap-4 shrink-0 text-sm font-medium">
                    <Link
                      href={tool.href}
                      className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      <span>Overview</span>
                      <ArrowRightIcon className="w-3.5 h-3.5" />
                    </Link>
                    {tool.externalHref && tool.externalLabel && (
                      <a
                        href={tool.externalHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                      >
                        <span>{tool.externalLabel}</span>
                        <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 03 · AI Tools */}
        <section className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">03 · AI Tools</p>
            <h2 className="gb-display-title text-2xl text-white">
              Get better faster with Music MCPs
            </h2>
          </div>

          <div className="md:col-span-8 space-y-6 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <p>
              Connect Claude, Cursor, Antigravity, or Windsurf to deterministic
              Model Context Protocol servers, eliminating hallucinated frets and
              turning AI into a hands-on practice partner.
            </p>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {AI_ITEMS.map((mcp) => (
                <a
                  key={mcp.href}
                  href={mcp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-white"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <p className="font-display font-semibold text-white group-hover:text-cyan-300 transition-colors">
                        {mcp.title}
                      </p>
                      <code className="text-xs bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                        {mcp.code}
                      </code>
                    </div>
                    <p className="text-sm text-slate-400 mt-0.5">
                      {mcp.description}
                    </p>
                  </div>
                  <ArrowTopRightOnSquareIcon className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 shrink-0 transition-colors" />
                </a>
              ))}
            </div>

            <div className="pt-1">
              <Link
                href="/ai"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <span>Explore AI Tools &amp; example prompts</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
