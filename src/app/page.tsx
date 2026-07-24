"use client";

import { useState, useMemo } from "react";
import type { AppPhase, Answers } from "@/types";
import type { FieldDefinition } from "@/fields/types";
import { determineCareerProfile } from "@/lib/profiling";
import type { CareerProfile } from "@/lib/profiling";
import { IntroScreen } from "@/components/intro-screen";
import { FieldSelector } from "@/components/field-selector";
import { ProfilingScreen } from "@/components/profiling-screen";
import { QuestionsPreview } from "@/components/questions-preview";
import { QuestionScreen } from "@/components/question-screen";
import { ReviewingScreen } from "@/components/reviewing-screen";
import { ResultsScreen } from "@/components/results-screen";

export default function Home() {
  const [phase, setPhase] = useState<AppPhase>("intro");
  const [selectedField, setSelectedField] = useState<FieldDefinition | null>(
    null
  );
  const [careerProfile, setCareerProfile] = useState<CareerProfile | null>(
    null
  );
  const [profilingAnswers, setProfilingAnswers] = useState<Answers>({});
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [report, setReport] = useState("");

  const allFieldQuestions = useMemo(() => {
    if (!selectedField || !careerProfile) return [];
    const qs = [...selectedField.commonQuestions];
    if (careerProfile.includeTalent) qs.push(...selectedField.talentQuestions);
    if (careerProfile.includePromise)
      qs.push(...selectedField.promiseQuestions);
    return qs;
  }, [selectedField, careerProfile]);

  const totalFieldQuestions = allFieldQuestions.length;
  const currentQuestion = allFieldQuestions[currentQ];

  const handleFieldSelect = (field: FieldDefinition) => {
    setSelectedField(field);
    setPhase("profiling");
  };

  const handleFieldSelectBack = () => {
    setPhase("intro");
  };

  const handleProfilingComplete = (answers: Record<string, string>) => {
    setProfilingAnswers(answers);
    const profile = determineCareerProfile(answers);
    setCareerProfile(profile);
    setPhase("preview");
  };

  const handleProfilingBack = () => {
    setPhase("field-select");
    setProfilingAnswers({});
    setCareerProfile(null);
  };

  const handleBeginAssessment = () => {
    setPhase("questions");
  };

  const handlePreviewBack = () => {
    setPhase("profiling");
    setCareerProfile(null);
    setProfilingAnswers({});
  };

  const handleGoToQuestion = (index: number, mergedAnswers: Answers) => {
    setAnswers(mergedAnswers);
    setCurrentQ(index);
    const targetId = allFieldQuestions[index]?.id;
    setCurrentAnswer(targetId ? (mergedAnswers[targetId] || "") : "");
  };

  const handleNext = () => {
    if (!currentAnswer.trim()) return;
    const updated = {
      ...answers,
      [currentQuestion.id]: currentAnswer.trim(),
    };
    setAnswers(updated);
    if (currentQ + 1 < totalFieldQuestions) {
      const nextId = allFieldQuestions[currentQ + 1].id;
      setCurrentAnswer(updated[nextId] || "");
      setCurrentQ(currentQ + 1);
    } else {
      setCurrentAnswer("");
      runEvaluation(selectedField!, profilingAnswers, updated);
    }
  };

  const handleBack = () => {
    if (currentQ === 0) {
      setPhase("preview");
      setAnswers({});
      setCurrentAnswer("");
      return;
    }
    const saved = { ...answers };
    if (currentAnswer.trim()) {
      saved[currentQuestion.id] = currentAnswer.trim();
    }
    const prev = allFieldQuestions[currentQ - 1];
    setAnswers(saved);
    setCurrentAnswer(saved[prev.id] || "");
    setCurrentQ(currentQ - 1);
  };

  const runEvaluation = async (
    field: FieldDefinition,
    profiling: Answers,
    questionAnswers: Answers
  ) => {
    setPhase("reviewing");
    setReport("");

    try {
      const response = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fieldId: field.id,
          profilingAnswers: profiling,
          questionAnswers,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `Request failed (${response.status})`);
      }

      setReport(data.report);
      setPhase("results");
    } catch (err: unknown) {
      setReport(
        "Error generating report. Please try again.\n\n" +
          (err instanceof Error ? err.message : String(err))
      );
      setPhase("results");
    }
  };

  const restart = () => {
    setPhase("intro");
    setSelectedField(null);
    setCareerProfile(null);
    setProfilingAnswers({});
    setCurrentQ(0);
    setAnswers({});
    setCurrentAnswer("");
    setReport("");
  };

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-10 md:py-14">
      <div className="flex w-full justify-center">
        {phase === "intro" && (
          <IntroScreen onBegin={() => setPhase("field-select")} />
        )}

        {phase === "field-select" && (
          <FieldSelector
            onSelect={handleFieldSelect}
            onBack={handleFieldSelectBack}
          />
        )}

        {phase === "profiling" && (
          <ProfilingScreen
            onComplete={handleProfilingComplete}
            onBackToFields={handleProfilingBack}
          />
        )}

        {phase === "preview" && selectedField && careerProfile && (
          <QuestionsPreview
            commonQuestions={selectedField.commonQuestions}
            talentQuestions={selectedField.talentQuestions}
            promiseQuestions={selectedField.promiseQuestions}
            careerProfile={careerProfile}
            onBegin={handleBeginAssessment}
            onBack={handlePreviewBack}
          />
        )}

        {phase === "questions" && currentQuestion && (
          <QuestionScreen
            question={currentQuestion}
            currentQ={currentQ}
            totalQ={totalFieldQuestions}
            allQuestions={allFieldQuestions}
            answers={answers}
            currentAnswer={currentAnswer}
            onAnswerChange={setCurrentAnswer}
            onNext={handleNext}
            onBack={handleBack}
            onGoToQuestion={handleGoToQuestion}
          />
        )}

        {phase === "reviewing" && <ReviewingScreen />}

        {phase === "results" && (
          <ResultsScreen
            report={report}
            onRestart={restart}
            fieldName={selectedField?.name}
          />
        )}
      </div>
    </main>
  );
}
