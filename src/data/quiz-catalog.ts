import type { QuizCatalogEntry, QuizCategory } from "./quiz-types";
import { sinsQuiz } from "./quiz-sins.ts";
import { virtuesQuiz } from "./quiz-virtues.ts";
import { loveLanguageQuiz } from "./quiz-love-language.ts";
import { attachmentStyleQuiz } from "./quiz-attachment-style.ts";
import { greenFlagQuiz } from "./quiz-green-flag.ts";
import { groupChatQuiz } from "./quiz-group-chat.ts";
import { coreAestheticQuiz } from "./quiz-core-aesthetic.ts";
import { fourthWingQuiz } from "./quiz-fourth-wing.ts";
import { historicalFigureQuiz } from "./quiz-historical-figure.ts";
import { presidentQuiz } from "./quiz-us-president.ts";

export const quizCategories: Array<{
  id: QuizCategory;
  label: string;
  blurb: string;
}> = [
  {
    id: "core",
    label: "The originals",
    blurb: "The two tests that started FunQuiz: the seven deadly sins and the seven heavenly virtues.",
  },
  {
    id: "relationships",
    label: "Relationships",
    blurb: "Love languages, attachment styles, and the green flags you bring into a room.",
  },
  {
    id: "identity",
    label: "Identity & style",
    blurb: "Group chat roles, core aesthetics, and the version of you that shows up online.",
  },
  {
    id: "fandom",
    label: "Fandom",
    blurb: "An unofficial dragon test for fantasy readers, with original archetypes and no official art.",
  },
  {
    id: "history",
    label: "History",
    blurb: "Presidents and historical figures, played for personality, not politics.",
  },
];

export const quizCatalog: QuizCatalogEntry[] = [
  {
    quiz: sinsQuiz,
    href: "/",
    blurb:
      "Pride, greed, envy, and the other four. Fourteen questions, one result, and a card worth sending.",
    category: "core",
    categoryLabel: "The originals",
    poster: {
      mode: "image",
      image: "/images/gen/chrome-angel.webp",
      alt: "Original fashion-anime portrait of a fictional young adult with a chrome halo and small horns, holographic butterfly clips, and a berry-red technical jacket.",
      kicker: "14 questions",
      title: "Seven Deadly Sins Test",
      mark: "07",
      background: "#C8283F",
      accent: "#FFC93C",
    },
    cover: {
      image: "/images/gen/covers/chrome-angel-cover.webp",
      alt: "Wide editorial illustration of a fictional young woman with a chrome halo and small horns, holographic butterfly clips, and a berry-red technical jacket on cream paper.",
      width: 1200,
      height: 750,
    },
    featured: false,
    order: 1,
  },
  {
    quiz: virtuesQuiz,
    href: "/quizzes/7-heavenly-virtues-test/",
    blurb:
      "The other side of the list. A separate question bank, one result, and the sin that tests it.",
    category: "core",
    categoryLabel: "The originals",
    poster: {
      mode: "image",
      image: "/images/gen/virtue-halo.webp",
      alt: "Original fashion-anime portrait of a fictional young adult with a chrome halo, holographic butterfly clips, an ivory jacket with mint lining, and a berry-red top.",
      kicker: "14 questions",
      title: "Seven Heavenly Virtues Test",
      mark: "07V",
      background: "#B9A4FF",
      accent: "#1C1630",
    },
    cover: {
      image: "/images/gen/covers/virtue-halo-cover.webp",
      alt: "Wide editorial illustration of a fictional young woman with a chrome halo, holographic butterflies, an ivory jacket with mint lining, and a berry-red high-neck top on cream paper.",
      width: 1200,
      height: 750,
    },
    featured: true,
    order: 2,
  },
  {
    quiz: loveLanguageQuiz,
    href: "/quizzes/love-language-test/",
    blurb:
      "Words, time, gifts, acts, or touch. Find the way you most clearly give and receive care.",
    category: "relationships",
    categoryLabel: "Relationships",
    poster: {
      mode: "image",
      image: "/images/gen/love-language.webp",
      alt: "Original fashion-anime illustration of a fictional young woman with a pink hair bow, oversized pink cardigan, berry-red top, and chrome heart locket, surrounded by blank love letters, paper hearts, and holographic ribbons on cream paper.",
      kicker: "14 questions",
      title: "Love Language Test",
      mark: "LL",
      background: "#FFB7C9",
      accent: "#1C1630",
    },
    cover: {
      image: "/images/gen/covers/love-language-cover.webp",
      alt: "Wide editorial illustration of a fictional young woman with a pink hair bow, pink cardigan, and chrome heart locket, surrounded by blank envelopes, hearts, and chrome ribbon on cream paper.",
      width: 1200,
      height: 750,
    },
    featured: true,
    order: 3,
  },
  {
    quiz: attachmentStyleQuiz,
    href: "/quizzes/attachment-style-quiz/",
    blurb:
      "Secure, anxious, avoidant, or fearful. A playful read on how you show up when a relationship gets close.",
    category: "relationships",
    categoryLabel: "Relationships",
    poster: {
      mode: "image",
      image: "/images/gen/attachment-style.webp",
      alt: "Original fashion-anime illustration of a fictional young man in a powder-blue varsity jacket and cream turtleneck, with a chrome padlock necklace, chrome key, butterfly, and red thread on cream paper.",
      kicker: "14 questions",
      title: "Attachment Style Quiz",
      mark: "AS",
      background: "#9CC9FF",
      accent: "#1C1630",
    },
    cover: {
      image: "/images/gen/covers/attachment-style-cover.webp",
      alt: "Wide editorial illustration of a fictional young man in a powder-blue varsity jacket with a cream turtleneck, chrome key, padlock pendant, butterfly, and red thread on cream paper.",
      width: 1200,
      height: 750,
    },
    featured: true,
    order: 4,
  },
  {
    quiz: greenFlagQuiz,
    href: "/quizzes/green-flag-quiz/",
    blurb:
      "What healthy trait do you bring? The calm, the honesty, the follow-through, and the other flags that make people feel safe.",
    category: "relationships",
    categoryLabel: "Relationships",
    poster: {
      mode: "image",
      image: "/images/gen/green-flag.webp",
      alt: "Original fashion-anime illustration of a fictional young man in a mint bomber jacket and green scarf, surrounded by white daisies, green leaves, and a plain green pennant on cream paper.",
      kicker: "14 questions",
      title: "Green Flag Quiz",
      mark: "GF",
      background: "#9CE0C2",
      accent: "#1C1630",
    },
    cover: {
      image: "/images/gen/covers/green-flag-cover.webp",
      alt: "Wide editorial illustration of a fictional young man in a mint bomber jacket and green neckerchief, surrounded by white daisies, a plain green pennant, and leaves on cream paper.",
      width: 1200,
      height: 750,
    },
    featured: true,
    order: 5,
  },
  {
    quiz: groupChatQuiz,
    href: "/quizzes/group-chat-role/",
    blurb:
      "The organizer, the meme dealer, the ghost, the therapist. See who you are when the chat gets loud.",
    category: "identity",
    categoryLabel: "Identity & style",
    poster: {
      mode: "image",
      image: "/images/gen/group-chat.webp",
      alt: "Original fashion-anime illustration of a fictional young woman with space buns and a marigold varsity jacket, surrounded by a chrome flip phone, blank chat bubbles, a disco ball, and stars on cream paper.",
      kicker: "14 questions",
      title: "Group Chat Role",
      mark: "GC",
      background: "#FFC93C",
      accent: "#1C1630",
    },
    cover: {
      image: "/images/gen/covers/group-chat-cover.webp",
      alt: "Wide editorial illustration of a fictional young woman with space buns and a marigold varsity jacket, surrounded by a chrome flip phone, blank chat bubbles, a disco ball, and stars on cream paper.",
      width: 1200,
      height: 750,
    },
    featured: true,
    order: 6,
  },
  {
    quiz: coreAestheticQuiz,
    href: "/quizzes/core-aesthetic-personality-quiz/",
    blurb:
      "Clean, dark academia, cottagecore, Y2K, streetwear, or another entire vibe. Find the aesthetic you keep returning to.",
    category: "identity",
    categoryLabel: "Identity & style",
    poster: {
      mode: "image",
      image: "/images/gen/core-aesthetic.webp",
      alt: "Original fashion-anime illustration of an androgynous fictional style muse in a split tweed and silver jacket, with violet glasses, a butterfly clip, cherries, a blank book, a CD, a sneaker, and a disco ball on cream paper.",
      kicker: "14 questions",
      title: "Core Aesthetic",
      mark: "CA",
      background: "#B9A4FF",
      accent: "#1C1630",
    },
    cover: {
      image: "/images/gen/covers/core-aesthetic-cover.webp",
      alt: "Wide editorial illustration of an androgynous fictional style muse in violet glasses with a split tweed and silver jacket, surrounded by a blank book, CD, sneaker, cherries, and disco ball on cream paper.",
      width: 1200,
      height: 750,
    },
    featured: true,
    order: 7,
  },
  {
    quiz: fourthWingQuiz,
    href: "/quizzes/fourth-wing-dragon-quiz/",
    blurb:
      "An unofficial fan test: which of seven original dragon archetypes would choose you? No official characters or art.",
    category: "fandom",
    categoryLabel: "Fandom",
    poster: {
      mode: "image",
      image: "/images/gen/fourth-wing-dragon.webp",
      alt: "Original fantasy illustration of a chrome-scaled dragon with berry-red wings and marigold eyes perched on a stack of blank vintage books, with stars and embers on cream paper.",
      kicker: "Unofficial fan test",
      title: "Fourth Wing Dragon Quiz",
      mark: "4W",
      background: "#1C1630",
      accent: "#FFC93C",
    },
    cover: {
      image: "/images/gen/covers/fourth-wing-dragon-cover.webp",
      alt: "Wide editorial illustration of an original chrome-scaled dragon with berry-red wings and marigold eyes perched on a stack of blank vintage books, with stars and embers on cream paper.",
      width: 1200,
      height: 750,
    },
    featured: true,
    order: 8,
  },
  {
    quiz: historicalFigureQuiz,
    href: "/quizzes/which-historical-figure-are-you/",
    blurb:
      "Cleopatra, Leonardo, Ada, Joan, Marie, Marco, or Napoleon. A playful match, not a history exam.",
    category: "history",
    categoryLabel: "History",
    poster: {
      mode: "image",
      image: "/images/gen/historical-figure.webp",
      alt: "Editorial still life of a chrome laurel wreath, antique globe, quill and ink bottle, blank books, sealed letter, marigold crown, and hourglass on cream paper.",
      kicker: "14 questions",
      title: "Which Historical Figure Are You?",
      mark: "HF",
      background: "#E8C9A0",
      accent: "#1C1630",
    },
    cover: {
      image: "/images/gen/covers/historical-figure-cover.webp",
      alt: "Wide editorial still life of a chrome laurel wreath, antique globe, quill and ink bottle, stack of blank leather books, sealed blank letter, a ring of marigolds, hourglass, and berry-red ribbon on cream paper.",
      width: 1200,
      height: 750,
    },
    featured: false,
    order: 9,
  },
  {
    quiz: presidentQuiz,
    href: "/quizzes/us-president-quiz/",
    blurb:
      "Washington, Lincoln, the Roosevelts, Kennedy, Reagan, or Obama. Which presidential pattern sounds like you?",
    category: "history",
    categoryLabel: "History",
    poster: {
      mode: "image",
      image: "/images/gen/us-president.webp",
      alt: "Editorial still life of a cream neoclassical column, chrome microphone on a podium, clear glass ballot box, marigold, chrome stars, and a berry-red ribbon on cream paper.",
      kicker: "14 questions",
      title: "US President Quiz",
      mark: "US",
      background: "#C8283F",
      accent: "#FFF6EA",
    },
    cover: {
      image: "/images/gen/covers/us-president-cover.webp",
      alt: "Wide editorial still life of a cream neoclassical column, chrome microphone on a cream stand, glass ballot box with blank ballots, marigold flower, chrome stars, and berry-red ribbon on cream paper.",
      width: 1200,
      height: 750,
    },
    featured: false,
    order: 10,
  },
];

/**
 * Pick up to three related quizzes for a quiz page. Priority:
 * outgoing cross-test, incoming cross-test (so one-way pairs do not leave a
 * quiz page without a contextual return link), same category, then featured.
 */
export function getRelatedQuizzes(entry: QuizCatalogEntry, limit = 3): QuizCatalogEntry[] {
  const priority = (candidate: QuizCatalogEntry) => {
    if (candidate.href === entry.quiz.crossTest.href) return 0;
    if (candidate.quiz.crossTest.href === entry.href) return 1;
    if (candidate.category === entry.category) return 2;
    return 3;
  };

  return quizCatalog
    .filter((candidate) => candidate.href !== entry.href)
    .filter(
      (candidate) =>
        candidate.href === entry.quiz.crossTest.href ||
        candidate.quiz.crossTest.href === entry.href ||
        candidate.category === entry.category ||
        candidate.featured,
    )
    .sort((a, b) => priority(a) - priority(b) || a.order - b.order)
    .slice(0, limit);
}
