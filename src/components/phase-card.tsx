import type { ReactNode } from "react";

interface PhaseCardProps {
  maxWidth: string;
  stepLabel: string;
  children: ReactNode;
}

export function PhaseCard({ maxWidth, stepLabel, children }: PhaseCardProps) {
  return (
    <div
      className={`w-full ${maxWidth} rounded-[4px] border border-line bg-surface shadow-[0_1px_2px_rgba(20,22,31,0.04),0_16px_40px_-24px_rgba(20,22,31,0.35)] overflow-hidden`}
    >
      <div className="flex items-center justify-between border-b border-line bg-ink/[0.025] px-6 md:px-10 py-2.5">
        <span className="font-mono text-[0.65rem] tracking-[0.14em] text-ink/45 uppercase">
          REF GT-2026-04471
        </span>
        <span className="font-mono text-[0.65rem] tracking-[0.14em] text-cobalt uppercase">
          {stepLabel}
        </span>
      </div>
      <div className="p-7 md:p-12">{children}</div>
    </div>
  );
}
