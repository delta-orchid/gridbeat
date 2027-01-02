import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowTopRightOnSquareIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/outline";

export const metadata: Metadata = {
  title: "Groover | Native Auto DJ Mixer for Desktop | GridBeat",
  description:
    "Turn your tracklist into a seamless, beat-matched DJ set in seconds. Groover is a fast, native Rust desktop app with automatic BPM detection, 15 DSP transitions, and background MP3 export.",
  alternates: {
    canonical: "https://www.gridbeat.wiki/groover",
  },
};

const TRANSITION_GROUPS = [
  {
    category: "Smooth Blends",
    items: [
      { name: "EqualPower", detail: "Classic balanced crossfade" },
      { name: "BassSwap", detail: "Clean low-end swap so kicks never clash" },
      {
        name: "ThreeBandCascade",
        detail: "Staggered low, mid, and high-frequency handoff",
      },
      {
        name: "LowPassOut / HighPassIn",
        detail: "Gradual frequency-sculpted fades",
      },
    ],
  },
  {
    category: "Energy & Drops",
    items: [
      { name: "HardCut", detail: "Instant, punchy beat-matched switch" },
      {
        name: "DropSilence",
        detail: "Dramatic brief pause before the next drop",
      },
      {
        name: "BeatStutter",
        detail: "Rhythmic stutter into the incoming track",
      },
      {
        name: "TapeStop / Backspin",
        detail: "Vinyl-style slowdown and rewind effects",
      },
    ],
  },
  {
    category: "Creative FX",
    items: [
      { name: "FilterSweep", detail: "Sweeping resonant filter transition" },
      { name: "EchoOut", detail: "Trailing stereo delay fade-out" },
      { name: "ReverbWash", detail: "Lush spatial wash between tracks" },
      { name: "PhaserSweep", detail: "Sweeping stereo phaser modulation" },
      { name: "LoFiCrush", detail: "Gritty bit-crushed texture transition" },
    ],
  },
] as const;

export default function GrooverPage() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-x-clip pb-28">
      {/* Ambient background glow + subtle dot-grid */}
      <div className="pointer-events-none absolute inset-0 gb-grid-bg [mask-image:radial-gradient(ellipse_at_top,black_28%,transparent_72%)]" />
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[380px] w-[680px] rounded-full bg-gradient-to-tr from-cyan-500/15 via-blue-600/12 to-violet-600/15 blur-3xl" />

      <article className="relative mx-auto max-w-5xl px-6 pt-16 md:pt-20">
        {/* Hero */}
        <header className="max-w-3xl">
          <p className="gb-eyebrow text-cyan-400 mb-5">
            Tools · Free &amp; Open Source · macOS / Linux / Windows
          </p>

          <h1 className="gb-display-hero text-white mb-6">
            Drop your tracks.{" "}
            <span className="gb-accent-text">
              Export a beat-matched DJ set in seconds.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-[1.75] max-w-[60ch] mb-8">
            <strong className="text-white font-semibold">Groover</strong> is a
            fast, native Rust desktop Auto DJ mixer that takes the guesswork out
            of mixing. Drop in your MP3 or WAV files, let Groover detect tempos
            and cue points automatically, preview transitions live on an
            interactive waveform timeline, and render a studio-ready MP3 set.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/delta-orchid/groover"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all shadow-[0_0_28px_-6px_rgba(0,132,255,0.8)] hover:shadow-[0_0_32px_-4px_rgba(0,240,255,0.7)]"
            >
              <span>Get Groover Free on GitHub</span>
              <ArrowTopRightOnSquareIcon className="w-4 h-4" />
            </a>
          </div>
        </header>

        {/* Full-width Screenshot Showcase */}
        <figure className="mt-12 md:mt-14">
          <a
            href="https://github.com/delta-orchid/groover"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block overflow-hidden rounded-2xl border border-white/[0.1] bg-slate-950/60 shadow-[0_24px_80px_-24px_rgba(0,132,255,0.35)] transition-all duration-300 hover:border-cyan-400/40 hover:shadow-[0_28px_90px_-20px_rgba(0,240,255,0.4)]"
          >
            <Image
              src="/groover-preview.png"
              alt="Groover Auto DJ Mixer desktop interface showing stereo waveforms, beat-matched transition overlaps, track queue, and MP3 export controls"
              width={1024}
              height={742}
              priority
              className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.01]"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-slate-950/80 px-5 py-3 text-xs sm:text-sm text-slate-300">
              <span>
                Real-time interactive waveform timeline, automatic BPM &amp; cue
                detection, 15 DSP transitions, and background MP3 export.
              </span>
              <span className="inline-flex items-center gap-1.5 text-cyan-400 font-medium group-hover:text-cyan-300 transition-colors">
                <span>View on GitHub</span>
                <ArrowTopRightOnSquareIcon className="w-4 h-4" />
              </span>
            </div>
          </a>
        </figure>

        {/* 01 · Why Groover */}
        <section className="border-t border-white/[0.08] pt-14 mt-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">01 · Why Groover</p>
            <h2 className="gb-display-title text-2xl text-white">
              Zero browser bloat. Instant beat-matched mixes.
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <ul className="space-y-4">
              <li>
                <strong className="text-white font-semibold">
                  Smart Track Analysis:
                </strong>{" "}
                Automatic BPM detection, beat-grid alignment, silence-trimmed
                cue-in and cue-out points (
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  -50 dB
                </code>{" "}
                threshold), and stereo waveform visualization.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Real-Time Interactive Timeline:
                </strong>{" "}
                Inspect every track, waveform, and transition overlap at a
                glance with live playback scrubbing.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Flexible Mixing Modes:
                </strong>{" "}
                Configure beat-matching and transition timing to dial in how
                tracks flow together.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Background MP3 Export:
                </strong>{" "}
                Render your finished mix to MP3 with selectable bitrates and
                live progress tracking without blocking the UI.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Native Desktop Performance:
                </strong>{" "}
                Lightweight Rust desktop app built for macOS, Linux, and
                Windows.
              </li>
            </ul>
          </div>
        </section>

        {/* 02 · 15 Built-In DJ Transitions */}
        <section className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">
              02 · 15 Built-In DJ Transitions
            </p>
            <h2 className="gb-display-title text-2xl text-white">
              Custom stereo DSP for every mood
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5">
            {TRANSITION_GROUPS.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6"
              >
                <h3 className="font-display font-semibold text-lg text-white mb-3">
                  {group.category}
                </h3>
                <ul className="space-y-2 text-sm sm:text-base text-slate-300">
                  {group.items.map((item) => (
                    <li key={item.name} className="leading-relaxed">
                      <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                        {item.name}
                      </code>{" "}
                      <span className="text-slate-400">{item.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 03 · How It Works */}
        <section className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">03 · How It Works</p>
            <h2 className="gb-display-title text-2xl text-white">
              From raw files to finished set in 3 steps
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <ol className="space-y-4 list-decimal list-outside pl-5 marker:text-cyan-400 marker:font-semibold">
              <li>
                <strong className="text-white font-semibold">
                  Drop in Your Tracks:
                </strong>{" "}
                Drag and drop MP3 or WAV files straight into the queue. Groover
                automatically analyzes BPM, beat offsets, and silence-trimmed
                cue points.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Customize the Vibe:
                </strong>{" "}
                Preview your mix on the live interactive timeline, reorder
                tracks, and pick from 15 pro-style DJ transitions.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Export &amp; Share:
                </strong>{" "}
                Listen in real time or render your finished set to a
                high-quality MP3 with selectable bitrates.
              </li>
            </ol>
          </div>
        </section>

        {/* 04 · Open Source & Links */}
        <section className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">
              04 · Open Source &amp; Links
            </p>
            <h2 className="gb-display-title text-2xl text-white">
              Built in Rust with egui &amp; symphonia
            </h2>
          </div>

          <div className="md:col-span-8 space-y-6 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <p>
              Groover is open source and built in{" "}
              <strong className="text-white font-semibold">Rust</strong> using{" "}
              <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                eframe
              </code>
              /
              <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                egui
              </code>
              ,{" "}
              <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                symphonia
              </code>{" "}
              for decoding,{" "}
              <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                cpal
              </code>{" "}
              for low-latency playback, and{" "}
              <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                mp3lame-encoder
              </code>{" "}
              for MP3 export.
            </p>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              <a
                href="https://github.com/delta-orchid/groover"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-white"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <CodeBracketIcon className="w-5 h-5 text-cyan-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      Get Groover on GitHub
                    </p>
                    <p className="text-sm text-slate-400 truncate">
                      Pre-built macOS binary, Rust source, and build
                      instructions
                    </p>
                  </div>
                </div>
                <ArrowTopRightOnSquareIcon className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 shrink-0 transition-colors" />
              </a>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
