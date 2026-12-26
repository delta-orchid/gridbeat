import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowTopRightOnSquareIcon,
  ClockIcon,
  CodeBracketIcon,
  Squares2X2Icon,
} from "@heroicons/react/24/outline";

export const metadata: Metadata = {
  title: "Loop Bro — Hands-Free Auto-Triggered Audio Looper | GridBeat",
  description:
    "Stop tap-dancing, start playing. Loop Bro is a free, hands-free, auto-triggered VST3/AU/Standalone audio looper built for Ableton Live and Push 3.",
  alternates: {
    canonical: "https://www.gridbeat.wiki/loop-bro",
  },
};

export default function LoopBroPage() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-x-clip pb-28">
      {/* Ambient background glow + subtle dot-grid matching /about */}
      <div className="pointer-events-none absolute inset-0 gb-grid-bg [mask-image:radial-gradient(ellipse_at_top,black_28%,transparent_72%)]" />
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[380px] w-[680px] rounded-full bg-gradient-to-tr from-cyan-500/15 via-blue-600/12 to-violet-600/15 blur-3xl" />

      <article className="relative mx-auto max-w-5xl px-6 pt-16 md:pt-20">
        {/* Hero */}
        <header className="max-w-3xl">
          <p className="gb-eyebrow text-cyan-400 mb-5">
            Tools · Free &amp; Open Source · VST3 / AU / macOS
          </p>

          <h1 className="gb-display-hero text-white mb-6">
            Stop tap-dancing. Start playing.{" "}
            <span className="gb-accent-text">
              Hands-free looping for Ableton Live.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-[1.75] max-w-[60ch] mb-8">
            <strong className="text-white font-semibold">Loop Bro</strong> is an
            auto-triggered audio looper built for guitarists, vocalists, synth
            players, and multi-instrumentalists. Arm it, play your phrase, and
            let Loop Bro catch the very first transient, trim the tail cleanly,
            and drop a warped 24-bit loop straight into Ableton Live&apos;s next
            empty Session View slot.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/delta-orchid/loop-bro"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all shadow-[0_0_28px_-6px_rgba(0,132,255,0.8)] hover:shadow-[0_0_32px_-4px_rgba(0,240,255,0.7)]"
            >
              <span>Get Loop Bro Free on GitHub</span>
              <ArrowTopRightOnSquareIcon className="w-4 h-4" />
            </a>
            <Link
              href="/time-circle"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-slate-200 hover:text-white text-sm font-medium transition-colors"
            >
              <span>Explore Time Circle</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </header>

        {/* Full-width Screenshot Showcase */}
        <figure className="mt-12 md:mt-14">
          <a
            href="https://github.com/delta-orchid/loop-bro"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block overflow-hidden rounded-2xl border border-white/[0.1] bg-slate-950/60 shadow-[0_24px_80px_-24px_rgba(0,132,255,0.35)] transition-all duration-300 hover:border-cyan-400/40 hover:shadow-[0_28px_90px_-20px_rgba(0,240,255,0.4)]"
          >
            <Image
              src="/loop-bro-preview.png"
              alt="Loop Bro audio plugin interface showing live dB meter with amber Start Threshold and green Stop Threshold lines, Complex Pro warp mode, Auto BPM toggle, ARM button, and Pre-Roll and Stop Hold knobs"
              width={1612}
              height={1010}
              priority
              className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.01]"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-slate-950/80 px-5 py-3 text-xs sm:text-sm text-slate-300">
              <span>
                Live dB meter, Start/Stop thresholds, Pre-Roll buffer, Complex
                Pro warp, and Auto BPM.
              </span>
              <span className="inline-flex items-center gap-1.5 text-cyan-400 font-medium group-hover:text-cyan-300 transition-colors">
                <span>View on GitHub</span>
                <ArrowTopRightOnSquareIcon className="w-4 h-4" />
              </span>
            </div>
          </a>
        </figure>

        {/* 01 · Why Loop Bro */}
        <section className="border-t border-white/[0.08] pt-14 mt-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">01 · Why Loop Bro</p>
            <h2 className="gb-display-title text-2xl text-white">
              Zero footwork. Seamless loops.
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <ul className="space-y-4">
              <li>
                <strong className="text-white font-semibold">
                  Hands-Free Auto-Capture:
                </strong>{" "}
                Continuously monitors your input with a fast-attack envelope
                follower and starts recording the instant you cross{" "}
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  Start Threshold
                </code>
                .
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Perfect Downbeats Without Footwork:
                </strong>{" "}
                A configurable{" "}
                <strong className="text-white font-semibold">
                  Pre-Roll Ring Buffer (0–2000 ms)
                </strong>{" "}
                with a 3 ms raised-cosine fade-in captures audio <em>before</em>{" "}
                the trigger fires, so you never clip an attack or breath.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Seamless Endings, Every Time:
                </strong>{" "}
                Auto tail-trimming stops cleanly once your phrase decays below{" "}
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  Stop Threshold
                </code>{" "}
                and applies a 15 ms anti-click cosine fade-out.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Full Ableton Live &amp; Push 3 Integration:
                </strong>{" "}
                Saves unlimited 24-bit WAV takes and auto-inserts them into
                Session View with Warp Mode (default{" "}
                <strong className="text-white font-semibold">
                  Complex Pro
                </strong>
                ) and{" "}
                <strong className="text-white font-semibold">Auto BPM</strong>.{" "}
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  LoopBroControl.amxd
                </code>{" "}
                prevents doubled audio while native Push 3 banks give you live
                metering and tactile control.
              </li>
            </ul>
          </div>
        </section>

        {/* 02 · How It Works */}
        <section className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">02 · How It Works</p>
            <h2 className="gb-display-title text-2xl text-white">
              Replace your looper pedal in 6 steps
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <ol className="space-y-4 list-decimal list-outside pl-5 marker:text-cyan-400 marker:font-semibold">
              <li>
                <strong className="text-white font-semibold">
                  Insert Loop Bro:
                </strong>{" "}
                Load Loop Bro (VST3 or AU) on your instrument audio track in
                Ableton Live 12+, followed by{" "}
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  LoopBroControl.amxd
                </code>
                .
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Set Track Monitor to Off:
                </strong>{" "}
                Keeps live monitoring clean without doubled audio once clips
                launch.
              </li>
              <li>
                <strong className="text-white font-semibold">Click ARM:</strong>{" "}
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  LoopBroControl.amxd
                </code>{" "}
                automatically switches Monitor to{" "}
                <strong className="text-white font-semibold">In</strong> while
                Loop Bro mutes its own output during armed and recording states.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Dial In Thresholds:
                </strong>{" "}
                Use the live dB meter to set{" "}
                <strong className="text-white font-semibold">
                  Start Threshold
                </strong>{" "}
                (amber line) and{" "}
                <strong className="text-white font-semibold">
                  Stop Threshold
                </strong>{" "}
                (green line).
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Play Your Riff:
                </strong>{" "}
                Loop Bro detects the first attack, switches to{" "}
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  RECORDING
                </code>
                , and captures your phrase with zero footwork.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Stop &amp; Launch Automatically:
                </strong>{" "}
                Once your signal decays below Stop Threshold for the configured{" "}
                <strong className="text-white font-semibold">Stop Hold</strong>{" "}
                duration, Loop Bro saves the trimmed 24-bit WAV, switches
                Monitor back to{" "}
                <strong className="text-white font-semibold">Off</strong>,
                inserts the warped clip into the next empty Session View slot,
                and launches it immediately.
              </li>
            </ol>
          </div>
        </section>

        {/* 03 · Open Source & Links */}
        <section className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">
              03 · Open Source &amp; Links
            </p>
            <h2 className="gb-display-title text-2xl text-white">
              Built in C++20 &amp; JUCE 8 for macOS 12+
            </h2>
          </div>

          <div className="md:col-span-8 space-y-6 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <p>
              Loop Bro is open source and engineered for low-latency live
              performance on macOS 12+ (Apple Silicon &amp; Intel) as{" "}
              <strong className="text-white font-semibold">VST3</strong>,{" "}
              <strong className="text-white font-semibold">
                Audio Unit (AU)
              </strong>
              , and{" "}
              <strong className="text-white font-semibold">
                macOS Standalone
              </strong>
              , paired with the{" "}
              <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                LoopBroControl.amxd
              </code>{" "}
              Max for Live bridge.
            </p>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              <a
                href="https://github.com/delta-orchid/loop-bro"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-white"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <CodeBracketIcon className="w-5 h-5 text-cyan-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      Get Loop Bro on GitHub
                    </p>
                    <p className="text-sm text-slate-400 truncate">
                      Open-source VST3, AU, Standalone &amp; Max for Live device
                    </p>
                  </div>
                </div>
                <ArrowTopRightOnSquareIcon className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 shrink-0 transition-colors" />
              </a>

              <Link
                href="/time-circle"
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-white"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <ClockIcon className="w-5 h-5 text-blue-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      Explore Time Circle
                    </p>
                    <p className="text-sm text-slate-400 truncate">
                      Instant browser backing band &amp; visual chord wheel
                    </p>
                  </div>
                </div>
                <ArrowRightIcon className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 shrink-0 transition-colors" />
              </Link>

              <Link
                href="/pento-beat"
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-white"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <Squares2X2Icon className="w-5 h-5 text-violet-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      Explore Pento Beat
                    </p>
                    <p className="text-sm text-slate-400 truncate">
                      Visual rhythm &amp; beat-making tool in the GridBeat suite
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
