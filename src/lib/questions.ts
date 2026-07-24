import type { Section, QuestionWithSection } from "@/types";

export const SECTIONS: Section[] = [
  {
    section: "Career History & Professional Achievements",
    icon: "🏆",
    questions: [
      {
        id: "q1",
        label:
          "Tell me about your current role and the last 3 positions you've held. Include company names, your title, team size (if you managed people), and the scope of impact.",
      },
      {
        id: "q2",
        label:
          "What are the most technically significant projects you've shipped? Describe the scale, complexity, and measurable impact (users, revenue, performance improvements, etc.).",
      },
    ],
  },
  {
    section: "Leadership & Industry Influence",
    icon: "🌐",
    questions: [
      {
        id: "q3",
        label:
          "Have you led engineering teams, departments, or cross-functional initiatives? Describe your leadership style and outcomes.",
      },
      {
        id: "q4",
        label:
          "Have you mentored other engineers, contributed to hiring pipelines, or shaped engineering culture at an organisational level?",
      },
      {
        id: "q5",
        label:
          "Are you involved in any industry bodies, advisory boards, standards committees, or professional communities (e.g., W3C, CNCF, IEEE, etc.)?",
      },
    ],
  },
  {
    section: "Technical Innovation & Contributions",
    icon: "⚡",
    questions: [
      {
        id: "q6",
        label:
          "Have you invented, architected, or pioneered something genuinely novel — a system design, algorithm, framework, or technical approach that others have adopted or referenced?",
      },
      {
        id: "q7",
        label: "Do you hold any patents? If so, describe them.",
      },
    ],
  },
  {
    section: "Open Source, Publications & Speaking",
    icon: "📢",
    questions: [
      {
        id: "q8",
        label:
          "Describe your open-source work. Include GitHub profile, notable repos, star counts, number of contributors, and whether any major companies or products depend on your work.",
      },
      {
        id: "q9",
        label:
          "Have you written technical articles, blog posts, or academic papers? Where were they published and what traction did they get (views, citations, shares)?",
      },
      {
        id: "q10",
        label:
          "Have you spoken at conferences, meetups, or podcasts? List notable ones with audience size where possible (e.g., JSConf, PyCon, KubeCon, etc.).",
      },
    ],
  },
  {
    section: "Awards, Recognition & Media",
    icon: "🎖️",
    questions: [
      {
        id: "q11",
        label:
          "Have you received any industry awards, fellowships, or formal recognitions (e.g., Forbes 30 Under 30, GitHub Stars, Google Developer Expert, AWS Hero, etc.)?",
      },
      {
        id: "q12",
        label:
          "Have you been featured or quoted in media, press, podcasts, or notable publications (TechCrunch, Wired, The Guardian, etc.)?",
      },
    ],
  },
  {
    section: "Company & Product Impact",
    icon: "🚀",
    questions: [
      {
        id: "q13",
        label:
          "Have you worked at high-growth startups, unicorns, or companies that received significant VC funding or had notable exits? What was your role in that growth?",
      },
      {
        id: "q14",
        label:
          "Can you quantify the impact of products you've built? (e.g., millions of users, significant ARR, infrastructure that processes X transactions/second, etc.)",
      },
    ],
  },
  {
    section: "Mandatory & Optional Criteria Evidence",
    icon: "📋",
    questions: [
      {
        id: "q15",
        label:
          "Tech Nation requires one mandatory criterion: being recognised as a leading talent in digital technology. What evidence do you have of this recognition — from peers, industry, or the public?",
      },
      {
        id: "q16",
        label:
          "For optional criteria, Tech Nation looks for: (A) innovation as a technical or product leader, (B) proof of recognition for work beyond your employer, (C) contributions to the growth of the digital sector. Which of these can you evidence, and how?",
      },
      {
        id: "q17",
        label:
          "What letters of recommendation do you have, or could obtain? Who are they from — industry peers, executives, founders, academics? How well do they know your technical work?",
      },
    ],
  },
];

export const ALL_QUESTIONS: QuestionWithSection[] = SECTIONS.flatMap((s) =>
  s.questions.map((q) => ({ ...q, section: s.section, icon: s.icon }))
);

export const TOTAL_QUESTIONS = ALL_QUESTIONS.length;
