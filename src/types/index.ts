export interface Question {
  id: string;
  label: string;
}

export interface Section {
  section: string;
  icon: string;
  questions: Question[];
}

export interface QuestionWithSection extends Question {
  section: string;
  icon: string;
}

export type Phase = "intro" | "questions" | "reviewing" | "results";

export type AppPhase =
  | "intro"
  | "field-select"
  | "profiling"
  | "preview"
  | "questions"
  | "reviewing"
  | "results";

export interface Answers {
  [key: string]: string;
}
