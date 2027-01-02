import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowTopRightOnSquareIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/outline";

export const metadata: Metadata = {
  title: "Scratch Tools | 1-Shot Max for Live Scratch Instrument | GridBeat",
  description:
    "A lightweight, low-latency 1-shot scratch instrument for Ableton Live. Map 4 scratch slices to your MIDI controller with instant choke groups, anti-click envelopes, and 24 dB/oct filtering.",
  alternates: {
    canonical: "https://www.gridbeat.wiki/scratch-tools",
  },
};

export default function ScratchToolsPage() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-x-clip pb-28">
      {/* Ambient background glow + subtle dot-grid */}
      <div className="pointer-events-none absolute inset-0 gb-grid-bg [mask-image:radial-gradient(ellipse_at_top,black_28%,transparent_72%)]" />
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[380px] w-[680px] rounded-full bg-gradient-to-tr from-cyan-500/15 via-blue-600/12 to-violet-600/15 blur-3xl" />

      <article className="relative mx-auto max-w-5xl px-6 pt-16 md:pt-20">
        {/* Hero */}
        <header className="max-w-3xl">
          <p className="gb-eyebrow text-cyan-400 mb-5">
            Tools · Free &amp; Open Source · Max for Live Instrument
          </p>

          <h1 className="gb-display-hero text-white mb-6">
            Playable scratch chops.{" "}
            <span className="gb-accent-text">
              No turntable required.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-[1.75] max-w-[60ch] mb-8">
            <strong className="text-white font-semibold">Scratch Tools</strong>{" "}
            is a lightweight, low-latency 1-shot scratch instrument built in Max
            for Live. Map four responsive scratch slices straight to your MIDI
            pad controller and lay down authentic, monophonic cuts with zero
            setup friction.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/delta-orchid/scratch-tools"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all shadow-[0_0_28px_-6px_rgba(0,132,255,0.8)] hover:shadow-[0_0_32px_-4px_rgba(0,240,255,0.7)]"
            >
              <span>Get Scratch Tools Free on GitHub</span>
              <ArrowTopRightOnSquareIcon className="w-4 h-4" />
            </a>
          </div>
        </header>

        {/* Centered Native-Scale Screenshot Showcase */}
        <figure className="mt-12 md:mt-14">
          <a
            href="https://github.com/delta-orchid/scratch-tools"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block overflow-hidden rounded-2xl border border-white/[0.1] bg-slate-950/60 shadow-[0_24px_80px_-24px_rgba(0,132,255,0.35)] transition-all duration-300 hover:border-cyan-400/40 hover:shadow-[0_28px_90px_-20px_rgba(0,240,255,0.4)]"
          >
            <div className="flex items-center justify-center bg-[#121620] px-6 py-10 sm:py-12">
              <Image
                src="/scratch-tools-preview.png"
                alt="Scratch Tools Max for Live device interface showing 4 MIDI-mappable scratch trigger buttons and a vinyl platter graphic"
                width={490}
                height={468}
                priority
                className="w-full max-w-[490px] h-auto rounded-lg shadow-2xl shadow-black/60 transition-transform duration-500 group-hover:scale-[1.01]"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-slate-950/80 px-5 py-3 text-xs sm:text-sm text-slate-300">
              <span>
                4-slice MIDI-mappable Max for Live 1-shot scratch instrument.
              </span>
              <span className="inline-flex items-center gap-1.5 text-cyan-400 font-medium group-hover:text-cyan-300 transition-colors">
                <span>View on GitHub</span>
                <ArrowTopRightOnSquareIcon className="w-4 h-4" />
              </span>
            </div>
          </a>
        </figure>

        {/* 01 · Why Scratch Tools */}
        <section className="border-t border-white/[0.08] pt-14 mt-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">
              01 · Why Scratch Tools
            </p>
            <h2 className="gb-display-title text-2xl text-white">
              Built for finger-drumming and tight cuts
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <ul className="space-y-4">
              <li>
                <strong className="text-white font-semibold">
                  Zero-Latency Triggering:
                </strong>{" "}
                Optimized{" "}
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  buffer~
                </code>{" "}
                and{" "}
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  groove~
                </code>{" "}
                engine built for immediate pad response.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Instant Choke Groups:
                </strong>{" "}
                True monophonic behavior means hitting a new pad immediately
                chokes the previous slice, mimicking the sharp cutoff of a
                hardware crossfader.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Anti-Click Envelopes:
                </strong>{" "}
                Custom 1-shot{" "}
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  line~
                </code>{" "}
                envelopes hold for the exact slice duration and apply a 5 ms
                fade-out to prevent zero-crossing clicks.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Analog-Style 24 dB/oct Filtering:
                </strong>{" "}
                Cascades two{" "}
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  svf~
                </code>{" "}
                lowpass filters per stereo channel to warm up digital samples
                like classic hardware samplers.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Velocity Scaling &amp; Momentary Pads:
                </strong>{" "}
                Scales amplitude dynamics at 45% depth and uses{" "}
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  deferlow
                </code>{" "}
                auto-reset circuitry so MIDI-mapped buttons always behave as
                rapid-fire momentary triggers instead of latching toggles.
              </li>
            </ul>
          </div>
        </section>

        {/* 02 · Quick Setup & MIDI Mapping */}
        <section className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">
              02 · Quick Setup
            </p>
            <h2 className="gb-display-title text-2xl text-white">
              Map your controller and start cutting
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <ol className="space-y-4 list-decimal list-outside pl-5 marker:text-cyan-400 marker:font-semibold">
              <li>
                <strong className="text-white font-semibold">
                  Download the Device:
                </strong>{" "}
                Grab the latest frozen{" "}
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  scratch_tools.amxd
                </code>{" "}
                from the GitHub Releases page.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Drop onto a MIDI Track:
                </strong>{" "}
                Drag the device onto any empty MIDI track in Ableton Live and
                optionally save it to your User Library.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Enter MIDI Map Mode:
                </strong>{" "}
                Press{" "}
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  Cmd + M
                </code>{" "}
                (Mac) or{" "}
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  Ctrl + M
                </code>{" "}
                (Windows).
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Assign Pads 1 through 4:
                </strong>{" "}
                Click each button on the Scratch Tools interface and strike the
                pad or key you want to map on your hardware controller.
              </li>
              <li>
                <strong className="text-white font-semibold">
                  Exit Mapping &amp; Play:
                </strong>{" "}
                Press{" "}
                <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                  Cmd + M
                </code>{" "}
                again and start scratching.
              </li>
            </ol>
          </div>
        </section>

        {/* 03 · Open Source & Hackable */}
        <section className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">
              03 · Open Source &amp; Hackable
            </p>
            <h2 className="gb-display-title text-2xl text-white">
              Open the hood in Max and make it yours
            </h2>
          </div>

          <div className="md:col-span-8 space-y-6 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <p>
              Scratch Tools is MIT-licensed and distributed as a self-contained
              frozen{" "}
              <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                .amxd
              </code>{" "}
              file. Click{" "}
              <strong className="text-white font-semibold">Edit</strong> on the
              device title bar in Ableton Live to swap in your own scratch WAV,
              adjust slice coordinates in{" "}
              <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">
                coll slice_points
              </code>
              , or expand the patch to a full 16-pad bank.
            </p>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              <a
                href="https://github.com/delta-orchid/scratch-tools"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-white"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <CodeBracketIcon className="w-5 h-5 text-cyan-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      Get Scratch Tools on GitHub
                    </p>
                    <p className="text-sm text-slate-400 truncate">
                      Frozen Max for Live instrument, DSP notes, and MIT source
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
