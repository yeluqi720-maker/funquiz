export type QuizKind = string;

export type QuizCategory =
  | "core"
  | "relationships"
  | "identity"
  | "history"
  | "fandom";

export interface QuizPoster {
  mode: "image" | "type";
  image?: string;
  alt?: string;
  kicker: string;
  title: string;
  mark: string;
  background: string;
  accent: string;
}

export interface QuizCover {
  image: string;
  alt: string;
  width: number;
  height: number;
}

export interface QuizPageContent {
  how: {
    eyebrow: string;
    title: string;
    steps: Array<{ title: string; body: string }>;
    callout: {
      label: string;
      title: string;
      body: string;
      extra?: string;
      linkLabel?: string;
      linkHref?: string;
    };
    note: string;
  };
  results: {
    eyebrow: string;
    title: string;
    intro: string;
  };
  more: {
    eyebrow: string;
    title: string;
    intro: string;
  };
  faqTitle: string;
}

export interface QuizCatalogEntry {
  quiz: Quiz;
  href: string;
  blurb: string;
  category: QuizCategory;
  categoryLabel: string;
  poster: QuizPoster;
  cover: QuizCover;
  featured: boolean;
  order: number;
}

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
  heroH1?: string;
  heroEyebrow: string;
  heroIntro?: string;
  heroSubtitle: string;
  heroSummary?: string;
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
  resultKindLabel: string;
  resultRelationLabel: string;
  ogImage: string;
  page?: QuizPageContent;
}
