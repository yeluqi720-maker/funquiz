import type { Quiz } from "./quiz-types";

export const virtuesQuiz: Quiz = {
  slug: "7-heavenly-virtues",
  kind: "virtue",
  seoTitle: "Seven Heavenly Virtues Test: Which Virtue Are You?",
  seoDescription:
    "Take the Seven Heavenly Virtues test and find out which virtue leads your life. 14 quick questions, a shareable result, and the shadow sin that tests it.",
  h1: "Seven Heavenly Virtues Test",
  heroH1: "Seven Heavenly Virtues Test: Which Virtue Are You?",
  heroEyebrow: "14 questions · about 2 minutes",
  heroIntro:
    "Looking for a sins and virtues test? This is it — the Seven Heavenly Virtues Test is the other side of the Seven Deadly Sins test: 14 questions, seven virtues, and the sin that tests each one.",
  heroSubtitle:
    "Kindness, patience, humility, or one of the other four. Answer 14 questions to see which virtue shows up most in your life, and which sin pushes against it.",
  heroPrimaryCta: "Start the test",
  heroSecondaryText: "Take the Seven Deadly Sins Test",
  heroSecondaryHref: "/",
  trustLine: "Free. No sign-up. No email.",
  quizHeading: "Which virtue is most like you?",
  quizIntro:
    "Pick the answer that sounds most like you. Fourteen questions, no timer, no wrong answers.",
  axes: [
    {
      id: "humility",
      label: "Humility",
      pair: "pride",
      pairLabel: "Pride",
      blurb: "The confidence that doesn't need a microphone.",
      color: "#B9A4FF",
    },
    {
      id: "charity",
      label: "Charity",
      pair: "greed",
      pairLabel: "Greed",
      blurb: "The instinct to share the load.",
      color: "#FFD24A",
    },
    {
      id: "chastity",
      label: "Chastity",
      pair: "lust",
      pairLabel: "Lust",
      blurb: "The choice to go all in on one thing.",
      color: "#FFB7C9",
    },
    {
      id: "kindness",
      label: "Kindness",
      pair: "envy",
      pairLabel: "Envy",
      blurb: "The habit of making room.",
      color: "#9CE0C2",
    },
    {
      id: "temperance",
      label: "Temperance",
      pair: "gluttony",
      pairLabel: "Gluttony",
      blurb: "The skill of enough.",
      color: "#FFB067",
    },
    {
      id: "patience",
      label: "Patience",
      pair: "wrath",
      pairLabel: "Wrath",
      blurb: "The ability to let the answer take its time.",
      color: "#FF6B6B",
    },
    {
      id: "diligence",
      label: "Diligence",
      pair: "sloth",
      pairLabel: "Sloth",
      blurb: "The joy of finishing the thing.",
      color: "#9CC9FF",
    },
  ],
  questions: [
    {
      prompt: "Your friend is late and you're already at the restaurant. You:",
      options: [
        { text: "Admit you'd probably be late too and settle in.", axis: "humility" },
        { text: "Save their seat and order something for them.", axis: "charity" },
        { text: "Give them your full attention when they arrive.", axis: "chastity" },
        { text: "Text them the menu and tell them to take their time.", axis: "kindness" },
      ],
    },
    {
      prompt: "A coworker is drowning in work before a deadline. You:",
      options: [
        { text: "Take one of their tasks without waiting to be asked.", axis: "charity" },
        { text: "Close your tabs and help them finish one thing.", axis: "chastity" },
        { text: "Bring them coffee and tell them to breathe.", axis: "kindness" },
        { text: "Help for thirty minutes, then get back to your own work.", axis: "temperance" },
      ],
    },
    {
      prompt: "A friend keeps talking about a problem you've already helped them solve. You:",
      options: [
        { text: "Stay with the one conversation instead of checking your phone.", axis: "chastity" },
        { text: "Ask if they want advice or just a listener.", axis: "kindness" },
        { text: "Give them ten focused minutes, then take a break.", axis: "temperance" },
        { text: "Let them get to the end without finishing their sentence.", axis: "patience" },
      ],
    },
    {
      prompt: "A project is almost finished, and a friend asks for help with theirs. You:",
      options: [
        { text: "Help them first; yours can wait a little.", axis: "kindness" },
        { text: "Tell them exactly how much time you can give.", axis: "temperance" },
        { text: "Coach them through it instead of taking over.", axis: "patience" },
        { text: "Finish your own piece first, then help without resentment.", axis: "diligence" },
      ],
    },
    {
      prompt: "You've been working on something for weeks and someone suggests a shortcut. You:",
      options: [
        { text: "Hear them out, then choose the amount of work that fits.", axis: "temperance" },
        { text: "Keep your process and let the result take its time.", axis: "patience" },
        { text: "Finish the hard part first and check the shortcut later.", axis: "diligence" },
        { text: "Ask what they'd do differently; maybe they're right.", axis: "humility" },
      ],
    },
    {
      prompt: "A teammate takes credit for a group idea. You:",
      options: [
        { text: "Let the meeting finish before you bring it up.", axis: "patience" },
        { text: "Add the missing detail that proves the work was yours.", axis: "diligence" },
        { text: "Realize the idea was shared anyway and let it go.", axis: "humility" },
        { text: "Praise their presentation, then add to the story privately.", axis: "charity" },
      ],
    },
    {
      prompt: "You have a free afternoon and a list of things you've been avoiding. You:",
      options: [
        { text: "Do the least fun thing first and finish it.", axis: "diligence" },
        { text: "Ask a friend to look at it with you.", axis: "humility" },
        { text: "Use the afternoon to help someone else with their list.", axis: "charity" },
        { text: "Pick one thing and give it your whole attention.", axis: "chastity" },
      ],
    },
    {
      prompt: "A new person joins your group chat and says nothing. You:",
      options: [
        { text: "Ask them a simple question without making it about you.", axis: "humility" },
        { text: "Share something useful without being asked.", axis: "charity" },
        { text: "Give them your full attention when they do speak.", axis: "chastity" },
        { text: "Send one warm message, then let them take their time.", axis: "temperance" },
      ],
    },
    {
      prompt: "Someone on your commute spills a coffee and drops a bag. You:",
      options: [
        { text: "Offer a napkin or a hand before you think about it.", axis: "charity" },
        { text: "Stop what you're doing and help them pick everything up.", axis: "chastity" },
        { text: "Ask if they're okay and wait for the answer.", axis: "kindness" },
        { text: "Give them space and help only when they seem ready.", axis: "patience" },
      ],
    },
    {
      prompt: "You're working on a big goal and a friend invites you out. You:",
      options: [
        { text: "Say no to the night out and stay with your goal.", axis: "chastity" },
        { text: "Suggest a shorter hangout that works for both of you.", axis: "kindness" },
        { text: "Go for one drink and leave when you said you would.", axis: "temperance" },
        { text: "Finish your session first and meet them after.", axis: "diligence" },
      ],
    },
    {
      prompt: "A friend gives you feedback you didn't ask for. You:",
      options: [
        { text: "Thank them for caring enough to say it.", axis: "kindness" },
        { text: "Take the useful part and leave the rest.", axis: "temperance" },
        { text: "Wait until you're alone to decide how you feel.", axis: "patience" },
        { text: "Ask where they might be right before defending yourself.", axis: "humility" },
      ],
    },
    {
      prompt: "You have a day off, a long to-do list, and a friend who needs a ride. You:",
      options: [
        { text: "Do a little of each and leave room to rest.", axis: "temperance" },
        { text: "Accept that not everything will get done today.", axis: "patience" },
        { text: "Finish the most important task, then help your friend.", axis: "diligence" },
        { text: "Give your friend the ride and move the list to tomorrow.", axis: "charity" },
      ],
    },
    {
      prompt: "You're learning something hard and progress is slow. You:",
      options: [
        { text: "Let yourself be a beginner for as long as it takes.", axis: "patience" },
        { text: "Set a small daily practice and keep showing up.", axis: "diligence" },
        { text: "Ask for help instead of pretending you get it.", axis: "humility" },
        { text: "Give this one thing your full attention.", axis: "chastity" },
      ],
    },
    {
      prompt: "A friend does something thoughtful for you, and you're not sure how to respond. You:",
      options: [
        { text: "Show up for them the same way when it's your turn.", axis: "diligence" },
        { text: "Accept the help without making it weird.", axis: "humility" },
        { text: "Pass the kind gesture on to someone else.", axis: "charity" },
        { text: "Tell them specifically what it meant to you.", axis: "kindness" },
      ],
    },
  ],
  results: [
    {
      axis: "humility",
      label: "Humility",
      name: "The Quiet Flex",
      hook: "You don't need the microphone to be sure of yourself.",
      summary:
        "You are confident in a way that leaves room for other people. You can be right without making the room smaller, and you can be wrong without turning it into a whole thing. That makes people trust you with the messy parts. The cost is that you can disappear into the background when you should be heard, or decide you do not need help before anyone offers. Say the thing you know, and let someone help you with the rest. You do not have to shrink to stay kind.",
      traits: ["Makes room", "Doesn't need the mic", "Steady"],
      color: "#B9A4FF",
      shareLine:
        "I got Humility, The Quiet Flex, on the Seven Heavenly Virtues Test. The sin that tests me? Pride.",
    },
    {
      axis: "charity",
      label: "Charity",
      name: "The Open Hand",
      hook: "You share the load before anyone asks.",
      summary:
        "You are the one who saves a seat, splits the bill, sends the link, and notices the person standing outside the group. You give practical help, not just good intentions. The cost is that your open hand can get tired, and people can start to assume it is always open. Set a limit you can actually keep, then give from that place. Generosity is not a performance; it works better when it has a shape. You can help without making yourself the bank.",
      traits: ["Shares first", "Shows up", "Practical"],
      color: "#FFD24A",
      shareLine:
        "I got Charity, The Open Hand, on the Seven Heavenly Virtues Test. The sin that tests me? Greed.",
    },
    {
      axis: "chastity",
      label: "Chastity",
      name: "The All-In",
      hook: "You choose one thing and give it your whole attention.",
      summary:
        "You are not interested in half a commitment. When you care about a person, a project, or a place, you clear space for it and give it your real attention. That focus can make you the person everyone trusts with the thing that matters. The cost is that you can cut off other good things too quickly, or treat every distraction as a threat. You can stay devoted without disappearing. Let your focus be chosen on purpose, not just by whoever asks first.",
      traits: ["All-in", "Closes tabs", "Loyal"],
      color: "#FFB7C9",
      shareLine:
        "I got Chastity, The All-In, on the Seven Heavenly Virtues Test. The sin that tests me? Lust.",
    },
    {
      axis: "kindness",
      label: "Kindness",
      name: "The Soft Landing",
      hook: "You notice what people need before they say it.",
      summary:
        "You notice what people need before they say it. That might look like saving them a seat, remembering the thing they were worried about, or giving them a way out of a bad story. You don't make a show of it, which is why people trust you. The catch is that being the soft place can make you forget to ask for one. One honest 'I need a minute' doesn't undo the kindness. It keeps you around long enough to keep giving it.",
      traits: ["Notices everything", "Makes room", "Low key"],
      color: "#9CE0C2",
      shareLine:
        "I got Kindness, The Soft Landing, on the Seven Heavenly Virtues Test. The sin that tests me? Envy.",
    },
    {
      axis: "temperance",
      label: "Temperance",
      name: "The Steady Hand",
      hook: "You know how to stop at the right moment.",
      summary:
        "You can enjoy the good thing without letting it take over the whole night. You know when the extra drink, the extra hour, the extra project is actually the beginning of a problem. That steady hand makes you easy to trust. The cost is that it can look like you never want anything, and people may stop inviting you to be spontaneous. Fullness is not the same as restriction. Let yourself have the second scoop sometimes, and notice that you can still stop when you choose.",
      traits: ["Knows when to stop", "Even keel", "Keeps the limit"],
      color: "#FFB067",
      shareLine:
        "I got Temperance, The Steady Hand, on the Seven Heavenly Virtues Test. The sin that tests me? Gluttony.",
    },
    {
      axis: "patience",
      label: "Patience",
      name: "The Slow Burn",
      hook: "You can let the answer take its time.",
      summary:
        "You do not need every question answered in the next ten seconds. You can wait for the text back, the reply, the result, the one who needs a little more time. That steadiness is a gift to the people around you. The cost is that your patience can turn into waiting for something that is not coming, or calling it patience when it is really fear. You can be slow and still make a decision. Choose a time, then trust yourself to move.",
      traits: ["Lets it land", "Gives space", "Steady wait"],
      color: "#FF6B6B",
      shareLine:
        "I got Patience, The Slow Burn, on the Seven Heavenly Virtues Test. The sin that tests me? Wrath.",
    },
    {
      axis: "diligence",
      label: "Diligence",
      name: "The Maker",
      hook: "You know the joy of finishing the thing.",
      summary:
        "You like getting to the end of the list. You are the one who does the boring part, checks the details, and sends the file before it becomes a problem. That makes you the person whose work other people rely on. The cost is that you can keep working long after the value is gone, or mistake your output for your whole worth. Finish what matters, then put it down. The thing you made will be better if you are not still holding it.",
      traits: ["Finishes", "Checks details", "Ships it"],
      color: "#9CC9FF",
      shareLine:
        "I got Diligence, The Maker, on the Seven Heavenly Virtues Test. The sin that tests me? Sloth.",
    },
  ],
  faqs: [
    {
      question: "What is the Seven Heavenly Virtues Test?",
      answer:
        "The Seven Heavenly Virtues Test is a free, 14-question FunQuiz that matches your answers to one of seven virtues: Humility, Charity, Chastity, Kindness, Temperance, Patience, or Diligence. Each result also names the fixed sin that tests it. It is a playful lens for everyday habits, not a religious test or a diagnosis.",
      plainAnswer:
        "The Seven Heavenly Virtues Test is a free, 14-question FunQuiz that matches your answers to one of seven virtues: Humility, Charity, Chastity, Kindness, Temperance, Patience, or Diligence. Each result also names the fixed sin that tests it. It is a playful lens for everyday habits, not a religious test or a diagnosis.",
    },
    {
      question: "What are the Seven Heavenly Virtues?",
      answer:
        "They are Humility, Charity, Chastity, Kindness, Temperance, Patience, and Diligence. This test treats them as seven habits or instincts, not as a checklist for being good. The questions are everyday scenes, so you do not need to know the tradition behind the names.",
      plainAnswer:
        "They are Humility, Charity, Chastity, Kindness, Temperance, Patience, and Diligence. This test treats them as seven habits or instincts, not as a checklist for being good. The questions are everyday scenes, so you do not need to know the tradition behind the names.",
    },
    {
      question: "How is this different from the Seven Deadly Sins test?",
      answer:
        "It has its own 14 questions, its own scoring, and its own seven results. The two tests do not share a question bank, and one is not a reverse score of the other. Each result does have a fixed partner on the other side.",
      plainAnswer:
        "It has its own 14 questions, its own scoring, and its own seven results. The two tests do not share a question bank, and one is not a reverse score of the other. Each result does have a fixed partner on the other side.",
    },
    {
      question: "How many questions does the test have?",
      answer:
        "There are 14 questions with four options each, no timer, and a Back button. You can change an answer before you finish, and the test takes about two minutes. Your progress is saved in this browser, so you can come back later.",
      plainAnswer:
        "There are 14 questions with four options each, no timer, and a Back button. You can change an answer before you finish, and the test takes about two minutes. Your progress is saved in this browser, so you can come back later.",
    },
    {
      question: "What do I get at the end?",
      answer:
        "You get a named virtue result, a short description, three traits, and the fixed sin that tests it. You can share the result link or download a square or tall card. The result is a starting point for a conversation, not a final verdict.",
      plainAnswer:
        "You get a named virtue result, a short description, three traits, and the fixed sin that tests it. You can share the result link or download a square or tall card. The result is a starting point for a conversation, not a final verdict.",
    },
    {
      question: "Is this test religious?",
      answer:
        "No. The virtues are used as a playful lens for everyday habits, not as a religious test or a judgment of your character. The result is entertainment, and you can ignore it if it does not fit.",
      plainAnswer:
        "No. The virtues are used as a playful lens for everyday habits, not as a religious test or a judgment of your character. The result is entertainment, and you can ignore it if it does not fit.",
    },
    {
      question: "Is the result actually accurate?",
      answer:
        "It is not a diagnosis, a religious ruling, or a prediction. The result is meant to be a conversation starter. If it sounds like you, take it as a playful mirror; if not, retake the test or try the other side.",
      plainAnswer:
        "It is not a diagnosis, a religious ruling, or a prediction. The result is meant to be a conversation starter. If it sounds like you, take it as a playful mirror; if not, retake the test or try the other side.",
    },
    {
      question: "Do I need to sign up or give my email?",
      answer:
        "No. The test is free, requires no account, and does not ask for an email. Your answers stay in your browser, and you can clear them at any time. There is no newsletter and no account to delete.",
      plainAnswer:
        "No. The test is free, requires no account, and does not ask for an email. Your answers stay in your browser, and you can clear them at any time. There is no newsletter and no account to delete.",
    },
    {
      question: "What is the sin that tests a virtue?",
      answer:
        "Each virtue has a fixed sin partner: Humility with Pride, Charity with Greed, Chastity with Lust, Kindness with Envy, Temperance with Gluttony, Patience with Wrath, and Diligence with Sloth. The pairing is not scored; you can <a href=\"/\">take the Seven Deadly Sins test</a> to see the other side.",
      plainAnswer:
        "Each virtue has a fixed sin partner: Humility with Pride, Charity with Greed, Chastity with Lust, Kindness with Envy, Temperance with Gluttony, Patience with Wrath, and Diligence with Sloth. The pairing is not scored; you can take the Seven Deadly Sins test to see the other side.",
    },
  ],
  crossTest: {
    label: "Seven Deadly Sins Test",
    href: "/",
    cta: "Take the Seven Deadly Sins Test",
  },
  resultKindLabel: "Your virtue",
  resultRelationLabel: "The sin that tests it",
  ogImage: "/og/7-heavenly-virtues-test.png",
  page: {
    how: {
      eyebrow: "How it works",
      title: "How the test works",
      steps: [
        {
          title: "Pick the answer that sounds most like you.",
          body: "There are no trick questions, only the ones you'd actually pick.",
        },
        {
          title: "The test adds up how often each virtue turns up in your answers.",
          body: "No percentages, no rankings, just the one that showed up most.",
        },
        {
          title: "You get one virtue, the sin that tests it, and a card to send.",
          body: "It is yours to keep, share, or send to someone who needs to see it.",
        },
      ],
      callout: {
        label: "The pairing",
        title: "The other side is not a score.",
        body: "Each virtue has one fixed sin partner, like Patience with Wrath or Kindness with Envy. The sin is not calculated from your answers. It is a second lens, and you can meet it in the other test.",
        extra:
          "The questions are everyday scenes, not a moral exam. Nothing here decides whether you are good; it names the habit your answers keep returning to and gives you one small way to work with it. The result is a prompt for a conversation, not a verdict.",
        linkLabel: "Take the Seven Deadly Sins Test",
        linkHref: "/",
      },
      note: "The Seven Heavenly Virtues Test is not a scorecard for being good. It uses the virtues as a playful frame for everyday habits, then pairs each result with a fixed sin for contrast. There are no percentages, no rankings, and no right answers. Take it again, change an answer, or clear your local data whenever you like. The goal is a good two minutes, not a final judgment. If the result does not fit, treat it as a prompt to look again: retake the test, or try the other side and see what changes.",
    },
    results: {
      eyebrow: "The seven",
      title: "The seven heavenly virtues, briefly",
      intro:
        "Seven results, seven fixed pairs. These cards explain the list; they do not hand you a result. Each one names the habit and shows its partner on the other side. The cards are a map of the list, not a hidden result page; your result comes from the questions.",
    },
    more: {
      eyebrow: "More tests",
      title: "More tests",
      intro:
        "The other side of the list is one click away, and there are more ways to get a result. Each test has its own question bank, so pick another and see what changes.",
    },
    faqTitle: "Seven Heavenly Virtues Test FAQ",
  },
};
