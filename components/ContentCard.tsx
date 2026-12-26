import React from "react";

interface ContentCardProps {
  title: string;
  emoji?: string;
  icon?: React.ReactNode;
  headingLevel?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  children: React.ReactNode;
}

export default function ContentCard({
  title,
  emoji,
  icon,
  headingLevel = "h2",
  children,
}: ContentCardProps) {
  const Heading = headingLevel;

  return (
    <section className="relative bg-[#0d1118]/90 border border-white/[0.08] text-slate-200 px-6 sm:px-8 md:px-10 py-8 sm:py-10 mb-8 rounded-2xl shadow-xl shadow-black/30 overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent" />
      <Heading className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-6 flex items-center gap-3">
        {icon && (
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/15 via-blue-500/15 to-violet-500/20 border border-white/[0.1] text-cyan-300">
            {icon}
          </span>
        )}
        <span>
          {title}
          {!icon && emoji ? ` ${emoji}` : ""}
        </span>
      </Heading>
      <div className="text-slate-300 leading-relaxed">{children}</div>
    </section>
  );
}
