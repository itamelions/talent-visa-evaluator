import { PhaseCard } from "@/components/phase-card";

interface IntroScreenProps {
  onBegin: () => void;
}

const INFO_ITEMS = [
  { value: "17", label: "Questions across 7 criteria" },
  { value: "~15 min", label: "Estimated completion time" },
  { value: "AI-Powered", label: "Evaluated against real Tech Nation standards" },
  { value: "Free", label: "No sign-up required" },
];

export function IntroScreen({ onBegin }: IntroScreenProps) {
  return (
    <PhaseCard maxWidth="max-w-[700px]" stepLabel="ELIGIBILITY SIMULATOR">
      <div className="mb-5 inline-flex items-center rounded-[4px] border border-cobalt/20 bg-cobalt-soft/40 px-3 py-1 font-mono text-[0.62rem] font-medium tracking-[0.14em] text-cobalt uppercase">
        UK HOME OFFICE · TECH NATION
      </div>

      <h1 className="mb-3 font-serif text-[2.1rem] md:text-[2.6rem] leading-[1.08] font-medium text-ink">
        Global Talent Visa
        <br />
        <span className="italic font-normal text-cobalt">Eligibility Simulator</span>
      </h1>

      <p className="mb-7 max-w-[52ch] text-[0.92rem] leading-relaxed text-ink/60">
        A structured AI-powered assessment modelled on Tech Nation&apos;s official
        endorsement criteria for the{" "}
        <strong className="font-semibold text-ink/75">Exceptional Talent</strong> route in
        Digital Technology.
      </p>

      <div className="mb-7 grid grid-cols-2 gap-3">
        {INFO_ITEMS.map(({ value, label }) => (
          <div
            key={value}
            className="flex flex-col gap-0.5 rounded-[4px] border border-line bg-ink/[0.015] p-4"
          >
            <span className="font-mono text-[1.35rem] font-semibold text-cobalt">
              {value}
            </span>
            <span className="text-[0.78rem] leading-snug text-ink/60">
              {label}
            </span>
          </div>
        ))}
      </div>

      <button
        onClick={onBegin}
        className="rounded-[4px] bg-ink text-paper px-7 py-3.5 font-mono text-[0.78rem] font-medium tracking-[0.04em] hover:bg-cobalt transition-colors"
      >
        Begin Assessment →
      </button>

      <p className="mt-5 text-[0.7rem] leading-relaxed text-ink/45">
        This tool is for informational purposes only and does not constitute
        legal immigration advice. This tool is not affiliated with, endorsed
        by, or connected to UK Visas and Immigration, Tech Nation, or any
        other endorsing body for the Global Talent visa. It is an independent
        self-evaluation aid and should not be relied upon as legal or
        immigration guidance.
      </p>
    </PhaseCard>
  );
}
