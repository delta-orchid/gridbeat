import ContentCard from "@/components/ContentCard";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AI Music Tools & MCPs — Learn Faster with AI | GridBeat",
  description:
    "Get better at music faster with AI. Connect Claude, Cursor, Antigravity, or Windsurf to GridBeat and Time Circle MCP servers for zero-hallucination chord shapes, printable PDF practice sheets, custom backing tracks, and MIDI export.",
  alternates: {
    canonical: "https://www.gridbeat.wiki/mcps",
  },
};

export default function MCPsPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
            {/* Lead Card: Learn Music Faster with AI */}
            <ContentCard
              title="Learn Music Faster with AI"
              emoji="✨"
              headingLevel="h1"
            >
              <p className="text-base sm:text-lg mb-3 sm:mb-4 font-sans">
                AI assistants are great at explaining concepts, but on their own they frequently hallucinate guitar frets, invent impossible piano fingerings, and can&apos;t play audio. <strong>GridBeat&apos;s Music MCPs</strong> give your AI deterministic music theory engines so it becomes a reliable, hands-on practice partner.
              </p>
              <p className="text-base sm:text-lg mb-3 sm:mb-4 font-sans">
                Once connected, you can ask your AI assistant in plain English to build tailored practice material in seconds:
              </p>
              <ul className="list-disc list-inside text-base sm:text-lg space-y-2 font-sans mb-2">
                <li>
                  <em>&ldquo;Generate a printable PDF chord sheet for Autumn Leaves on Novation Launchpad and Guitar.&rdquo;</em>
                </li>
                <li>
                  <em>&ldquo;Show me exact finger positions for a Cmaj9 chord across Ableton Push, piano, and ukulele.&rdquo;</em>
                </li>
                <li>
                  <em>&ldquo;Build a 12-bar blues backing track in G with walking bass, add harmonic spice, and export a multi-track MIDI file.&rdquo;</em>
                </li>
                <li>
                  <em>&ldquo;Turn this pop progression into a neo-soul turnaround and play it live in Time Circle.&rdquo;</em>
                </li>
              </ul>
            </ContentCard>

            {/* Card 1: GridBeat MCP */}
            <ContentCard
              title="GridBeat MCP"
              emoji="🎛️"
              headingLevel="h2"
            >
              <p className="text-base sm:text-lg mb-3 sm:mb-4 font-sans">
                <strong>gridbeat-mcp</strong> is a production-grade Model Context Protocol (MCP) server that connects AI coding assistants, including Claude Desktop, Cursor, Antigravity, and Windsurf, directly to the GridBeat Chord Shapes engine.
              </p>
              <p className="text-base sm:text-lg mb-3 sm:mb-4 font-sans">
                Standard language models frequently hallucinate chord voicings, finger positions, and fret numbers. GridBeat MCP solves this by providing deterministic music calculations and publication-ready vector PDF rendering directly from conversational prompts.
              </p>
              <ul className="list-disc list-inside text-base sm:text-lg space-y-2 font-sans mb-6">
                <li>
                  <strong>Deterministic Multi-Instrument Lookup:</strong> Through the <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">get_chord_shapes</code> tool, agents query exact note intervals, pitches, and active finger coordinates across 8×8 pad matrices (Novation Launchpad, Ableton Push in chromatic and scale-locked inKey modes), fretboards (Guitar, Ukulele), and piano keyboards.
                </li>
                <li>
                  <strong>Space-Maximized Vector PDF Engine:</strong> The <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">generate_chord_sheet_pdf</code> tool uses a dynamic 2D layout optimization algorithm that calculates the ideal grid dimensions per page, maximizing diagram sizes and eliminating wasted margins.
                </li>
                <li>
                  <strong>Chord Deduplication &amp; Progression Headers:</strong> Repeated chords throughout song sections are automatically deduplicated into unique diagrams while the complete progression sequence remains clearly displayed in the header.
                </li>
                <li>
                  <strong>Studio &amp; Print Themes:</strong> Render crisp charts in full color, ink-saving black &amp; white, or high-contrast dark themes formatted for US Letter or A4 paper.
                </li>
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="https://github.com/delta-orchid/gridbeat-mcp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm sm:text-base transition-all duration-150 shadow-[0_0_24px_-6px_rgba(0,132,255,0.7)]"
                >
                  <span>GridBeat MCP GitHub</span>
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
                <a
                  href="https://github.com/delta-orchid/gridbeat/blob/main/API.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-slate-200 hover:text-white font-medium text-sm sm:text-base transition-colors duration-150"
                >
                  <span>Chord Shapes API Docs</span>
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
              </div>
            </ContentCard>

            {/* Card 2: Time Circle MCP */}
            <ContentCard
              title="Time Circle MCP"
              emoji="⏱️"
              headingLevel="h2"
            >
              <p className="text-base sm:text-lg mb-3 sm:mb-4 font-sans">
                <strong>time-circle-mcp</strong> bridges AI assistants with <strong>Time Circle</strong>, the high-performance Rust and WebAssembly music theory and dynamic backing track synthesis engine.
              </p>
              <p className="text-base sm:text-lg mb-3 sm:mb-4 font-sans">
                Equipped with 15 specialized tools, 3 structured resources, and 3 workflow prompts, AI agents gain full control over chord progression composition, harmonic voice leading, groove arrangements, and multi-track MIDI production.
              </p>
              <ul className="list-disc list-inside text-base sm:text-lg space-y-2 font-sans mb-6">
                <li>
                  <strong>Algorithmic Harmony &amp; Form Presets:</strong> Choose from 17 curated harmonic structures across Blues (12-bar, Bird Blues, Slow Blues), Pop &amp; Rock (Pop Axis, 50s Ballad, Andalusian Cadence), and Soul &amp; R&amp;B (Royal Road, Neo-Soul gospel climbs). Agents can subdivide measures, edit 16 chord qualities, and transpose keys instantly.
                </li>
                <li>
                  <strong>Dynamic Harmonic Mutation &amp; Turnarounds:</strong> Dial in harmonic spice (0.0 to 1.0) to inject secondary dominants, tritone substitutions, and altered tensions, or trigger authentic 2-measure cadential turnaround fills.
                </li>
                <li>
                  <strong>Multi-Track Virtual Rhythm Section:</strong> Arrange 10 keyboard and guitar comping instruments across 8 styles, upright and electric bass lines (walking bass, shuffle boogie, two-feel), and 9 drum kit grooves with variable swing feel (50% straight to 75% shuffle).
                </li>
                <li>
                  <strong>Dual-Mode Visual Bridge &amp; Headless Operation:</strong> Runs in headless mode for fast background agent tasks or connects via WebSocket (<code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1 py-0.5 rounded font-mono">ws://127.0.0.1:3847</code>) to the live WebAssembly app for synchronized radial wheel display and low-latency audio playback.
                </li>
                <li>
                  <strong>Studio-Grade MIDI Export:</strong> Renders Standard MIDI Files (SMF Format 1) with dedicated Conductor, Harmony, Bass, and Drum tracks directly to disk for import into any DAW.
                </li>
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="https://github.com/delta-orchid/time-circle-mcp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm sm:text-base transition-all duration-150 shadow-[0_0_24px_-6px_rgba(0,132,255,0.7)]"
                >
                  <span>Time Circle MCP GitHub</span>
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
                  <span>Learn About Time Circle →</span>
                </Link>
                <a
                  href="https://time-circle.gridbeat.wiki/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-slate-200 hover:text-white font-medium text-sm sm:text-base transition-colors duration-150"
                >
                  <span>Launch Time Circle Live ↗</span>
                </a>
              </div>
            </ContentCard>

            {/* Card 3: Quickstart & GitHub Links */}
            <ContentCard
              title="Quickstart & Open Source Links"
              emoji="🚀"
              headingLevel="h2"
            >
              <p className="text-base sm:text-lg mb-3 sm:mb-4 font-sans">
                Connecting GridBeat MCP and Time Circle MCP to your AI environment takes just three simple steps:
              </p>
              <ol className="list-decimal list-inside text-base sm:text-lg space-y-3 font-sans mb-6">
                <li>
                  <strong>Clone &amp; Build:</strong> Clone the repositories from GitHub and run <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1.5 py-0.5 rounded font-mono">npm install &amp;&amp; npm run build</code> using Node.js 18 or higher.
                </li>
                <li>
                  <strong>Configure Your Client:</strong> Add the servers to your MCP configuration file in Claude Desktop, Cursor, Antigravity, or Windsurf pointing to the compiled distribution script over standard I/O (stdio). Detailed configuration examples for each platform are available in the respective repository READMEs.
                </li>
                <li>
                  <strong>Prompt in Natural Language:</strong> Ask your assistant to calculate chord fingerings for your controller, generate printable PDF chord sheets, mutate jazz progressions with harmonic spice, or export multi-track MIDI arrangements directly into your project workflow.
                </li>
              </ol>

              <p className="text-base sm:text-lg mb-4 font-sans">
                All GridBeat and Time Circle projects are 100% open source under the MIT License on GitHub:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <a
                  href="https://github.com/delta-orchid/gridbeat-mcp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-cyan-400/30 text-slate-200 hover:text-white transition-colors duration-150 font-sans"
                >
                  <span className="font-semibold text-sm sm:text-base">gridbeat-mcp</span>
                  <span className="text-xs text-zinc-400">GitHub ↗</span>
                </a>
                <a
                  href="https://github.com/delta-orchid/time-circle-mcp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-cyan-400/30 text-slate-200 hover:text-white transition-colors duration-150 font-sans"
                >
                  <span className="font-semibold text-sm sm:text-base">time-circle-mcp</span>
                  <span className="text-xs text-zinc-400">GitHub ↗</span>
                </a>
                <a
                  href="https://github.com/delta-orchid/gridbeat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-cyan-400/30 text-slate-200 hover:text-white transition-colors duration-150 font-sans"
                >
                  <span className="font-semibold text-sm sm:text-base">gridbeat (Web App)</span>
                  <span className="text-xs text-zinc-400">GitHub ↗</span>
                </a>
                <a
                  href="https://github.com/delta-orchid/time-circle"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-cyan-400/30 text-slate-200 hover:text-white transition-colors duration-150 font-sans"
                >
                  <span className="font-semibold text-sm sm:text-base">time-circle (Engine)</span>
                  <span className="text-xs text-zinc-400">GitHub ↗</span>
                </a>
              </div>
            </ContentCard>
    </div>
  );
}
