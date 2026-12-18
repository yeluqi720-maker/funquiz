import type { Quiz } from "./quiz-types";

export const coreAestheticQuiz: Quiz = {
  slug: "core-aesthetic",
  kind: "core-aesthetic",
  seoTitle: "Core Aesthetic Personality Quiz: Minimalist, Y2K, or Clean?",
  seoDescription:
    "Seven aesthetics, fourteen everyday questions. Which are you: Minimalist, Y2K, Coastal Grandmother, Dark Academia, Cottagecore, Streetwear, or Clean Girl?",
  h1: "Core Aesthetic Personality Quiz",
  heroEyebrow: "14 questions · about 2 minutes",
  heroSubtitle:
    "Seven aesthetics, one two-minute test, and no wrong answers. Find out whether your daily habits look like Minimalist, Y2K, Coastal Grandmother, Dark Academia, Cottagecore, Streetwear, or Clean Girl.",
  heroPrimaryCta: "Start the test",
  heroSecondaryText: "Or take the Group Chat Role Quiz",
  heroSecondaryHref: "/quizzes/group-chat-role/",
  trustLine: "Free. No sign-up. No email.",
  quizHeading: "What is your core aesthetic?",
  quizIntro:
    "Pick the answer that sounds most like your Tuesday. Fourteen questions, no timer, and no aesthetic is the correct one.",
  axes: [
    {
      id: "minimal",
      label: "Minimalist",
      pair: "organizer",
      pairLabel: "The Organizer",
      blurb: "Fewer things, chosen on purpose.",
      color: "#D8D2C4",
    },
    {
      id: "y2k",
      label: "Y2K",
      pair: "meme-dealer",
      pairLabel: "The Meme Dealer",
      blurb: "Chrome, tiny screens, and a song you still know.",
      color: "#B7C8FF",
    },
    {
      id: "coastal",
      label: "Coastal Grandmother",
      pair: "therapist",
      pairLabel: "The Group Therapist",
      blurb: "Linen, a full table, and nowhere to be.",
      color: "#A9D6E5",
    },
    {
      id: "dark-academia",
      label: "Dark Academia",
      pair: "ghost",
      pairLabel: "The Ghost",
      blurb: "Old books, rain, and a good pen.",
      color: "#A98467",
    },
    {
      id: "cottagecore",
      label: "Cottagecore",
      pair: "overthinker",
      pairLabel: "The Overthinker",
      blurb: "Made by hand, eaten outside.",
      color: "#A8C686",
    },
    {
      id: "streetwear",
      label: "Streetwear",
      pair: "chaos-agent",
      pairLabel: "The Chaos Agent",
      blurb: "The block is the runway, and the shoes are the point.",
      color: "#FF8C42",
    },
    {
      id: "clean",
      label: "Clean Girl",
      pair: "hype-person",
      pairLabel: "The Hype Person",
      blurb: "The routine that makes the rest look easy.",
      color: "#9CE0C2",
    },
  ],
  questions: [
    {
      prompt: "You move into an empty apartment. The first thing you buy is:",
      options: [
        {
          text: "One lamp you actually like, and nothing else until you need it.",
          axis: "minimal",
        },
        {
          text: "A chrome CD rack that will be a nightmare to move again.",
          axis: "y2k",
        },
        {
          text: "A stack of linen napkins and a good butter dish.",
          axis: "coastal",
        },
        {
          text: "A used paperback you already own, so you can mark it up.",
          axis: "dark-academia",
        },
      ],
    },
    {
      prompt: "It's Saturday morning and nothing is on fire. You:",
      options: [
        {
          text: "Feed the starter, put the kettle on, and eat outside.",
          axis: "cottagecore",
        },
        {
          text: "Pull on a hoodie and walk to the corner for a breakfast taco.",
          axis: "streetwear",
        },
        {
          text: "Finish the whole routine, make one class, and get a green juice.",
          axis: "clean",
        },
        {
          text: "Make coffee, wipe the counter, and leave the day blank.",
          axis: "minimal",
        },
      ],
    },
    {
      prompt: "A thrift store has a table of things with no prices yet. You:",
      options: [
        {
          text: "Grab the early-2000s flip phone in the glass case, working or not.",
          axis: "y2k",
        },
        {
          text: "Take the stack of old paperbacks with other people's names in them.",
          axis: "dark-academia",
        },
        {
          text: "Pick the heavy ceramic pitcher for flowers from the yard.",
          axis: "cottagecore",
        },
        {
          text: "Find a white linen shirt that needs one small repair.",
          axis: "coastal",
        },
      ],
    },
    {
      prompt: "It's Thursday. No occasion, but you have to get dressed.",
      options: [
        {
          text: "Sneakers, a cap, and a jacket that looks like it has a past.",
          axis: "streetwear",
        },
        {
          text: "A matching set and gold hoops. Simple, but intentional.",
          axis: "clean",
        },
        {
          text: "The same five things you always wear, in one color.",
          axis: "minimal",
        },
        {
          text: "A low-rise something with a shiny charm on it, for no reason.",
          axis: "y2k",
        },
      ],
    },
    {
      prompt: "It's raining on a Sunday and you're staying in. You:",
      options: [
        {
          text: "Put on a cardigan, start the crossword, and leave something simmering.",
          axis: "coastal",
        },
        {
          text: "Open a library book under a blanket and queue up a documentary about a dead language.",
          axis: "dark-academia",
        },
        {
          text: "Bake with what's already in the cabinet, then set a place for yourself.",
          axis: "cottagecore",
        },
        {
          text: "Wear the big hoodie and play music loud enough to annoy the neighbors.",
          axis: "streetwear",
        },
      ],
    },
    {
      prompt: "Your phone home screen has sixty icons. You:",
      options: [
        {
          text: "Clear the junk, fix the wallpaper, and set a bedtime alarm.",
          axis: "clean",
        },
        {
          text: "Make one folder, put six apps in it, and stop looking.",
          axis: "minimal",
        },
        {
          text: "Set a blurred photo of a mall at night as your wallpaper and leave the icons where they are.",
          axis: "y2k",
        },
        {
          text: "Put the weather and the tide chart first. The rest can wait.",
          axis: "coastal",
        },
      ],
    },
    {
      prompt: "You need a birthday gift for a friend you actually like.",
      options: [
        {
          text: "A book that was hard to find, with a note about why it matters.",
          axis: "dark-academia",
        },
        {
          text: "Jars of whatever you made this week, labeled by hand.",
          axis: "cottagecore",
        },
        {
          text: "Sneakers in their size, confirmed by a group chat about feet.",
          axis: "streetwear",
        },
        {
          text: "The exact thing they said they wanted, in a plain gift bag.",
          axis: "clean",
        },
      ],
    },
    {
      prompt: "There's a blank wall above your desk. You:",
      options: [
        {
          text: "Leave it blank. The wall is doing its job.",
          axis: "minimal",
        },
        {
          text: "Hang a glossy poster with a font you'd have to explain.",
          axis: "y2k",
        },
        {
          text: "Frame one print of a coastline and add a shelf for shells.",
          axis: "coastal",
        },
        {
          text: "Pin up dried flowers, pressed leaves, and a picture of a house that isn't yours.",
          axis: "cottagecore",
        },
      ],
    },
    {
      prompt: "You're walking out the door. One last check of the bag. What made it in?",
      options: [
        {
          text: "The beat-up tote with pins, headphones, and a granola bar from 2023.",
          axis: "streetwear",
        },
        {
          text: "The canvas bag with a book, two pens, and a notebook for lines you overhear.",
          axis: "dark-academia",
        },
        {
          text: "The small clean one: lip gloss, keys, and one snack you planned for.",
          axis: "clean",
        },
        {
          text: "A pocket. You've never been a bag person.",
          axis: "minimal",
        },
      ],
    },
    {
      prompt: "You need a soundtrack for a ten-minute walk. You:",
      options: [
        {
          text: "Play the pop song stuck in your head and do a little of the dance.",
          axis: "y2k",
        },
        {
          text: "Put on something that sounds like a kitchen radio in 1974.",
          axis: "coastal",
        },
        {
          text: "Open the garden playlist, mostly acoustic, one banjo.",
          axis: "cottagecore",
        },
        {
          text: "Play the same song you've played forty times this month and skip to the good part.",
          axis: "streetwear",
        },
      ],
    },
    {
      prompt: "The first page of a new notebook. Go.",
      options: [
        {
          text: "A date, a title, and the first line of something you might finish.",
          axis: "dark-academia",
        },
        {
          text: "A week plan: meals, workouts, the one meeting that matters.",
          axis: "clean",
        },
        {
          text: "The date. You may start on page two.",
          axis: "minimal",
        },
        {
          text: "A doodle of a CD and a tracklist for a mix you will never actually burn.",
          axis: "y2k",
        },
      ],
    },
    {
      prompt: "It's a Tuesday and dinner is on you. You:",
      options: [
        {
          text: "Sourdough, a jar of tomatoes from the summer, and whatever's left in the fridge.",
          axis: "cottagecore",
        },
        {
          text: "Whatever looks good on the corner, eaten while you walk home.",
          axis: "streetwear",
        },
        {
          text: "The same five ingredients, plated properly, on a plate you warmed first.",
          axis: "clean",
        },
        {
          text: "A roast chicken, a big salad, and a table you actually set.",
          axis: "coastal",
        },
      ],
    },
    {
      prompt: "You're back from a weekend away. Your camera roll is:",
      options: [
        {
          text: "Three photos worth keeping. You delete the other ninety.",
          axis: "minimal",
        },
        {
          text: "Six versions of the same view, because the light kept changing.",
          axis: "coastal",
        },
        {
          text: "Signs, bookshops, and one doorway you can't explain.",
          axis: "dark-academia",
        },
        {
          text: "Half blurred, mostly chaos, and one great shot of somebody's shoes.",
          axis: "streetwear",
        },
      ],
    },
    {
      prompt: "You buy a candle for the room. It smells like:",
      options: [
        {
          text: "Bubblegum, a little plastic, and the inside of a mall.",
          axis: "y2k",
        },
        {
          text: "Rain on a garden bed and something baking.",
          axis: "cottagecore",
        },
        {
          text: "A clean hotel bathroom with a slice of fig.",
          axis: "clean",
        },
        {
          text: "Old paper, cedar, and a church you only visited once.",
          axis: "dark-academia",
        },
      ],
    },
  ],
  results: [
    {
      axis: "minimal",
      label: "Minimalist",
      name: "The Quiet Edit",
      hook: "You edit until the room goes quiet, and then you stop.",
      summary:
        "You have a real talent for getting rid of things. Your desk has a clear patch, your closet is a set of decisions you already made, and a free tote bag does not tempt you. That leaves room to think, and the people who live with you usually end up calmer too. The cost is that you can edit out the wrong things: a messy friendship, a hobby that does not perform, a day that produces nothing. Some things are worth keeping even when they are not useful. Leave one square of the table empty for a mess you did not plan.",
      traits: ["Edits ruthlessly", "Loves a blank surface", "Fewer, better"],
      color: "#D8D2C4",
      shareLine:
        "I got Minimalist, The Quiet Edit, on the Core Aesthetic Personality Quiz. My group-chat role is The Organizer.",
    },
    {
      axis: "y2k",
      label: "Y2K",
      name: "The Chrome Time Capsule",
      hook: "You keep the shiny thing because the shiny thing is the point.",
      summary:
        "The early 2000s never fully ended for you. You like a flip phone in a drawer, a glossy pink case, a song that sounds like a mall in 2002, and a digital camera that makes everything look slightly wrong. You treat nostalgia as a toy, not a personality test. That makes you fun to shop with and hard to bore. The cost is that you keep things for the bit after the bit stops being funny, or buy four versions of the same idea. One shiny thing at a time is enough. The rest can stay in the drawer.",
      traits: ["Shiny on purpose", "Nostalgic for 2002", "Impulse collector"],
      color: "#B7C8FF",
      shareLine:
        "I got Y2K, The Chrome Time Capsule, on the Core Aesthetic Personality Quiz. My group-chat role is The Meme Dealer.",
    },
    {
      axis: "coastal",
      label: "Coastal Grandmother",
      name: "The Salt-Air Hostess",
      hook: "You feed people well and let the afternoon take its time.",
      summary:
        "You are a good host in the old sense of the word. There are clean glasses, something cold in the fridge, and a chair for whoever sits down. You like a table that gets used, a cardigan with a pocket, and a walk that does not need a destination. People relax around you because you do not make a production of dinner. The cost is that you can smooth things over until the real conversation is late, or take care of the room before asking whether anyone is taking care of you. Ask for help directly. Someone will set a place for you.",
      traits: ["Feeds everyone", "Linen and lemons", "Unhurried host"],
      color: "#A9D6E5",
      shareLine:
        "I got Coastal Grandmother, The Salt-Air Hostess, on the Core Aesthetic Personality Quiz. My group-chat role is The Group Therapist.",
    },
    {
      axis: "dark-academia",
      label: "Dark Academia",
      name: "The Marginalia Club",
      hook: "You read past the ending, because the notes are the best part.",
      summary:
        "You are at your best with a stack of books and a little rain outside. You read the footnotes, you keep the ticket stub, and you still think a used bookstore is a reasonable way to spend a Saturday. You like ritual more than trend: the same cup, a pen you trust, a quiet table near a window. That makes you good company for long conversations and a calm person to have around a difficult problem. The cost is that you can live in the research longer than the work needs, or treat a moody room as a substitute for talking to someone. Close the book sometimes.",
      traits: ["Reads the footnotes", "Keeps ticket stubs", "Rainy-day brain"],
      color: "#A98467",
      shareLine:
        "I got Dark Academia, The Marginalia Club, on the Core Aesthetic Personality Quiz. My group-chat role is The Ghost.",
    },
    {
      axis: "cottagecore",
      label: "Cottagecore",
      name: "The Slow Kitchen",
      hook: "You make the slow thing, and you make it for other people.",
      summary:
        "You make things on purpose, and often you make them for other people. Jam, bread, a button sewn back on, a bed of herbs on the windowsill. Your good weekends have a task in them and a long table at the end. You are less interested in a perfect kitchen than a used one, and you know the difference between slow and stuck. That patience makes you steady to be around. The cost is that you can turn a peaceful afternoon into a job, or make a hobby carry more meaning than it should. Let the bread be bread. Take a day off, even in summer.",
      traits: ["Makes from scratch", "Garden-task list", "Slow, not stuck"],
      color: "#A8C686",
      shareLine:
        "I got Cottagecore, The Slow Kitchen, on the Core Aesthetic Personality Quiz. My group-chat role is The Overthinker.",
    },
    {
      axis: "streetwear",
      label: "Streetwear",
      name: "The Sidewalk Edit",
      hook: "You dress for the walk, the block, and the photo halfway through.",
      summary:
        "You put an outfit together like a sentence and care about the ending. You know which sneakers are ruined in the right way, you layer for the weather and the walk, and you own a tote bag that has been through something. You like clothes that look better after you wear them, and you will talk to a stranger about a jacket. That makes you the one who sets the tone on a Friday. The cost is that you can spend hours on a look only you can see, or let a bad outfit decide the whole day. You can wear the same hoodie. The block will not remember.",
      traits: ["Layers well", "Sneaker memory", "Talks to strangers"],
      color: "#FF8C42",
      shareLine:
        "I got Streetwear, The Sidewalk Edit, on the Core Aesthetic Personality Quiz. My group-chat role is The Chaos Agent.",
    },
    {
      axis: "clean",
      label: "Clean Girl",
      name: "The Glossed Routine",
      hook: "You make the routine look easy, and the routine is the point.",
      summary:
        "You have a routine, and you actually follow it. The bag is packed the night before, the nails are done, the sheets get changed on a Tuesday, and your morning has a shape that does not depend on how you feel. You buy fewer things and use them up. That makes you efficient and quietly reassuring to the people who borrow your hand cream. The cost is that you can mistake a good system for a good life, or skip something fun because it does not fit the schedule. Let a night go sideways. Wash your face. Start again tomorrow.",
      traits: ["Follows the routine", "Plans the night before", "Glossed and ready"],
      color: "#9CE0C2",
      shareLine:
        "I got Clean Girl, The Glossed Routine, on the Core Aesthetic Personality Quiz. My group-chat role is The Hype Person.",
    },
  ],
  faqs: [
    {
      question: "What is the Core Aesthetic Personality Quiz?",
      answer:
        "It is a free, fourteen-question quiz that turns everyday habits and small preferences into one of seven aesthetics: Minimalist, Y2K, Coastal Grandmother, Dark Academia, Cottagecore, Streetwear, or Clean Girl. It is written for fun, not for decorating advice or a personality diagnosis.",
      plainAnswer:
        "It is a free, fourteen-question quiz that turns everyday habits and small preferences into one of seven aesthetics: Minimalist, Y2K, Coastal Grandmother, Dark Academia, Cottagecore, Streetwear, or Clean Girl. It is written for fun, not for decorating advice or a personality diagnosis.",
    },
    {
      question: "How many questions are there, and how long does it take?",
      answer:
        "The test has 14 questions with four options each, and it takes about two minutes. There is no timer. You can go back and change an answer before you finish, and your progress is saved in this browser.",
      plainAnswer:
        "The test has 14 questions with four options each, and it takes about two minutes. There is no timer. You can go back and change an answer before you finish, and your progress is saved in this browser.",
    },
    {
      question: "What do I get at the end?",
      answer:
        "You get one named aesthetic, a short summary of how it shows up in daily life, three traits, and a fixed group-chat role that pairs with it. You can share the result link or download a card. It is a playful starting point, not a verdict on your taste.",
      plainAnswer:
        "You get one named aesthetic, a short summary of how it shows up in daily life, three traits, and a fixed group-chat role that pairs with it. You can share the result link or download a card. It is a playful starting point, not a verdict on your taste.",
    },
    {
      question: "Is the result accurate? Is it a diagnosis?",
      answer:
        "No. It is a personality-aesthetic quiz, not a psychological test, a diagnosis, or a measurement of your taste. The questions are about habits and small choices. If the result does not fit, retake it, pick different answers, or ignore it entirely.",
      plainAnswer:
        "No. It is a personality-aesthetic quiz, not a psychological test, a diagnosis, or a measurement of your taste. The questions are about habits and small choices. If the result does not fit, retake it, pick different answers, or ignore it entirely.",
    },
    {
      question: "Is it free? Do I need to sign up?",
      answer:
        "It is free and requires no account, email, or sign-up. Your answers stay in your browser, and you can clear them whenever you want. There is no newsletter, no payment step, and nothing to cancel later.",
      plainAnswer:
        "It is free and requires no account, email, or sign-up. Your answers stay in your browser, and you can clear them whenever you want. There is no newsletter, no payment step, and nothing to cancel later.",
    },
    {
      question: "Can I share my result?",
      answer:
        "Yes. The result has a share link, a short caption, and downloadable cards in square and tall formats. The link shows only the result, not your individual answers. You can also send the quiz to a friend and see whether they land somewhere else.",
      plainAnswer:
        "Yes. The result has a share link, a short caption, and downloadable cards in square and tall formats. The link shows only the result, not your individual answers. You can also send the quiz to a friend and see whether they land somewhere else.",
    },
    {
      question: "What does the paired group-chat role mean?",
      answer:
        "Every aesthetic is paired with one fixed role from the Group Chat Role Quiz: the Minimalist with The Organizer, Y2K with The Meme Dealer, and so on. The pairing is for fun and is not scored. You can <a href=\"/quizzes/group-chat-role/\">take the Group Chat Role Quiz</a> to see the other side.",
      plainAnswer:
        "Every aesthetic is paired with one fixed role from the Group Chat Role Quiz: the Minimalist with The Organizer, Y2K with The Meme Dealer, and so on. The pairing is for fun and is not scored. You can take the Group Chat Role Quiz to see the other side.",
    },
    {
      question: "What counts as a core aesthetic?",
      answer:
        "On this site, a core aesthetic is shorthand for the look and pace of your ordinary life: what you reach for, how you spend a free afternoon, and what you keep around. It is not a label you owe anyone, and no aesthetic is better than another. Results are for entertainment.",
      plainAnswer:
        "On this site, a core aesthetic is shorthand for the look and pace of your ordinary life: what you reach for, how you spend a free afternoon, and what you keep around. It is not a label you owe anyone, and no aesthetic is better than another. Results are for entertainment.",
    },
  ],
  crossTest: {
    label: "Group Chat Role Quiz",
    href: "/quizzes/group-chat-role/",
    cta: "Take the Group Chat Role Quiz",
  },
  resultKindLabel: "Your core aesthetic",
  resultRelationLabel: "Your group-chat role",
  ogImage: "/og/core-aesthetic-personality-quiz.png",
  page: {
    how: {
      eyebrow: "How it works",
      title: "How the core aesthetic test works",
      steps: [
        {
          title: "Answer for a normal Tuesday",
          body: "The questions are scenes, not mood boards. Pick what you would actually do on an ordinary day: what you buy first, what you pack, what you eat, what you keep. Do not pick the answer that sounds most like the aesthetic you want to be. Fourteen questions, four options each, no timer, and you can go back before you finish.",
        },
        {
          title: "Every aesthetic gets the same odds",
          body: "Each of the seven results appears as an option exactly eight times across the quiz, so no result can run away with the score. Your answers add up to one winner. If two results tie, the page asks one short tie-breaker instead of flipping a coin.",
        },
        {
          title: "Read the pattern, not a verdict",
          body: "You get a named result, a short summary of how it shows up in daily life, three traits, and one fixed group-chat role that goes with it. You can share the link or download a card. None of it is scored against your worth, your taste, or your home.",
        },
      ],
      callout: {
        label: "A note on labels",
        title: "An aesthetic is a habit, not a costume",
        body: "You do not need to own the right lamp or the right jeans to get the result. The quiz asks what you reach for when nobody is staging a photo. If the answer sounds more like your apartment than your personality, that is still information, and it is still for fun. The paired quiz asks a different question: which role you play when a group chat starts moving.",
        extra:
          "Nothing here is stored on a server. The result lives in the link, so a friend who opens it sees your result and can take the quiz fresh.",
        linkLabel: "Take the Group Chat Role Quiz",
        linkHref: "/quizzes/group-chat-role/",
      },
      note: "This is a for-fun quiz, not a psychological assessment, a diagnosis, or a decorating rulebook. Your answers stay in this browser, and you can clear them whenever you like.",
    },
    results: {
      eyebrow: "The seven results",
      title: "Seven aesthetics, seven ordinary weeks",
      intro:
        "Each result describes a pattern you can spot in real life, not a mood board. Start with yours, then read the two that sound like the opposite of your Tuesday. If one sounds nothing like you, retake the quiz and see what moves.",
    },
    more: {
      eyebrow: "More from FunQuiz",
      title: "The group chat, from the other side",
      intro:
        "Each aesthetic pairs with one role in the Group Chat Role Quiz. The tests do not share questions or scores, so the comparison is the fun part. Take that one, or try another test from the list below.",
    },
    faqTitle: "Core aesthetic quiz questions",
  },
};
