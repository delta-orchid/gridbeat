import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowTopRightOnSquareIcon,
  ClockIcon,
  CodeBracketIcon,
  PlayIcon,
} from "@heroicons/react/24/outline";

export const metadata: Metadata = {
  title: "Pento Beat: Webcam Rhythm & Pentatonic Trainer | GridBeat",
  description:
    "Lock into the pocket with your webcam. Pento Beat is a free, zero-download browser rhythm and pentatonic trainer that turns 1–5 fingers into quantized piano riffs.",
  alternates: {
    canonical: "https://www.gridbeat.wiki/pento-beat",
  },
};

export default function PentoBeatPage() {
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
            Lock into the pocket with your webcam.{" "}
            <span className="gb-accent-text">
              Turn 1–5 fingers into quantized piano riffs.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-[1.75] max-w-[60ch] mb-8">
            <strong className="text-white font-semibold">Pento Beat</strong>{" "}
            runs 100% in your browser, with no downloads, no instrument, and no sign-up.
            Hold up 1 to 5 fingers (or tap keys{" "}
            <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
              1
            </code>
            –
            <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
              5
            </code>
            ) over a synthesized 4-on-the-floor groove to sharpen your internal
            clock and absorb pentatonic scales effortlessly.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://pentobeat.gridbeat.wiki/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all shadow-[0_0_28px_-6px_rgba(0,132,255,0.8)] hover:shadow-[0_0_32px_-4px_rgba(0,240,255,0.7)]"
            >
              <PlayIcon className="w-4 h-4" />
              <span>Try Pento Beat in Browser</span>
              <ArrowTopRightOnSquareIcon className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/delta-orchid/pento-beat"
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
            href="https://pentobeat.gridbeat.wiki/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block overflow-hidden rounded-2xl border border-white/[0.1] bg-slate-950/60 shadow-[0_24px_80px_-24px_rgba(0,132,255,0.35)] transition-all duration-300 hover:border-cyan-400/40 hover:shadow-[0_28px_90px_-20px_rgba(0,240,255,0.4)]"
          >
            <Image
              src="/pento-beat-preview.png"
              alt="Pento Beat browser app showing Major Pentatonic scale degrees C4 through A4 mapped to 1–5 fingers, beat grid, Early/Perfect/Late timing meter, and webcam hand tracker"
              width={2000}
              height={1300}
              priority
              className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.01]"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-slate-950/80 px-5 py-3 text-xs sm:text-sm text-slate-300">
              <span>
                Click to launch Pento Beat live. It runs 100% in your browser with no
                download required.
              </span>
              <span className="inline-flex items-center gap-1.5 text-cyan-400 font-medium group-hover:text-cyan-300 transition-colors">
                <span>Open live app</span>
                <ArrowTopRightOnSquareIcon className="w-4 h-4" />
              </span>
            </div>
          </a>
        </figure>

        {/* 01 · Instant Browser Play */}
        <section className="border-t border-white/[0.08] pt-14 mt-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">
              01 · Instant Browser Play
            </p>
            <h2 className="gb-display-title text-2xl text-white">
              No downloads. No instrument. 100% private.
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <p>
              Open the tab and start playing immediately.{" "}
              <strong className="text-white font-semibold">Pento Beat</strong>{" "}
              fuses real-time 21-point{" "}
              <strong className="text-white font-semibold">
                MediaPipe hand landmark tracking
              </strong>{" "}
              (running locally on your device via WebAssembly and WebGL, so no video
              ever leaves your computer) with a zero-sample{" "}
              <strong className="text-white font-semibold">
                Tone.js procedural audio engine
              </strong>
              .
            </p>
            <p>
              Practicing somewhere without a camera or in a quiet room? Tap
              number keys{" "}
              <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                1
              </code>
              –
              <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                5
              </code>{" "}
              or click the interactive pads directly, with zero setup either way.
            </p>

            <div className="pt-2">
              <a
                href="https://pentobeat.gridbeat.wiki/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-cyan-300 transition-colors"
              >
                <span>Start practicing in your browser</span>
                <ArrowTopRightOnSquareIcon className="w-4 h-4 text-cyan-400" />
              </a>
            </div>
          </div>
        </section>

        {/* 02 · How to Play */}
        <section className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">02 · How to Play</p>
            <h2 className="gb-display-title text-2xl text-white">
              From open tab to PERFECT streaks in 5 steps
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <ol className="space-y-4 list-decimal list-outside pl-5 marker:text-cyan-400 marker:font-semibold">
              <li>
                <strong className="text-white font-semibold">
                  Start the Groove:
                </strong>{" "}
                Hit Play to launch the synthesized 4-on-the-floor beat and set
                your tempo (60–180 BPM).
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Choose Key &amp; Scale:
                </strong>{" "}
                Pick any root note and switch between Major, Minor, or Egyptian
                (Suspended) Pentatonic.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Activate Camera or Keyboard:
                </strong>{" "}
                Click Start on the webcam tracker, or simply use keys{" "}
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  1
                </code>
                –
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  5
                </code>
                .
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Hold Up Fingers:
                </strong>{" "}
                Raise <strong className="text-white">1–5 fingers</strong> to
                trigger scale degrees 1 through 5 in lockstep with the beat, or
                close your fist / lower your hand to mute the piano while the
                drums keep rolling.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Hit the Downbeat:
                </strong>{" "}
                Switch fingers right on the quarter notes to rack up{" "}
                <strong className="text-white font-semibold">PERFECT</strong>{" "}
                streaks and lock in your internal clock.
              </li>
            </ol>
          </div>
        </section>

        {/* 03 · Why It Works */}
        <section className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">03 · Why It Works</p>
            <h2 className="gb-display-title text-2xl text-white">
              Built around three practice pillars
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <ul className="space-y-4">
              <li>
                <strong className="text-white font-semibold">
                  Multimodal Embodiment:
                </strong>{" "}
                Physical finger proprioception, live visual feedback, and
                immediate auditory pitch bind scale degrees straight into muscle
                memory.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Zero-Dissonance Pentatonic Voicings:
                </strong>{" "}
                Every degree sounds musical over the groove, removing the fear
                of wrong notes so you absorb interval distances naturally
                through play.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Millisecond Timing Feedback:
                </strong>{" "}
                Real-time EARLY / PERFECT / LATE cues with streak multipliers
                and predictive camera latency compensation (~40 ms) train your
                inner pulse without sterile metronome clicks.
              </li>
            </ul>
          </div>
        </section>

        {/* 04 · Open Source & Links */}
        <section className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">
              04 · Open Source &amp; Links
            </p>
            <h2 className="gb-display-title text-2xl text-white">
              MIT licensed, browser-native architecture
            </h2>
          </div>

          <div className="md:col-span-8 space-y-6 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <p>
              Pento Beat is 100% open source under the MIT License, built with{" "}
              <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                @mediapipe/tasks-vision
              </code>
              , Tone.js, and temporal gesture debouncing for jitter-free
              detection right in your browser.
            </p>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              <a
                href="https://pentobeat.gridbeat.wiki/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-white"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <PlayIcon className="w-5 h-5 text-cyan-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      Launch Pento Beat Live
                    </p>
                    <p className="text-sm text-slate-400 truncate">
                      Instant browser web app, with no download or sign-up required
                    </p>
                  </div>
                </div>
                <ArrowTopRightOnSquareIcon className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 shrink-0 transition-colors" />
              </a>

              <a
                href="https://github.com/delta-orchid/pento-beat"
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
                      MIT open-source MediaPipe + Tone.js codebase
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
                  <ClockIcon className="w-5 h-5 text-violet-400 shrink-0" />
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
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
