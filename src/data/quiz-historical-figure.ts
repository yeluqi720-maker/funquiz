import type { Quiz } from "./quiz-types";

export const historicalFigureQuiz: Quiz = {
  slug: "historical-figure",
  kind: "historical",
  seoTitle: "Which Historical Figure Are You? 14-Question Quiz",
  seoDescription:
    "Answer 14 everyday questions and see which historical figure matches how you work. Free, no sign-up, instant result, plus the US president who pairs with it.",
  h1: "Which Historical Figure Are You?",
  heroEyebrow: "14 questions · about 2 minutes",
  heroSubtitle:
    "This historical figure quiz answers a simple question: which one are you? Answer fourteen ordinary questions about meetings, side projects, and bad ideas to get one of seven figures, a named pattern, and the US president who shares it. No history homework required.",
  heroSummary:
    "Take the Historical Figure Quiz: 14 questions, 2 minutes, no sign-up. Answer ordinary scenes about work, risk, and bad ideas to get one of seven historical figures, a named pattern, and the US president who shares it. You can copy the result link or download a card to compare with a friend.",
  heroPrimaryCta: "Start the test",
  heroSecondaryText: "Or take the US President Quiz",
  heroSecondaryHref: "/quizzes/us-president-quiz/",
  trustLine: "Free. No sign-up. No email.",
  quizHeading: "Which figure fits the way you work?",
  quizIntro:
    "There are no dates to memorize. Pick what you'd actually do in each scene, not what sounds smart. Fourteen prompts, about two minutes, no timer.",
  axes: [
    {
      id: "cleopatra",
      label: "Cleopatra",
      pair: "kennedy",
      pairLabel: "John F. Kennedy",
      blurb: "The one who reads the room, then decides how the story gets told.",
      color: "#FFD24A",
    },
    {
      id: "leonardo",
      label: "Leonardo da Vinci",
      pair: "obama",
      pairLabel: "Barack Obama",
      blurb: "Curious about everything, finished with some of it.",
      color: "#9CC9FF",
    },
    {
      id: "joan",
      label: "Joan of Arc",
      pair: "lincoln",
      pairLabel: "Abraham Lincoln",
      blurb: "The first person to say the hard thing, then do it.",
      color: "#FF6B6B",
    },
    {
      id: "ada",
      label: "Ada Lovelace",
      pair: "fdr",
      pairLabel: "Franklin D. Roosevelt",
      blurb: "Sees the system behind the mess and the rule behind the system.",
      color: "#B9A4FF",
    },
    {
      id: "marco",
      label: "Marco Polo",
      pair: "reagan",
      pairLabel: "Ronald Reagan",
      blurb: "Has a route, a contact, and a story for every town.",
      color: "#FFB067",
    },
    {
      id: "marie",
      label: "Marie Curie",
      pair: "theodore",
      pairLabel: "Theodore Roosevelt",
      blurb: "Believes the boring step is the one that tells the truth.",
      color: "#9CE0C2",
    },
    {
      id: "napoleon",
      label: "Napoleon Bonaparte",
      pair: "washington",
      pairLabel: "George Washington",
      blurb: "Turns a vague plan into orders, then expects to move.",
      color: "#FFB7C9",
    },
  ],
  questions: [
    {
      prompt: "A group project starts with no clear plan and six people talking over each other. You:",
      options: [
        {
          text: "Start with the smallest piece that can be finished and tested this week.",
          axis: "marie",
        },
        {
          text: "Write down how the group will make decisions before anyone picks a task.",
          axis: "ada",
        },
        {
          text: "Read the room, then frame the pitch so the skeptical person says yes.",
          axis: "cleopatra",
        },
        {
          text: "Open a shared doc, split the work, and put a deadline on the first draft.",
          axis: "napoleon",
        },
      ],
    },
    {
      prompt: "You have a free Saturday, no plans, and twenty dollars in your pocket. You:",
      options: [
        {
          text: "Take a notebook to the park and draw whatever catches your eye.",
          axis: "leonardo",
        },
        {
          text: "Take the train to the next town and see what's open.",
          axis: "marco",
        },
        {
          text: "Put in a shift at the food bank you keep meaning to call.",
          axis: "joan",
        },
        {
          text: "Wash the car, answer the email, and fix the drawer that sticks.",
          axis: "marie",
        },
      ],
    },
    {
      prompt: "A meeting goes sideways because two people are talking past each other. You:",
      options: [
        {
          text: "Draw the decision rules on the whiteboard so the group can see where they split.",
          axis: "ada",
        },
        {
          text: "Restate what each side wants, then steer the room toward the version that can pass.",
          axis: "cleopatra",
        },
        {
          text: "Say which option you think is right, even if it makes the room go quiet.",
          axis: "joan",
        },
        {
          text: "Call the decision, name the next step, and get everyone out on time.",
          axis: "napoleon",
        },
      ],
    },
    {
      prompt: "You have two hours to give a presentation on something you know well. You:",
      options: [
        {
          text: "Rehearse the opening and think about how you want the room to read you.",
          axis: "cleopatra",
        },
        {
          text: "Build one visual that explains the idea better than the slides do.",
          axis: "leonardo",
        },
        {
          text: "Open with a story from somewhere far away that makes the point land.",
          axis: "marco",
        },
        {
          text: "Check every number twice and keep the slides plain.",
          axis: "marie",
        },
      ],
    },
    {
      prompt: "A friend's side project is stuck and they ask for ten minutes of your help. You:",
      options: [
        {
          text: "Remind them why it matters, then sit beside them while they restart.",
          axis: "joan",
        },
        {
          text: "Ask what it looked like before it broke, then sketch two or three fixes.",
          axis: "leonardo",
        },
        {
          text: "Ask them to walk through the steps; the bug is usually in a rule they skipped.",
          axis: "ada",
        },
        {
          text: "Take the boring setup step off their hands and hand it back clean.",
          axis: "marie",
        },
      ],
    },
    {
      prompt:
        "You inherit a mess at work: bad notes, missed deadlines, and one angry client. You:",
      options: [
        {
          text: "Triage the pile, hand out assignments, and set a deadline that holds.",
          axis: "napoleon",
        },
        {
          text: "Rebuild the tracking system so the same mess can't happen twice.",
          axis: "ada",
        },
        {
          text: "Work through the backlog one clean item at a time.",
          axis: "marie",
        },
        {
          text: "Call the angriest client yourself before anyone drafts a polite email.",
          axis: "cleopatra",
        },
      ],
    },
    {
      prompt: "A new neighbor moves in, and the first block meeting is next week. You:",
      options: [
        {
          text: "Ask where they came from and trade stories about the neighborhood.",
          axis: "marco",
        },
        {
          text: "Ask what they're building in the yard and stay to watch.",
          axis: "leonardo",
        },
        {
          text: "Go to the meeting and ask the question nobody wants to ask.",
          axis: "joan",
        },
        {
          text: "Invite them to the block party and introduce them to the people who decide things.",
          axis: "cleopatra",
        },
      ],
    },
    {
      prompt: "You are planning a long weekend with three friends. You:",
      options: [
        {
          text: "Build the itinerary, set the budget, and name a departure time.",
          axis: "napoleon",
        },
        {
          text: "Check the details a week early, pack the boring stuff, and bring the first-aid kit.",
          axis: "marie",
        },
        {
          text: "Make a shared spreadsheet with tabs for transit, food, and money.",
          axis: "ada",
        },
        {
          text: "Pick the destination because of one strange thing you want to see.",
          axis: "marco",
        },
      ],
    },
    {
      prompt: "A rumor about you is making the rounds at work. You:",
      options: [
        {
          text: "Decide how the story should be told, then get in front of the right people first.",
          axis: "cleopatra",
        },
        {
          text: "Ask the person who started it what they meant, in front of everyone.",
          axis: "joan",
        },
        {
          text: "Tell the better version, with a detail that makes people laugh and move on.",
          axis: "marco",
        },
        {
          text: "Watch who repeats it and what they get out of repeating it.",
          axis: "leonardo",
        },
      ],
    },
    {
      prompt: "A hard problem has sat on your desk for a week. You:",
      options: [
        {
          text: "Draw it from scratch and follow whichever detail looks wrong.",
          axis: "leonardo",
        },
        {
          text: "Restate it as a set of rules and look for the contradiction.",
          axis: "ada",
        },
        {
          text: "Block out two quiet hours and test one small piece at a time.",
          axis: "marie",
        },
        {
          text: "Pick the most likely fix and ship it before the week ends.",
          axis: "napoleon",
        },
      ],
    },
    {
      prompt: "You're handed a group you know nothing about, and the first meeting is in an hour. You:",
      options: [
        {
          text: "Say why you're there, ask for their trust, and get to work.",
          axis: "joan",
        },
        {
          text: "Set roles, goals, and a first deadline before anyone can stall.",
          axis: "napoleon",
        },
        {
          text: "Learn each person's name and the thing they care about before you ask for anything.",
          axis: "cleopatra",
        },
        {
          text: "Ask what other teams have tried and borrow the best idea.",
          axis: "marco",
        },
      ],
    },
    {
      prompt: "You have one evening to yourself and no one to answer to. You:",
      options: [
        {
          text: "Finish the small thing you started a month ago.",
          axis: "marie",
        },
        {
          text: "Fall into a rabbit hole about how something works.",
          axis: "leonardo",
        },
        {
          text: "Write a short system for the problem you keep turning over.",
          axis: "ada",
        },
        {
          text: "Call a friend in another city and make a plan to visit.",
          axis: "marco",
        },
      ],
    },
    {
      prompt: "Your group is about to pick the safe, boring option for the third time. You:",
      options: [
        {
          text: "Name a place that tried the brave option and came back with a result.",
          axis: "marco",
        },
        {
          text: "Make the case for the braver option, plainly, and let the room decide.",
          axis: "joan",
        },
        {
          text: "Work the room before the vote and give the brave option a better story.",
          axis: "cleopatra",
        },
        {
          text: "Pick the bold path, assign the first steps, and start the clock.",
          axis: "napoleon",
        },
      ],
    },
    {
      prompt: "You are handed a vague assignment with a tight deadline. You:",
      options: [
        {
          text: "Write the spec that turns the vague request into a clear structure.",
          axis: "ada",
        },
        {
          text: "Define the deliverable, cut the extras, and set a schedule.",
          axis: "napoleon",
        },
        {
          text: "Ask what actually matters, then work backward from that.",
          axis: "joan",
        },
        {
          text: "Make a rough prototype to find out what the thing wants to be.",
          axis: "leonardo",
        },
      ],
    },
  ],
  results: [
    {
      axis: "cleopatra",
      label: "Cleopatra",
      name: "The Room-Turner",
      hook: "You read the room first, then give it a story to follow.",
      summary:
        "You notice who is uncomfortable, who is unconvinced, and who needs to be moved somewhere else. You know that the first version of a story is hard to replace, so you take care with yours. That instinct is useful in negotiations, launches, and awkward dinners. The cost is that you can start managing a room when you only needed to be in it, and people may wonder which version of you is off duty. Let someone see the unscripted take. It is usually the better one.",
      traits: ["Reads the room", "Frames the pitch", "Owns the entrance"],
      color: "#FFD24A",
      shareLine:
        "I got Cleopatra, The Room-Turner, on Which Historical Figure Are You? The president who shares it: John F. Kennedy.",
    },
    {
      axis: "leonardo",
      label: "Leonardo da Vinci",
      name: "The Notebook Mind",
      hook: "You follow the question, not the agenda, and one question keeps opening another.",
      summary:
        "You are curious in a way that disrupts a to-do list. You notice how a hinge works, why the recipe failed, and what the building across the street used to be. One answer raises four better questions, and you are interested in all of them. That makes you good at connecting things other people keep in separate boxes. The cost is the stack of almost-finished projects and the feeling that the interesting part is always the next one. Pick one notebook and finish a page. The work gets real when it survives the novelty.",
      traits: ["Asks better questions", "Connects odd things", "Ships eventually"],
      color: "#9CC9FF",
      shareLine:
        "I got Leonardo da Vinci, The Notebook Mind, on Which Historical Figure Are You? The president who shares it: Barack Obama.",
    },
    {
      axis: "joan",
      label: "Joan of Arc",
      name: "The First Volunteer",
      hook: "You say the thing out loud, then pick up the hard part.",
      summary:
        "You have a low tolerance for hedging and a high tolerance for being the first one to move. When a group circles a problem, you name it, ask what is actually needed, and offer to do that part. You do not need a title to start. That gets things unstuck. The cost is that certainty can arrive before all the facts do, and you can wear yourself down proving you meant it. You do not have to pass a test to be taken seriously. Let other people carry some of the weight before you burn out on your own.",
      traits: ["Moves first", "Says it plainly", "Carries the load"],
      color: "#FF6B6B",
      shareLine:
        "I got Joan of Arc, The First Volunteer, on Which Historical Figure Are You? The president who shares it: Abraham Lincoln.",
    },
    {
      axis: "ada",
      label: "Ada Lovelace",
      name: "The Pattern Translator",
      hook: "You see the rule behind the mess before anyone else does.",
      summary:
        "You are good at hearing a messy process and pulling out the rules underneath it. You notice when two things are the same problem wearing different names, and you can describe a system that does not exist yet. That makes you the person who explains the machine while everyone else is still arguing about the cover. The cost is impatience. Once you see the structure, a slow meeting feels like a waste of everyone's afternoon. Not everyone needs the whole diagram at once. Give them the first step, then the map. The idea lands better when it has a door.",
      traits: ["Finds the rule", "Builds the map", "Thinks ahead"],
      color: "#B9A4FF",
      shareLine:
        "I got Ada Lovelace, The Pattern Translator, on Which Historical Figure Are You? The president who shares it: Franklin D. Roosevelt.",
    },
    {
      axis: "marco",
      label: "Marco Polo",
      name: "The Long Way Home",
      hook: "You take the detour, then bring back a better story.",
      summary:
        "You are the person who goes to find out, not just to say you went. You talk to the driver, try the questionable snack, and come back with a map in your head that no itinerary could have produced. That makes you a natural bridge between places, teams, and people who did not know they should be talking. The cost is that ordinary life can start to feel like a waiting room for the next departure, and your stories can grow at the edges. Stay somewhere long enough to be known. The view is not the only thing worth reporting.",
      traits: ["Takes the detour", "Talks to strangers", "Collects routes"],
      color: "#FFB067",
      shareLine:
        "I got Marco Polo, The Long Way Home, on Which Historical Figure Are You? The president who shares it: Ronald Reagan.",
    },
    {
      axis: "marie",
      label: "Marie Curie",
      name: "The Slow Proof",
      hook: "You stay with the boring part until it tells the truth.",
      summary:
        "You respect work that does not look impressive. You label the samples, check the numbers, let it fail, and go back in. When a result is going to take months, you are the one still there in week six. That kind of patience is rarer than talent. The cost is that you can confuse steady effort with being needed, and put your own life off until the work is finished. It does not finish. Let a friend see the rough version, and take the afternoon. The proof can wait a few hours. You should not have to.",
      traits: ["Trusts the process", "Runs it again", "Skips the applause"],
      color: "#9CE0C2",
      shareLine:
        "I got Marie Curie, The Slow Proof, on Which Historical Figure Are You? The president who shares it: Theodore Roosevelt.",
    },
    {
      axis: "napoleon",
      label: "Napoleon Bonaparte",
      name: "The Grand Plan",
      hook: "You turn a vague goal into a map with deadlines.",
      summary:
        "You are not satisfied with good intentions. You make the list, set the order, and move before the group has finished introducing itself. That sense of direction makes you the person others follow when nobody knows what to do next. It also makes you hard to argue with once your plan is on the whiteboard. The cost is that confidence can outrun feedback, and you can end up carrying a plan that needed fewer grand gestures and more check-ins. Write down the objective, then ask someone to try to break the plan. If it survives, it gets to move.",
      traits: ["Makes the plan", "Sets the pace", "Thinks in maps"],
      color: "#FFB7C9",
      shareLine:
        "I got Napoleon Bonaparte, The Grand Plan, on Which Historical Figure Are You? The president who shares it: George Washington.",
    },
  ],
  faqs: [
    {
      question: "What is the Which Historical Figure Are You? quiz?",
      answer:
        "It is a fourteen-question personality quiz that matches your answers to one of seven historical figures. The figures are used as archetypes, not as historical profiles: Cleopatra, Leonardo da Vinci, Joan of Arc, Ada Lovelace, Marco Polo, Marie Curie, and Napoleon Bonaparte. It is entertainment, not a history exam, a political survey, or a claim of historical authority.",
      plainAnswer:
        "It is a fourteen-question personality quiz that matches your answers to one of seven historical figures. The figures are used as archetypes, not as historical profiles: Cleopatra, Leonardo da Vinci, Joan of Arc, Ada Lovelace, Marco Polo, Marie Curie, and Napoleon Bonaparte. It is entertainment, not a history exam, a political survey, or a claim of historical authority.",
    },
    {
      question: "How many questions are there, and how long does it take?",
      answer:
        "Fourteen questions, four options each, and no timer. Most people finish in about two minutes. You can change a previous answer before the result appears. The test saves your progress in this browser, so you can leave and come back without starting over.",
      plainAnswer:
        "Fourteen questions, four options each, and no timer. Most people finish in about two minutes. You can change a previous answer before the result appears. The test saves your progress in this browser, so you can leave and come back without starting over.",
    },
    {
      question: "What do I get at the end?",
      answer:
        "One historical figure, a named pattern, a short summary, three traits, and the US president who shares the pattern. You can also download a square or tall share card, copy the result link, or copy the caption. The result is a lens, not a verdict.",
      plainAnswer:
        "One historical figure, a named pattern, a short summary, three traits, and the US president who shares the pattern. You can also download a square or tall share card, copy the result link, or copy the caption. The result is a lens, not a verdict.",
    },
    {
      question: "Is this accurate, or is it a diagnosis?",
      answer:
        "It is not a diagnosis, and it is not accurate in a clinical sense. This is entertainment and personality, not a psychological test, a history exam, a political survey, or a claim of historical authority. The result describes a pattern in your answers. If it does not fit, retake the test or use it as a conversation starter.",
      plainAnswer:
        "It is not a diagnosis, and it is not accurate in a clinical sense. This is entertainment and personality, not a psychological test, a history exam, a political survey, or a claim of historical authority. The result describes a pattern in your answers. If it does not fit, retake the test or use it as a conversation starter.",
    },
    {
      question: "Is it free? Do I need to sign up?",
      answer:
        "It is free, and there is no account, email, or newsletter. Your answers stay in this browser, and you can clear them whenever you want. The result appears immediately, with no sign-up wall and no waiting room.",
      plainAnswer:
        "It is free, and there is no account, email, or newsletter. Your answers stay in this browser, and you can clear them whenever you want. The result appears immediately, with no sign-up wall and no waiting room.",
    },
    {
      question: "Can I share my result?",
      answer:
        "Yes. After you finish, you can copy the result link, copy the caption, use the Share button, or download a square or tall card. The cards are generated in your browser. Send one to a friend and compare which figures you get.",
      plainAnswer:
        "Yes. After you finish, you can copy the result link, copy the caption, use the Share button, or download a square or tall card. The cards are generated in your browser. Send one to a friend and compare which figures you get.",
    },
    {
      question: "What does the president pairing mean?",
      answer:
        'Every result has one fixed president partner on the US President Quiz, such as Cleopatra with John F. Kennedy, Joan of Arc with Abraham Lincoln, and Ada Lovelace with Franklin D. Roosevelt. The pairing is not scored from your answers; it is a second lens. <a href="/quizzes/us-president-quiz/">Take the US President Quiz</a> to see the full list and meet your match.',
      plainAnswer:
        "Every result has one fixed president partner on the US President Quiz, such as Cleopatra with John F. Kennedy, Joan of Arc with Abraham Lincoln, and Ada Lovelace with Franklin D. Roosevelt. The pairing is not scored from your answers; it is a second lens. Take the US President Quiz to see the full list and meet your match.",
    },
    {
      question: "Do I need to know the history to take it?",
      answer:
        "No. The questions are everyday scenes, not dates, battles, or trivia. The figures are shorthand for seven working styles, and each summary describes a pattern in your answers rather than a biography. It is entertainment, not a history lesson, and no quotes are attributed to anyone.",
      plainAnswer:
        "No. The questions are everyday scenes, not dates, battles, or trivia. The figures are shorthand for seven working styles, and each summary describes a pattern in your answers rather than a biography. It is entertainment, not a history lesson, and no quotes are attributed to anyone.",
    },
  ],
  crossTest: {
    label: "US President Quiz",
    href: "/quizzes/us-president-quiz/",
    cta: "Take the US President Quiz",
  },
  resultKindLabel: "Your historical figure",
  resultRelationLabel: "The president who shares it",
  ogImage: "/og/which-historical-figure-are-you.png",
  page: {
    how: {
      eyebrow: "How it works",
      title: "How the test works",
      steps: [
        {
          title: "Pick the answer you'd actually choose.",
          body: "Each question is an ordinary scene: a stalled meeting, a rumor at work, a free Saturday, a vague assignment. Choose the behavior that fits you on a normal Tuesday, not the one that sounds most impressive.",
        },
        {
          title: "The test counts which pattern shows up most.",
          body: "Every answer adds to one of seven figures: Cleopatra, Leonardo da Vinci, Joan of Arc, Ada Lovelace, Marco Polo, Marie Curie, or Napoleon Bonaparte. The highest count becomes your result. There are no percentages and no ranking of historical importance.",
        },
        {
          title: "Read your result and meet its president.",
          body: "You get one figure, a named pattern, three traits, and a fixed president partner. The president is not a prediction or a score. It is a second lens to try on, and it has its own questions on the other test.",
        },
      ],
      callout: {
        label: "The pairing",
        title: "A figure is a frame, not a forecast.",
        body: "Each figure has one fixed president partner on the US President Quiz, from Cleopatra and John F. Kennedy to Napoleon Bonaparte and George Washington. The pairing is not calculated from your answers. It is a second question to hold next to the first one.",
        extra:
          "No historical knowledge is required. The figures are used as shorthand for seven working styles, not as a biography test or a claim about what any real person would do.",
        linkLabel: "Take the US President Quiz",
        linkHref: "/quizzes/us-president-quiz/",
      },
      note: "This is an entertainment and personality quiz, not a history exam, a political survey, or a claim of historical authority. There are no quotes here and none are attributed to anyone. The result describes a pattern in your answers. If it does not fit, retake the test or read the other figure cards and see which one comes closer.",
    },
    results: {
      eyebrow: "The seven",
      title: "Seven figures, seven working patterns",
      intro:
        "These cards describe the seven patterns the test can return. They are not a ranking, and they are not claims about what those people were actually like. Read them as sketches: each one has a useful move and a bill that comes with it. Your result comes from your answers, not from whichever card you like best.",
    },
    more: {
      eyebrow: "More from FunQuiz",
      title: "More tests",
      intro:
        "The US President Quiz is the paired test for this one. Take it and compare the two results. Other FunQuiz tests use their own questions and their own scoring.",
    },
    faqTitle: "Which Historical Figure Are You? FAQ",
  },
};
