export type QuizKind = "sin" | "virtue";

export interface QuizAxis {
  id: string;
  label: string;
  pair: string;
  pairLabel: string;
  blurb: string;
  color: string;
}

export interface QuizResult {
  axis: string;
  label: string;
  name: string;
  hook: string;
  summary: string;
  traits: [string, string, string];
  color: string;
  shareLine: string;
}

export interface QuizQuestionOption {
  text: string;
  axis: string;
}

export interface QuizQuestion {
  prompt: string;
  options: [
    QuizQuestionOption,
    QuizQuestionOption,
    QuizQuestionOption,
    QuizQuestionOption,
  ];
}

export interface QuizFaq {
  question: string;
  answer: string;
  plainAnswer: string;
}

export interface Quiz {
  slug: string;
  kind: QuizKind;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  heroEyebrow: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryText: string;
  heroSecondaryHref: string;
  trustLine: string;
  quizHeading: string;
  quizIntro: string;
  axes: QuizAxis[];
  questions: QuizQuestion[];
  results: QuizResult[];
  faqs: QuizFaq[];
  crossTest: { label: string; href: string; cta: string };
  resultKindLabel: "Your sin" | "Your virtue";
  resultRelationLabel: "The virtue that balances it" | "The sin that tests it";
  ogImage: string;
}
