import type { Quiz } from "./quiz-types";

export const greenFlagQuiz: Quiz = {
  slug: "green-flag",
  kind: "green-flag",
  seoTitle: "Green Flag Quiz: Which Healthy Trait Do You Bring?",
  seoDescription:
    "Take the Green Flag Quiz to see which of seven healthy relationship habits you bring. 14 questions, a free result, and the attachment style that meets it.",
  h1: "Green Flag Quiz",
  heroEyebrow: "14 questions · about 2 minutes",
  heroSubtitle:
    "Seven green flags, one honest result. Answer 14 questions about ordinary moments and find out whether you are the calm, the hype, the plan, or the plain truth.",
  heroPrimaryCta: "Start the test",
  heroSecondaryText: "Or take the Attachment Style Quiz",
  heroSecondaryHref: "/quizzes/attachment-style-quiz/",
  trustLine: "Free. No sign-up. No email.",
  quizHeading: "Which green flag do you bring?",
  quizIntro:
    "Trust your first answer. Fourteen small scenes, four choices each, and no timer. Nothing here is scored as the right way to care.",
  axes: [
    {
      id: "safe-harbor",
      label: "The Safe Harbor",
      pair: "secure",
      pairLabel: "Secure",
      blurb: "The person bad news is easier to say to.",
      color: "#9CE0C2",
    },
    {
      id: "hype-person",
      label: "The Hype Person",
      pair: "anxious",
      pairLabel: "Anxious-Preoccupied",
      blurb: "The one whose capital letters are sincere.",
      color: "#FFB067",
    },
    {
      id: "calm-fixer",
      label: "The Calm Fixer",
      pair: "avoidant",
      pairLabel: "Dismissive-Avoidant",
      blurb: "The one who shows up already holding a wrench.",
      color: "#9CC9FF",
    },
    {
      id: "boundary-keeper",
      label: "The Boundary Keeper",
      pair: "secure",
      pairLabel: "Secure",
      blurb: "The one who can say no and still mean yes.",
      color: "#FFD24A",
    },
    {
      id: "curious-one",
      label: "The Curious One",
      pair: "anxious",
      pairLabel: "Anxious-Preoccupied",
      blurb: "The one who asks the question after the answer.",
      color: "#B9A4FF",
    },
    {
      id: "long-game",
      label: "The Long-Game Partner",
      pair: "secure",
      pairLabel: "Secure",
      blurb: "The one who plans for an ordinary Tuesday.",
      color: "#FFB7C9",
    },
    {
      id: "straight-shooter",
      label: "The Straight Shooter",
      pair: "avoidant",
      pairLabel: "Dismissive-Avoidant",
      blurb: "The one who says the true thing, then stays.",
      color: "#FF6B6B",
    },
  ],
  questions: [
    {
      prompt:
        "A friend asks you to drive them to the airport at 5 a.m., and you have a presentation at 9. You:",
      options: [
        {
          text: "Ask what time the flight is and whether another ride could work.",
          axis: "curious-one",
        },
        {
          text: "Say you can't do the ride, then help them book a car.",
          axis: "boundary-keeper",
        },
        {
          text: "Tell them the 5 a.m. ask is a lot, then agree to it.",
          axis: "straight-shooter",
        },
        {
          text: "Drive them anyway, alarm set and your slides packed the night before.",
          axis: "long-game",
        },
      ],
    },
    {
      prompt:
        "Your friend calls to say they're moving across the country in a month. You:",
      options: [
        {
          text: "Ask which part of the move they're most nervous about.",
          axis: "curious-one",
        },
        {
          text: "Stay on the phone while they think out loud, and don't tell them it's a bad idea.",
          axis: "safe-harbor",
        },
        {
          text: "Say you're happy for them, and also that they're underestimating the cost of a move.",
          axis: "straight-shooter",
        },
        {
          text: "Ask what they need in the first six months and put a date on the calendar.",
          axis: "long-game",
        },
      ],
    },
    {
      prompt: "Your friend calls with the job offer they've been waiting for. You:",
      options: [
        {
          text: "Send the first 'let's go' text and clear your evening to celebrate.",
          axis: "hype-person",
        },
        {
          text: "Ask how they're feeling before you add anything.",
          axis: "safe-harbor",
        },
        {
          text: "Offer to help them think through the next year at the company.",
          axis: "long-game",
        },
        {
          text: "Ask whether the pay is enough, not just the title.",
          axis: "straight-shooter",
        },
      ],
    },
    {
      prompt: "A friend calls after a rough first date. You:",
      options: [
        {
          text: "Let them tell it the long way, and don't say what they should have done.",
          axis: "safe-harbor",
        },
        {
          text: "Get invested in the details and demand an update the moment they get home.",
          axis: "hype-person",
        },
        {
          text: "Help them build a plan so the next date isn't another hour at a loud bar.",
          axis: "calm-fixer",
        },
        {
          text: "Tell them the date sounded like a commute, then ask what they actually want.",
          axis: "straight-shooter",
        },
      ],
    },
    {
      prompt:
        "Your partner says they want a quiet night alone after a bad day. You:",
      options: [
        {
          text: "Ask how much space they want and when they'd like you to check in, then stick to it.",
          axis: "boundary-keeper",
        },
        {
          text: "Say okay and keep the door open if they change their mind.",
          axis: "safe-harbor",
        },
        {
          text: "Fix the faucet they mentioned and leave the kitchen clean.",
          axis: "calm-fixer",
        },
        {
          text: "Send their favorite comfort show and a promise of a loud celebration tomorrow.",
          axis: "hype-person",
        },
      ],
    },
    {
      prompt:
        "A friend asks what you honestly think of their new business idea. You:",
      options: [
        {
          text: "Ask what the plan is if the first ten customers don't show up.",
          axis: "curious-one",
        },
        {
          text: "Tell them it's the best thing you've heard all year and ask how you can help.",
          axis: "hype-person",
        },
        {
          text: "Sketch a budget with them and find the first step they can test this week.",
          axis: "calm-fixer",
        },
        {
          text: "Say you'll try the product but you're not the right person to judge the business.",
          axis: "boundary-keeper",
        },
      ],
    },
    {
      prompt:
        "A friend has gone quiet for a week, and you can tell something is off. You:",
      options: [
        {
          text: "Show up with food and fix the leaky sink they mentioned.",
          axis: "calm-fixer",
        },
        {
          text: "Ask if they want company, and accept it if they say no.",
          axis: "boundary-keeper",
        },
        {
          text: "Ask what happened, one question at a time, with no agenda.",
          axis: "curious-one",
        },
        {
          text: "Keep your regular Sunday call on the calendar, even if this one is quiet.",
          axis: "long-game",
        },
      ],
    },
    {
      prompt:
        "A friend has now vented about the same manager three weeks in a row. You:",
      options: [
        {
          text: "Tell them you're good for twenty minutes, but not another full rehash of Friday.",
          axis: "boundary-keeper",
        },
        {
          text: "Ask what the manager said that they can't stop thinking about.",
          axis: "curious-one",
        },
        {
          text: "Ask if it's time to test the job market, and offer to review their resume this weekend.",
          axis: "long-game",
        },
        {
          text: "Tell them the complaint is real, and that the telling has stopped helping.",
          axis: "straight-shooter",
        },
      ],
    },
    {
      prompt:
        "A partner tells you about a mistake they made years ago that still keeps them up. You:",
      options: [
        {
          text: "Listen without deciding what the story means about them.",
          axis: "safe-harbor",
        },
        {
          text: "Ask what they wish someone had said to them back then.",
          axis: "curious-one",
        },
        {
          text: "Ask how they want to keep it from happening again, then check in next month.",
          axis: "long-game",
        },
        {
          text: "Tell them you're glad they told you, and that you have questions before you have comfort.",
          axis: "straight-shooter",
        },
      ],
    },
    {
      prompt:
        "A close friend loses their job and says they don't want to talk about it. You:",
      options: [
        {
          text: "Tell them the old job was a waste of their talent and list what they're good at until they laugh.",
          axis: "hype-person",
        },
        {
          text: "Sit with them and don't fill the silence with advice.",
          axis: "safe-harbor",
        },
        {
          text: "Ask when their savings run out and put a weekly check-in on the calendar.",
          axis: "long-game",
        },
        {
          text: "Ask what happened, directly, since they brought it up.",
          axis: "straight-shooter",
        },
      ],
    },
    {
      prompt:
        "Your partner wants you to meet their parents for the first time. You:",
      options: [
        {
          text: "Confirm the time, bring a dish, and check the parking situation.",
          axis: "calm-fixer",
        },
        {
          text: "Ask what they're most worried about and let them tell you how to be.",
          axis: "safe-harbor",
        },
        {
          text: "Tell them you're nervous too, and tell them why.",
          axis: "straight-shooter",
        },
        {
          text: "Plan a toast and remember their mom's favorite flower.",
          axis: "hype-person",
        },
      ],
    },
    {
      prompt:
        "Your friend group books an expensive weekend trip and you're on a tight budget. You:",
      options: [
        {
          text: "Tell them the number you can spend and what you're willing to split.",
          axis: "boundary-keeper",
        },
        {
          text: "Say yes, then start a countdown and claim the best bed.",
          axis: "hype-person",
        },
        {
          text: "Find a cheaper rental and a grocery plan before the group chat gets busy.",
          axis: "calm-fixer",
        },
        {
          text: "Say you're in for the company, and let them know you'll skip the splurgy dinner.",
          axis: "safe-harbor",
        },
      ],
    },
    {
      prompt:
        "A friend is going through a breakup and keeps reopening the same photo album. You:",
      options: [
        {
          text: "Ask what they'd say if their ex asked for one more conversation.",
          axis: "curious-one",
        },
        {
          text: "Tell them they're too good for the ex and start a playlist for the comeback.",
          axis: "hype-person",
        },
        {
          text: "Tell them you can do one late-night phone call, but not a nightly one.",
          axis: "boundary-keeper",
        },
        {
          text: "Help them clear the shared calendar and return the ex's stuff this week.",
          axis: "calm-fixer",
        },
      ],
    },
    {
      prompt:
        "An old friend asks to stay on your couch for three weeks while they look for work. You:",
      options: [
        {
          text: "Make a list of job openings and a week-by-week plan before they arrive.",
          axis: "calm-fixer",
        },
        {
          text: "Check your lease and clear the weeks before you say yes.",
          axis: "long-game",
        },
        {
          text: "Ask what they can contribute in the house, and tell them the exact move-out date.",
          axis: "boundary-keeper",
        },
        {
          text: "Ask what happened with their last place and what they're not saying about it.",
          axis: "curious-one",
        },
      ],
    },
  ],
  results: [
    {
      axis: "safe-harbor",
      label: "The Safe Harbor",
      name: "The Place People Land",
      hook: "You are the person people call when the news is bad. Your calm makes the truth easier to say.",
      summary:
        "You are the person people call when they need to say the true thing out loud. Your calm is not the absence of feeling; it is the choice not to make someone else's news about your reaction. Friends tell you things before they tell the group chat. The cost is that people can mistake your steadiness for having no needs of your own, and you can start to believe it. Say what you need while the room is quiet, not only after everyone has landed. You can be a harbor and still ask for a chair.",
      traits: ["Easy to tell", "Steady", "Doesn't flinch"],
      color: "#9CE0C2",
      shareLine:
        "I got The Safe Harbor on the Green Flag Quiz. The attachment style that meets it: Secure.",
    },
    {
      axis: "hype-person",
      label: "The Hype Person",
      name: "The Front Row",
      hook: "You show up loud when someone you like has good news, and mean every decibel.",
      summary:
        "You are the friend who puts the spotlight on other people. You ask for the full story, remember the details, and send the kind of message that makes a small win feel like a headline. Your enthusiasm is real, which is why people bring you their best news first. The cost is that you can run hotter than the moment can hold, or keep cheering through news that actually needs quiet. You can also make yourself the one who needs the response, and then feel let down when it comes slowly. Being loud is not the same as being there. Sometimes the best support is a smaller voice.",
      traits: ["Loud on purpose", "Remembers details", "Sends the text"],
      color: "#FFB067",
      shareLine:
        "I got The Hype Person on the Green Flag Quiz. The attachment style that meets it: Anxious-Preoccupied.",
    },
    {
      axis: "calm-fixer",
      label: "The Calm Fixer",
      name: "The One With the Wrench",
      hook: "You stay calm, find the loose bolt, and get the thing working again.",
      summary:
        "You are the person who reacts to bad news by reaching for a tool. A leak, a lost reservation, a friend in a jam: you ask what needs doing and start doing it. That competence makes you easy to have around in a crisis. The cost is that the practical move can become a way to avoid the feeling underneath, and people you love may bring you problems instead of bad days. Not everything needs a fix. Sometimes the useful thing is to stay in the room while someone cries, without handing them a tissue and a plan. The faucet can wait until tomorrow.",
      traits: ["Allergic to leaks", "Steady hands", "Shows up ready"],
      color: "#9CC9FF",
      shareLine:
        "I got The Calm Fixer on the Green Flag Quiz. The attachment style that meets it: Dismissive-Avoidant.",
    },
    {
      axis: "boundary-keeper",
      label: "The Boundary Keeper",
      name: "The Clean No",
      hook: "You can say no without a speech, an apology, or a follow-up essay.",
      summary:
        "You have a working sense of where you end and other people begin. You can say no to the dinner, the favor, the extra shift, and be glad to see the person Monday. You do not make people guess, and you do not punish them for asking. That clarity is a relief. The cost is that your limits can sound like rejection to people raised to say yes first, so you sometimes add that the no is not a verdict. Boundaries are not walls. They are the shape of the relationship, drawn where both can see it. A closed door can still have a welcome mat.",
      traits: ["Says a clean no", "No games", "Keeps the door"],
      color: "#FFD24A",
      shareLine:
        "I got The Boundary Keeper on the Green Flag Quiz. The attachment style that meets it: Secure.",
    },
    {
      axis: "curious-one",
      label: "The Curious One",
      name: "The Follow-Up",
      hook: "You ask the question everyone else let slide, then ask the one after that.",
      summary:
        "You are interested, and it shows in the follow-up. You remember that a friend's mother was getting a test result, and you ask on Thursday. You want the second version of the story, not the cleaned-up one. People feel seen around you because you treat their life as worth a real question. The cost is that curiosity can tip into investigation. You can ask for one detail too many, or keep digging when someone has finished talking. Let the answer be small, and let the person decide how far in you go. Interest is a gift when it comes with an exit.",
      traits: ["Asks again", "Remembers details", "Wants the real version"],
      color: "#B9A4FF",
      shareLine:
        "I got The Curious One on the Green Flag Quiz. The attachment style that meets it: Anxious-Preoccupied.",
    },
    {
      axis: "long-game",
      label: "The Long-Game Partner",
      name: "The Ordinary Tuesday",
      hook: "You are still there on a Tuesday, which is where most of the relationship lives.",
      summary:
        "You think in seasons, not weekends. You remember that the car needs tires, that the lease ends in June, that a friend's birthday is coming up, and you make small moves before any of it becomes an emergency. People trust you because your care has a calendar. The cost is that planning can crowd out the fun of a Wednesday. You may stay too long in a thing because you have built so much around it, and call it patience. The long game is not only years. It is also Tuesday, when nothing is happening and you are still good company. Keep the plan, and leave a night unplanned.",
      traits: ["Plans ahead", "Shows up on Tuesday", "Keeps the calendar"],
      color: "#FFB7C9",
      shareLine:
        "I got The Long-Game Partner on the Green Flag Quiz. The attachment style that meets it: Secure.",
    },
    {
      axis: "straight-shooter",
      label: "The Straight Shooter",
      name: "The Plain Sentence",
      hook: "You say the true thing before it turns into a story you have to keep straight.",
      summary:
        "You do not enjoy guessing games, and you are not interested in running one. When something is off, you name it, usually in a sentence short enough to answer. People know where they stand with you, which is rarer than it should be. The cost is that honesty can become a place to hide. If you always say the plain thing, you may skip asking what the other person heard, or use directness as permission to skip tenderness. A true sentence still needs a soft place to land. You can be honest and leave room to disagree without turning it into a fight. Say it, then stay.",
      traits: ["Plain sentences", "Names the thing", "Stays after"],
      color: "#FF6B6B",
      shareLine:
        "I got The Straight Shooter on the Green Flag Quiz. The attachment style that meets it: Dismissive-Avoidant.",
    },
  ],
  faqs: [
    {
      question: "What is the Green Flag Quiz?",
      answer:
        "It is a 14-question quiz about the steady habits you bring to close relationships. Instead of hunting for red flags, it looks at what makes people feel safe, seen, and able to tell you the truth. You get one of seven green-flag results, plus the attachment style that tends to meet it.",
      plainAnswer:
        "It is a 14-question quiz about the steady habits you bring to close relationships. Instead of hunting for red flags, it looks at what makes people feel safe, seen, and able to tell you the truth. You get one of seven green-flag results, plus the attachment style that tends to meet it.",
    },
    {
      question: "How many questions are there, and how long does it take?",
      answer:
        "Fourteen questions, four options each, and no timer. Most people finish in about two minutes. You can go back and change an answer, and your progress is saved in this browser, so a doorbell or a dramatic text will not cost you the whole thing.",
      plainAnswer:
        "Fourteen questions, four options each, and no timer. Most people finish in about two minutes. You can go back and change an answer, and your progress is saved in this browser, so a doorbell or a dramatic text will not cost you the whole thing.",
    },
    {
      question: "What do I get at the end?",
      answer:
        "You get one of seven named results, a short summary of how it shows up, three quick traits, and the attachment style that tends to meet it. You can copy the result link or download a square or tall card to share. The result is for fun, not a scorecard.",
      plainAnswer:
        "You get one of seven named results, a short summary of how it shows up, three quick traits, and the attachment style that tends to meet it. You can copy the result link or download a square or tall card to share. The result is for fun, not a scorecard.",
    },
    {
      question: "Is this test accurate, or is it a diagnosis?",
      answer:
        "It is not a diagnosis, a therapy tool, or a verdict on you or your relationships. It is a personality quiz made for fun and conversation. Your answers are self-reported, so the result shows the pattern you lean toward today, not a fixed truth about your character or your future.",
      plainAnswer:
        "It is not a diagnosis, a therapy tool, or a verdict on you or your relationships. It is a personality quiz made for fun and conversation. Your answers are self-reported, so the result shows the pattern you lean toward today, not a fixed truth about your character or your future.",
    },
    {
      question: "Is it free? Do I need an account?",
      answer:
        "It is free, and there is no account, email field, or newsletter. Your answers stay in your own browser, and you can clear them with one button on the results screen. Nothing is sent to a server, and nobody will follow up with you afterward.",
      plainAnswer:
        "It is free, and there is no account, email field, or newsletter. Your answers stay in your own browser, and you can clear them with one button on the results screen. Nothing is sent to a server, and nobody will follow up with you afterward.",
    },
    {
      question: "Can I share my result?",
      answer:
        "Yes. You can copy a link that opens your result, post it to X or Pinterest, or download a square or tall image card. The link carries the result, so whoever opens it sees the same green flag without retaking the quiz. The image cards are made in your browser, so sharing does not need an upload.",
      plainAnswer:
        "Yes. You can copy a link that opens your result, post it to X or Pinterest, or download a square or tall image card. The link carries the result, so whoever opens it sees the same green flag without retaking the quiz. The image cards are made in your browser, so sharing does not need an upload.",
    },
    {
      question: "What does the attachment style pairing mean?",
      answer:
        'Each green flag pairs with one attachment style: The Safe Harbor, The Boundary Keeper, and The Long-Game Partner with Secure; The Hype Person and The Curious One with Anxious-Preoccupied; The Calm Fixer and The Straight Shooter with Dismissive-Avoidant. It is a pattern pairing, not a matchmaking rule. You can <a href="/quizzes/attachment-style-quiz/">take the Attachment Style Quiz</a> to see the other side.',
      plainAnswer:
        "Each green flag pairs with one attachment style: The Safe Harbor, The Boundary Keeper, and The Long-Game Partner with Secure; The Hype Person and The Curious One with Anxious-Preoccupied; The Calm Fixer and The Straight Shooter with Dismissive-Avoidant. It is a pattern pairing, not a matchmaking rule. You can take the Attachment Style Quiz to see the other side.",
    },
    {
      question: "Do green flags cancel out red flags?",
      answer:
        "No. This quiz looks at one set of habits in isolation, and it is not a test of whether a relationship is safe or worth staying in. Green flags are useful vocabulary, not a scorecard that outweighs fear, contempt, or repeated harm. If something hurts regularly, talk to someone you trust or a qualified professional.",
      plainAnswer:
        "No. This quiz looks at one set of habits in isolation, and it is not a test of whether a relationship is safe or worth staying in. Green flags are useful vocabulary, not a scorecard that outweighs fear, contempt, or repeated harm. If something hurts regularly, talk to someone you trust or a qualified professional.",
    },
  ],
  crossTest: {
    label: "Attachment Style Quiz",
    href: "/quizzes/attachment-style-quiz/",
    cta: "Take the Attachment Style Quiz",
  },
  resultKindLabel: "Your green flag",
  resultRelationLabel: "The attachment style that meets it",
  ogImage: "/og/green-flag-quiz.png",
  page: {
    how: {
      eyebrow: "How it works",
      title: "How the test works",
      steps: [
        {
          title: "Answer for your actual Tuesday, not your best self",
          body: "Each question gives you four ordinary responses to a small situation: a late-night text, a tight budget, a friend who goes quiet. Choose the one closest to what you would really do, not the one that makes you look like a patient saint. None of the options is scored as the healthy choice. If two fit, pick the one you would reach for first. Your first instinct is more useful here than a careful performance.",
        },
        {
          title: "We count the habits you reach for",
          body: "Every answer adds a point to one of seven green-flag patterns: Safe Harbor, Hype Person, Calm Fixer, Boundary Keeper, Curious One, Long-Game Partner, or Straight Shooter. The pattern that comes up most often is your result. The names are deliberately plain. You do not need to know them before you start, and a high score in one pattern is not a verdict against the others.",
        },
        {
          title: "Read it next to your attachment style",
          body: "Each result also has a fixed partner on the Attachment Style Quiz. That pairing is a second lens, not a prophecy. It says nothing about whether two people should date, stay together, or break up. It is a way to think about the gap between what you bring and what you expect to receive. Take the other quiz if the pairing surprises you, or skip it if you have heard enough.",
        },
      ],
      callout: {
        label: "A second look",
        title: "What does your attachment style add?",
        body: "The green flag is what you bring. Attachment style is the default you bring it to. One says you tell the truth plainly; the other says whether you expect the truth to start a fight. Taken together, they make a better question than either result alone: where does your steady habit help, and where is it doing quiet overtime? The tests do not share questions or scores.",
        extra:
          "Both results are for fun. Neither one is a diagnosis, a compatibility score, or permission to skip a real conversation.",
        linkLabel: "Take the Attachment Style Quiz",
        linkHref: "/quizzes/attachment-style-quiz/",
      },
      note: "One practical warning: a green flag is a habit, not a personality. You can be the calm one on a good day and the one who needs a minute on a bad one. The result describes a lean, not a limit. If it does not fit, retake the questions and answer as the person you are this month instead of the person you were last year.",
    },
    results: {
      eyebrow: "The results",
      title: "What the seven green flags mean",
      intro:
        "There is no ranking here. The Calm Fixer is not better than the Straight Shooter, and the Hype Person is not a consolation prize. Each pattern is a real way of caring, with a failure mode close behind it. Find your result, then read the two that sound least like you. Those are often the people you keep choosing, for better and for worse.",
    },
    more: {
      eyebrow: "More tests",
      title: "Try another lens",
      intro:
        "The Attachment Style Quiz is the closest cousin to this one and sits on the other side of the pairing. If you want a different lens, the Seven Heavenly Virtues Test asks what you give rather than what you bring to a relationship. Every test on FunQuiz has its own questions, so you can take them in any order.",
    },
    faqTitle: "Green flag questions, answered",
  },
};
