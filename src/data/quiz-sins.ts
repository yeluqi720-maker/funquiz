import type { Quiz } from "./quiz-types";

export const sinsQuiz: Quiz = {
  slug: "seven-deadly-sins",
  kind: "sin",
  seoTitle: "Seven Deadly Sins Test & Quiz: Which of the 7 Are You?",
  seoDescription:
    "Take the Seven Deadly Sins test or quiz: 14 quick questions reveal which sin fits you. Get a shareable result and the balancing virtue. Free, no sign-up.",
  h1: "Seven Deadly Sins Test",
  heroEyebrow: "14 questions · about 2 minutes",
  heroSubtitle:
    "Pride or sloth? Pick the answer that sounds most like you and find out which of the seven sins fits. You'll also meet the virtue that balances it.",
  heroPrimaryCta: "Start the test",
  heroSecondaryText: "Seven Heavenly Virtues Test",
  heroSecondaryHref: "/quizzes/7-heavenly-virtues-test/",
  trustLine: "Free. No sign-up. No email.",
  quizHeading: "Which of the seven deadly sins are you?",
  quizIntro:
    "Pick the answer that sounds most like you. Fourteen questions, no timer, no wrong answers.",
  axes: [
    {
      id: "pride",
      label: "Pride",
      pair: "humility",
      pairLabel: "Humility",
      blurb: "The need to be right, seen, or both.",
      color: "#B9A4FF",
    },
    {
      id: "greed",
      label: "Greed",
      pair: "charity",
      pairLabel: "Charity",
      blurb: "The urge to keep every option open, including the ones you don't need.",
      color: "#FFD24A",
    },
    {
      id: "lust",
      label: "Lust",
      pair: "chastity",
      pairLabel: "Chastity",
      blurb: "The appetite for the spark.",
      color: "#FFB7C9",
    },
    {
      id: "envy",
      label: "Envy",
      pair: "kindness",
      pairLabel: "Kindness",
      blurb: "The habit of watching what someone else has.",
      color: "#9CE0C2",
    },
    {
      id: "gluttony",
      label: "Gluttony",
      pair: "temperance",
      pairLabel: "Temperance",
      blurb: "The love of a little more.",
      color: "#FFB067",
    },
    {
      id: "wrath",
      label: "Wrath",
      pair: "patience",
      pairLabel: "Patience",
      blurb: "The fast response to unfairness.",
      color: "#FF6B6B",
    },
    {
      id: "sloth",
      label: "Sloth",
      pair: "diligence",
      pairLabel: "Diligence",
      blurb: "The talent for putting it off, beautifully.",
      color: "#9CC9FF",
    },
  ],
  questions: [
    {
      prompt: "You spot someone wearing the outfit you almost bought. You:",
      options: [
        { text: "Mine would have looked better.", axis: "pride" },
        { text: "I want both versions.", axis: "greed" },
        { text: "That one. Right now.", axis: "lust" },
        { text: "Of course it looks better on them.", axis: "envy" },
      ],
    },
    {
      prompt: "There's one slice of the good cake left. What do you do?",
      options: [
        { text: "Take it now and save it for later.", axis: "greed" },
        { text: "Eat it while it's still warm.", axis: "lust" },
        { text: "Watch who else goes for it first.", axis: "envy" },
        { text: "Cut it in half and take the bigger half.", axis: "gluttony" },
      ],
    },
    {
      prompt: "The group chat is planning a night out without you. You:",
      options: [
        { text: "Send 'I'm in' before you finish reading.", axis: "lust" },
        { text: "Mute them and decide you didn't want to go.", axis: "envy" },
        { text: "Ask where they're eating and if there's room.", axis: "gluttony" },
        { text: "Ask why no one bothered to check with you.", axis: "wrath" },
      ],
    },
    {
      prompt: "A friend's weekend plans look better than yours. You:",
      options: [
        { text: "Check every photo they post.", axis: "envy" },
        { text: "Ask where they're going and if you can join.", axis: "gluttony" },
        { text: "Ask why they didn't invite you.", axis: "wrath" },
        { text: "Decide you'd rather stay home anyway.", axis: "sloth" },
      ],
    },
    {
      prompt: "You open your phone and see a message from someone who annoyed you last week. You:",
      options: [
        { text: "Reach for a snack before you reply.", axis: "gluttony" },
        { text: "Reply before you've fully read it.", axis: "wrath" },
        { text: "Leave it unread and scroll something else.", axis: "sloth" },
        { text: "Reread your old message to confirm you were right.", axis: "pride" },
      ],
    },
    {
      prompt: "A friend cancels plans at the last minute. You:",
      options: [
        { text: "Send the message you'll regret if you wait.", axis: "wrath" },
        { text: "Take the free evening as a sign to do nothing.", axis: "sloth" },
        { text: "Post the better plans you obviously already had.", axis: "pride" },
        { text: "Ask them to cover the deposit before you let it go.", axis: "greed" },
      ],
    },
    {
      prompt: "An opportunity to leave your comfort zone shows up. You:",
      options: [
        { text: "Tell yourself you'll start on Monday.", axis: "sloth" },
        { text: "Assume they'll still want you after your glow-up.", axis: "pride" },
        { text: "Say yes now so you keep every option open.", axis: "greed" },
        { text: "Say yes because the idea of it is irresistible.", axis: "lust" },
      ],
    },
    {
      prompt: "You're at a buffet with people you want to impress. You:",
      options: [
        { text: "Build a plate that looks like a magazine cover.", axis: "pride" },
        { text: "Try everything, even if you have to go back twice.", axis: "greed" },
        { text: "Go straight for the thing you've been craving.", axis: "lust" },
        { text: "Take the serving spoon and keep it on your side.", axis: "gluttony" },
      ],
    },
    {
      prompt: "Your best friend gets the thing you've been wanting. Your group chat reaction is:",
      options: [
        { text: "Ask where they got it and if there's another one.", axis: "greed" },
        { text: "Say you're buying it tonight before you can think.", axis: "lust" },
        { text: "Read their message twice and type 'wow' slowly.", axis: "envy" },
        { text: "Ask why they never mentioned they were looking.", axis: "wrath" },
      ],
    },
    {
      prompt: "There's a party you should leave and a movie you want to start. You:",
      options: [
        { text: "Stay for one more song because the room is good.", axis: "lust" },
        { text: "Stay to see who leaves with whom.", axis: "envy" },
        { text: "Make another plate before you decide.", axis: "gluttony" },
        { text: "Sit in the corner and hope someone offers a ride.", axis: "sloth" },
      ],
    },
    {
      prompt: "A friend posts a photo of their new apartment. Your first response is:",
      options: [
        { text: "Check the view and the rent in your head.", axis: "envy" },
        { text: "Ask if they're hosting and what's on the menu.", axis: "gluttony" },
        { text: "Notice the one thing they conveniently didn't mention.", axis: "wrath" },
        { text: "Reply with the photo of your own place you've been saving.", axis: "pride" },
      ],
    },
    {
      prompt: "You have one free evening and a list of things to do. You:",
      options: [
        { text: "Cook something complicated and eat it over the pan.", axis: "gluttony" },
        { text: "Answer the message that's been bugging you, all caps.", axis: "wrath" },
        { text: "Let the list stay on the fridge and watch something.", axis: "sloth" },
        { text: "Start three of them and save the rest for later.", axis: "greed" },
      ],
    },
    {
      prompt: "A stranger says something rude about your outfit. You:",
      options: [
        { text: "Turn around before you decide to be the bigger person.", axis: "wrath" },
        { text: "Decide it's not worth the energy and keep walking.", axis: "sloth" },
        { text: "Tell them they clearly don't get it and keep moving.", axis: "pride" },
        { text: "Decide the outfit is working and enjoy the attention.", axis: "lust" },
      ],
    },
    {
      prompt: "A week from now, a project is due. You:",
      options: [
        { text: "Take a nap about it.", axis: "sloth" },
        { text: "Pull it off at the last minute and look good.", axis: "pride" },
        { text: "Ask for an extension and use the time for something else.", axis: "greed" },
        { text: "Check how much of it your friend has already done.", axis: "envy" },
      ],
    },
  ],
  results: [
    {
      axis: "pride",
      label: "Pride",
      name: "The Headliner",
      hook: "You don't just want the room to notice. You want it to remember.",
      summary:
        "You have a strong sense of how things should look, and you are usually right about the details. You rewrite the email, pick the restaurant, and notice the one uneven frame in the group photo. That confidence makes you useful in a crisis. The cost is that you can make every decision about your taste, and the people around you start to feel like an audience. Let someone else pick the playlist once. You will survive it, and you may like what you hear.",
      traits: ["Sets the tone", "Has notes", "Knows the room"],
      color: "#B9A4FF",
      shareLine: "I got Pride, The Headliner, on the Seven Deadly Sins Test. I have notes.",
    },
    {
      axis: "greed",
      label: "Greed",
      name: "The Collector",
      hook: "You like options, especially the ones you can keep.",
      summary:
        "You do not just want one good thing. You want the backup, the second color, and the link saved for later. You are good at spotting value, and you rarely get caught without a plan B. The trouble is that keeping every door open can make it hard to walk through any of them. If you are holding three versions of the same maybe, choose one this week. The rest will still be there, and you will finally find out what you actually wanted.",
      traits: ["Saves everything", "Sees the angle", "Keeps options"],
      color: "#FFD24A",
      shareLine: "I got Greed, The Collector, on the Seven Deadly Sins Test. I want all the versions.",
    },
    {
      axis: "lust",
      label: "Lust",
      name: "The Spark",
      hook: "You follow the thing that makes the room feel like it just turned on.",
      summary:
        "You are drawn to the moment when something goes from fine to electric. A new idea, a new person, a new place, a new version of yourself. You bring energy to whatever you are paying attention to. The cost is that the next bright thing can make the current one feel old too fast. See what happens if you stay curious about the same thing for one more week. The spark you are chasing may be in the middle of it.",
      traits: ["Chases the spark", "Lights up fast", "Wants the charge"],
      color: "#FFB7C9",
      shareLine: "I got Lust, The Spark, on the Seven Deadly Sins Test. I want the charge.",
    },
    {
      axis: "envy",
      label: "Envy",
      name: "The Side-Eye",
      hook: "You notice what everyone else has, even when you weren't looking for it.",
      summary:
        "You read the room fast. You see who got the promotion, the invite, the better outfit, the better apartment. That radar is useful; it tells you what you want. The cost is that comparison can turn a perfectly good night into a list of things you are missing. When you catch yourself doing it, ask one question: do I actually want that, or do I just want to be the person who has it? Then take one small step toward the thing that is really yours.",
      traits: ["Reads the room", "Sees the details", "Wants the comparison"],
      color: "#9CE0C2",
      shareLine: "I got Envy, The Side-Eye, on the Seven Deadly Sins Test. I have questions.",
    },
    {
      axis: "gluttony",
      label: "Gluttony",
      name: "The Extra",
      hook: "You love a little more, and then a little more than that.",
      summary:
        "You have a generous appetite for the good stuff: the second plate, the extra episode, the new hobby, the long dinner. You make a room feel full. The cost is that 'more' can become the only setting you know, and the thing you loved starts to taste like a habit. You do not need to have less of everything. Pick one thing and have it slowly this week. You may find that the first serving was already enough to make you happy.",
      traits: ["Wants more", "Hosts well", "Keeps the plate full"],
      color: "#FFB067",
      shareLine: "I got Gluttony, The Extra, on the Seven Deadly Sins Test. I want the second plate.",
    },
    {
      axis: "wrath",
      label: "Wrath",
      name: "The Matchstick",
      hook: "You don't simmer. You light up.",
      summary:
        "You don't simmer. You light up. Someone cuts the line, takes credit for your idea, or says 'calm down,' and you're already answering. The heat usually points at something unfair, which is why people trust you when it matters. The trouble is that the fast version of you gets heard louder than the fair version, and people remember the spark longer than the reason. You don't need to feel less. You need a second between the spark and the sentence.",
      traits: ["Fast fuse", "Fairness radar", "No filter"],
      color: "#FF6B6B",
      shareLine: "I got Wrath, The Matchstick, on the Seven Deadly Sins Test. I have questions.",
    },
    {
      axis: "sloth",
      label: "Sloth",
      name: "The Soft Life",
      hook: "You have a real talent for not doing the thing, beautifully.",
      summary:
        "You know how to make a delay look like a lifestyle. You need the right chair, the right playlist, the right moment, and then tomorrow is somehow the only day that works. You are not lazy; you are good at creating comfort, and your comfort can be very persuasive. The cost is that the life you are postponing keeps getting smaller. Choose one small task and do the ugly first version. You can go back to the soft life after; it will still be there.",
      traits: ["Postpones with style", "Needs the right mood", "Comfort first"],
      color: "#9CC9FF",
      shareLine: "I got Sloth, The Soft Life, on the Seven Deadly Sins Test. I'll reply tomorrow.",
    },
  ],
  faqs: [
    {
      question: "Seven deadly sins quiz: what is it?",
      answer:
        "Take the seven deadly sins quiz below — 14 questions, about two minutes, no sign-up. It is a personality quiz that matches your answers to one of the seven deadly sins: Pride, Greed, Lust, Envy, Gluttony, Wrath, or Sloth. It is written for fun, not as a religious test or a diagnosis.",
      plainAnswer:
        "Take the seven deadly sins quiz below — 14 questions, about two minutes, no sign-up. It is a personality quiz that matches your answers to one of the seven deadly sins: Pride, Greed, Lust, Envy, Gluttony, Wrath, or Sloth. It is written for fun, not as a religious test or a diagnosis.",
    },
    {
      question: "How many questions are in the seven deadly sins quiz?",
      answer:
        "There are 14 questions, each with four options, and no timer. You can go back and change an answer before you finish. The whole thing takes about two minutes.",
      plainAnswer:
        "There are 14 questions, each with four options, and no timer. You can go back and change an answer before you finish. The whole thing takes about two minutes.",
    },
    {
      question: "What do I get at the end?",
      answer:
        "You get a named result, a short description, three traits, and the fixed virtue that balances it. You can share a link to the result or download a square or tall card.",
      plainAnswer:
        "You get a named result, a short description, three traits, and the fixed virtue that balances it. You can share a link to the result or download a square or tall card.",
    },
    {
      question: "Is this test religious?",
      answer:
        "No. It uses the familiar seven sins as a playful frame and does not make religious claims, assign moral worth, or tell you what to believe. Think of it as a fashion-zine quiz, not a sermon.",
      plainAnswer:
        "No. It uses the familiar seven sins as a playful frame and does not make religious claims, assign moral worth, or tell you what to believe. Think of it as a fashion-zine quiz, not a sermon.",
    },
    {
      question: "Is the result actually accurate?",
      answer:
        "No result can tell you who you are. The test is entertainment, not a psychological diagnosis or a religious judgment. If the result sounds like you, enjoy it; if it does not, take it again or take the other test.",
      plainAnswer:
        "No result can tell you who you are. The test is entertainment, not a psychological diagnosis or a religious judgment. If the result sounds like you, enjoy it; if it does not, take it again or take the other test.",
    },
    {
      question: "Do I need to sign up or give my email?",
      answer:
        "No. The test is free, needs no account, and does not ask for an email. Your answers stay in your browser, and you can clear them at any time.",
      plainAnswer:
        "No. The test is free, needs no account, and does not ask for an email. Your answers stay in your browser, and you can clear them at any time.",
    },
    {
      question: "Can I share my result?",
      answer:
        "Yes. The result page has a share link, a caption, and downloadable cards in square and tall formats. You can also send the link to a friend and let them take the test themselves.",
      plainAnswer:
        "Yes. The result page has a share link, a caption, and downloadable cards in square and tall formats. You can also send the link to a friend and let them take the test themselves.",
    },
    {
      question: "What is the balancing virtue?",
      answer:
        "Each sin has a fixed virtue partner: Pride with Humility, Greed with Charity, Lust with Chastity, Envy with Kindness, Gluttony with Temperance, Wrath with Patience, and Sloth with Diligence. The pairing is not scored; you can <a href=\"/quizzes/7-heavenly-virtues-test/\">take the Seven Heavenly Virtues Test</a> to see the other side.",
      plainAnswer:
        "Each sin has a fixed virtue partner: Pride with Humility, Greed with Charity, Lust with Chastity, Envy with Kindness, Gluttony with Temperance, Wrath with Patience, and Sloth with Diligence. The pairing is not scored; you can take the Seven Heavenly Virtues Test to see the other side.",
    },
  ],
  crossTest: {
    label: "Seven Heavenly Virtues Test",
    href: "/quizzes/7-heavenly-virtues-test/",
    cta: "Take the Seven Heavenly Virtues Test",
  },
  resultKindLabel: "Your sin",
  resultRelationLabel: "The virtue that balances it",
  ogImage: "/og/seven-deadly-sins-test.png",
};
