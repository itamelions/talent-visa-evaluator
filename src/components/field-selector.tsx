"use client";

import type { FieldDefinition } from "@/fields/types";
import { getAllFields } from "@/fields/registry";
import { PhaseCard } from "@/components/phase-card";

interface FieldSelectorProps {
  onSelect: (field: FieldDefinition) => void;
  onBack: () => void;
}

export function FieldSelector({ onSelect, onBack }: FieldSelectorProps) {
  const fields = getAllFields();

  return (
    <PhaseCard maxWidth="max-w-[900px]" stepLabel="FIELD SELECTION">
      <button
        onClick={onBack}
        className="mb-5 rounded-[4px] border border-line bg-transparent text-ink/60 px-5 py-3.5 font-mono text-[0.78rem] hover:text-ink hover:border-ink/25 transition-colors"
      >
        ← Back
      </button>

      <div className="mb-5 inline-flex items-center rounded-[4px] border border-cobalt/20 bg-cobalt-soft/40 px-3 py-1 font-mono text-[0.62rem] font-medium tracking-[0.14em] text-cobalt uppercase">
        UK HOME OFFICE · GLOBAL TALENT VISA
      </div>

      <h1 className="mb-2 font-serif text-[2.1rem] md:text-[2.6rem] leading-[1.08] font-medium text-ink">
        Select Your
        <br />
        <span className="italic font-normal text-cobalt">Professional Field</span>
      </h1>

      <p className="mb-7 max-w-[52ch] text-[0.92rem] leading-relaxed text-ink/60">
        Choose the field that best matches your profession. This determines
        which endorsement body assesses your application and which criteria apply.
      </p>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {fields.map((field) => (
          <button
            key={field.id}
            onClick={() => onSelect(field)}
            className="flex flex-col gap-1.5 rounded-[4px] border border-line bg-ink/[0.015] p-4 text-left transition-all hover:border-cobalt/30 hover:bg-cobalt-soft/40"
          >
            <span className="text-xl">{field.icon}</span>
            <span className="font-mono text-sm font-semibold text-ink">
              {field.name}
            </span>
            <span className="text-[0.68rem] leading-snug text-ink/60">
              {field.endorsingBody}
            </span>
          </button>
        ))}
      </div>
    </PhaseCard>
  );
}
