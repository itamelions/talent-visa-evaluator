"use client";

import { useCallback } from "react";
import { PhaseCard } from "@/components/phase-card";

interface ResultsScreenProps {
  report: string;
  onRestart: () => void;
  fieldName?: string;
}

export function ResultsScreen({
  report,
  onRestart,
  fieldName,
}: ResultsScreenProps) {
  const handleDownload = useCallback(async () => {
    if (!report) return;
    const { generateReportPDF } = await import("@/lib/pdf-generator");
    generateReportPDF(report, fieldName);
  }, [report, fieldName]);

  return (
    <PhaseCard maxWidth="max-w-[820px]" stepLabel="DUAL EVALUATION REPORT">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="mb-4 inline-flex items-center rounded-[4px] border border-cobalt/20 bg-cobalt-soft/40 px-3 py-1 font-mono text-[0.62rem] font-medium tracking-[0.14em] text-cobalt uppercase">
            DUAL EVALUATION REPORT
            {fieldName && ` · ${fieldName.toUpperCase()}`}
          </div>
          <h1 className="font-serif text-[2rem] leading-[1.1] font-medium text-ink">
            Your Global Talent
            <br />
            <span className="italic font-normal text-cobalt">Assessment</span>
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleDownload}
            disabled={!report}
            className="rounded-[4px] border border-line bg-transparent text-ink/60 px-5 py-3.5 font-mono text-[0.78rem] hover:text-ink hover:border-ink/25 transition-colors disabled:opacity-30"
          >
            Download PDF
          </button>
          <button
            onClick={onRestart}
            className="rounded-[4px] border border-line bg-transparent text-ink/60 px-5 py-3.5 font-mono text-[0.78rem] hover:text-ink hover:border-ink/25 transition-colors"
          >
            Start Over
          </button>
        </div>
      </div>

      <div className="max-h-[70vh] overflow-y-auto rounded-[4px] border border-line bg-ink/[0.015] p-6 leading-relaxed">
        <FormatReport text={report} />
      </div>
    </PhaseCard>
  );
}

function FormatReport({ text }: { text: string }) {
  const lines = text.split("\n");

  return (
    <>
      {lines.map((line, i) => {
        if (line.startsWith("## ")) {
          return (
            <h2
              key={i}
              className="mt-5 mb-2 font-mono text-[0.95rem] font-semibold tracking-[0.04em] text-cobalt"
            >
              {line.slice(3)}
            </h2>
          );
        }
        if (line.startsWith("# ")) {
          return (
            <h1
              key={i}
              className="mt-5 mb-2 font-serif text-[1.3rem] font-medium text-ink"
            >
              {line.slice(2)}
            </h1>
          );
        }
        if (line.startsWith("---")) {
          return <hr key={i} className="my-5 border-line" />;
        }
        if (line.startsWith("- ")) {
          return (
            <li key={i} className="my-1.5 ml-5 text-[0.9rem] text-ink/60">
              {line.slice(2)}
            </li>
          );
        }
        if (line.startsWith("**") && line.endsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-ink/80">
              {line.slice(2, -2)}
            </strong>
          );
        }
        if (line.trim() === "") {
          return <br key={i} />;
        }
        return (
          <p key={i} className="my-1 text-[0.9rem] text-ink/60">
            {line}
          </p>
        );
      })}
    </>
  );
}
