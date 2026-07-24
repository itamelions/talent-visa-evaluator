"use client";

import { useState } from "react";
import { PROFILING_QUESTIONS } from "@/lib/profiling";
import { PhaseCard } from "@/components/phase-card";

interface ProfilingScreenProps {
  onComplete: (answers: Record<string, string>) => void;
  onBackToFields: () => void;
}

export function ProfilingScreen({ onComplete, onBackToFields }: ProfilingScreenProps) {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const question = PROFILING_QUESTIONS[currentQ];
  const progress = ((currentQ + 1) / PROFILING_QUESTIONS.length) * 100;
  const selected = answers[question.id] || "";

  const handleSelect = (value: string) => {
    const updated = { ...answers, [question.id]: value };
    setAnswers(updated);
    if (currentQ + 1 < PROFILING_QUESTIONS.length) {
      setCurrentQ(currentQ + 1);
    } else {
      onComplete(updated);
    }
  };

  const handleBack = () => {
    if (currentQ === 0) {
      onBackToFields();
      return;
    }
    setCurrentQ(currentQ - 1);
  };

  return (
    <PhaseCard maxWidth="max-w-[700px]" stepLabel="CAREER STAGE ASSESSMENT">
      <div className="mb-6 h-1.5 overflow-hidden rounded-[4px] bg-ink/[0.07]">
        <div
          className="h-full rounded-[4px] bg-cobalt transition-all duration-400"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono text-[0.65rem] font-medium tracking-[0.12em] text-cobalt uppercase">
          Career Stage Assessment
        </span>
        <span className="font-mono text-[0.68rem] text-ink/45">
          {currentQ + 1} / {PROFILING_QUESTIONS.length}
        </span>
      </div>

      <h2 className="mb-6 font-serif text-[1.1rem] leading-relaxed text-ink/80">
        {question.label}
      </h2>

      <div className="mb-6 flex flex-col gap-2.5">
        {question.options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => handleSelect(opt.value)}
            className={`rounded-[4px] border px-4 py-3 text-left font-sans text-[0.92rem] leading-snug transition-all ${
              selected === opt.value
                ? "border-cobalt/30 bg-cobalt-soft/40 text-ink"
                : "border-line bg-ink/[0.015] text-ink/60 hover:border-cobalt/20 hover:bg-cobalt-soft/20"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="flex justify-between">
        <button
          onClick={handleBack}
          className="rounded-[4px] border border-line bg-transparent text-ink/60 px-5 py-3.5 font-mono text-[0.78rem] hover:text-ink hover:border-ink/25 transition-colors"
        >
          ← Back
        </button>
        <span />
      </div>
    </PhaseCard>
  );
}
