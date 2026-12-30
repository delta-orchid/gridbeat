import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowTopRightOnSquareIcon,
  MusicalNoteIcon,
  RadioIcon,
} from "@heroicons/react/24/outline";

export const metadata: Metadata = {
  title: "About Leonid Medovyy, Creator of GridBeat | GridBeat",
  description:
    "Meet Leonid Medovyy, the software engineer, AI architect, author, and electronic music producer behind GridBeat, Ninja in Brazil, and Modern Applications of Ninjutsu.",
  alternates: {
    canonical: "https://www.gridbeat.wiki/about",
  },
};

export default function AboutPage() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-x-clip pb-28">
      {/* Ambient background glow + subtle dot-grid matching homepage */}
      <div className="pointer-events-none absolute inset-0 gb-grid-bg [mask-image:radial-gradient(ellipse_at_top,black_28%,transparent_72%)]" />
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[380px] w-[680px] rounded-full bg-gradient-to-tr from-cyan-500/15 via-blue-600/12 to-violet-600/15 blur-3xl" />

      <article className="relative mx-auto max-w-5xl px-6 pt-16 md:pt-20">
        {/* Hero */}
        <header className="max-w-3xl">
          <p className="gb-eyebrow text-cyan-400 mb-5">
            About · Creator of GridBeat
          </p>

          <h1 className="gb-display-hero text-white mb-6">
            I&apos;m Leonid Medovyy.{" "}
            <span className="gb-accent-text">
              Building tools to make music click.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-[1.75] max-w-[60ch] mb-8">
            I&apos;m a software engineer, AI architect, author, and electronic
            music producer based in the United States, operating via{" "}
            <a
              href="https://www.macron1.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 underline decoration-cyan-400/30 underline-offset-4 transition-colors font-medium"
            >
              macron1.io
            </a>
            . Everything I build sits at the intersection of clear systems,
            creative discipline, and hands-on craft.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://www.macron1.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all shadow-[0_0_28px_-6px_rgba(0,132,255,0.8)] hover:shadow-[0_0_32px_-4px_rgba(0,240,255,0.7)]"
            >
              <span>Visit macron1.io</span>
              <ArrowTopRightOnSquareIcon className="w-4 h-4" />
            </a>
            <Link
              href="/chords"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-slate-200 hover:text-white text-sm font-medium transition-colors"
            >
              <span>Start Practicing</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </header>

        {/* 01 · The Suite */}
        <section className="border-t border-white/[0.08] pt-14 mt-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">01 · The Suite</p>
            <h2 className="gb-display-title text-2xl text-white">
              Why I built GridBeat
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <p>
              Most music education gets stuck between dry, abstract theory and
              rote memorization. I created{" "}
              <strong className="text-white font-semibold">GridBeat</strong> to
              bridge that gap with an open-source learning and practice suite uniting
              visual grid tools,{" "}
              <Link
                href="/time-circle"
                className="text-cyan-400 hover:text-cyan-300 underline decoration-cyan-400/30 underline-offset-4 transition-colors font-medium"
              >
                Time Circle
              </Link>{" "}
              for interactive harmony, and deterministic{" "}
              <Link
                href="/ai"
                className="text-cyan-400 hover:text-cyan-300 underline decoration-cyan-400/30 underline-offset-4 transition-colors font-medium"
              >
                Music MCPs
              </Link>{" "}
              for AI-accelerated practice.
            </p>
            <p>
              I also engineered the official GridBeat and Time Circle Model
              Context Protocol (MCP) servers so AI coding assistants can stop
              hallucinating frets and fingerings, giving them deterministic chord
              calculations, printable vector PDF sheets, and DAW-ready MIDI
              exports out of the box.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm">
              <Link
                href="/chords"
                className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
              >
                <span>Chord Shapes</span>
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/time-circle"
                className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
              >
                <span>Time Circle</span>
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/ai"
                className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
              >
                <span>Music MCPs</span>
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* 02 · Discipline */}
        <section className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">02 · Discipline</p>
            <h2 className="gb-display-title text-2xl text-white">
              Ninja in Brazil
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <p>
              High-performance engineering isn&apos;t just about code. It&apos;s
              about sustainable energy, physical discipline, and creative
              momentum.{" "}
              <a
                href="https://ninjainbrazil.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-cyan-300 underline decoration-cyan-400/30 underline-offset-4 transition-colors font-medium"
              >
                Ninja in Brazil
              </a>{" "}
              is my personal development ecosystem and web/mobile platform built
              for developers, engineers, and modern polymaths.
            </p>
            <p>
              It brings technical craft, physical training, martial discipline,
              and artistic output into structured daily practice loops, helping
              builders track multi-disciplinary skills, ship personal projects,
              and stay sharp without burning out.
            </p>

            <div className="pt-2">
              <a
                href="https://ninjainbrazil.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-cyan-300 transition-colors"
              >
                <span>Explore ninjainbrazil.com</span>
                <ArrowTopRightOnSquareIcon className="w-4 h-4 text-cyan-400" />
              </a>
            </div>
          </div>
        </section>

        {/* 03 · The Book */}
        <section className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">03 · The Book</p>
            <h2 className="gb-display-title text-2xl text-white">
              Modern Applications of Ninjutsu
            </h2>
          </div>

          <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <p>
              In{" "}
              <a
                href="https://www.amazon.com/dp/B0HNF1T788"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-cyan-300 underline decoration-cyan-400/30 underline-offset-4 transition-colors font-medium"
              >
                Modern Applications of Ninjutsu
              </a>
              , I adapt traditional ninja principles (adaptability, resilience,
              strategic patience, and self-reliance) into a practical playbook
              for modern life and career mastery.
            </p>
            <p>
              A centerpiece of the book is{" "}
              <strong className="text-white font-semibold">
                Chapter 8: &ldquo;Music for Ninjas&rdquo;
              </strong>
              , which treats musicality as a trainable skill rather than a
              mystical gift. It lays out why isomorphic grid controllers and
              electronic production are the fastest on-ramp to real harmony, a
              30-day daily practice loop, and one simple rule of progress: never
              end a session without saving a concrete artifact: an 8-bar loop, a
              clean progression take, or a finished section.
            </p>

            <div className="pt-2">
              <a
                href="https://www.amazon.com/dp/B0HNF1T788"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-cyan-300 transition-colors"
              >
                <span>Get the book on Amazon</span>
                <ArrowTopRightOnSquareIcon className="w-4 h-4 text-cyan-400" />
              </a>
            </div>
          </div>
        </section>

        {/* 04 · The Music */}
        <section className="border-t border-white/[0.08] pt-14 mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-4">
            <p className="gb-eyebrow text-cyan-400 mb-2">04 · The Music</p>
            <h2 className="gb-display-title text-2xl text-white">
              Productions &amp; DJ Sets
            </h2>
          </div>

          <div className="md:col-span-8 space-y-6 text-base sm:text-[17px] text-slate-300 leading-[1.75]">
            <p>
              I put the &ldquo;Music for Ninjas&rdquo; philosophy into practice
              as an active electronic producer, live performer, and DJ. You can
              stream my original tracks, hardware jams, and long-form focus sets
              here:
            </p>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              <a
                href="https://soundcloud.com/leonid-medovyy"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-white"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <MusicalNoteIcon className="w-5 h-5 text-cyan-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      SoundCloud
                    </p>
                    <p className="text-sm text-slate-400 truncate">
                      Original tracks, synth explorations &amp; studio jams
                    </p>
                  </div>
                </div>
                <ArrowTopRightOnSquareIcon className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 shrink-0 transition-colors" />
              </a>

              <a
                href="https://www.mixcloud.com/itsleonid/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-white"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <RadioIcon className="w-5 h-5 text-violet-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      Mixcloud
                    </p>
                    <p className="text-sm text-slate-400 truncate">
                      Long-form electronic DJ sets &amp; deep focus mixes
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
