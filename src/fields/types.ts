export interface Question {
  id: string;
  label: string;
  required?: boolean;
}

export interface ScoringCriteria {
  name: string;
  weight: number;
  description: string;
}

export interface FieldScoring {
  talentCriteria: ScoringCriteria[];
  promiseCriteria: ScoringCriteria[];
}

export interface FieldDefinition {
  id: string;
  name: string;
  endorsingBody: string;
  icon: string;
  description: string;
  commonQuestions: Question[];
  talentQuestions: Question[];
  promiseQuestions: Question[];
  systemPrompt: string;
  scoring: FieldScoring;
}
