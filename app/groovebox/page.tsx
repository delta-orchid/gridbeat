import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowTopRightOnSquareIcon,
  CodeBracketIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

export const metadata: Metadata = {
  title: "Groovebox | Real-Time Ableton Push Jam Suite | GridBeat",
  description:
    "Turn Ableton Live and Push into a spontaneous groovebox. Explore DrumBud, Pattern King, SuperArp, and MasterDJFX: four free Max for Live tools built for freestyle, real-time music creation.",
  alternates: {
    canonical: "https://www.gridbeat.wiki/groovebox",
  },
};

const GROOVEBOX_TOOLS = [
  {
    name: "DrumBud",
    badge: "Drums · MIDI Effect",
    href: "https://github.com/delta-orchid/drumbud",
    summary:
      "Turn dedicated Push encoders on Banks 1 & 2 to sweep 127 density-ascending rhythms across all 16 Drum Rack pads (C1–D#2) directly inside Ableton Live 12 MIDI clips.",
    highlights: [
      "Per-note clip overwrite leaves every other pad untouched",
      "Bar-length-aware phrasing across 1, 2, 4, 8, or 16 bars",
      "Auto-selects the active pad on Push without stealing focus",
    ],
  },
  {
    name: "Pattern King",
    badge: "Harmony & Bass · MIDI Effect",
    href: "https://github.com/delta-orchid/pattern-king",
    summary:
      "Turn one Push encoder from 1 to 127 to stream scale-locked melodic and harmonic patterns directly into your Session clip across 8 idiomatic instrument engines.",
    highlights: [
      "8 engines: Keys, Horns, Strings, Bass, Guitar, Synth/Lead, Pluck/Mallets, Pad/Choir",
      "4 progression degree slots (Deg1–Deg4: Off, I–VII) synced to Live 12 / Push scale",
      "Real-time 16ms clip streaming across 1–16 bar phrases",
    ],
  },
  {
    name: "SuperArp",
    badge: "Dual-Zone Arp · MIDI Effect",
    href: "https://github.com/delta-orchid/ableton-superarp",
    summary:
      "Splits incoming notes by octave into two independent, scale-aware arpeggiator engines, letting you run a slow bass pattern below the split and a fast top-line arp above it.",
    highlights: [
      "Independent Low & High rates (1, 1/4, 1/8, 1/16), 10 arp types, and 1–4 octaves",
      "Diatonic chord stacks (Root, 5th, Chord, 7th) locked to Live's active scale",
      "Per-zone Hold latching and Input, Fixed, or Accent velocity modes",
    ],
  },
  {
    name: "MasterDJFX",
    badge: "Master Bus · Audio Effect",
    href: "https://github.com/delta-orchid/dj-fx",
    summary:
      "A 14-knob Ableton Push Master DJ strip (2 banks) combining a bipolar DJ filter, 3-band isolator EQ, reverb wash, drive/crush, stereo width, limiter, and Stutter Scratch.",
    highlights: [
      "Velocity-driven Scratch Jog across 4 scratch slices (Baby 1, Baby 2, Chirp, Flare)",
      "Tempo-synced master stutter-ducking (1/4–1/64) with adjustable Duck Amt",
      "100% standard Max/MSP objects with zero gen~ or external .mxo dependencies",
    ],
  },
] as const;

export default function GrooveboxPage() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-x-clip pb-28">
      {/* Ambient background glow + subtle dot-grid matching /about and /loop-bro */}
      <div className="pointer-events-none absolute inset-0 gb-grid-bg [mask-image:radial-gradient(ellipse_at_top,black_28%,transparent_72%)]" />
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[380px] w-[680px] rounded-full bg-gradient-to-tr from-cyan-500/15 via-blue-600/12 to-violet-600/15 blur-3xl" />

      <article className="relative mx-auto max-w-5xl px-6 pt-16 md:pt-20">
        {/* Hero */}
        <header className="max-w-3xl">
          <p className="gb-eyebrow text-cyan-400 mb-5">
            Tools · Free &amp; Open Source · Ableton Live 12 &amp; Push
          </p>

          <h1 className="gb-display-hero text-white mb-6">
            Make music fun again.{" "}
            <span className="gb-accent-text">
              A spontaneous groovebox for Ableton Push.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-[1.75] max-w-[60ch] mb-8">
            <strong className="text-white font-semibold">Groovebox</strong>{" "}
            brings together four open-source Max for Live tools (
            <strong className="text-white font-semibold">DrumBud</strong>,{" "}
            <strong className="text-white font-semibold">Pattern King</strong>,{" "}
            <strong className="text-white font-semibold">SuperArp</strong>, and{" "}
            <strong className="text-white font-semibold">MasterDJFX</strong>) built
            to turn Ableton Live and Push into an immediate, playful
            instrument for freestyle jamming and real-time idea generation.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#lineup"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all shadow-[0_0_28px_-6px_rgba(0,132,255,0.8)] hover:shadow-[0_0_32px_-4px_rgba(0,240,255,0.7)]"
            >
              <span>Explore the 4 Tools</span>
              <ArrowDownIcon className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/delta-orchid"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-slate-200 hover:text-white text-sm font-medium transition-colors"
            >
              <span>Delta Orchid on GitHub</span>
              <ArrowTopRightOnSquareIcon className="w-4 h-4" />
            </a>
          </div>
        </header>

        {/* Full-width Screenshot Showcase */}
        <figure className="mt-12 md:mt-14">
          <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-slate-950/60 shadow-[0_24px_80px_-24px_rgba(0,132,255,0.35)]">
            <Image
              src="/groovebox-preview.jpg"
              alt="Ableton Live 12 Session View groovebox template with Drums (DrumBud and 707 Cannibals Kit), Bass, Pad, Keys, Strings, Woodwinds, Lead, Looper, Looper Monitor, Vocals, and Main tracks"
              width={2000}
              height={1254}
              priority
              className="w-full h-auto block"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-slate-950/80 px-5 py-3 text-xs sm:text-sm text-slate-300">
              <span>
                Session View set with DrumBud on Drums, dedicated melodic
                tracks, Looper/Vocals, and MasterDJFX on Main.
              </span>
              <a
                href="#lineup"
                className="inline-flex items-center gap-1.5 text-cyan-400 font-medium hover:text-cyan-300 transition-colors"
              >
                <span>See all 4 devices</span>
                <ArrowDownIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </figure>

        {/* 01 · Why Groovebox */}
        <section className="border-t border-white/[0.08] pt-14 mt-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">01 · Why Groovebox</p>
            <h2 className="gb-display-title text-2xl text-white">
              Built for play, not menu diving.
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <p>
              Great ideas happen when your hands stay on the encoders and your
              ears stay in the groove. Instead of programming notes one step at
              a time or breaking flow to draw MIDI clips with a mouse, every
              device in this suite maps cleanly to{" "}
              <strong className="text-white font-semibold">
                Ableton Push&apos;s native parameter banks
              </strong>{" "}
              and updates in real time as you play.
            </p>

            <ul className="space-y-4">
              <li>
                <strong className="text-white font-semibold">
                  Instant Idea Generation:
                </strong>{" "}
                Turn a single knob to audition dozens of drum rhythms, basslines,
                chord stabs, or horn riffs without stopping the transport.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Always in Key:
                </strong>{" "}
                Pattern King and SuperArp read Live 12 and Push&apos;s active
                scale automatically, so every freestyle pass stays harmonically
                locked.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Freestyle &amp; Live Transitions:
                </strong>{" "}
                Latch arpeggios with Hold, swap clip lengths from 1 to 16 bars
                on the fly, and perform builds, EQ kills, and stutter scratches
                on the Master bus.
              </li>
            </ul>
          </div>
        </section>

        {/* 02 · The 4-Tool Lineup */}
        <section
          id="lineup"
          className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 scroll-mt-24"
        >
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">
              02 · The 4-Tool Lineup
            </p>
            <h2 className="gb-display-title text-2xl text-white">
              Four devices, one cohesive instrument
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5">
            {GROOVEBOX_TOOLS.map((tool) => (
              <div
                key={tool.name}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-white/[0.16]"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display font-semibold text-xl text-white">
                        {tool.name}
                      </h3>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 px-2 py-0.5 rounded">
                        {tool.badge}
                      </span>
                    </div>
                  </div>
                  <a
                    href={tool.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors shrink-0"
                  >
                    <span>GitHub</span>
                    <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                  </a>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">
                  {tool.summary}
                </p>

                <ul className="space-y-1.5 text-sm text-slate-400">
                  {tool.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-cyan-400 mt-1 text-xs">●</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 03 · Live Jam Workflow */}
        <section className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">
              03 · Live Jam Workflow
            </p>
            <h2 className="gb-display-title text-2xl text-white">
              From blank Session View to full groove in seconds
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <ol className="space-y-4 list-decimal list-outside pl-5 marker:text-cyan-400 marker:font-semibold">
              <li>
                <strong className="text-white font-semibold">
                  Pick a Key &amp; Tempo:
                </strong>{" "}
                Set your Scale and BPM on Push or in Live 12&apos;s transport
                bar. Pattern King and SuperArp follow it automatically.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Dial In the Pocket with DrumBud:
                </strong>{" "}
                Select a Drum Rack clip slot and turn{" "}
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  Pad1
                </code>
                –
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  Pad16
                </code>{" "}
                encoders on Push Banks 1 &amp; 2 to build kick, snare, hat, and
                percussion grooves live.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Layer Parts with Pattern King &amp; SuperArp:
                </strong>{" "}
                Use Pattern King on Bass, Pad, Keys, Strings, or Woodwinds to
                sweep scale-locked progressions, and play or latch dual-zone
                arps with SuperArp on your Lead or synth tracks.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Perform Transitions with MasterDJFX:
                </strong>{" "}
                Drop MasterDJFX on the Main track for bipolar filter sweeps,
                3-band EQ kills, reverb washes, tempo-synced stutter-ducking,
                and live Scratch Jog chops.
              </li>
            </ol>
          </div>
        </section>

        {/* 04 · Setup & Companion Tools */}
        <section className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">
              04 · Setup &amp; Companion Tools
            </p>
            <h2 className="gb-display-title text-2xl text-white">
              Ready for Live 12 &amp; Push 3 Standalone
            </h2>
          </div>

          <div className="md:col-span-8 space-y-6 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <p>
              All four devices are free, open-source Max for Live{" "}
              <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                .amxd
              </code>{" "}
              plugins built with pure ES5 JavaScript and standard Max/MSP
              objects, with no Node for Max or third-party externals required. To run
              on <strong className="text-white font-semibold">Push 3 Standalone</strong>,
              open each device in Max, click{" "}
              <strong className="text-white font-semibold">Freeze</strong>, and
              save before transferring to your Push User Library.
            </p>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              <Link
                href="/loop-bro"
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-white"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <SparklesIcon className="w-5 h-5 text-cyan-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      Goes Great With Loop Bro
                    </p>
                    <p className="text-sm text-slate-400 truncate">
                      Add hands-free auto-triggered audio looping for the Looper
                      and Vocals tracks shown above
                    </p>
                  </div>
                </div>
                <ArrowRightIcon className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 shrink-0 transition-colors" />
              </Link>

              <a
                href="https://github.com/delta-orchid"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-white"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <CodeBracketIcon className="w-5 h-5 text-violet-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      Browse All Delta Orchid Tools on GitHub
                    </p>
                    <p className="text-sm text-slate-400 truncate">
                      Source code, build scripts, and installation guides for
                      every device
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
