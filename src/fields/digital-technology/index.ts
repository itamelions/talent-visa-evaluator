import type { FieldDefinition } from "../types";
import { metadata } from "./metadata";
import { commonQuestions } from "./common-questions";
import { talentQuestions } from "./talent-questions";
import { promiseQuestions } from "./promise-questions";
import { systemPrompt } from "./system-prompt";
import { scoring } from "./scoring";

export const digitalTechnology: FieldDefinition = {
  ...metadata,
  commonQuestions,
  talentQuestions,
  promiseQuestions,
  systemPrompt,
  scoring,
};
