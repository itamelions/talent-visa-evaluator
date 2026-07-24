import type { FieldDefinition } from "./types";
import { createFieldDefinition } from "./_shared/generic";
import { digitalTechnology } from "./digital-technology";

const FIELD_REGISTRY: FieldDefinition[] = [
  digitalTechnology,
  createFieldDefinition({
    id: "science-medicine-engineering",
    name: "Science, Medicine & Engineering",
    endorsingBody: "The Royal Society, Royal Academy of Engineering, Academy of Medical Sciences",
    icon: "🔬",
    description: "For scientists, medical professionals, engineers, researchers, and innovators across STEM disciplines.",
  }),
  createFieldDefinition({
    id: "humanities-social-sciences",
    name: "Humanities & Social Sciences",
    endorsingBody: "The British Academy",
    icon: "📖",
    description: "For historians, philosophers, sociologists, economists, linguists, legal scholars, and researchers in humanities and social sciences.",
  }),
  createFieldDefinition({
    id: "arts-culture",
    name: "Arts & Culture",
    endorsingBody: "Arts Council England, PACT, relevant bodies",
    icon: "🎨",
    description: "For visual artists, musicians, performers, filmmakers, architects, designers, writers, and creative professionals.",
  }),
];

const FIELD_MAP = new Map<string, FieldDefinition>(
  FIELD_REGISTRY.map((f) => [f.id, f])
);

export function getField(id: string): FieldDefinition | undefined {
  return FIELD_MAP.get(id);
}

export function getAllFields(): FieldDefinition[] {
  return FIELD_REGISTRY;
}
