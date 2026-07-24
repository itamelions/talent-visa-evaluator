import { PhaseCard } from "@/components/phase-card";

const STAGES = [
  "Analysing your professional background…",
  "Evaluating evidence of innovation…",
  "Assessing sector contributions…",
  "Comparing against endorsement criteria…",
  "Generating your assessment report…",
];

export function ReviewingScreen() {
  return (
    <PhaseCard maxWidth="max-w-[700px]" stepLabel="EVALUATION IN PROGRESS">
      <div className="flex flex-col items-center py-6">
        <div className="relative mb-8">
          <div className="h-16 w-16 animate-spin rounded-full border-[3px] border-cobalt/10 border-t-cobalt" />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-8 w-8 rounded-full bg-cobalt/8 animate-pulse" />
          </div>

          <div
            className="absolute -inset-3 rounded-full border border-cobalt/5"
            style={{
              animation: "ping 2s cubic-bezier(0, 0, 0.2, 1) infinite",
            }}
          />
        </div>

        <h2 className="mb-3 font-serif text-[1.6rem] leading-[1.12] font-medium text-ink">
          Evaluating Your Profile
        </h2>

        <div className="mb-6 flex items-center gap-1.5 font-mono text-[0.7rem] text-cobalt/60">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-cobalt animate-pulse" />
          <span
            className="inline-block w-1.5 h-1.5 rounded-full bg-cobalt animate-pulse"
            style={{ animationDelay: "0.2s" }}
          />
          <span
            className="inline-block w-1.5 h-1.5 rounded-full bg-cobalt animate-pulse"
            style={{ animationDelay: "0.4s" }}
          />
        </div>

        <div className="space-y-2.5 text-center">
          {STAGES.map((stage, i) => (
            <p
              key={i}
              className="text-[0.82rem] text-ink/35 transition-all duration-700"
              style={{
                animation: `fadeInStage 5s ease-in-out ${i * 0.8}s infinite`,
                opacity: 0.35,
              }}
            >
              {stage}
            </p>
          ))}
        </div>

        <style jsx>{`
          @keyframes ping {
            75%, 100% {
              transform: scale(1.6);
              opacity: 0;
            }
          }
          @keyframes fadeInStage {
            0%, 100% {
              color: rgba(20, 22, 31, 0.35);
            }
            15%, 40% {
              color: rgba(20, 22, 31, 0.65);
            }
          }
        `}</style>
      </div>
    </PhaseCard>
  );
}
