import ContentCard from "@/components/ContentCard";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pento Beat — Rhythm & Pentatonic Practice Trainer | GridBeat",
  description:
    "Practice rhythm, lock into the pocket, and internalize pentatonic scales with Pento Beat—GridBeat's webcam hand-tracking and procedural audio practice trainer.",
  alternates: {
    canonical: "https://www.gridbeat.wiki/pento-beat",
  },
};

export default function PentoBeatPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
            {/* Card 1: What is Pento Beat */}
            <ContentCard
              title="Pento Beat"
              emoji="🖐️"
              headingLevel="h1"
            >
              <p className="text-base sm:text-lg mb-3 sm:mb-4 font-sans">
                Part of GridBeat&apos;s <strong>Trainers</strong> suite, <strong>Pento Beat</strong> is an interactive rhythm and scale trainer that reimagines daily music practice as an intuitive, full-body flow state. By fusing real-time <strong>MediaPipe hand landmark computer vision</strong> with a zero-sample <strong>Tone.js procedural audio engine</strong>, Pento Beat lets you conduct continuous, quantized piano riffs over an infectious 4-on-the-floor groove using only your hands.
              </p>
              <p className="text-base sm:text-lg mb-3 sm:mb-4 font-sans">
                Hold up <strong>1 to 5 fingers</strong> in front of your webcam to control diatonic pentatonic scale degrees. Change gestures on the beat to lock into the pocket, sharpen your internal clock, and internalize scale intervals—<strong>without touching an instrument or memorizing abstract theory.</strong>
              </p>
              <ul className="list-disc list-inside text-base sm:text-lg space-y-1 sm:space-y-2 font-sans mb-6">
                <li>
                  <strong>Webcam Gesture Tracking:</strong> High-precision 21-point hand landmark detection running entirely in your browser via <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1 py-0.5 rounded">@mediapipe/tasks-vision</code>.
                </li>
                <li>
                  <strong>Zero-Dissonance Pentatonic Voicings:</strong> Seamlessly switch between Major, Minor, and Egyptian Pentatonic scales in any key.
                </li>
                <li>
                  <strong>100% Procedural Audio Engine:</strong> Algorithmic 4-on-the-floor drum synthesis and polyphonic piano ostinatos synthesized dynamically with Tone.js.
                </li>
                <li>
                  <strong>Gamified Timing Evaluator:</strong> Real-time millisecond accuracy feedback with streak multipliers, early/late visual cues, and adaptive BPM-based thresholds.
                </li>
                <li>
                  <strong>Dual Input Modality:</strong> Smooth fallback to number keys <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1 py-0.5 rounded">1</code>–<code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1 py-0.5 rounded">5</code> or interactive pads for silent or camera-free environments.
                </li>
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="https://pentobeat.gridbeat.wiki/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm sm:text-base transition-all duration-150 shadow-[0_0_24px_-6px_rgba(0,132,255,0.7)]"
                >
                  <span>Launch Pento Beat Live</span>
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
                  href="https://github.com/delta-orchid/pento-beat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-slate-200 hover:text-white font-medium text-sm sm:text-base transition-colors duration-150"
                >
                  <span>Pento Beat GitHub</span>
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
              </div>
            </ContentCard>

            {/* Card 2: The Pedagogy & How It Works */}
            <ContentCard
              title="The Pedagogy: Why It Works"
              emoji="🎯"
              headingLevel="h2"
            >
              <p className="text-base sm:text-lg mb-3 sm:mb-4 font-sans">
                Most beginner musicians struggle with two core hurdles: <strong>rhythmic insecurity (poor timing)</strong> and <strong>pitch dissonance (fear of hitting wrong notes)</strong>. Pento Beat eliminates both through three targeted pedagogical pillars:
              </p>
              <ul className="list-disc list-inside text-base sm:text-lg space-y-2 font-sans mb-6">
                <li>
                  <strong>Multimodal Embodiment:</strong> Physical proprioception (feeling extended fingers), visual feedback (neon skeletal HUD), and immediate auditory pitch bind tonal degrees directly into physical memory.
                </li>
                <li>
                  <strong>Subconscious Scale Absorption:</strong> Pentatonic tonalities guarantee consonant voicings across every step. You learn interval distances naturally through play rather than rote memorization.
                </li>
                <li>
                  <strong>Metronomic Internal Clock:</strong> Millisecond scoring locks your transitions to the pocket, training your inner pulse without sterile, mechanical clicks.
                </li>
              </ul>

              <h3 className="text-lg sm:text-xl font-bold font-mono mb-2 text-white">
                How to Play:
              </h3>
              <ol className="list-decimal list-inside text-base sm:text-lg space-y-2 font-sans mb-4">
                <li>
                  <strong>Start the Groove:</strong> Engage the 4-on-the-floor beat and set your preferred tempo (60–180 BPM).
                </li>
                <li>
                  <strong>Choose Key &amp; Scale:</strong> Select your root note and pentatonic flavor (Major, Minor, or Egyptian).
                </li>
                <li>
                  <strong>Activate Camera or Keyboard:</strong> Allow webcam access or use keys <code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1 py-0.5 rounded">1</code>–<code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1 py-0.5 rounded">5</code>.
                </li>
                <li>
                  <strong>Hold Up Fingers:</strong>
                  <ul className="list-none pl-6 mt-1 space-y-1 text-sm sm:text-base font-mono">
                    <li>• 1 Finger ➔ <strong>Root (1)</strong></li>
                    <li>• 2 Fingers ➔ <strong>Degree 2</strong></li>
                    <li>• 3 Fingers ➔ <strong>Degree 3</strong></li>
                    <li>• 4 Fingers ➔ <strong>Degree 4</strong></li>
                    <li>• 5 Fingers ➔ <strong>Degree 5</strong></li>
                    <li>• Closed fist or lowered hand ➔ <strong>Mute piano</strong> while groove rolls.</li>
                  </ul>
                </li>
                <li>
                  <strong>Hit the Downbeat:</strong> Change fingers right on the quarter notes to rack up PERFECT streaks and develop professional rhythm intuition.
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
                Pento Beat is 100% open source under the MIT License and engineered with modern browser-native web technologies:
              </p>
              <ul className="list-disc list-inside text-base sm:text-lg space-y-2 font-sans mb-4">
                <li>
                  <strong>Client-Side Machine Learning:</strong> Runs the MediaPipe HandLandmarker model entirely on the user&apos;s machine via WebAssembly and WebGL—zero server latency, complete user privacy.
                </li>
                <li>
                  <strong>Temporal Gesture Debouncing:</strong> Circular landmark velocity tracking and state confirmation across frames prevent jitter and false finger-count triggers.
                </li>
                <li>
                  <strong>Predictive Latency Compensation:</strong> Compensates for camera pipeline latency (~40 ms) against high-resolution Web Audio clocks (<code className="text-sm bg-white/[0.06] border border-white/[0.08] text-cyan-200 px-1 py-0.5 rounded font-mono">Tone.Transport.seconds</code>) for studio-grade timing evaluation.
                </li>
                <li>
                  <strong>Open Source Repository:</strong> Explore the source code, run tests with Vitest, or contribute on GitHub.
                </li>
              </ul>
              <div className="flex flex-wrap gap-4 pt-2 font-sans">
                <a
                  href="https://github.com/delta-orchid/pento-beat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-cyan-300 underline decoration-cyan-400/30 underline-offset-4 transition-colors font-semibold text-base sm:text-lg"
                >
                  delta-orchid/pento-beat on GitHub ↗
                </a>
                <a
                  href="https://pentobeat.gridbeat.wiki/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-cyan-300 underline decoration-cyan-400/30 underline-offset-4 transition-colors font-semibold text-base sm:text-lg"
                >
                  pentobeat.gridbeat.wiki ↗
                </a>
              </div>
            </ContentCard>
    </div>
  );
}
