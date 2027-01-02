"use client";

import { usePreferences } from "@/contexts/PreferencesContext";
import { useState, useRef } from "react";
import { GridWidth, Instrument, PushLayout, PushMode, SynthType } from "@/types";
import Link from "next/link";
import Image from "next/image";
import { GridBeatLogo } from "@/components/GridBeatLogo";
import { useClickOutside } from "@/hooks/useClickOutside";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CheckIcon, ChevronDownIcon } from "@heroicons/react/24/outline";

// Constants
const CONSTANTS = {
  GRID_WIDTH: [8, 5, 4, 3, 2] as const,
  PUSH_MODES: [
    { value: "chromatic", label: "Chromatic" },
    { value: "inKey", label: "In Key" },
  ] as const,
  PUSH_LAYOUTS: [
    { value: "4ths", label: "4ths" },
    { value: "3rds", label: "3rds" },
    { value: "sequent", label: "Sequent" },
  ] as const,
  OCTAVES: [1, 2, 3, 4] as const,
  INSTRUMENTS: ["piano", "launchpad", "push", "guitar", "ukulele"] as const,
  FRETS: [3, 5, 7, 9, 12] as const,
  SYNTH_TYPES: [
    { value: "poly", label: "Synth" },
    { value: "piano", label: "Piano" },
  ] as const,
  PRACTICE_LINKS: [
    { href: "/chords", label: "Chords", subtitle: "Multi-instrument chord bank" },
    { href: "/scales", label: "Scales", subtitle: "Scales & diatonic chords" },
    {
      href: "/favorites",
      label: "Favorites",
      subtitle: "Your saved chord library",
    },
  ],
  TOOL_LINKS: [
    {
      href: "/time-circle",
      label: "Time Circle",
      subtitle: "Harmony & progression wheel",
    },
    {
      href: "/pento-beat",
      label: "Pento Beat",
      subtitle: "Rhythm & pentatonic trainer",
    },
    {
      href: "/loop-bro",
      label: "Loop Bro",
      subtitle: "Hands-free Ableton Live looper",
    },
    {
      href: "/groovebox",
      label: "Groovebox",
      subtitle: "Push-first Ableton groovebox suite",
    },
    {
      href: "/scratch-tools",
      label: "Scratch Tools",
      subtitle: "1-shot Max for Live scratch instrument",
    },
    {
      href: "/groover",
      label: "Groover",
      subtitle: "Native Rust Auto DJ mixer",
    },
  ],
  DIRECT_LINKS: [
    { href: "/ai", label: "AI Tools" },
    { href: "/about", label: "About" },
  ],
} as const;

// Shared Components
const DropdownButton = ({
  label,
  isOpen,
  onClick,
}: {
  label: string;
  isOpen: boolean;
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    className={`px-3 py-1.5 text-xs gb-data rounded-lg border transition-all duration-150 flex items-center gap-1.5 cursor-pointer ${
      isOpen
        ? "bg-white/[0.1] border-cyan-400/40 text-white shadow-[0_0_16px_-6px_rgba(0,240,255,0.5)]"
        : "bg-white/[0.04] border-white/[0.08] text-slate-200 hover:bg-white/[0.08] hover:border-white/[0.16] hover:text-white"
    }`}
  >
    <span>{label}</span>
    <ChevronDownIcon
      className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
        isOpen ? "rotate-180 text-cyan-300" : ""
      }`}
    />
  </button>
);

const DropdownContainer = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 6, scale: 0.98 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 4, scale: 0.98 }}
    transition={{ duration: 0.14, ease: "easeOut" }}
    className="absolute right-0 mt-2 py-1.5 w-52 bg-[#131a24]/95 backdrop-blur-xl rounded-xl shadow-2xl shadow-black/60 border border-white/[0.1] overflow-hidden z-50"
  >
    {children}
  </motion.div>
);

const DropdownSectionHeader = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`px-3.5 py-1.5 gb-eyebrow text-slate-400 border-b border-white/[0.06] mb-1 ${className}`}
  >
    {children}
  </div>
);

const DropdownOption = ({
  isSelected,
  onClick,
  children,
}: {
  isSelected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    onClick={onClick}
    className={`w-full text-left px-3.5 py-1.5 text-sm font-sans flex items-center justify-between transition-colors duration-150 cursor-pointer ${
      isSelected
        ? "bg-cyan-500/15 text-cyan-200 font-medium"
        : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
    }`}
  >
    <span className="flex items-center gap-2.5 w-full">{children}</span>
  </button>
);

// Helper functions
const getLayoutLabel = (width: GridWidth) =>
  width === 8 ? "Sequential" : `${width} Finger`;

const getInstrumentLabel = (instrument: Instrument): string =>
  ({
    launchpad: "Launchpad",
    push: "Push",
    piano: "Piano",
    guitar: "Guitar",
    ukulele: "Ukulele",
  })[instrument];

const MobileNotice = () => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#07090d] gb-grid-bg p-6 text-center md:hidden overflow-hidden">
    <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl" />
    <div className="pointer-events-none absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-violet-600/15 blur-3xl" />
    <div className="relative max-w-sm rounded-2xl border border-white/[0.1] bg-[#0d1118]/90 backdrop-blur-xl p-8 shadow-2xl shadow-black/60">
      <Image
        src="/logo.png"
        alt="GridBeat Logo"
        width={64}
        height={64}
        priority
        className="h-14 w-auto mx-auto mb-5"
      />
      <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-cyan-300 mb-3">
        Viewport Notice
      </div>
      <h2 className="text-xl font-semibold font-sans text-white mb-2">
        Desktop &amp; Tablet Only
      </h2>
      <p className="text-sm text-slate-400 font-sans leading-relaxed">
        GridBeat&apos;s music learning and practice tools are optimized for
        tablets and computers so interactive pads, keyboards, and fretboards
        have room to breathe. Please visit on a larger screen for the best
        experience.
      </p>
    </div>
  </div>
);

// Main Menu Component
export function Menu() {
  const { preferences, updatePreferences } = usePreferences();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useClickOutside(menuRef as React.RefObject<HTMLElement>, () => {
    setOpenDropdown(null);
  });

  const toggleDropdown = (dropdown: string) => {
    if (dropdown === "settings") {
      setOpenDropdown(openDropdown === "settings" ? null : "settings");
    } else {
      setOpenDropdown(openDropdown === dropdown ? null : dropdown);
    }
  };

  const updatePreference = <T extends keyof typeof preferences>(
    key: T,
    value: (typeof preferences)[T],
  ) => {
    updatePreferences({ ...preferences, [key]: value });
    if (key !== "visibleInstruments") {
      setOpenDropdown(null);
    }
  };

  const handleInstrumentToggle = (instrument: Instrument) => {
    const currentInstruments = preferences.visibleInstruments;
    const newInstruments = currentInstruments.includes(instrument)
      ? currentInstruments.filter((i) => i !== instrument)
      : [...currentInstruments, instrument];
    updatePreference("visibleInstruments", newInstruments);
  };

  const renderNavLink = (href: string, label: string, currentPath: string) => {
    const isActive = currentPath === href;
    return (
      <Link
        key={href}
        href={href}
        onClick={() => setOpenDropdown(null)}
        className={`relative px-3.5 py-1.5 text-sm font-sans rounded-lg transition-colors duration-150 ${
          isActive ? "text-white font-medium" : "text-slate-400 hover:text-white"
        }`}
      >
        {isActive && (
          <motion.span
            layoutId="gb-nav-active-pill"
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="absolute inset-0 rounded-lg bg-white/[0.08] border border-white/[0.1]"
          />
        )}
        <span className="relative z-10">{label}</span>
      </Link>
    );
  };

  const renderNavigation = (currentPath: string) => {
    const isPracticeActive = CONSTANTS.PRACTICE_LINKS.some(
      (t) => t.href === currentPath,
    );
    const isToolsActive = CONSTANTS.TOOL_LINKS.some(
      (t) => t.href === currentPath,
    );

    return (
      <nav className="flex items-center gap-1">
        {/* Basics direct link */}
        {renderNavLink("/basics", "Basics", currentPath)}

        {/* Practice Dropdown */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown("practice")}
            className={`relative px-3.5 py-1.5 text-sm font-sans rounded-lg transition-colors duration-150 flex items-center gap-1.5 cursor-pointer ${
              isPracticeActive || openDropdown === "practice"
                ? "bg-white/[0.08] border border-white/[0.1] text-white font-medium"
                : "border border-transparent text-slate-400 hover:text-white hover:bg-white/[0.04]"
            }`}
          >
            <span>Practice</span>
            <ChevronDownIcon
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                openDropdown === "practice" ? "rotate-180 text-cyan-300" : ""
              }`}
            />
          </button>
          <AnimatePresence>
            {openDropdown === "practice" && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.98 }}
                transition={{ duration: 0.14, ease: "easeOut" }}
                className="absolute left-0 mt-2 py-1.5 w-60 bg-[#131a24]/95 backdrop-blur-xl rounded-xl shadow-2xl shadow-black/60 border border-white/[0.1] z-50 overflow-hidden"
              >
                <DropdownSectionHeader>Daily Practice</DropdownSectionHeader>
                {CONSTANTS.PRACTICE_LINKS.map(({ href, label, subtitle }) => {
                  const isSelected = currentPath === href;
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setOpenDropdown(null)}
                      className={`block w-full text-left px-3.5 py-2 transition-colors duration-150 ${
                        isSelected
                          ? "bg-cyan-500/15 text-cyan-200"
                          : "text-slate-200 hover:bg-white/[0.06] hover:text-white"
                      }`}
                    >
                      <div className="text-sm font-sans font-medium">
                        {label}
                      </div>
                      <div className="text-xs font-sans text-slate-400">
                        {subtitle}
                      </div>
                    </Link>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Tools Dropdown */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown("tools")}
            className={`relative px-3.5 py-1.5 text-sm font-sans rounded-lg transition-colors duration-150 flex items-center gap-1.5 cursor-pointer ${
              isToolsActive || openDropdown === "tools"
                ? "bg-white/[0.08] border border-white/[0.1] text-white font-medium"
                : "border border-transparent text-slate-400 hover:text-white hover:bg-white/[0.04]"
            }`}
          >
            <span>Tools</span>
            <ChevronDownIcon
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                openDropdown === "tools" ? "rotate-180 text-cyan-300" : ""
              }`}
            />
          </button>
          <AnimatePresence>
            {openDropdown === "tools" && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.98 }}
                transition={{ duration: 0.14, ease: "easeOut" }}
                className="absolute left-0 mt-2 py-1.5 w-60 bg-[#131a24]/95 backdrop-blur-xl rounded-xl shadow-2xl shadow-black/60 border border-white/[0.1] z-50 overflow-hidden"
              >
                <DropdownSectionHeader>Music Tools</DropdownSectionHeader>
                {CONSTANTS.TOOL_LINKS.map(({ href, label, subtitle }) => {
                  const isSelected = currentPath === href;
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setOpenDropdown(null)}
                      className={`block w-full text-left px-3.5 py-2 transition-colors duration-150 ${
                        isSelected
                          ? "bg-cyan-500/15 text-cyan-200"
                          : "text-slate-200 hover:bg-white/[0.06] hover:text-white"
                      }`}
                    >
                      <div className="text-sm font-sans font-medium">
                        {label}
                      </div>
                      <div className="text-xs font-sans text-slate-400">
                        {subtitle}
                      </div>
                    </Link>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Direct Links: AI Tools & About */}
        {CONSTANTS.DIRECT_LINKS.map(({ href, label }) =>
          renderNavLink(href, label, currentPath),
        )}
      </nav>
    );
  };

  const renderDropdowns = () => (
    <div className="flex items-center gap-2">
      {/* Guitar Frets Dropdown */}
      {preferences.visibleInstruments.includes("guitar") && (
        <div className="relative">
          <DropdownButton
            label="Guitar"
            isOpen={openDropdown === "guitarFrets"}
            onClick={() => toggleDropdown("guitarFrets")}
          />
          <AnimatePresence>
            {openDropdown === "guitarFrets" && (
              <DropdownContainer>
                <DropdownSectionHeader>Frets</DropdownSectionHeader>
                {CONSTANTS.FRETS.map((frets) => (
                  <DropdownOption
                    key={frets}
                    isSelected={preferences.guitarFrets === frets}
                    onClick={() => updatePreference("guitarFrets", frets)}
                  >
                    <span className="flex-1">{frets} Frets</span>
                    {preferences.guitarFrets === frets && (
                      <CheckIcon className="w-3.5 h-3.5 text-cyan-300" />
                    )}
                  </DropdownOption>
                ))}
              </DropdownContainer>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Ukulele Frets Dropdown */}
      {preferences.visibleInstruments.includes("ukulele") && (
        <div className="relative">
          <DropdownButton
            label="Ukulele"
            isOpen={openDropdown === "ukuleleFrets"}
            onClick={() => toggleDropdown("ukuleleFrets")}
          />
          <AnimatePresence>
            {openDropdown === "ukuleleFrets" && (
              <DropdownContainer>
                <DropdownSectionHeader>Frets</DropdownSectionHeader>
                {CONSTANTS.FRETS.map((frets) => (
                  <DropdownOption
                    key={frets}
                    isSelected={preferences.ukuleleFrets === frets}
                    onClick={() => updatePreference("ukuleleFrets", frets)}
                  >
                    <span className="flex-1">{frets} Frets</span>
                    {preferences.ukuleleFrets === frets && (
                      <CheckIcon className="w-3.5 h-3.5 text-cyan-300" />
                    )}
                  </DropdownOption>
                ))}
              </DropdownContainer>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Octaves Dropdown */}
      {preferences.visibleInstruments.includes("piano") && (
        <div className="relative">
          <DropdownButton
            label="Piano"
            isOpen={openDropdown === "octaves"}
            onClick={() => toggleDropdown("octaves")}
          />
          <AnimatePresence>
            {openDropdown === "octaves" && (
              <DropdownContainer>
                <DropdownSectionHeader>Octaves</DropdownSectionHeader>
                {CONSTANTS.OCTAVES.map((octaves) => (
                  <DropdownOption
                    key={octaves}
                    isSelected={preferences.octaves === octaves}
                    onClick={() => updatePreference("octaves", octaves)}
                  >
                    <span className="flex-1">
                      {octaves} Octave{octaves > 1 ? "s" : ""}
                    </span>
                    {preferences.octaves === octaves && (
                      <CheckIcon className="w-3.5 h-3.5 text-cyan-300" />
                    )}
                  </DropdownOption>
                ))}
              </DropdownContainer>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Launchpad Width Dropdown */}
      {preferences.visibleInstruments.includes("launchpad") && (
        <div className="relative">
          <DropdownButton
            label="Launchpad"
            isOpen={openDropdown === "gridWidth"}
            onClick={() => toggleDropdown("gridWidth")}
          />
          <AnimatePresence>
            {openDropdown === "gridWidth" && (
              <DropdownContainer>
                <DropdownSectionHeader>Overlap</DropdownSectionHeader>
                {CONSTANTS.GRID_WIDTH.map((width) => (
                  <DropdownOption
                    key={width}
                    isSelected={preferences.gridWidth === width}
                    onClick={() => updatePreference("gridWidth", width)}
                  >
                    <span className="flex-1">{getLayoutLabel(width)}</span>
                    {preferences.gridWidth === width && (
                      <CheckIcon className="w-3.5 h-3.5 text-cyan-300" />
                    )}
                  </DropdownOption>
                ))}
              </DropdownContainer>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Push Layout & Mode Dropdown */}
      {preferences.visibleInstruments.includes("push") && (
        <div className="relative">
          <DropdownButton
            label="Push"
            isOpen={openDropdown === "push"}
            onClick={() => toggleDropdown("push")}
          />
          <AnimatePresence>
            {openDropdown === "push" && (
              <DropdownContainer>
                <DropdownSectionHeader>Mode</DropdownSectionHeader>
                {CONSTANTS.PUSH_MODES.map(({ value, label }) => (
                  <DropdownOption
                    key={value}
                    isSelected={preferences.pushMode === value}
                    onClick={() =>
                      updatePreference("pushMode", value as PushMode)
                    }
                  >
                    <span className="flex-1">{label}</span>
                    {preferences.pushMode === value && (
                      <CheckIcon className="w-3.5 h-3.5 text-cyan-300" />
                    )}
                  </DropdownOption>
                ))}
                <DropdownSectionHeader className="mt-2">
                  Layout
                </DropdownSectionHeader>
                {CONSTANTS.PUSH_LAYOUTS.map(({ value, label }) => (
                  <DropdownOption
                    key={value}
                    isSelected={preferences.pushLayout === value}
                    onClick={() =>
                      updatePreference("pushLayout", value as PushLayout)
                    }
                  >
                    <span className="flex-1">{label}</span>
                    {preferences.pushLayout === value && (
                      <CheckIcon className="w-3.5 h-3.5 text-cyan-300" />
                    )}
                  </DropdownOption>
                ))}
              </DropdownContainer>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Settings Dropdown */}
      <div className="relative">
        <DropdownButton
          label="Settings"
          isOpen={openDropdown === "settings"}
          onClick={() => toggleDropdown("settings")}
        />
        <AnimatePresence>
          {openDropdown === "settings" && (
            <DropdownContainer>
              <DropdownSectionHeader>Instruments</DropdownSectionHeader>
              {CONSTANTS.INSTRUMENTS.map((instrument) => {
                const isSelected =
                  preferences.visibleInstruments.includes(instrument);
                return (
                  <DropdownOption
                    key={instrument}
                    isSelected={isSelected}
                    onClick={() => handleInstrumentToggle(instrument)}
                  >
                    <span
                      className={`h-4 w-4 rounded flex items-center justify-center border transition-colors ${
                        isSelected
                          ? "bg-cyan-500/25 border-cyan-400/70 text-cyan-200"
                          : "border-white/[0.2] bg-white/[0.03]"
                      }`}
                    >
                      {isSelected && <CheckIcon className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <span className="flex-1">
                      {getInstrumentLabel(instrument)}
                    </span>
                  </DropdownOption>
                );
              })}
              <DropdownSectionHeader className="mt-2">
                Sound Type
              </DropdownSectionHeader>
              {CONSTANTS.SYNTH_TYPES.map(({ value, label }) => (
                <DropdownOption
                  key={value}
                  isSelected={preferences.synthType === value}
                  onClick={() =>
                    updatePreference("synthType", value as SynthType)
                  }
                >
                  <span className="flex-1">{label}</span>
                  {preferences.synthType === value && (
                    <CheckIcon className="w-3.5 h-3.5 text-cyan-300" />
                  )}
                </DropdownOption>
              ))}
            </DropdownContainer>
          )}
        </AnimatePresence>
      </div>
    </div>
  );

  return (
    <>
      <MobileNotice />
      <header
        ref={menuRef}
        className="fixed top-0 left-0 right-0 z-50 h-16 px-4 flex items-center justify-between bg-[#07090d]/80 backdrop-blur-xl border-b border-white/[0.08] text-slate-100"
      >
        <div className="flex items-center gap-3">
          <Link
            href="/"
            onClick={() => setOpenDropdown(null)}
            className="flex items-center gap-2.5 group pr-2"
            aria-label="GridBeat Home"
          >
            <GridBeatLogo className="hidden lg:block h-11 w-11" size={44} />
            <span className="font-display font-semibold text-[15px] tracking-[-0.02em] text-white group-hover:text-cyan-200 transition-colors">
              GridBeat
            </span>
          </Link>
          <div className="hidden md:block h-5 w-px bg-white/[0.1] mr-1" />
          <div className="hidden md:block">{renderNavigation(pathname)}</div>
        </div>
        <div className="hidden md:block">{renderDropdowns()}</div>
      </header>
    </>
  );
}
