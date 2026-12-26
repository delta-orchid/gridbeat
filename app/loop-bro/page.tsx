import ContentCard from "@/components/ContentCard";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Loop Bro — Hands-Free Auto-Triggered Audio Looper | GridBeat",
  description:
    "Stop tap-dancing, start playing. Loop Bro is a hands-free, auto-triggered VST3/AU/Standalone audio looper built for live loopers using Ableton Live and Push 3.",
  alternates: {
    canonical: "https://www.gridbeat.wiki/loop-bro",
  },
};

export default function LoopBroPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      {/* Card 1: What is Loop Bro */}
      <ContentCard title="Loop Bro" emoji="🔁" headingLevel="h1">
        <p className="text-base sm:text-lg mb-3 sm:mb-4 font-sans">
          Part of GridBeat&apos;s <strong>Tools</strong> suite,{" "}
          <strong>Loop Bro</strong> is a hands-free, auto-triggered audio looper
          built for live loopers—guitarists, vocalists, synth players, bassists,
          and multi-instrumentalists.
        </p>
        <p className="text-base sm:text-lg mb-3 sm:mb-4 font-sans">
          <strong>Stop tap-dancing. Start playing.</strong> Available as{" "}
          <strong>VST3</strong>, <strong>AU</strong>, and{" "}
          <strong>macOS Standalone</strong>, Loop Bro turns your computer and{" "}
          <strong>Ableton Live</strong> into an effortless looping rig. Arm it,
          play your phrase, and let Loop Bro catch the very first transient,
          trim the tail cleanly, and drop a warped, looping 24-bit clip straight
          into Ableton Live&apos;s next empty Session View slot.
        </p>
        <ul className="list-disc list-inside text-base sm:text-lg space-y-1 sm:space-y-2 font-sans mb-6">
          <li>
            <strong>Hands-Free Auto-Capture:</strong> Continuously monitors your
            input with a fast-attack envelope follower and starts recording the
            instant you cross{" "}
            <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1 py-0.5 rounded font-mono">
              Start Threshold
            </code>
            .
          </li>
          <li>
            <strong>Perfect Downbeats Without Footwork:</strong> Configurable{" "}
            <strong>Pre-Roll Ring Buffer (0–2000 ms)</strong> with a 3 ms
            raised-cosine fade-in captures audio <em>before</em> the trigger
            fires so you never clip an attack or breath.
          </li>
          <li>
            <strong>Seamless Endings, Every Time:</strong> Auto tail-trimming
            stops cleanly once your phrase decays below{" "}
            <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1 py-0.5 rounded font-mono">
              Stop Threshold
            </code>{" "}
            and applies a 15 ms anti-click cosine fade-out.
          </li>
          <li>
            <strong>Full Ableton Live Integration:</strong> Saves unlimited
            24-bit WAV takes and auto-inserts them into Session View with Warp
            Mode (default <strong>Complex Pro</strong>) and{" "}
            <strong>Auto BPM</strong>.
          </li>
          <li>
            <strong>Monitor-Off Workflow &amp; Push 3 Support:</strong>{" "}
            <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1 py-0.5 rounded font-mono">
              LoopBroControl.amxd
            </code>{" "}
            prevents doubled audio while native Push 3 banks give you live
            metering and tactile control.
          </li>
        </ul>

        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href="https://github.com/delta-orchid/loop-bro"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm sm:text-base transition-all duration-150 shadow-[0_0_24px_-6px_rgba(0,132,255,0.7)]"
          >
            <span>Loop Bro GitHub</span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
          <Link
            href="/time-circle"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-slate-200 hover:text-white font-medium text-sm sm:text-base transition-colors duration-150"
          >
            <span>Explore Time Circle →</span>
          </Link>
          <Link
            href="/pento-beat"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-slate-200 hover:text-white font-medium text-sm sm:text-base transition-colors duration-150"
          >
            <span>Explore Pento Beat →</span>
          </Link>
        </div>
      </ContentCard>

      {/* Card 2: How to Use It */}
      <ContentCard title="How to Use It" emoji="🎸" headingLevel="h2">
        <p className="text-base sm:text-lg mb-3 sm:mb-4 font-sans">
          Replace hardware looper pedals with your DAW in six straightforward
          steps:
        </p>
        <ol className="list-decimal list-inside text-base sm:text-lg space-y-3 font-sans mb-4">
          <li>
            <strong>Insert Loop Bro:</strong> Load Loop Bro (VST3 or AU) on
            your instrument audio track in Ableton Live 12+, followed by{" "}
            <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1 py-0.5 rounded font-mono">
              LoopBroControl.amxd
            </code>
            .
          </li>
          <li>
            <strong>Set Track Monitor to Off:</strong> Keeps live monitoring
            clean without doubled audio once clips launch.
          </li>
          <li>
            <strong>Click ARM:</strong>{" "}
            <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1 py-0.5 rounded font-mono">
              LoopBroControl.amxd
            </code>{" "}
            automatically switches Monitor to <strong>In</strong> while Loop Bro
            mutes its own output during armed/recording states.
          </li>
          <li>
            <strong>Dial In Thresholds:</strong> Use the live dB meter to set{" "}
            <strong>Start Threshold</strong> (amber line) and{" "}
            <strong>Stop Threshold</strong> (green line).
          </li>
          <li>
            <strong>Play Your Riff:</strong> Loop Bro detects the first attack,
            switches to{" "}
            <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1 py-0.5 rounded font-mono">
              RECORDING
            </code>
            , and captures your phrase with zero footwork.
          </li>
          <li>
            <strong>Stop &amp; Launch Automatically:</strong> Once your signal
            decays below Stop Threshold for the configured{" "}
            <strong>Stop Hold</strong> duration, Loop Bro saves the trimmed
            24-bit WAV, switches Monitor back to <strong>Off</strong>, inserts
            the warped clip into the next empty Session View slot, and launches
            it immediately.
          </li>
        </ol>
      </ContentCard>

      {/* Card 3: Architecture & Open Source */}
      <ContentCard
        title="Architecture & Open Source"
        emoji="🛠️"
        headingLevel="h2"
      >
        <p className="text-base sm:text-lg mb-3 sm:mb-4 font-sans">
          Loop Bro is open source and built for low-latency live performance on
          macOS 12+ (Apple Silicon &amp; Intel):
        </p>
        <ul className="list-disc list-inside text-base sm:text-lg space-y-2 font-sans mb-4">
          <li>
            <strong>C++20 &amp; JUCE 8 Engine:</strong> Fast, reliable
            real-time audio processing compiled as <strong>VST3</strong>,{" "}
            <strong>Audio Unit (AU)</strong>, and{" "}
            <strong>macOS Standalone</strong>.
          </li>
          <li>
            <strong>Max for Live Bridge:</strong> Companion{" "}
            <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1 py-0.5 rounded font-mono">
              LoopBroControl.amxd
            </code>{" "}
            automates clip-slot insertion, warping, Auto BPM, and track
            monitoring in Ableton Live 12+.
          </li>
          <li>
            <strong>Native Push 3 Banks:</strong> Two-bank parameter mapping
            with live input metering and trigger/release zone indicators.
          </li>
        </ul>
        <div className="flex flex-wrap gap-4 pt-2 font-sans">
          <a
            href="https://github.com/delta-orchid/loop-bro"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:text-cyan-300 underline decoration-cyan-400/30 underline-offset-4 transition-colors font-semibold text-base sm:text-lg"
          >
            delta-orchid/loop-bro on GitHub ↗
          </a>
        </div>
      </ContentCard>
    </div>
  );
}
