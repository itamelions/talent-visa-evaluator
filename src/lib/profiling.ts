export interface ProfilingQuestion {
  id: string;
  label: string;
  type: "select";
  options: { label: string; value: string }[];
}

export const PROFILING_QUESTIONS: ProfilingQuestion[] = [
  {
    id: "years-experience",
    label: "How many years of professional experience do you have in your field?",
    type: "select",
    options: [
      { label: "Less than 2 years", value: "lt2" },
      { label: "2–5 years", value: "2-5" },
      { label: "5–10 years", value: "5-10" },
      { label: "10–15 years", value: "10-15" },
      { label: "15+ years", value: "gt15" },
    ],
  },
  {
    id: "career-stage",
    label: "What best describes your current career stage?",
    type: "select",
    options: [
      { label: "Student / Recent Graduate", value: "student" },
      { label: "Early Career Professional", value: "early" },
      { label: "Mid-Level Professional", value: "mid" },
      { label: "Senior Professional", value: "senior" },
      { label: "Executive / Founder / Professor / Director", value: "executive" },
    ],
  },
  {
    id: "recognition",
    label: "Have you already received national or international recognition in your field?",
    type: "select",
    options: [
      { label: "Yes, significant international recognition", value: "significant" },
      { label: "Yes, some national or industry recognition", value: "some" },
      { label: "Limited or emerging recognition", value: "limited" },
      { label: "No formal recognition yet", value: "none" },
    ],
  },
  {
    id: "role-type",
    label: "Which best describes your professional role?",
    type: "select",
    options: [
      { label: "I primarily lead teams, departments, or major initiatives", value: "leader" },
      { label: "I both lead and contribute — a mix of both", value: "mix" },
      { label: "I primarily contribute to projects led by others", value: "contributor" },
    ],
  },
  {
    id: "applying-as",
    label: "Are you applying as an established leader or an emerging leader?",
    type: "select",
    options: [
      { label: "Established leader — I have a proven track record and recognition", value: "established" },
      { label: "Emerging leader — I show exceptional promise but am still building my profile", value: "emerging" },
      { label: "Unsure — I'd like the assessment to help me decide", value: "unsure" },
    ],
  },
];

export interface CareerProfile {
  stage: "early" | "mid" | "senior" | "executive";
  includeTalent: boolean;
  includePromise: boolean;
  primaryRoute: "talent" | "promise" | "both";
}

export function determineCareerProfile(
  answers: Record<string, string>
): CareerProfile {
  const stage = answers["career-stage"] || "mid";
  const applyingAs = answers["applying-as"] || "unsure";
  const recognition = answers["recognition"] || "none";

  let mappedStage: CareerProfile["stage"] = "mid";
  switch (stage) {
    case "student":
    case "early":
      mappedStage = "early";
      break;
    case "mid":
      mappedStage = "mid";
      break;
    case "senior":
      mappedStage = "senior";
      break;
    case "executive":
      mappedStage = "executive";
      break;
  }

  let includeTalent = true;
  let includePromise = true;
  let primaryRoute: CareerProfile["primaryRoute"] = "both";

  if (applyingAs === "established") {
    primaryRoute = "talent";
    includePromise = false;
  } else if (applyingAs === "emerging") {
    primaryRoute = "promise";
    includeTalent = false;
  } else {
    if (mappedStage === "early" || mappedStage === "mid") {
      primaryRoute = "promise";
    } else {
      primaryRoute = "talent";
    }
  }

  if (mappedStage === "early" && recognition === "none") {
    includeTalent = false;
    primaryRoute = "promise";
  }

  if (mappedStage === "executive" && recognition !== "none") {
    includePromise = false;
    primaryRoute = "talent";
  }

  return { stage: mappedStage, includeTalent, includePromise, primaryRoute };
}
