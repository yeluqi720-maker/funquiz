# FunQuiz content spec for Phase 2–4 quizzes

This document is the source of truth for the new quiz data files. The site voice,
data shape, and result-pairing rules are fixed here. Do not rename an axis, a
result label, a pair target, a cross-test target, a slug, or an export.

## Shared data shape

Each file imports `Quiz` from `./quiz-types` and exports one `Quiz` object:

```ts
import type { Quiz } from "./quiz-types";

export const greenFlagQuiz: Quiz = {
  slug: "green-flag",
  kind: "green-flag",
  seoTitle: "...",
  seoDescription: "...",
  h1: "...",
  heroEyebrow: "14 questions · about 2 minutes",
  heroSubtitle: "...",
  heroPrimaryCta: "Start the test",
  heroSecondaryText: "Or take the Attachment Style Quiz",
  heroSecondaryHref: "/quizzes/attachment-style-quiz/",
  trustLine: "Free. No sign-up. No email.",
  quizHeading: "...",
  quizIntro: "...",
  axes: [...],
  questions: [...],
  results: [...],
  faqs: [...],
  crossTest: { label: "...", href: "...", cta: "..." },
  resultKindLabel: "...",
  resultRelationLabel: "...",
  ogImage: "/og/...png",
  page: {
    how: {
      eyebrow: "How it works",
      title: "How the test works",
      steps: [{ title: "...", body: "..." }, { title: "...", body: "..." }, { title: "...", body: "..." }],
      callout: { label: "...", title: "...", body: "...", extra: "...", linkLabel: "...", linkHref: "..." },
      note: "...",
    },
    results: { eyebrow: "...", title: "...", intro: "..." },
    more: { eyebrow: "...", title: "...", intro: "..." },
    faqTitle: "...",
  },
};
```

The `Quiz` type is in `src/data/quiz-types.ts`. The `quiz-virtues.ts` file is a
complete working example of the shape and the desired voice. Read both before
writing. Do not add fields that the type does not allow.

## Voice and content rules

- American English. Short sentences. Dry, specific, conversational. The reader is
  smart and does not need a lecture.
- No generic AI copy: no "delve", "tapestry", "embark", "unlock your potential",
  "in today's fast-paced world", "it's important to note", or "journey".
- Do not flatter the reader or call them a queen, king, goddess, etc. No insults
  and no moral judgment.
- Questions must be concrete everyday scenes or choices. Avoid obvious answers,
  therapy jargon, and questions that give away the result axis.
- Every result must be a specific pattern, not a horoscope. Summaries explain
  what the pattern looks like in daily life, its upside, and its cost.
- Do not promise accuracy or clinical validity. State that the result is for fun.
- Do not copy prompts, options, summaries, FAQs, or page copy from an existing
  quiz. Each quiz is independent.
- The site uses **no** official film, TV, anime, game, book, or celebrity art.
  Do not add remote images, image URLs, or real-person likenesses. All ten quiz
  pages use approved local editorial posters from the quiz catalog; prompt and
  model manifests live under `docs/art-manifests/` and are not public.

### Word limits

- `result.summary`: 70–110 words. Exactly one paragraph.
- `faq.answer`: 25–60 words. `faq.plainAnswer` is the same text without HTML and
  must also be 25–60 words. HTML links are allowed only in `answer`, not in
  `plainAnswer`.
- `result.hook`: 8–22 words. One or two sentences.
- `result.traits`: exactly three short traits (1–4 words each).
- Visible page copy excluding the quiz options should be at least **900 English
  words per page**. The 8 FAQ answers, three how-it-works steps, callout, note,
  result blurbs and result cards all count. Aim for 950+ to leave room.
- `seoTitle`: under 60 characters. `seoDescription`: 120–160 characters.
  `h1`: under 70 characters. `heroSubtitle`: 20–35 words. `quizHeading`: 4–9
  words. `quizIntro`: 15–30 words.

### Scoring shape

- 14 questions. Every question has exactly 4 options.
- Options in a question must use 4 **different** axis ids.
- 5-result quizzes: 56 option slots across 5 axes, so counts are 12/11/11/11/11
  (or another ±1-balanced split).
- 4-result quizzes: every question must include all 4 axes; each axis appears 14
  times.
- 7-result quizzes: each axis appears exactly 8 times.
- The result must be reachable by picking that axis whenever it is offered (and
  the first option otherwise). Do not create an axis that can never win.
- Ties are resolved by one extra question. Keep the questions balanced enough
  that results are not dominated by one axis.
- `results` length equals `axes` length, in the same order. `result.axis` equals
  `axis.id`, `result.label` equals `axis.label`, and `result.color` equals
  `axis.color`. Every result name must be unique.

### FAQ requirements

- Exactly 8 FAQs per quiz. Keep them actually useful:
  1. What is this test?
  2. How many questions / how long?
  3. What do I get at the end?
  4. Is it accurate / is it a diagnosis?
  5. Is it free / do I need to sign up?
  6. Can I share it?
  7. What does the pair/cross-test mean?
  8. A topic-specific question and disclaimer.
- Include a direct link to the cross-test in the pair FAQ. Use HTML in
  `answer` and plain text in `plainAnswer`.
- Attachment style: explicitly say it is not a diagnosis, not therapy, and not a
  measure of relationship worth.
- Love language: explicitly say this is an unofficial quiz and is not affiliated
  with the authors or publishers of *The 5 Love Languages*.
- Fourth Wing: explicitly say this is an unofficial fan quiz, not affiliated with
  the author or publisher; no official characters or art are used; the dragon
  archetypes are original.
- US president and historical figure quizzes: entertainment and personality, not
  a political survey or historical authority. No fabricated quotes.

## The eight new quizzes

Each entry below fixes the export name, file, slug, route, number of results,
cross-test, axis ids, axis labels, and pair targets. The result `name`, `hook`,
`summary`, `traits`, colors, questions, FAQs, hero copy, and page copy are yours
to write. Do not change the fixed parts.

### 1. Green Flag Quiz

- Export: `greenFlagQuiz` — file `src/data/quiz-green-flag.ts`
- Slug: `green-flag`
- Kind: `green-flag`
- Route: `/quizzes/green-flag-quiz/`
- OG: `/og/green-flag-quiz.png`
- H1: `Green Flag Quiz`
- SEO title: starts with `Green Flag Quiz`
- Result count: 7
- Cross-test: Attachment Style Quiz, `/quizzes/attachment-style-quiz/`, CTA
  `Take the Attachment Style Quiz`
- Result kind label: `Your green flag`
- Relation label: `The attachment style that meets it`
- Axes and pair targets (to Attachment Style):
  - `safe-harbor` — `The Safe Harbor` → `secure`
  - `hype-person` — `The Hype Person` → `anxious`
  - `calm-fixer` — `The Calm Fixer` → `avoidant`
  - `boundary-keeper` — `The Boundary Keeper` → `secure`
  - `curious-one` — `The Curious One` → `anxious`
  - `long-game` — `The Long-Game Partner` → `secure`
  - `straight-shooter` — `The Straight Shooter` → `avoidant`

### 2. What Role Are You in the Group Chat?

- Export: `groupChatQuiz` — file `src/data/quiz-group-chat.ts`
- Slug: `group-chat-role`
- Kind: `group-chat`
- Route: `/quizzes/group-chat-role/`
- OG: `/og/group-chat-role.png`
- H1: `What Role Are You in the Group Chat?`
- SEO title: starts with `Group Chat Role Quiz`
- Result count: 7
- Cross-test: Core Aesthetic Personality Quiz,
  `/quizzes/core-aesthetic-personality-quiz/`, CTA
  `Take the Core Aesthetic Quiz`
- Result kind label: `Your group chat role`
- Relation label: `Your core aesthetic`
- Axes and pair targets (to Core Aesthetic):
  - `organizer` — `The Organizer` → `minimal`
  - `meme-dealer` — `The Meme Dealer` → `y2k`
  - `therapist` — `The Group Therapist` → `coastal`
  - `ghost` — `The Ghost` → `dark-academia`
  - `overthinker` — `The Overthinker` → `cottagecore`
  - `chaos-agent` — `The Chaos Agent` → `streetwear`
  - `hype-person` — `The Hype Person` → `clean`

### 3. Love Language Test

- Export: `loveLanguageQuiz` — file `src/data/quiz-love-language.ts`
- Slug: `love-language`
- Kind: `love-language`
- Route: `/quizzes/love-language-test/`
- OG: `/og/love-language-test.png`
- H1: `Love Language Test`
- SEO title: starts with `Love Language Test`
- Result count: 5
- Cross-test: Attachment Style Quiz, `/quizzes/attachment-style-quiz/`, CTA
  `Take the Attachment Style Quiz`
- Result kind label: `Your love language`
- Relation label: `The attachment style that meets it`
- Axes and pair targets (to Attachment Style):
  - `words` — `Words of Affirmation` → `anxious`
  - `time` — `Quality Time` → `secure`
  - `gifts` — `Receiving Gifts` → `fearful`
  - `acts` — `Acts of Service` → `avoidant`
  - `touch` — `Physical Touch` → `secure`
- Required disclaimer: unofficial test, not affiliated with the authors or
  publishers of *The 5 Love Languages*.

### 4. Attachment Style Quiz

- Export: `attachmentStyleQuiz` — file `src/data/quiz-attachment-style.ts`
- Slug: `attachment-style`
- Kind: `attachment`
- Route: `/quizzes/attachment-style-quiz/`
- OG: `/og/attachment-style-quiz.png`
- H1: `Attachment Style Quiz`
- SEO title: starts with `Attachment Style Quiz`
- Result count: 4
- Cross-test: Love Language Test, `/quizzes/love-language-test/`, CTA
  `Take the Love Language Test`
- Result kind label: `Your attachment style`
- Relation label: `Your love language`
- Axes and pair targets (to Love Language):
  - `secure` — `Secure` → `time`
  - `anxious` — `Anxious-Preoccupied` → `words`
  - `avoidant` — `Dismissive-Avoidant` → `acts`
  - `fearful` — `Fearful-Avoidant` → `gifts`
- Required disclaimer: not a diagnosis, not therapy, not a verdict on any
  relationship.

### 5. Which Historical Figure Are You?

- Export: `historicalFigureQuiz` — file `src/data/quiz-historical-figure.ts`
- Slug: `historical-figure`
- Kind: `historical`
- Route: `/quizzes/which-historical-figure-are-you/`
- OG: `/og/which-historical-figure-are-you.png`
- H1: `Which Historical Figure Are You?`
- SEO title: starts with `Which Historical Figure Are You?`
- Result count: 7
- Cross-test: US President Quiz, `/quizzes/us-president-quiz/`, CTA
  `Take the US President Quiz`
- Result kind label: `Your historical figure`
- Relation label: `The president who shares it`
- Axes and pair targets (to US President):
  - `cleopatra` — `Cleopatra` → `kennedy`
  - `leonardo` — `Leonardo da Vinci` → `obama`
  - `joan` — `Joan of Arc` → `lincoln`
  - `ada` — `Ada Lovelace` → `fdr`
  - `marco` — `Marco Polo` → `reagan`
  - `marie` — `Marie Curie` → `theodore`
  - `napoleon` — `Napoleon Bonaparte` → `washington`

### 6. US President Quiz

- Export: `presidentQuiz` — file `src/data/quiz-us-president.ts`
- Slug: `us-president`
- Kind: `president`
- Route: `/quizzes/us-president-quiz/`
- OG: `/og/us-president-quiz.png`
- H1: `US President Quiz`
- SEO title: starts with `US President Quiz`
- Result count: 7
- Cross-test: Which Historical Figure Are You?,
  `/quizzes/which-historical-figure-are-you/`, CTA
  `Take the Historical Figure Quiz`
- Result kind label: `Your president`
- Relation label: `The historical figure who shares it`
- Axes and pair targets (to Historical Figure):
  - `washington` — `George Washington` → `napoleon`
  - `lincoln` — `Abraham Lincoln` → `joan`
  - `theodore` — `Theodore Roosevelt` → `marie`
  - `fdr` — `Franklin D. Roosevelt` → `ada`
  - `kennedy` — `John F. Kennedy` → `cleopatra`
  - `reagan` — `Ronald Reagan` → `marco`
  - `obama` — `Barack Obama` → `leonardo`

### 7. Fourth Wing Dragon Quiz

- Export: `fourthWingQuiz` — file `src/data/quiz-fourth-wing.ts`
- Slug: `fourth-wing-dragon`
- Kind: `fourth-wing`
- Route: `/quizzes/fourth-wing-dragon-quiz/`
- OG: `/og/fourth-wing-dragon-quiz.png`
- H1: `Fourth Wing Dragon Quiz`
- SEO title: starts with `Fourth Wing Dragon Quiz`
- Result count: 7
- Cross-test: Group Chat Role, `/quizzes/group-chat-role/`, CTA
  `Take the Group Chat Role Quiz`
- Result kind label: `Your dragon`
- Relation label: `Your rider's group-chat role`
- Axes and pair targets (to Group Chat Role):
  - `storm` — `The Storm Dragon` → `chaos-agent`
  - `shadow` — `The Shadow Dragon` → `ghost`
  - `ember` — `The Ember Dragon` → `hype-person`
  - `tide` — `The Tide Dragon` → `therapist`
  - `frost` — `The Frost Dragon` → `organizer`
  - `gold` — `The Gold Dragon` → `meme-dealer`
  - `bone` — `The Bone Dragon` → `overthinker`
- Required disclaimer: unofficial fan quiz, no affiliation with the author or
  publisher, no official characters or art; dragon archetypes are original.

### 8. Core Aesthetic Personality Quiz

- Export: `coreAestheticQuiz` — file `src/data/quiz-core-aesthetic.ts`
- Slug: `core-aesthetic`
- Kind: `core-aesthetic`
- Route: `/quizzes/core-aesthetic-personality-quiz/`
- OG: `/og/core-aesthetic-personality-quiz.png`
- H1: `Core Aesthetic Personality Quiz`
- SEO title: starts with `Core Aesthetic Personality Quiz`
- Result count: 7
- Cross-test: Group Chat Role, `/quizzes/group-chat-role/`, CTA
  `Take the Group Chat Role Quiz`
- Result kind label: `Your core aesthetic`
- Relation label: `Your group-chat role`
- Axes and pair targets (to Group Chat Role):
  - `minimal` — `Minimalist` → `organizer`
  - `y2k` — `Y2K` → `meme-dealer`
  - `coastal` — `Coastal Grandmother` → `therapist`
  - `dark-academia` — `Dark Academia` → `ghost`
  - `cottagecore` — `Cottagecore` → `overthinker`
  - `streetwear` — `Streetwear` → `chaos-agent`
  - `clean` — `Clean Girl` → `hype-person`

## Page copy direction

The generic quiz page renders:

- Hero: kicker + H1 + subtitle + two CTAs + trust line.
- Typographic cover (from the catalog, not from the data file).
- Interactive quiz.
- `page.how`: three `steps`, a `callout`, and a `note`.
- `page.results`: result cards from `axes`.
- `page.more`: three related quiz cards. Keep the intro short and do not claim
  all quizzes are here.
- FAQ: the eight FAQs, titled `page.faqTitle`.

Make every page feel like it belongs to FunQuiz, but make the subject matter
specific. A love-language page should not read like a rebranded attachment page;
a president page should not read like a history textbook; a dragon page should
not read like a generic fantasy horoscope.

## Deliverable per subagent

Write only the assigned file under `src/data/`. Do not edit `quiz-types.ts`,
`quiz-virtues.ts`, tests, pages, scripts, or shared styles. Return a short
summary: export name, file, result count, axis counts, visible-word estimate,
and any assumptions. If you cannot satisfy the shape, say exactly what is
missing instead of weakening the rules.
