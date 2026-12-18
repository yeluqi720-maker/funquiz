import type { Quiz } from "./quiz-types";

export const fourthWingQuiz: Quiz = {
  slug: "fourth-wing-dragon",
  kind: "fourth-wing",
  seoTitle: "Fourth Wing Dragon Quiz: Which Dragon Would Choose You?",
  seoDescription:
    "Take the unofficial Fourth Wing Dragon Quiz: 14 questions, seven original dragon archetypes, and the group-chat role your rider would claim.",
  h1: "Fourth Wing Dragon Quiz",
  heroEyebrow: "14 questions · about 2 minutes",
  heroSubtitle:
    "Fourteen scenes from a rider's first year at war college, with none of the actual dying. Pick what you'd really do and find out which original dragon archetype would choose you.",
  heroPrimaryCta: "Start the test",
  heroSecondaryText: "Or take the Group Chat Role Quiz",
  heroSecondaryHref: "/quizzes/group-chat-role/",
  trustLine: "Free. No sign-up. No email.",
  quizHeading: "Which dragon would choose you?",
  quizIntro:
    "Fourteen quick scenes from rider training. Pick the reaction you'd actually have, not the one that sounds best. No timer, no wrong answers, no fandom points.",
  axes: [
    {
      id: "storm",
      label: "The Storm Dragon",
      pair: "chaos-agent",
      pairLabel: "The Chaos Agent",
      blurb: "Loud front, early arrival, no standing still.",
      color: "#7C9CFF",
    },
    {
      id: "shadow",
      label: "The Shadow Dragon",
      pair: "ghost",
      pairLabel: "The Ghost",
      blurb: "Quiet, observant, and already near the exit.",
      color: "#6D5A8D",
    },
    {
      id: "ember",
      label: "The Ember Dragon",
      pair: "hype-person",
      pairLabel: "The Hype Person",
      blurb: "Warm, loud, and impossible to keep at a low simmer.",
      color: "#FF6B4A",
    },
    {
      id: "tide",
      label: "The Tide Dragon",
      pair: "therapist",
      pairLabel: "The Group Therapist",
      blurb: "Calm on top, a strong pull underneath.",
      color: "#45B3B7",
    },
    {
      id: "frost",
      label: "The Frost Dragon",
      pair: "organizer",
      pairLabel: "The Organizer",
      blurb: "Exact, early, and hard to rattle.",
      color: "#A9DBFF",
    },
    {
      id: "gold",
      label: "The Gold Dragon",
      pair: "meme-dealer",
      pairLabel: "The Meme Dealer",
      blurb: "Bright, quick, and always halfway into the next thing.",
      color: "#F4B43E",
    },
    {
      id: "bone",
      label: "The Bone Dragon",
      pair: "overthinker",
      pairLabel: "The Overthinker",
      blurb: "Patient, precise, and still holding the old evidence.",
      color: "#D8CDBB",
    },
  ],
  questions: [
    {
      prompt:
        "It's your first morning at the war college. You're handed a map, a schedule, and a room key. You:",
      options: [
        {
          text: "Read the schedule twice and make a list of what the map doesn't explain.",
          axis: "bone",
        },
        {
          text: "Unpack, label your gear, and walk the route to the flight field before lunch.",
          axis: "frost",
        },
        {
          text: "Find the loudest table in the dining hall and introduce yourself to everyone at it.",
          axis: "ember",
        },
        {
          text: "Trade a snack bar for directions to the one place the map left out: lunch.",
          axis: "gold",
        },
      ],
    },
    {
      prompt: "A new rule on the flight field sounds pointless. You:",
      options: [
        {
          text: "Follow it for now and watch who else thinks it's pointless.",
          axis: "shadow",
        },
        {
          text: "Ask the instructor in front of everyone why it's there.",
          axis: "storm",
        },
        {
          text: "Look up where the rule came from and whether it's ever mattered.",
          axis: "bone",
        },
        {
          text: "Follow it exactly and build your routine around it.",
          axis: "frost",
        },
      ],
    },
    {
      prompt:
        "Your flight's practice hours get cut in half a week before a big assessment. You:",
      options: [
        {
          text: "Check on the people who've gone quiet; they're usually the ones who saw this coming.",
          axis: "tide",
        },
        {
          text: "Get a group chat going and turn the whole thing into a reason to show up.",
          axis: "ember",
        },
        {
          text: "Rebuild the training plan around the new hours before anyone else reacts.",
          axis: "frost",
        },
        {
          text: "Go find the instructor who signed off and ask them to change it.",
          axis: "storm",
        },
      ],
    },
    {
      prompt:
        "A rumor about someone in your flight is making the rounds at dinner. You:",
      options: [
        {
          text: "Add an obviously fake version so everyone starts laughing at the rumor itself.",
          axis: "gold",
        },
        {
          text: "Leave before you're asked to weigh in and find out what's true later.",
          axis: "shadow",
        },
        {
          text: "Ask the table who started it before the story gets another day old.",
          axis: "storm",
        },
        {
          text: "Defend the person's name before anyone finishes the sentence.",
          axis: "ember",
        },
      ],
    },
    {
      prompt: "You have one free evening before assessment day. You:",
      options: [
        {
          text: "Find the hardest sparring partner and get one more round in.",
          axis: "storm",
        },
        {
          text: "Pull together a card game that runs later than it should.",
          axis: "gold",
        },
        {
          text: "Spend the hour with the person who's clearly nervous and let them talk.",
          axis: "tide",
        },
        {
          text: "Read the drill manual until you know which page you'll need tomorrow.",
          axis: "bone",
        },
      ],
    },
    {
      prompt:
        "A practice flight goes wrong: a strap snaps and the formation breaks apart. You:",
      options: [
        {
          text: "Call the count, check everyone is up, and fix the part of the plan that failed.",
          axis: "frost",
        },
        {
          text: "Get the two people who are panicking to breathe before anyone moves.",
          axis: "tide",
        },
        {
          text: "Make a dry joke that gives the group something to do besides panic.",
          axis: "gold",
        },
        {
          text: "Hang back, find the dragon on the ridge, and figure out what it's watching.",
          axis: "shadow",
        },
      ],
    },
    {
      prompt:
        "A new candidate arrives two weeks late, and the dining hall goes quiet. You:",
      options: [
        {
          text: "Make room at your table and ask them to sit down before the silence gets worse.",
          axis: "ember",
        },
        {
          text: "Ask three questions and keep the answers in mind for later.",
          axis: "bone",
        },
        {
          text: "Let them find their own seat and keep an eye on who talks to them.",
          axis: "shadow",
        },
        {
          text: "Catch their eye and nod at the empty seat, then let them decide when to come over.",
          axis: "tide",
        },
      ],
    },
    {
      prompt:
        "An inspection packet lands on your bunk with a note: due at dawn. You:",
      options: [
        {
          text: "Race through it with your bunkmate, mostly to see who finishes first.",
          axis: "ember",
        },
        {
          text: "Make a deal to trade a favor for the boring half, if someone else is good at it.",
          axis: "gold",
        },
        {
          text: "Check every line twice and write down the ones that don't make sense.",
          axis: "bone",
        },
        {
          text: "Print a checklist, finish the packet before dinner, and file your copy.",
          axis: "frost",
        },
      ],
    },
    {
      prompt:
        "The flight you wanted posts its short list, and your name isn't on it. You:",
      options: [
        {
          text: "Get the scoring rubric and work out where the points actually went.",
          axis: "bone",
        },
        {
          text: "Ask for the breakdown, plan the next attempt, and put the plan on the wall.",
          axis: "frost",
        },
        {
          text: "Read the list once, then leave before anyone can watch your face.",
          axis: "shadow",
        },
        {
          text: "Ask the instructor for a rematch before you cool down.",
          axis: "storm",
        },
      ],
    },
    {
      prompt: "You save a seat at dinner and a stranger sits in it. You:",
      options: [
        {
          text: "Point out that the seat is saved and wait for them to move.",
          axis: "frost",
        },
        {
          text: "Say it loud enough for the whole table to hear.",
          axis: "storm",
        },
        {
          text: "Check whether they're having a worse day than you before you make it a thing.",
          axis: "tide",
        },
        {
          text: "Make a joke of it and fold them into the table.",
          axis: "ember",
        },
      ],
    },
    {
      prompt:
        "A friend wants to sign up for a flight path that's clearly above their level. You:",
      options: [
        {
          text: "Tell them to go for it, then ask to be on the same flight.",
          axis: "storm",
        },
        {
          text: "Give them the full pep talk and promise to be there when it goes sideways.",
          axis: "ember",
        },
        {
          text: "Walk them through the five worst outcomes in a voice that makes them laugh.",
          axis: "gold",
        },
        {
          text: "Tell them what you'll do if it goes wrong, then let them choose.",
          axis: "shadow",
        },
      ],
    },
    {
      prompt: "Your flight is arguing over a new drill formation. You:",
      options: [
        {
          text: "Ask the person who hasn't spoken yet what they see.",
          axis: "tide",
        },
        {
          text: "Open the map and point to the part of the plan that doesn't add up.",
          axis: "bone",
        },
        {
          text: "Say the problem out loud and push for a different formation now.",
          axis: "storm",
        },
        {
          text: "Get everyone laughing, then slip in the idea you actually came to say.",
          axis: "gold",
        },
      ],
    },
    {
      prompt: "A dragon you've never met watches you from across the field. You:",
      options: [
        {
          text: "Start talking to it. Quietly. You've got nothing else planned for the next minute.",
          axis: "gold",
        },
        {
          text: "Stand at the edge of the field and let it look. If it wants you, it can come over.",
          axis: "shadow",
        },
        {
          text: "Run through the approach steps in your head and follow them in order.",
          axis: "frost",
        },
        {
          text: "Watch where its attention goes, then shift your weight to match.",
          axis: "tide",
        },
      ],
    },
    {
      prompt: "The final trial ends, and you're still standing. You:",
      options: [
        {
          text: "Tell one person, then go find a quiet place to sit with it.",
          axis: "shadow",
        },
        {
          text: "Check on the two people who had a harder week than you.",
          axis: "tide",
        },
        {
          text: "Get everyone together and retell the worst parts until they're funny.",
          axis: "ember",
        },
        {
          text: "Write it down while you still remember the details you'll want later.",
          axis: "bone",
        },
      ],
    },
  ],
  results: [
    {
      axis: "storm",
      label: "The Storm Dragon",
      name: "The First Thunder",
      hook: "You arrive before the forecast does, and the room adjusts.",
      summary:
        "You move first. When a plan stalls or a conversation goes soft, you are the one who says something, changes the plan, or volunteers before anyone has checked the risk. That gets things moving, and people follow weather like yours because it is better than waiting. The cost is the trail of rearranged schedules and startled faces you leave behind. You can be loud without making everyone else brace for the next front. Slow down for one honest question before you take the room.",
      traits: ["Acts first", "Makes weather", "Loud on purpose"],
      color: "#7C9CFF",
      shareLine:
        "I got The Storm Dragon, The First Thunder, on the Fourth Wing Dragon Quiz. My rider's group-chat role? The Chaos Agent.",
    },
    {
      axis: "shadow",
      label: "The Shadow Dragon",
      name: "The Quiet Exit",
      hook: "You know where the door is and rarely feel the need to mention it.",
      summary:
        "You watch before you join. A new room, a loud argument, a dragon that has already decided it doesn't like you: you take the exit into account and then choose whether to stay. That makes you hard to corner and good at noticing what everyone else walked past. The cost is that your silence reads as agreement or distance, and you leave before people get a chance to know you. You don't owe anyone a speech. You could still tell one person where you went.",
      traits: ["Watches the door", "Keeps it close", "Leaves early"],
      color: "#6D5A8D",
      shareLine:
        "I got The Shadow Dragon, The Quiet Exit, on the Fourth Wing Dragon Quiz. My rider's group-chat role? The Ghost.",
    },
    {
      axis: "ember",
      label: "The Ember Dragon",
      name: "The Kept Flame",
      hook: "You are the reason the group chat still has a pulse.",
      summary:
        "You run warm. You notice when the group's energy drops and do something about it: a dumb joke, a pep talk, a last-minute plan that drags everyone outside. That heat makes people braver, and it means nobody has to be excited alone. The cost is that you flare first and think later. When the room doesn't match your temperature, you take it personally or burn through your own fuel keeping everyone else lit. You can let the fire bank for a night and still be someone's favorite spark.",
      traits: ["Runs hot", "Rallies people", "Restarts fast"],
      color: "#FF6B4A",
      shareLine:
        "I got The Ember Dragon, The Kept Flame, on the Fourth Wing Dragon Quiz. My rider's group-chat role? The Hype Person.",
    },
    {
      axis: "tide",
      label: "The Tide Dragon",
      name: "The Slow Undertow",
      hook: "You read the mood of a room before anyone else has named it.",
      summary:
        "You notice the undercurrent. You can tell who is about to cry, who is pretending the meeting is fine, and which argument is actually about something older. People relax around you and then tell you things they didn't plan to share. The cost is that you take a lot of weather home with you, and your own needs get pushed under the surface until they come back as a surprising wave. You are allowed to say what you need out loud. The tide can turn without swallowing the shore.",
      traits: ["Reads the room", "Gives space", "Holds a lot"],
      color: "#45B3B7",
      shareLine:
        "I got The Tide Dragon, The Slow Undertow, on the Fourth Wing Dragon Quiz. My rider's group-chat role? The Group Therapist.",
    },
    {
      axis: "frost",
      label: "The Frost Dragon",
      name: "The Sharp Pencil",
      hook: "You have a plan, a backup, and a note about both.",
      summary:
        "You prefer a clean line to a dramatic one. You read the brief, arrive early, label the box, and bring the thing everyone else forgot. That steadiness makes you the person people hand the serious work to, and it protects more than a few people from their own last-minute scramble. The cost is that surprises read as failures to you, and being the one who always has the plan can leave little room for anyone to return the favor. Let the plan absorb one unexpected thing. It can still hold.",
      traits: ["Plan B", "Arrives early", "Keeps a list"],
      color: "#A9DBFF",
      shareLine:
        "I got The Frost Dragon, The Sharp Pencil, on the Fourth Wing Dragon Quiz. My rider's group-chat role? The Organizer.",
    },
    {
      axis: "gold",
      label: "The Gold Dragon",
      name: "The Shiny Detour",
      hook: "You can turn a flat room into a story before the drinks arrive.",
      summary:
        "You find the angle. You are the one who knows a guy, spots the weird detail, and makes a tense table laugh hard enough to try the conversation again. Your charm opens doors, and your attention makes people feel chosen for a minute. The cost is that you use the joke to leave when things get heavy, and the next shiny thing often gets your loyalty before the person in front of you does. You don't have to be serious all night. Just stay for one honest minute before the next exit.",
      traits: ["Finds the angle", "Fast talker", "Knows a guy"],
      color: "#F4B43E",
      shareLine:
        "I got The Gold Dragon, The Shiny Detour, on the Fourth Wing Dragon Quiz. My rider's group-chat role? The Meme Dealer.",
    },
    {
      axis: "bone",
      label: "The Bone Dragon",
      name: "The Second Guess",
      hook: "You already thought of the thing everyone will say tomorrow.",
      summary:
        "You keep details the way other people keep receipts. You remember who said what, notice when a story doesn't add up, and keep asking the follow-up question until it does. That makes you useful when the problem is subtle or old, and you rarely fall for a confident answer with no evidence under it. The cost is that you can stay in the file room while the decision is being made. Not every conversation needs a second pass. You can bring the one detail that matters and let the rest go.",
      traits: ["Notices the flaw", "Long memory", "Checks again"],
      color: "#D8CDBB",
      shareLine:
        "I got The Bone Dragon, The Second Guess, on the Fourth Wing Dragon Quiz. My rider's group-chat role? The Overthinker.",
    },
  ],
  faqs: [
    {
      question: "What is the Fourth Wing Dragon Quiz?",
      answer:
        "It is an unofficial fan quiz that matches you with one of seven original dragon archetypes. Each dragon is paired with a rider's group-chat role from a separate FunQuiz test. It is written for fans, but you do not need to have read the books to take it.",
      plainAnswer:
        "It is an unofficial fan quiz that matches you with one of seven original dragon archetypes. Each dragon is paired with a rider's group-chat role from a separate FunQuiz test. It is written for fans, but you do not need to have read the books to take it.",
    },
    {
      question: "How many questions is it, and how long does it take?",
      answer:
        "There are 14 questions with four options each. Most people finish in about two minutes. There is no timer, and you can go back to change an answer before you finish. Your progress is saved in this browser. The questions are about habits, not plot details.",
      plainAnswer:
        "There are 14 questions with four options each. Most people finish in about two minutes. There is no timer, and you can go back to change an answer before you finish. Your progress is saved in this browser. The questions are about habits, not plot details.",
    },
    {
      question: "What do I get at the end?",
      answer:
        "You get one dragon result with a short summary, three traits, and its fixed group-chat role. You can share a result link or download a square or tall card. The role is a separate lens, not part of the score.",
      plainAnswer:
        "You get one dragon result with a short summary, three traits, and its fixed group-chat role. You can share a result link or download a square or tall card. The role is a separate lens, not part of the score.",
    },
    {
      question: "Is the result accurate? Is this a diagnosis?",
      answer:
        "No. It is a personality-style fan quiz, not a diagnosis, a psychological assessment, or a prediction. If the result sounds like you, take it as a playful mirror. If it doesn't, retake it, change your answers, or ignore it.",
      plainAnswer:
        "No. It is a personality-style fan quiz, not a diagnosis, a psychological assessment, or a prediction. If the result sounds like you, take it as a playful mirror. If it doesn't, retake it, change your answers, or ignore it.",
    },
    {
      question: "Is the test free? Do I need an account?",
      answer:
        "It is free, with no sign-up, email, or account. Your answers stay in your browser and you can clear them at any time. Nothing is stored on a server. There is no newsletter and no profile to delete.",
      plainAnswer:
        "It is free, with no sign-up, email, or account. Your answers stay in your browser and you can clear them at any time. Nothing is stored on a server. There is no newsletter and no profile to delete.",
    },
    {
      question: "Can I share my result?",
      answer:
        "Yes. After you finish, you can send the result link to a friend or download a share card for a post. You can also copy just the caption text. The link carries the result in the page address. Nothing is public unless you choose to post it.",
      plainAnswer:
        "Yes. After you finish, you can send the result link to a friend or download a share card for a post. You can also copy just the caption text. The link carries the result in the page address. Nothing is public unless you choose to post it.",
    },
    {
      question: "What does the group-chat pairing mean?",
      answer:
        "Every dragon has one fixed partner in the group-chat test. For example, Storm Dragon pairs with The Chaos Agent, and Tide Dragon pairs with The Group Therapist. The pairing is not calculated from this quiz. You can <a href=\"/quizzes/group-chat-role/\">take the Group Chat Role Quiz</a> and compare your two results.",
      plainAnswer:
        "Every dragon has one fixed partner in the group-chat test. For example, Storm Dragon pairs with The Chaos Agent, and Tide Dragon pairs with The Group Therapist. The pairing is not calculated from this quiz. You can take the Group Chat Role Quiz and compare your two results.",
    },
    {
      question: "Are these the dragons from the books?",
      answer:
        "No. These seven dragon archetypes are original to this unofficial fan quiz. It is not affiliated with Rebecca Yarros or her publisher, and it uses no official characters or art from the books. The result is for fun.",
      plainAnswer:
        "No. These seven dragon archetypes are original to this unofficial fan quiz. It is not affiliated with Rebecca Yarros or her publisher, and it uses no official characters or art from the books. The result is for fun.",
    },
  ],
  crossTest: {
    label: "Group Chat Role Quiz",
    href: "/quizzes/group-chat-role/",
    cta: "Take the Group Chat Role Quiz",
  },
  resultKindLabel: "Your dragon",
  resultRelationLabel: "Your rider's group-chat role",
  ogImage: "/og/fourth-wing-dragon-quiz.png",
  page: {
    how: {
      eyebrow: "How it works",
      title: "How the dragon test works",
      steps: [
        {
          title: "Pick the reaction, not the resume",
          body: "Every scene gives you four ways to handle it. Choose the one you would actually take if nobody were watching. The test is looking for the habit underneath, not the answer that makes you sound brave.",
        },
        {
          title: "Count the seven dragons",
          body: "Each answer adds a point to one of seven original dragon archetypes. The dragon with the most points at the end is the one that picks you. There is no percentage, no ranking, and no bonus for knowing the books.",
        },
        {
          title: "Read the dragon and rider",
          body: "You get one dragon, a short summary, and three traits. The result also names the group-chat role your rider would hold on the other test. That role is fixed in advance, not scored from these answers.",
        },
      ],
      callout: {
        label: "The fine print",
        title: "Unofficial, unscientific, and original.",
        body: "This is an unofficial fan quiz. It is not affiliated with the author or publisher of Fourth Wing, and it uses no official characters, scenes, or art. The seven dragons are original archetypes written for this test. Any resemblance to a particular dragon from the books is a coincidence and a decent conversation starter.",
        extra:
          "The pairing is not a score. Each dragon points to one fixed group-chat role, so you can take the other test and see whether the pair holds. Both tests are for fun.",
        linkLabel: "Take the Group Chat Role Quiz",
        linkHref: "/quizzes/group-chat-role/",
      },
      note: "Nothing here is a diagnosis, a prediction, or a test of how well you know the series. Your answers stay in this browser, and you can retake the quiz, change an answer, or clear your local data whenever you want. If the result doesn't fit, treat it as a prompt to try again, not a ruling.",
    },
    results: {
      eyebrow: "The dragons",
      title: "Seven original dragons, briefly",
      intro:
        "These are the dragons that can pick you. Each card gives the short version and the group-chat role paired with it. The seven names are the only possible dragons. Your actual result comes from your answers, not from reading the cards. A tie is settled by one extra question.",
    },
    more: {
      eyebrow: "More tests",
      title: "Other tests on the shelf",
      intro:
        "The Group Chat Role Quiz is the fixed partner for this test. The other cards are separate quizzes with their own questions and results. You can take the pairing in either order.",
    },
    faqTitle: "Fourth Wing Dragon Quiz FAQ",
  },
};
