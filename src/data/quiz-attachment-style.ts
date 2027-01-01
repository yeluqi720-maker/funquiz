import type { Quiz } from "./quiz-types";

export const attachmentStyleQuiz: Quiz = {
  slug: "attachment-style",
  kind: "attachment",
  seoTitle: "Attachment Style Quiz: What Is Your Pattern?",
  seoDescription:
    "Take this 14-question Attachment Style Quiz to see if your pattern is Secure, Anxious-Preoccupied, Dismissive-Avoidant, or Fearful-Avoidant. Free, no sign-up.",
  h1: "Attachment Style Quiz",
  heroEyebrow: "14 questions · about 2 minutes",
  heroSubtitle:
    "Worried you're too much, too distant, or both depending on the week? This attachment style quiz uses fourteen everyday scenes to give you a plain read on your attachment pattern, plus the love language that pairs with it.",
  heroSummary:
    "Take the Attachment Style Quiz: 14 questions, 2 minutes, no sign-up. Answer everyday scenes about closeness, distance, and conflict to get one of four patterns: Secure, Anxious-Preoccupied, Dismissive-Avoidant, or Fearful-Avoidant. You can share the result link or download a card to compare with your partner or friends.",
  heroPrimaryCta: "Start the test",
  heroSecondaryText: "Or take the Love Language Test",
  heroSecondaryHref: "/quizzes/love-language-test/",
  trustLine: "Free. No sign-up. No email.",
  quizHeading: "Which attachment style shows up in your relationships?",
  quizIntro:
    "Pick the answer closest to what you would actually do, not the one you wish you would do. Fourteen questions, no timer, no wrong answers.",
  axes: [
    {
      id: "secure",
      label: "Secure",
      pair: "time",
      pairLabel: "Quality Time",
      blurb: "Closeness without a background check.",
      color: "#9CE0C2",
    },
    {
      id: "anxious",
      label: "Anxious-Preoccupied",
      pair: "words",
      pairLabel: "Words of Affirmation",
      blurb: "The quickest read on a short reply.",
      color: "#FFD24A",
    },
    {
      id: "avoidant",
      label: "Dismissive-Avoidant",
      pair: "acts",
      pairLabel: "Acts of Service",
      blurb: "Distance first, feelings later.",
      color: "#9CC9FF",
    },
    {
      id: "fearful",
      label: "Fearful-Avoidant",
      pair: "gifts",
      pairLabel: "Receiving Gifts",
      blurb: "Close enough to want it, far enough to leave.",
      color: "#FFB7C9",
    },
  ],
  questions: [
    {
      prompt:
        "You send a text about something that happened at work. Three hours pass without a reply. You:",
      options: [
        { text: "Get on with your day and mention it later when they are free.", axis: "secure" },
        {
          text: "Reread the message for a tone problem and check when they were last online.",
          axis: "anxious",
        },
        {
          text: "Assume they are busy and decide not to bring it up later.",
          axis: "avoidant",
        },
        {
          text: "Start drafting a second text in case the silence means something is wrong, then delete it.",
          axis: "fearful",
        },
      ],
    },
    {
      prompt: "A new person you like asks you to dinner this weekend. You:",
      options: [
        {
          text: "Say you are not sure yet and wait to see how you feel.",
          axis: "avoidant",
        },
        { text: "Say yes and ask which night works for them.", axis: "secure" },
        {
          text: "Say yes, then look for a reason to be busy.",
          axis: "fearful",
        },
        {
          text: "Say yes, then spend the week wondering if they will cancel.",
          axis: "anxious",
        },
      ],
    },
    {
      prompt:
        "Your partner says they need a quiet night alone after a long week. You:",
      options: [
        {
          text: "Give them the night, then spend it wondering if they are pulling away.",
          axis: "fearful",
        },
        {
          text: "Feel relieved to have the night off and do not check in.",
          axis: "avoidant",
        },
        {
          text: "Hope they rest and make your own plan for the evening.",
          axis: "secure",
        },
        {
          text: "Ask if you did something wrong before they finish the sentence.",
          axis: "anxious",
        },
      ],
    },
    {
      prompt:
        "You and the person you are dating want different things for Saturday. You:",
      options: [
        {
          text: "Go along with their plan and feel hurt that they did not guess what you wanted.",
          axis: "anxious",
        },
        {
          text: "Say what you want, ask what they want, and pick something that works.",
          axis: "secure",
        },
        {
          text: "Argue for your plan, then pull back and say it does not matter.",
          axis: "fearful",
        },
        {
          text: "Drop the topic and make your own plan for Saturday.",
          axis: "avoidant",
        },
      ],
    },
    {
      prompt:
        "A close friend tells you they are moving across the country in two months. You:",
      options: [
        {
          text: "Congratulate them and start pulling back so the goodbye hurts less.",
          axis: "avoidant",
        },
        {
          text: "Offer to help, then cancel because the goodbye already feels too big.",
          axis: "fearful",
        },
        {
          text: "Ask how they feel about it and pitch in where you can.",
          axis: "secure",
        },
        {
          text: "Start listing all the ways your weekly routine is about to fall apart.",
          axis: "anxious",
        },
      ],
    },
    {
      prompt:
        "Someone you are seeing makes a joke at your expense in front of friends. You:",
      options: [
        {
          text: "Say something sharp back in the moment, then worry that you are too much.",
          axis: "fearful",
        },
        {
          text: "Laugh with everyone, then replay it all night and wonder what you are doing wrong.",
          axis: "anxious",
        },
        {
          text: "Tell them later that it landed badly and give them a chance to fix it.",
          axis: "secure",
        },
        {
          text: "Let it go in public and quietly lose interest in the relationship.",
          axis: "avoidant",
        },
      ],
    },
    {
      prompt:
        "You have had a rough week and someone close to you asks what is going on. You:",
      options: [
        {
          text: "Say you are fine, because explaining would take too long.",
          axis: "avoidant",
        },
        {
          text: "Tell them the honest version and let them help if they offer.",
          axis: "secure",
        },
        {
          text: "Give a short answer and wait to see if they keep asking.",
          axis: "anxious",
        },
        {
          text: "Start to open up, then change the subject before they get too close.",
          axis: "fearful",
        },
      ],
    },
    {
      prompt:
        "Your phone buzzes with a message from someone you like while you are in the middle of something. You:",
      options: [
        {
          text: "Check it right away so they do not think you are ignoring them.",
          axis: "anxious",
        },
        {
          text: "Let it sit for a few hours, even after you are free.",
          axis: "avoidant",
        },
        {
          text: "Finish what you are doing, then reply when you can give them a real answer.",
          axis: "secure",
        },
        {
          text: "Open it, start a reply, and leave it unread because you are not sure what you want.",
          axis: "fearful",
        },
      ],
    },
    {
      prompt:
        "You and your partner are planning a trip, and they want to book the flights now. You:",
      options: [
        { text: "Set a budget and a date together, then book it.", axis: "secure" },
        {
          text: "Agree to the trip, then look for a graceful way out.",
          axis: "fearful",
        },
        {
          text: "Tell them to pick the flights and you will fit in where it makes sense.",
          axis: "avoidant",
        },
        {
          text: "Book it together, then send three texts to make sure they are still excited.",
          axis: "anxious",
        },
      ],
    },
    {
      prompt: "A friend has gone quiet for a few weeks. You:",
      options: [
        {
          text: "Send a few messages in a row and start inventing reasons they are upset with you.",
          axis: "anxious",
        },
        {
          text: "Send one honest message and leave the door open for them.",
          axis: "secure",
        },
        {
          text: "Text them, delete it, and decide they probably do not need to hear from you.",
          axis: "fearful",
        },
        {
          text: "Assume they are busy and wait for them to reach out first.",
          axis: "avoidant",
        },
      ],
    },
    {
      prompt: "Someone you are seeing says, \"I think we should talk.\" You:",
      options: [
        { text: "Reply late and keep the meeting short.", axis: "avoidant" },
        {
          text: "Pick a time soon and ask what they want to talk about.",
          axis: "secure",
        },
        {
          text: "Spend the time until you meet rehearsing every possible ending.",
          axis: "anxious",
        },
        {
          text: "Ask what is wrong right now, then decide you do not want to hear the answer.",
          axis: "fearful",
        },
      ],
    },
    {
      prompt: "You are meeting your partner's friends for the first time. You:",
      options: [
        {
          text: "Have a good hour, then decide you do not belong and go quiet.",
          axis: "fearful",
        },
        {
          text: "Rehearse a few good stories on the way and track who seems to like you.",
          axis: "anxious",
        },
        {
          text: "Show up, ask people questions, and let your partner enjoy the night.",
          axis: "secure",
        },
        { text: "Find one person to talk to and leave early.", axis: "avoidant" },
      ],
    },
    {
      prompt:
        "A relationship ends, and a week later they text to say they miss you. You:",
      options: [
        {
          text: "Read it, sit with it, and answer only if you actually want to talk.",
          axis: "secure",
        },
        { text: "Delete it and do not mention it to anyone.", axis: "avoidant" },
        {
          text: "Reply in minutes and start replaying what you could have done differently.",
          axis: "anxious",
        },
        { text: "Agree to meet, then cancel the day before.", axis: "fearful" },
      ],
    },
    {
      prompt:
        "You are at a party with someone you are dating, and they drift into another conversation for a while. You:",
      options: [
        {
          text: "Watch them from across the room and wonder if they are avoiding you.",
          axis: "anxious",
        },
        {
          text: "Talk to other people and check in with them when they circle back.",
          axis: "secure",
        },
        {
          text: "Join the conversation, then feel foolish for following them and step away.",
          axis: "fearful",
        },
        {
          text: "Find your coat and text them that you are heading out.",
          axis: "avoidant",
        },
      ],
    },
  ],
  results: [
    {
      axis: "secure",
      label: "Secure",
      name: "The Clear Line",
      hook: "You like people close and you like your own space. You can say both out loud.",
      summary:
        "You like people close without needing them to prove it every hour. When something bothers you, you say it in a normal voice and let the other person respond. You can hear \"I need a night to myself\" as information, not a warning. That steadiness gives other people room to be honest around you. The cost is that you can assume everyone's limits look like yours, or stay patient through a problem that needs a decision. Closeness works best when you ask for what you want directly, not only when the mood is right.",
      traits: ["Steady", "Direct", "Room to breathe"],
      color: "#9CE0C2",
      shareLine:
        "I got Secure, The Clear Line, on the Attachment Style Quiz. My love language match: Quality Time.",
    },
    {
      axis: "anxious",
      label: "Anxious-Preoccupied",
      name: "The Read Receipt",
      hook: "You notice the shift in tone before anyone else does, and you want to know why.",
      summary:
        "You notice small shifts fast: a shorter text, a later call, a face that is a little off. You want to fix it now, and you want to know that the person is still with you. That attention makes you loyal and quick to repair things. It can also turn a busy afternoon into evidence that something is wrong. Asking for reassurance is not the problem; asking so often that the answer never lands is. Pick one clear request, say it once, and let the reply count. The waiting is hard, but you can get better at it.",
      traits: ["Notices shifts", "Reassures fast", "Replays texts"],
      color: "#FFD24A",
      shareLine:
        "I got Anxious-Preoccupied, The Read Receipt, on the Attachment Style Quiz. My love language match: Words of Affirmation.",
    },
    {
      axis: "avoidant",
      label: "Dismissive-Avoidant",
      name: "The Exit Ramp",
      hook: "You feel the door close in your chest when someone needs more than you planned to give.",
      summary:
        "You are good at handling things yourself, and you can go a long time without needing much. When someone moves closer, your first instinct is to take the pressure off by creating distance: a later reply, a colder tone, a sudden interest in work. That independence makes you hard to corner and honest about what you need. The cost is that people read your quiet as a closed door. Your needs still count, and saying the small thing early usually keeps it from growing into the reason you leave. You do not have to earn space by leaving first.",
      traits: ["Handles it alone", "Pulls back", "Says less"],
      color: "#9CC9FF",
      shareLine:
        "I got Dismissive-Avoidant, The Exit Ramp, on the Attachment Style Quiz. My love language match: Acts of Service.",
    },
    {
      axis: "fearful",
      label: "Fearful-Avoidant",
      name: "The Push-Pull",
      hook: "You want the person and the exit at the same time. Your answer often depends on the day.",
      summary:
        "You want the closeness and you do not trust it at the same time. One day you tell them everything, the next you look for the exit. A kind message can feel like a promise you are waiting to have broken. That push and pull puts you in a lot of rooms with mixed signals, including your own. The pattern is not a character flaw, but it is tiring for the people who love you. Start with one honest sentence about what you are afraid of, instead of spinning the wheel and calling it intuition.",
      traits: ["Wants in", "Looks for the exit", "Mixed signals"],
      color: "#FFB7C9",
      shareLine:
        "I got Fearful-Avoidant, The Push-Pull, on the Attachment Style Quiz. My love language match: Receiving Gifts.",
    },
  ],
  faqs: [
    {
      question: "What is the Attachment Style Quiz?",
      answer:
        "It is a short quiz about how you handle closeness, distance, and conflict in close relationships. Fourteen everyday scenes sort your answers into one of four patterns: Secure, Anxious-Preoccupied, Dismissive-Avoidant, or Fearful-Avoidant. It is built for curiosity and conversation, not for clinical assessment.",
      plainAnswer:
        "It is a short quiz about how you handle closeness, distance, and conflict in close relationships. Fourteen everyday scenes sort your answers into one of four patterns: Secure, Anxious-Preoccupied, Dismissive-Avoidant, or Fearful-Avoidant. It is built for curiosity and conversation, not for clinical assessment.",
    },
    {
      question: "How many questions does it have?",
      answer:
        "Fourteen questions, four options each, and no timer. Most people finish in about two minutes. You can go back and change an answer before the end, and your progress is saved in this browser if you need to stop. If you close the tab, pick up where you left off.",
      plainAnswer:
        "Fourteen questions, four options each, and no timer. Most people finish in about two minutes. You can go back and change an answer before the end, and your progress is saved in this browser if you need to stop. If you close the tab, pick up where you left off.",
    },
    {
      question: "What do I get at the end?",
      answer:
        "You get one of four named results: Secure, Anxious-Preoccupied, Dismissive-Avoidant, or Fearful-Avoidant. Each comes with a plain summary, three traits, and its fixed love language match. You can share the result link or download a card. The test does not email the result or store it on a server.",
      plainAnswer:
        "You get one of four named results: Secure, Anxious-Preoccupied, Dismissive-Avoidant, or Fearful-Avoidant. Each comes with a plain summary, three traits, and its fixed love language match. You can share the result link or download a card. The test does not email the result or store it on a server.",
    },
    {
      question: "Is the result accurate?",
      answer:
        "No. This is an entertainment quiz, not a diagnosis and not a measure of your worth. Attachment research is more careful and more complicated than a fourteen-question score. Patterns can shift with time and different relationships. If a result fits, use it as a prompt for a conversation; if it does not, leave it.",
      plainAnswer:
        "No. This is an entertainment quiz, not a diagnosis and not a measure of your worth. Attachment research is more careful and more complicated than a fourteen-question score. Patterns can shift with time and different relationships. If a result fits, use it as a prompt for a conversation; if it does not, leave it.",
    },
    {
      question: "Is it free, and do I need an account?",
      answer:
        "It is free, and you do not need an account, an email, or a payment. Answers stay in your browser, and the Clear local data button removes them whenever you want. There is no newsletter and no account to delete. You can retake the test as many times as you like.",
      plainAnswer:
        "It is free, and you do not need an account, an email, or a payment. Answers stay in your browser, and the Clear local data button removes them whenever you want. There is no newsletter and no account to delete. You can retake the test as many times as you like.",
    },
    {
      question: "Can I share my result?",
      answer:
        "Yes. Share the result link or download a square or tall card for your camera roll. The link opens the same result for whoever you send it to. Your individual answers are not attached to the link. The share card is built in your browser, so nothing is uploaded.",
      plainAnswer:
        "Yes. Share the result link or download a square or tall card for your camera roll. The link opens the same result for whoever you send it to. Your individual answers are not attached to the link. The share card is built in your browser, so nothing is uploaded.",
    },
    {
      question: "How does the love language pairing work?",
      answer:
        "Each style has one fixed love language match: Secure with Quality Time, Anxious-Preoccupied with Words of Affirmation, Dismissive-Avoidant with Acts of Service, and Fearful-Avoidant with Receiving Gifts. The pairing is a prompt, not another score. It says nothing about whether two people should date. <a href=\"/quizzes/love-language-test/\">Take the Love Language Test</a> to see the other side.",
      plainAnswer:
        "Each style has one fixed love language match: Secure with Quality Time, Anxious-Preoccupied with Words of Affirmation, Dismissive-Avoidant with Acts of Service, and Fearful-Avoidant with Receiving Gifts. The pairing is a prompt, not another score. It says nothing about whether two people should date. Take the Love Language Test to see the other side.",
    },
    {
      question: "Is this therapy or a diagnosis?",
      answer:
        "This quiz is not therapy, not a diagnosis, and not a verdict on any relationship. No result is a measure of relationship worth. If a result stirs up something heavy, a licensed therapist is a better resource than a browser tab. If you are in danger, contact local emergency services.",
      plainAnswer:
        "This quiz is not therapy, not a diagnosis, and not a verdict on any relationship. No result is a measure of relationship worth. If a result stirs up something heavy, a licensed therapist is a better resource than a browser tab. If you are in danger, contact local emergency services.",
    },
  ],
  crossTest: {
    label: "Love Language Test",
    href: "/quizzes/love-language-test/",
    cta: "Take the Love Language Test",
  },
  resultKindLabel: "Your attachment style",
  resultRelationLabel: "Your love language",
  ogImage: "/og/attachment-style-quiz.png",
  page: {
    how: {
      eyebrow: "How it works",
      title: "How the test works",
      steps: [
        {
          title: "Answer for your regular self",
          body: "You get fourteen scenes and four ways to handle each one. Pick what you would really do on a normal Tuesday, not the response you think a secure person should give. The first answer that pops into your head is usually the useful one. There is no timer, and the Back button works.",
        },
        {
          title: "Count the pattern, not the labels",
          body: "Every question offers one answer from each of the four patterns: Secure, Anxious-Preoccupied, Dismissive-Avoidant, and Fearful-Avoidant. Your result is the pattern you chose most. If two tie, one extra question settles it. No pattern is scored as the right one.",
        },
        {
          title: "Read the result, then leave room",
          body: "At the end you get a named result, a plain summary, three traits, and the love language that pairs with it. A result describes a habit, not a fixed identity. It is a prompt for reflection, not a diagnosis. If it fits, keep it; if it does not, take the test again or set it aside.",
        },
      ],
      callout: {
        label: "Before you start",
        title: "This is not a diagnosis",
        body: "Attachment labels are useful shorthand, not lab results. This quiz cannot tell you whether a relationship will last, and it is not therapy. If a result makes you want to understand your patterns more deeply, bring it to a conversation, not a courtroom. The useful part is noticing which scenes made you wince with recognition; that is usually a better signal than the label.",
        extra:
          "Curious what makes you feel cared for? The Love Language Test is the closest next step.",
        linkLabel: "Take the Love Language Test",
        linkHref: "/quizzes/love-language-test/",
      },
      note: "The four attachment patterns come from decades of research, but this quiz is an entertainment version written in plain language. It does not diagnose anything, does not replace therapy, and has no opinion on whether you should stay in a relationship. If someone who lives with you says you go quiet when you are overwhelmed, believe them over a browser result.",
    },
    results: {
      eyebrow: "The four results",
      title: "What the four patterns look like",
      intro:
        "All four styles are ordinary ways of handling closeness. Each has an upside and a cost, and none is a ranking. Read your own result first, then read the others; the contrast is usually more useful than the label. The point is not to pick the best one, but to recognize the one that costs you the most.",
    },
    more: {
      eyebrow: "More to try",
      title: "See how you give and receive care",
      intro:
        "The Love Language Test pairs with this one and covers what makes you feel cared for. This quiz is about closeness and conflict; that one is about the care itself. Neither is a compatibility test. They are two angles on the same question: how you let people in.",
    },
    faqTitle: "Attachment style questions, answered",
  },
};
