import type { Quiz } from "./quiz-types";

export const presidentQuiz: Quiz = {
  slug: "us-president",
  kind: "president",
  seoTitle: "US President Quiz: Which President Would You Be?",
  seoDescription:
    "Take the US President Quiz and see which president matches how you work, argue, and handle a bad week. 14 questions, seven results, one paired history test.",
  h1: "US President Quiz",
  heroEyebrow: "14 questions · about 2 minutes",
  heroSubtitle:
    "This US president quiz uses 14 questions about how you work, argue, and handle a mess to find which president's style runs closest to yours.",
  heroSummary:
    "Take the US President Quiz: 14 questions, 2 minutes, no sign-up. Answer everyday questions about work, arguments, and bad news to get one of seven presidents and see how their style compares with yours. You can share the result link or download a card to compare with friends.",
  heroPrimaryCta: "Start the test",
  heroSecondaryText: "Or take the Historical Figure Quiz",
  heroSecondaryHref: "/quizzes/which-historical-figure-are-you/",
  trustLine: "Free. No sign-up. No email.",
  quizHeading: "Which president would you be on a Tuesday?",
  quizIntro:
    "Pick the answer that sounds most like you. Fourteen questions, no timer, no history trivia, and nobody is grading your foreign policy.",
  axes: [
    {
      id: "washington",
      label: "George Washington",
      pair: "napoleon",
      pairLabel: "Napoleon Bonaparte",
      blurb: "The instinct to build something that outlasts the meeting.",
      color: "#7FA8FF",
    },
    {
      id: "lincoln",
      label: "Abraham Lincoln",
      pair: "joan",
      pairLabel: "Joan of Arc",
      blurb: "The patience to keep everyone at the table.",
      color: "#D8A15D",
    },
    {
      id: "theodore",
      label: "Theodore Roosevelt",
      pair: "marie",
      pairLabel: "Marie Curie",
      blurb: "The urge to start before the plan is finished.",
      color: "#FF9052",
    },
    {
      id: "fdr",
      label: "Franklin D. Roosevelt",
      pair: "ada",
      pairLabel: "Ada Lovelace",
      blurb: "The voice that makes a hard week feel workable.",
      color: "#6FD3C2",
    },
    {
      id: "kennedy",
      label: "John F. Kennedy",
      pair: "cleopatra",
      pairLabel: "Cleopatra",
      blurb: "The ease of being watched without flinching.",
      color: "#FFD166",
    },
    {
      id: "reagan",
      label: "Ronald Reagan",
      pair: "marco",
      pairLabel: "Marco Polo",
      blurb: "The gift for a story that makes the point.",
      color: "#FF9DB8",
    },
    {
      id: "obama",
      label: "Barack Obama",
      pair: "leonardo",
      pairLabel: "Leonardo da Vinci",
      blurb: "The need to understand the whole thing first.",
      color: "#B7A4FF",
    },
  ],
  questions: [
    {
      prompt: "A group project has one week left and no clear leader. You:",
      options: [
        { text: "Write down who owns what and when, then ask everyone to agree.", axis: "washington" },
        { text: "Ask the quiet person what they think has been missed.", axis: "lincoln" },
        { text: "Pick the first useful task and start it while people are still talking.", axis: "theodore" },
        { text: "Set up a group chat, keep the tone light, and check in daily.", axis: "fdr" },
      ],
    },
    {
      prompt: "The plan you worked on all month is approved, but the boss changes one big thing at the last minute. You:",
      options: [
        { text: "Ask what problem the change solves, then rewrite only the parts that need it.", axis: "lincoln" },
        { text: "Try the new version today and argue about the details after it runs.", axis: "theodore" },
        { text: "Gather the team, name the worry out loud, and build a new plan together.", axis: "fdr" },
        { text: "Keep your face steady, ask two sharp questions, and go back to work.", axis: "kennedy" },
      ],
    },
    {
      prompt: "You're at a dinner where two friends start arguing about something they both care about. You:",
      options: [
        { text: "Jump in with a direct opinion and try to settle it.", axis: "theodore" },
        { text: "Ask each of them to tell the story behind their view.", axis: "fdr" },
        { text: "Make a dry joke that lets both of them back off without losing face.", axis: "kennedy" },
        { text: "Tell a quick story from your week that makes the point without naming names.", axis: "reagan" },
      ],
    },
    {
      prompt: "A new hire asks you how they should handle a problem everyone here knows about. You:",
      options: [
        { text: "Give the short version, then ask what they would try first.", axis: "fdr" },
        { text: "Walk them through who to talk to and what not to take personally.", axis: "kennedy" },
        { text: "Tell them a clean story about the last time this went wrong and let them decide.", axis: "reagan" },
        { text: "Give the full history, including the part where you were wrong.", axis: "obama" },
      ],
    },
    {
      prompt: "You have a free Saturday and three things you could do: fix the porch, read something long, or host people. You:",
      options: [
        { text: "Invite people over, put on a good record, and let the afternoon look easy.", axis: "kennedy" },
        { text: "Tell two friends to come by and let the afternoon happen.", axis: "reagan" },
        { text: "Read first, then invite someone for a long walk to talk it over.", axis: "obama" },
        { text: "Fix the porch, put the tools away, and get to bed at a reasonable hour.", axis: "washington" },
      ],
    },
    {
      prompt: "A meeting turns tense because a decision was never written down. You:",
      options: [
        { text: "Remind everyone of the big reason we are here and propose a simple next step.", axis: "reagan" },
        { text: "Ask what actually went wrong and who was left out of the first conversation.", axis: "obama" },
        { text: "Read the note from last time and ask for a written amendment.", axis: "washington" },
        { text: "Let the room cool for a minute, then ask the person who hasn't spoken.", axis: "lincoln" },
      ],
    },
    {
      prompt: "Your friend is stuck on a delayed decision and asks for your take. You:",
      options: [
        { text: "Lay out the tradeoffs, including the one they keep skipping.", axis: "obama" },
        { text: "Ask what rule they want to hold to after the decision.", axis: "washington" },
        { text: "Tell them to sleep on it and check back tomorrow.", axis: "lincoln" },
        { text: "Tell them to pick the option that gets them out the door.", axis: "theodore" },
      ],
    },
    {
      prompt: "A public mistake happens on a project you helped run. You:",
      options: [
        { text: "Write a plain account of what happened and what will change.", axis: "washington" },
        { text: "Fix the immediate mess first, then announce the fix.", axis: "theodore" },
        { text: "Get on the phone with the people affected and keep them with us.", axis: "fdr" },
        { text: "Put a confident face on it and tell the story of how the team recovers.", axis: "reagan" },
      ],
    },
    {
      prompt: "You're asked to give a toast at a friend's party and the room is already emotional. You:",
      options: [
        { text: "Tell a small true story and keep it short.", axis: "lincoln" },
        { text: "Speak from the heart without notes and let the room answer you.", axis: "fdr" },
        { text: "Go for the one-liner that lifts the room, then say the serious part.", axis: "kennedy" },
        { text: "Outline it in your head, pause where it matters, and land the point.", axis: "obama" },
      ],
    },
    {
      prompt: "Your team can keep the old tool or try a new one this quarter. You:",
      options: [
        { text: "Take the new one, set a deadline, and see what breaks.", axis: "theodore" },
        { text: "Pick the one you can defend in a single answer if someone asks why.", axis: "kennedy" },
        { text: "Pick the one with the simplest story and the clearest benefit.", axis: "reagan" },
        { text: "Write down the criteria first, then choose the option that meets them.", axis: "washington" },
      ],
    },
    {
      prompt: "A project you inherited is held together by one overworked person. You:",
      options: [
        { text: "Ask them to teach someone else, and thank them in front of the group.", axis: "fdr" },
        { text: "Tell them to write down the two things that actually matter, then simplify the rest.", axis: "reagan" },
        { text: "Sit with them, map the whole system, and fix the worst handoff.", axis: "obama" },
        { text: "Move one task to yourself for the week, then ask what else is breaking.", axis: "lincoln" },
      ],
    },
    {
      prompt: "You have to give the same bad news to five people. You:",
      options: [
        { text: "Say it once, clearly, and keep your voice level.", axis: "kennedy" },
        { text: "Explain the reasoning, answer the hard question first, and leave room for disagreement.", axis: "obama" },
        { text: "State the rule and the reason, then put it in writing so it is the same for everyone.", axis: "washington" },
        { text: "Say it fast, then start on the fix before the meeting ends.", axis: "theodore" },
      ],
    },
    {
      prompt: "A long-running argument in your friend group keeps coming back. You:",
      options: [
        { text: "Tell the story of how the group got through it before and ask what everyone wants now.", axis: "reagan" },
        { text: "Suggest a simple rule for next time and write it down.", axis: "washington" },
        { text: "Wait until the loudest person finishes and ask the quiet one to speak.", axis: "lincoln" },
        { text: "Send a warm message to the group and set up a call to talk it through.", axis: "fdr" },
      ],
    },
    {
      prompt: "You get a last-minute invitation to speak at an event you did not plan. You:",
      options: [
        { text: "Ask for ten minutes to organize your thoughts, then speak from an outline.", axis: "obama" },
        { text: "Use a story from the day and keep it short.", axis: "lincoln" },
        { text: "Say yes, step up, and let the energy carry the room.", axis: "theodore" },
        { text: "Take the mic cold and trust yourself to land the right line.", axis: "kennedy" },
      ],
    },
  ],
  results: [
    {
      axis: "washington",
      label: "George Washington",
      name: "The Cornerstone",
      hook: "You care more about what holds after you leave than who gets the credit.",
      summary:
        "You are the person who thinks about the day after. In a group, you write down the agreement, ask who owns the next step, and step back once the thing is running. People trust you with first versions, handoffs, and awkward transitions. The cost is that you can hold a rule longer than the room needs it, or call distance good judgment. You do not have to leave the table to be valuable. Stay for the hard part, then hand the chair to someone else. A precedent is a tool, not a cage.",
      traits: ["Writes it down", "Steps back", "Checks the rule"],
      color: "#7FA8FF",
      shareLine:
        "I got George Washington, The Cornerstone, on the US President Quiz. My historical twin: Napoleon Bonaparte.",
    },
    {
      axis: "lincoln",
      label: "Abraham Lincoln",
      name: "The Long Table",
      hook: "You keep the meeting going long after everyone else wants to call it.",
      summary:
        "You are patient in the way that looks boring until it matters. You keep people talking, write the hard thing down in plain words, and use a small joke when the room gets too heavy. You would rather bring the doubter back to the table than win the meeting without them. The cost is that you can carry a fight for years and call it patience, or explain a decision everyone already heard. Say the hard conclusion sooner. Not everyone at the table is still deciding.",
      traits: ["Keeps the table", "Plain words", "Dry humor"],
      color: "#D8A15D",
      shareLine:
        "I got Abraham Lincoln, The Long Table, on the US President Quiz. My historical twin: Joan of Arc.",
    },
    {
      axis: "theodore",
      label: "Theodore Roosevelt",
      name: "The Trailhead",
      hook: "You start moving before the plan is finished, and the plan catches up.",
      summary:
        "You are quick to act and not afraid of a mess. When something is broken, you start with the part you can see; when something is worth protecting, you get out of the chair and go look at it. You bring an appetite for the work that pulls other people along. The cost is that you can start three things before the first one is finished, and mistake motion for progress. Finish one. Then go outside and look at what you saved.",
      traits: ["Starts now", "Gets outdoors", "Tries it"],
      color: "#FF9052",
      shareLine:
        "I got Theodore Roosevelt, The Trailhead, on the US President Quiz. My historical twin: Marie Curie.",
    },
    {
      axis: "fdr",
      label: "Franklin D. Roosevelt",
      name: "The Warm Signal",
      hook: "You turn a cold room into a conversation people want to stay in.",
      summary:
        "You are the one who makes a room believe there is a next step. You explain hard news in a way a tired person can follow, and you treat plans as experiments rather than vows. People tell you the truth because you seem to want it. The cost is that you can keep the tone warm while the actual work piles up, or start a new program instead of finishing the old one. Choose one promise and keep it through the end of the month.",
      traits: ["Warm voice", "New experiment", "Steady nerve"],
      color: "#6FD3C2",
      shareLine:
        "I got Franklin D. Roosevelt, The Warm Signal, on the US President Quiz. My historical twin: Ada Lovelace.",
    },
    {
      axis: "kennedy",
      label: "John F. Kennedy",
      name: "The Spotlight",
      hook: "You do your best thinking when the room is watching, and you rarely rush.",
      summary:
        "You are calm when the room turns to you, and you usually have the right line ready. You read a crowd, remember who is watching, and use wit as a door rather than a wall. You can make a small event feel like a shared moment. The cost is that you can spend more time on the picture than on the filing, or keep distance behind a good line. Let someone see the unedited version. The room respects a steady hand, not a shell.",
      traits: ["Steady camera", "Quick line", "Reads the room"],
      color: "#FFD166",
      shareLine:
        "I got John F. Kennedy, The Spotlight, on the US President Quiz. My historical twin: Cleopatra.",
    },
    {
      axis: "reagan",
      label: "Ronald Reagan",
      name: "The Clean Story",
      hook: "You find the short story that makes the whole argument land.",
      summary:
        "You tell a good story, and you believe it enough to make other people believe it too. You keep the mood sunny, delegate the details, and say the simple true thing when others are lost in the weeds. People like working with you. The cost is that the story can get ahead of the facts, and your confidence can make a hard question sound like a small one. Before you tell it again, check the parts you skipped.",
      traits: ["Clean story", "Sunny tone", "Delegates details"],
      color: "#FF9DB8",
      shareLine:
        "I got Ronald Reagan, The Clean Story, on the US President Quiz. My historical twin: Marco Polo.",
    },
    {
      axis: "obama",
      label: "Barack Obama",
      name: "The Long Answer",
      hook: "You would rather give the full answer than the fast one.",
      summary:
        "You want the whole picture before you answer, and you explain it in full even when the room wanted a yes or no. You ask who was left out, and you are willing to be the person who was wrong. Your calm is real, and so is your ability to make a complicated call sound reasonable. The cost is that you can overthink a simple decision, or let a perfect answer arrive after the moment. Pick a deadline and answer by it.",
      traits: ["Full answer", "Asks the reason", "Owns mistakes"],
      color: "#B7A4FF",
      shareLine:
        "I got Barack Obama, The Long Answer, on the US President Quiz. My historical twin: Leonardo da Vinci.",
    },
  ],
  faqs: [
    {
      question: "What is the US President Quiz?",
      answer:
        "The US President Quiz is a 14-question entertainment quiz that uses seven US presidents as working styles. It is not a history exam, a civics test, or a voting guide. You answer everyday questions about how you handle work, arguments, and bad news.",
      plainAnswer:
        "The US President Quiz is a 14-question entertainment quiz that uses seven US presidents as working styles. It is not a history exam, a civics test, or a voting guide. You answer everyday questions about how you handle work, arguments, and bad news.",
    },
    {
      question: "How many questions does it take?",
      answer:
        "Fourteen questions, four options each, and no timer. Most people finish in about two minutes. You can go back, change an answer, or leave and return later because your progress stays in this browser.",
      plainAnswer:
        "Fourteen questions, four options each, and no timer. Most people finish in about two minutes. You can go back, change an answer, or leave and return later because your progress stays in this browser.",
    },
    {
      question: "What do I get at the end?",
      answer:
        "You get a named president pattern, a short description of how it shows up in daily work, and three traits. Your result also names the historical figure paired with it. You can share the link or download a square or tall card.",
      plainAnswer:
        "You get a named president pattern, a short description of how it shows up in daily work, and three traits. Your result also names the historical figure paired with it. You can share the link or download a square or tall card.",
    },
    {
      question: "Is the result accurate? Is it a diagnosis?",
      answer:
        "No. It is an entertainment quiz, not a diagnosis, a psychological test, or a historical authority. It does not measure your intelligence, your politics, or your fitness for office. If the result does not fit, retake it or ignore it.",
      plainAnswer:
        "No. It is an entertainment quiz, not a diagnosis, a psychological test, or a historical authority. It does not measure your intelligence, your politics, or your fitness for office. If the result does not fit, retake it or ignore it.",
    },
    {
      question: "Is it free? Do I need an account?",
      answer:
        "It is free and needs no account, email, or payment. Your answers stay in your browser and you can clear them at any time. There is no newsletter, no email list, and nothing to unsubscribe from.",
      plainAnswer:
        "It is free and needs no account, email, or payment. Your answers stay in your browser and you can clear them at any time. There is no newsletter, no email list, and nothing to unsubscribe from.",
    },
    {
      question: "Can I share my result?",
      answer:
        "Yes. The result appears at a link you can copy, and the share buttons use the same result. You can also download a square or tall card for a post or a group chat. The link stores your result after the hash.",
      plainAnswer:
        "Yes. The result appears at a link you can copy, and the share buttons use the same result. You can also download a square or tall card for a post or a group chat. The link stores your result after the hash.",
    },
    {
      question: "What does the historical figure pairing mean?",
      answer:
        "Each president has a fixed partner in the Which Historical Figure Are You? test. The pairing is a playful cross-reference, not a score. You can <a href=\"/quizzes/which-historical-figure-are-you/\">take the Historical Figure Quiz</a> to see the other side.",
      plainAnswer:
        "Each president has a fixed partner in the Which Historical Figure Are You? test. The pairing is a playful cross-reference, not a score. You can take the Historical Figure Quiz to see the other side.",
    },
    {
      question: "Is this a political survey?",
      answer:
        "No. It is an entertainment and personality quiz, not a political survey, a historical authority, or an endorsement of any president or party. The presidents are used as working styles. It puts no invented words in any president's mouth and offers no voting advice.",
      plainAnswer:
        "No. It is an entertainment and personality quiz, not a political survey, a historical authority, or an endorsement of any president or party. The presidents are used as working styles. It puts no invented words in any president's mouth and offers no voting advice.",
    },
  ],
  crossTest: {
    label: "Which Historical Figure Are You?",
    href: "/quizzes/which-historical-figure-are-you/",
    cta: "Take the Historical Figure Quiz",
  },
  resultKindLabel: "Your president",
  resultRelationLabel: "The historical figure who shares it",
  ogImage: "/og/us-president-quiz.png",
  page: {
    how: {
      eyebrow: "How it works",
      title: "How the president test works",
      steps: [
        {
          title: "Start with your first instinct",
          body: "Fourteen questions, four options, no timer. Pick what you would actually do in the scene, not what sounds like a strong leader. You can go back and change an answer before you finish.",
        },
        {
          title: "Let the pattern build",
          body: "Each option adds a point to one of seven president patterns. Every pattern is offered eight times across the test, so no result is a leftover. If two tie at the top, a one-question tie-breaker asks which feels closer.",
        },
        {
          title: "Read the pattern, then the cost",
          body: "Your result arrives with a summary, three traits, and the historical figure fixed to it. The summary names the upside and the bill. Take the useful part and leave the rest on the table.",
        },
      ],
      callout: {
        label: "Cross-reference",
        title: "Same pattern, older costume",
        body: "Every result has a fixed partner in the Which Historical Figure Are You? quiz. The pair is a playful comparison, not a claim that the two people would have agreed on anything.",
        extra:
          "History is not a personality test. The pairing gives you a second angle and one more rabbit hole.",
        linkLabel: "Take the Historical Figure Quiz",
        linkHref: "/quizzes/which-historical-figure-are-you/",
      },
      note: "This test is for fun. It is not a political survey, a history exam, or a recommendation. The results are entertainment, and the past is more complicated than seven options.",
    },
    results: {
      eyebrow: "The seven results",
      title: "Seven ways to run a room",
      intro:
        "Seven working styles, each tied to a president and a historical figure. Each summary names the upside and the bill. The result is a conversation starter, not a scorecard.",
    },
    more: {
      eyebrow: "Another test",
      title: "The other side of the pairing",
      intro:
        "Each result has a fixed partner in the sibling test. Take that one next, then compare the two answers.",
    },
    faqTitle: "US President Quiz FAQ",
  },
};
