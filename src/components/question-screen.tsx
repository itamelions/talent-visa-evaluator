"use client";

import { useRef, useEffect, useState } from "react";
import type { Question } from "@/fields/types";
import type { Answers } from "@/types";
import { PhaseCard } from "@/components/phase-card";

interface QuestionScreenProps {
  question: Question;
  currentQ: number;
  totalQ: number;
  allQuestions: Question[];
  answers: Answers;
  currentAnswer: string;
  onAnswerChange: (value: string) => void;
  onNext: () => void;
  onBack: () => void;
  onGoToQuestion: (index: number, mergedAnswers: Answers) => void;
}

function truncateLabel(label: string, maxLen: number = 80): string {
  return label.length > maxLen ? label.slice(0, maxLen) + "…" : label;
}

export function QuestionScreen({
  question,
  currentQ,
  totalQ,
  allQuestions,
  answers,
  currentAnswer,
  onAnswerChange,
  onNext,
  onBack,
  onGoToQuestion,
}: QuestionScreenProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    textareaRef.current?.focus();
  }, [question.id]);

  const progress = ((currentQ + 1) / totalQ) * 100;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      onNext();
    }
  };

  const handleJump = (index: number) => {
    const updated = { ...answers };
    if (currentAnswer.trim()) {
      updated[question.id] = currentAnswer.trim();
    }
    onGoToQuestion(index, updated);
    setSidebarOpen(false);
  };

  const answeredCount = Object.keys(answers).filter(
    (id) => answers[id] && answers[id].trim().length > 0
  ).length;

  return (
    <div className="flex w-full max-w-[1000px] gap-6">
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed bottom-5 left-5 z-50 flex h-11 w-11 items-center justify-center rounded-[4px] bg-ink text-paper shadow-[0_1px_2px_rgba(20,22,31,0.04),0_16px_40px_-24px_rgba(20,22,31,0.35)] md:hidden"
        aria-label="Toggle question list"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-ink/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 transform overflow-y-auto border-r border-line bg-surface p-5 pt-20 shadow-[0_1px_2px_rgba(20,22,31,0.04),0_16px_40px_-24px_rgba(20,22,31,0.35)] transition-transform duration-300
          md:static md:z-0 md:w-60 md:transform-none md:rounded-[4px] md:border md:border-line md:pt-5 md:shadow-[0_1px_2px_rgba(20,22,31,0.04)]
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-mono text-[0.62rem] font-semibold tracking-[0.12em] text-cobalt uppercase">
            All Questions
          </h3>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-ink/45 hover:text-ink md:hidden"
          >
            ✕
          </button>
        </div>

        <div className="mb-3 font-mono text-[0.68rem] text-ink/45">
          {answeredCount} of {totalQ} answered
        </div>

        <nav className="flex flex-col gap-0.5">
          {allQuestions.map((q, i) => {
            const isCurrent = i === currentQ;
            const isAnswered = answers[q.id] && answers[q.id].trim().length > 0;

            return (
              <button
                key={q.id}
                onClick={() => {
                  if (i === currentQ) return;
                  handleJump(i);
                }}
                disabled={i === currentQ}
                className={`flex items-start gap-2 rounded-[4px] px-2.5 py-2 text-left transition-all
                  ${
                    isCurrent
                      ? "bg-cobalt-soft/40 border border-cobalt/20"
                      : "border border-transparent hover:bg-ink/[0.015]"
                  }
                  ${i === currentQ ? "" : "cursor-pointer"}
                `}
              >
                <span
                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] font-mono text-[0.55rem] font-bold
                    ${
                      isCurrent
                        ? "bg-cobalt text-paper"
                        : isAnswered
                          ? "bg-cobalt-soft/40 text-cobalt"
                          : "bg-ink/[0.07] text-ink/45"
                    }
                  `}
                >
                  {isAnswered ? "✓" : i + 1}
                </span>
                <span
                  className={`text-[0.7rem] leading-snug
                    ${
                      isCurrent
                        ? "text-ink font-medium"
                        : isAnswered
                          ? "text-ink/60"
                          : "text-ink/45"
                    }
                  `}
                >
                  {truncateLabel(q.label, 70)}
                </span>
              </button>
            );
          })}
        </nav>
      </aside>

      <div className="w-full min-w-0 flex-1">
        <PhaseCard maxWidth="max-w-full" stepLabel="ASSESSMENT QUESTIONS">
          <div className="mb-6 h-1.5 overflow-hidden rounded-[4px] bg-ink/[0.07]">
            <div
              className="h-full rounded-[4px] bg-cobalt transition-all duration-400"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-[0.65rem] font-medium tracking-[0.12em] text-cobalt uppercase">
              Assessment Questions
            </span>
            <span className="font-mono text-[0.68rem] text-ink/45">
              {currentQ + 1} / {totalQ}
            </span>
          </div>

          <h2 className="mb-5 font-serif text-[1.1rem] leading-relaxed text-ink/80">
            {question.label}
          </h2>

          <textarea
            ref={textareaRef}
            className="mb-5 block w-full min-h-[180px] resize-y rounded-[4px] border border-line bg-ink/[0.015] px-4 py-3.5 text-[0.92rem] leading-relaxed text-ink outline-none transition-colors placeholder:text-ink/25 focus:border-cobalt/40"
            placeholder="Type your answer here. Be specific — mention companies, metrics, dates, and outcomes. The more detail you provide, the more accurate your evaluation will be."
            value={currentAnswer}
            onChange={(e) => onAnswerChange(e.target.value)}
            onKeyDown={handleKeyDown}
          />

          <div className="flex justify-between gap-4">
            <button
              onClick={onBack}
              className="rounded-[4px] border border-line bg-transparent text-ink/60 px-5 py-3.5 font-mono text-[0.78rem] hover:text-ink hover:border-ink/25 transition-colors"
            >
              ← Back
            </button>
            <button
              onClick={onNext}
              disabled={!currentAnswer.trim()}
              className="rounded-[4px] bg-ink text-paper px-7 py-3.5 font-mono text-[0.78rem] font-medium tracking-[0.04em] hover:bg-cobalt disabled:opacity-30 disabled:hover:bg-ink transition-colors"
            >
              {currentQ + 1 === totalQ ? "Submit for Evaluation ✓" : "Next →"}
            </button>
          </div>

          <p className="mt-3 font-mono text-[0.65rem] text-ink/25">
            Tip: Ctrl+Enter to advance
          </p>
        </PhaseCard>
      </div>
    </div>
  );
}
