import type { Question } from "@/fields/types";
import type { CareerProfile } from "@/lib/profiling";
import { PhaseCard } from "@/components/phase-card";

interface QuestionsPreviewProps {
  commonQuestions: Question[];
  talentQuestions: Question[];
  promiseQuestions: Question[];
  careerProfile: CareerProfile;
  onBegin: () => void;
  onBack: () => void;
}

function QuestionRow({
  number,
  question,
}: {
  number: number;
  question: Question;
}) {
  return (
    <div className="flex items-start gap-3 rounded-[4px] border border-line bg-ink/[0.015] px-4 py-3">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-cobalt-soft/40 font-mono text-[0.62rem] font-semibold text-cobalt">
        {number}
      </span>
      <p className="text-[0.88rem] leading-relaxed text-ink/60">
        {question.label}
      </p>
    </div>
  );
}

export function QuestionsPreview({
  commonQuestions,
  talentQuestions,
  promiseQuestions,
  careerProfile,
  onBegin,
  onBack,
}: QuestionsPreviewProps) {
  let counter = 0;

  const totalQ =
    commonQuestions.length +
    (careerProfile.includeTalent ? talentQuestions.length : 0) +
    (careerProfile.includePromise ? promiseQuestions.length : 0);

  return (
    <PhaseCard maxWidth="max-w-[700px]" stepLabel="QUESTIONS PREVIEW">
      <h2 className="mb-1 font-serif text-[1.6rem] leading-[1.12] font-medium text-ink">
        Questions Preview
      </h2>
      <p className="mb-6 font-mono text-[0.7rem] text-ink/45">
        {totalQ} questions in this assessment. Review them before you begin.
      </p>

      <div className="mb-7 space-y-5">
        {commonQuestions.length > 0 && (
          <section>
            <h3 className="mb-2.5 font-mono text-[0.62rem] font-semibold tracking-[0.12em] text-cobalt uppercase">
              Common Questions
            </h3>
            <div className="space-y-2">
              {commonQuestions.map((q) => {
                counter++;
                return (
                  <QuestionRow key={q.id} number={counter} question={q} />
                );
              })}
            </div>
          </section>
        )}

        {careerProfile.includeTalent && talentQuestions.length > 0 && (
          <section>
            <h3 className="mb-2.5 font-mono text-[0.62rem] font-semibold tracking-[0.12em] text-cobalt uppercase">
              Exceptional Talent
            </h3>
            <div className="space-y-2">
              {talentQuestions.map((q) => {
                counter++;
                return (
                  <QuestionRow key={q.id} number={counter} question={q} />
                );
              })}
            </div>
          </section>
        )}

        {careerProfile.includePromise && promiseQuestions.length > 0 && (
          <section>
            <h3 className="mb-2.5 font-mono text-[0.62rem] font-semibold tracking-[0.12em] text-cobalt uppercase">
              Exceptional Promise
            </h3>
            <div className="space-y-2">
              {promiseQuestions.map((q) => {
                counter++;
                return (
                  <QuestionRow key={q.id} number={counter} question={q} />
                );
              })}
            </div>
          </section>
        )}
      </div>

      <div className="flex justify-between gap-4">
        <button
          onClick={onBack}
          className="rounded-[4px] border border-line bg-transparent text-ink/60 px-5 py-3.5 font-mono text-[0.78rem] hover:text-ink hover:border-ink/25 transition-colors"
        >
          ← Back to Profiling
        </button>
        <button
          onClick={onBegin}
          className="rounded-[4px] bg-ink text-paper px-7 py-3.5 font-mono text-[0.78rem] font-medium tracking-[0.04em] hover:bg-cobalt transition-colors"
        >
          Begin Assessment →
        </button>
      </div>
    </PhaseCard>
  );
}
