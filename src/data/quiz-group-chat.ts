import type { Quiz } from "./quiz-types";

export const groupChatQuiz: Quiz = {
  slug: "group-chat-role",
  kind: "group-chat",
  seoTitle: "Group Chat Role Quiz: Which Chat Type Are You?",
  seoDescription:
    "Take the Group Chat Role Quiz to see if you're the organizer, the meme dealer, the therapist, the ghost, or the chaos agent. 14 questions, no sign-up.",
  h1: "What Role Are You in the Group Chat?",
  heroH1: "Group Chat Role Quiz",
  heroEyebrow: "14 questions · about 2 minutes",
  heroSubtitle:
    "Every group chat needs someone to pick the restaurant, someone to send the link, and someone to vanish for a week. This group chat role quiz asks 14 questions to find out which job is yours.",
  heroSummary:
    "Take the Group Chat Role Quiz: 14 questions, 2 minutes, no sign-up. Pick what you would really do in 14 group-chat scenes to get one of seven roles, from organizer to chaos agent. You can copy the result link or download a card to share in the chat that inspired it.",
  heroPrimaryCta: "Start the test",
  heroSecondaryText: "Or take the Core Aesthetic Personality Quiz",
  heroSecondaryHref: "/quizzes/core-aesthetic-personality-quiz/",
  trustLine: "Free. No sign-up. No email.",
  quizHeading: "Which role do you play in the chat?",
  quizIntro:
    "Pick what you would actually do, not what sounds best on a friendship application. Fourteen questions, no timer, no wrong answers.",
  axes: [
    {
      id: "organizer",
      label: "The Organizer",
      pair: "minimal",
      pairLabel: "Minimalist",
      blurb:
        "The one who turns 'we should hang out' into a date, a place, and a calendar invite.",
      color: "#7FA7D9",
    },
    {
      id: "meme-dealer",
      label: "The Meme Dealer",
      pair: "y2k",
      pairLabel: "Y2K",
      blurb:
        "The one who answers a serious question with a screenshot and makes it the chat's new vocabulary.",
      color: "#FFD24A",
    },
    {
      id: "therapist",
      label: "The Group Therapist",
      pair: "coastal",
      pairLabel: "Coastal Grandmother",
      blurb:
        "The one who reads the pause in a message and asks the question everyone else skipped.",
      color: "#9CE0C2",
    },
    {
      id: "ghost",
      label: "The Ghost",
      pair: "dark-academia",
      pairLabel: "Dark Academia",
      blurb:
        "The one who catches up in one long scroll, drops a single line, and disappears again.",
      color: "#B9A4FF",
    },
    {
      id: "overthinker",
      label: "The Overthinker",
      pair: "cottagecore",
      pairLabel: "Cottagecore",
      blurb:
        "The one who drafts, deletes, and rereads last week's message before sending a thumbs-up.",
      color: "#FFB7C9",
    },
    {
      id: "chaos-agent",
      label: "The Chaos Agent",
      pair: "streetwear",
      pairLabel: "Streetwear",
      blurb: "The one who moves the plan at 9 p.m. and somehow makes the night better.",
      color: "#FF6B6B",
    },
    {
      id: "hype-person",
      label: "The Hype Person",
      pair: "clean",
      pairLabel: "Clean Girl",
      blurb:
        "The one who replies in all caps before anyone else and screenshots the good news.",
      color: "#FFB067",
    },
  ],
  questions: [
    {
      prompt: "Someone texts 'dinner Saturday?' at 9 a.m., and by 9:15 nobody has replied.",
      options: [
        {
          text: "I pick a place that takes six, check who's in, and send the address by noon.",
          axis: "organizer",
        },
        {
          text: "I send the menu with a caption about how we always order the same three things.",
          axis: "meme-dealer",
        },
        {
          text: "I ask whether this is the whole group or a smaller thing, since two people have been quiet.",
          axis: "therapist",
        },
        {
          text: "I heart the message and wait to see what everyone else wants to do.",
          axis: "ghost",
        },
      ],
    },
    {
      prompt: "It's 11 p.m. and a friend sends a screenshot of a message from their ex with no context.",
      options: [
        {
          text: "I reply with the worst possible gif and a one-line review of the ex.",
          axis: "meme-dealer",
        },
        {
          text: "I ask what they want to happen before we start drafting anything.",
          axis: "therapist",
        },
        {
          text: "I read it, feel bad, and decide to check in tomorrow when I can think.",
          axis: "ghost",
        },
        {
          text: "I write three possible replies, delete two, and ask if they're sure they want to send one.",
          axis: "overthinker",
        },
      ],
    },
    {
      prompt: "A friend says they're quitting their job on Monday, then sends 'jk' two minutes later.",
      options: [
        {
          text: "I check whether the 'jk' is real before I react to either version.",
          axis: "therapist",
        },
        {
          text: "I leave it on read and see if they bring it up again in person.",
          axis: "ghost",
        },
        {
          text: "I look up their next payday and make a list of reasons to stay or go.",
          axis: "overthinker",
        },
        {
          text: "I tell them to do it and offer to help draft the exit email tonight.",
          axis: "chaos-agent",
        },
      ],
    },
    {
      prompt: "A friend sends a mirror photo in a new jacket with the caption 'thoughts?'",
      options: [
        {
          text: "I like the photo and figure they already know it looks good.",
          axis: "ghost",
        },
        {
          text: "I zoom in on the stitching and ask where they found it before I say anything.",
          axis: "overthinker",
        },
        {
          text: "I tell them to wear it with the most ridiculous shoes they own.",
          axis: "chaos-agent",
        },
        {
          text: "I say it's their best purchase of the year and ask for the link immediately.",
          axis: "hype-person",
        },
      ],
    },
    {
      prompt: "A friend asks if they can bring someone new to Saturday brunch.",
      options: [
        {
          text: "I check the headcount, the reservation, and whether the place splits checks.",
          axis: "organizer",
        },
        {
          text: "I run through what the new person will think of us and whether the table is too big.",
          axis: "overthinker",
        },
        {
          text: "I say bring them, then move the whole thing to a backyard with everyone's dogs.",
          axis: "chaos-agent",
        },
        {
          text: "I say yes immediately and promise we'll be normal, which is mostly true.",
          axis: "hype-person",
        },
      ],
    },
    {
      prompt: "The group has been planning a trip for three weeks and nobody has booked a thing.",
      options: [
        {
          text: "I make a spreadsheet with dates, costs, and a deadline for everyone to vote.",
          axis: "organizer",
        },
        {
          text: "I post a screenshot of the empty poll captioned 'the itinerary has entered the chat'.",
          axis: "meme-dealer",
        },
        {
          text: "I book a motel that looked fine online and tell everyone to pack light.",
          axis: "chaos-agent",
        },
        {
          text: "I resend the photo of the beach we picked in March until people get excited again.",
          axis: "hype-person",
        },
      ],
    },
    {
      prompt: "A friend posts: 'I finally finished the thing.'",
      options: [
        {
          text: "I call instead of texting and stay on the line until I've heard the whole story.",
          axis: "hype-person",
        },
        {
          text: "I ask when the celebration is and start collecting dates for a dinner.",
          axis: "organizer",
        },
        {
          text: "I send the most obnoxious confetti image I can find and demand a speech.",
          axis: "meme-dealer",
        },
        {
          text: "I ask how it actually feels to be done, since the last few weeks sounded rough.",
          axis: "therapist",
        },
      ],
    },
    {
      prompt: "Two friends are arguing in the chat about where to eat, and it has been twenty minutes.",
      options: [
        {
          text: "I send a poll with two restaurants and a time voting stops.",
          axis: "organizer",
        },
        {
          text: "I put the menus in a bracket and name the argument after a bad reality show.",
          axis: "meme-dealer",
        },
        {
          text: "I message the quieter one privately to see if something else is going on.",
          axis: "therapist",
        },
        {
          text: "I mute the thread and plan to catch up with both of them separately later.",
          axis: "ghost",
        },
      ],
    },
    {
      prompt: "Someone asks the chat for a song to play on their first day at a new job.",
      options: [
        {
          text: "I suggest the theme from a heist movie and refuse to explain.",
          axis: "meme-dealer",
        },
        {
          text: "I ask what kind of morning they need, loud or quiet, before I pick anything.",
          axis: "therapist",
        },
        {
          text: "I wait for two people to answer, then add one song that I know they like.",
          axis: "ghost",
        },
        {
          text: "I send five options, then wonder all morning whether the sixth was the right one.",
          axis: "overthinker",
        },
      ],
    },
    {
      prompt: "A friend is in the hospital for a routine procedure and says, 'don't make it weird.'",
      options: [
        {
          text: "I ask whether they want updates in the chat or quiet check-ins, then follow that.",
          axis: "therapist",
        },
        {
          text: "I send one 'thinking of you' and wait to be told what they need.",
          axis: "ghost",
        },
        {
          text: "I reread their message to gauge how worried they really are and set a reminder to follow up.",
          axis: "overthinker",
        },
        {
          text: "I ask if we're doing matching hats for the hospital or if that's too much.",
          axis: "chaos-agent",
        },
      ],
    },
    {
      prompt: "Someone sends a voice note that is twenty minutes long.",
      options: [
        {
          text: "I skip it for now, send a quick 'same' so they know I saw it, and ask for the short version later.",
          axis: "ghost",
        },
        {
          text: "I wait until I have a quiet forty minutes and take notes halfway through.",
          axis: "overthinker",
        },
        {
          text: "I reply to the timestamps with reactions before I've even finished it.",
          axis: "chaos-agent",
        },
        {
          text: "I play it at one and a half speed and send a list of every point that was right.",
          axis: "hype-person",
        },
      ],
    },
    {
      prompt:
        "A friend is coming to a party that another friend, who isn't speaking to them, is also attending.",
      options: [
        {
          text: "I send both of them the guest list in advance and a polite way to leave by ten.",
          axis: "organizer",
        },
        {
          text: "I plan where to stand so neither of them feels abandoned, then lose sleep over the seating.",
          axis: "overthinker",
        },
        {
          text: "I put them on opposite sides of the room and assign a friend to each like it's a wedding.",
          axis: "chaos-agent",
        },
        {
          text: "I remind everyone the party is for the birthday person and change the subject to cake.",
          axis: "hype-person",
        },
      ],
    },
    {
      prompt: "A friend announces they're moving to another city in three weeks.",
      options: [
        {
          text: "I suggest we drive the truck ourselves and make a road trip of it.",
          axis: "chaos-agent",
        },
        {
          text: "I start a list of everything I'll miss and insist we do all of it before they go.",
          axis: "hype-person",
        },
        {
          text: "I ask what's already packed and split the rest among the people who offered to help.",
          axis: "organizer",
        },
        {
          text: "I send the dramatic moving announcement meme and ask if their furniture is up for grabs.",
          axis: "meme-dealer",
        },
      ],
    },
    {
      prompt: "A friend sends a screenshot of a text they've been too nervous to send.",
      options: [
        {
          text: "I tell them it's great, send it, and offer to be their alibi if it goes badly.",
          axis: "hype-person",
        },
        {
          text: "I check the date and time it needs to go out and remind them an hour before.",
          axis: "organizer",
        },
        {
          text: "I give it a dramatic reading and ask where the emoji is supposed to go.",
          axis: "meme-dealer",
        },
        {
          text: "I ask what they're most afraid the person will say back, then help them sit with the answer.",
          axis: "therapist",
        },
      ],
    },
  ],
  results: [
    {
      axis: "organizer",
      label: "The Organizer",
      name: "The Unofficial Events Department",
      hook: "You turn 'we should hang out' into a date, a place, and a reminder an hour before.",
      summary:
        "You are the reason the plan has a time attached to it. You ask who is actually coming, find the place that takes a reservation, and put the date in the calendar before enthusiasm can leak out of the thread. That reliability is invisible until it is missing, and then everyone is standing outside a closed restaurant. The cost is that the job keeps landing on you, and you can start to feel like the group's event staff instead of a guest. Let someone else book the next one, and let it be fine if the evening goes a little sideways.",
      traits: ["Has the calendar", "Sends the address", "Ends the maybe"],
      color: "#7FA7D9",
      shareLine:
        "I got The Organizer on the Group Chat Role Quiz. Apparently my matching core aesthetic is Minimalist. The calendar was a clue.",
    },
    {
      axis: "meme-dealer",
      label: "The Meme Dealer",
      name: "The Reaction Image Desk",
      hook: "You answer most messages with a screenshot, and it lands better than a paragraph would.",
      summary:
        "You keep the chat from turning into an agenda. A friend says something ordinary, and you find the exact image that makes it funny, bleak, or both. Your timing is better than your taste, which is the highest compliment a group chat can give. You are also the person who sets the tone when the room gets too serious. The cost is that you sometimes reach for a joke when someone wanted a real answer, and the bit can outrun the moment. Read the room first, then send the picture.",
      traits: ["Speaks in images", "Quick on the send", "Runs the bit"],
      color: "#FFD24A",
      shareLine:
        "I got The Meme Dealer on the Group Chat Role Quiz. My core aesthetic is Y2K, which explains the screenshots.",
    },
    {
      axis: "therapist",
      label: "The Group Therapist",
      name: "The 2 A.M. Hotline",
      hook: "You notice the sentence under the sentence and answer the one they didn't send.",
      summary:
        "People test a hard thing in the group chat, then send you the real version privately. You hear the difference between 'I'm fine' and the same words with a period at the end, and you ask the follow-up before offering a fix. That makes you the chat's quiet infrastructure. The cost is that you collect other people's bad weeks and can end up with a full inbox and nobody asking about yours. You are allowed to say this is a lot and take a minute. You can ask for the check-in too.",
      traits: ["Asks the follow-up", "Keeps it private", "Reads the pause"],
      color: "#9CE0C2",
      shareLine:
        "I got The Group Therapist on the Group Chat Role Quiz. My core aesthetic is Coastal Grandmother. I'm taking it as a compliment.",
    },
    {
      axis: "ghost",
      label: "The Ghost",
      name: "The Silent Participant",
      hook: "You are still in the chat. You are just not going to be the one who says so.",
      summary:
        "You read the chat the way other people read the news: on a delay, in one long scroll, and mostly without commenting. When you do speak, it is often a single line that ends an argument or a link that solves the problem. You do not perform enthusiasm, and people have learned to trust the quiet. The cost is that your silence reads as distance, and friends can stop putting your name in the plans. If you want to be included, say 'I'm in' before the planning is over. Nothing bad happens if it takes you a day. Just show up before the table is booked.",
      traits: ["Silent subscriber", "Reads the scroll", "Speaks once"],
      color: "#B9A4FF",
      shareLine:
        "I got The Ghost on the Group Chat Role Quiz. My core aesthetic is Dark Academia. I read everything and reply twice a month.",
    },
    {
      axis: "overthinker",
      label: "The Overthinker",
      name: "The Three-Draft Reply",
      hook: "You type, delete, and rewrite a reply to a thumbs-up.",
      summary:
        "You read the message, read it again, and notice that the period at the end sounds different from last week's. You draft a reply while running an errand, then send a shorter version that sounds casual. That attention makes you the person who catches the detail everyone missed, but it also turns small exchanges into homework. The cost is that you can spend an evening decoding a message that took the sender four seconds. You can ask a direct question instead of guessing, and you can send the first draft. Most of the time the evidence supports the boring interpretation.",
      traits: ["Drafts and deletes", "Rereads the tone", "Notices the period"],
      color: "#FFB7C9",
      shareLine:
        "I got The Overthinker on the Group Chat Role Quiz. My core aesthetic is Cottagecore. I'm still drafting the caption.",
    },
    {
      axis: "chaos-agent",
      label: "The Chaos Agent",
      name: "The Plot Twist",
      hook: "You change the plan at 9 p.m., and somehow everyone is still in the car by ten.",
      summary:
        "You bring the energy that keeps the group from turning into a recurring meeting. You are the one who says 'what if we drive there tonight' and then actually opens the map. People bring you their boring ideas to see what happens to them. That is fun until it is Tuesday and everyone is late for something because you moved the plan in the car. The cost is that other people's evenings pay for your spontaneity. Before you rewrite the plan, check who had to move something to be there. You can be the plot twist and still ask first.",
      traits: ["Moves the plan", "Books it now", "Surprise driver"],
      color: "#FF6B6B",
      shareLine:
        "I got The Chaos Agent on the Group Chat Role Quiz. My core aesthetic is Streetwear. The plan changed at 9 p.m.",
    },
    {
      axis: "hype-person",
      label: "The Hype Person",
      name: "The All-Caps Publicist",
      hook: "You reply first, in all caps, and you mean it every time.",
      summary:
        "When something good happens to someone in the group, you get there before the news is fully typed. You ask for the link, the photo, the exact wording of the text, and you are not being polite; you want the details. That enthusiasm makes people braver about the things they are unsure of. The cost is that your energy can drown out a friend who needs a quieter response, and you can cheer for a plan that is not good for the person. Ask one real question before the confetti. The best version of you is not just loud. It is paying attention with the volume on.",
      traits: ["Replies first", "Requests the details", "Means the caps"],
      color: "#FFB067",
      shareLine:
        "I got The Hype Person on the Group Chat Role Quiz. My core aesthetic is Clean Girl. I replied first, in all caps.",
    },
  ],
  faqs: [
    {
      question: "What is the Group Chat Role Quiz?",
      answer:
        "It is a free 14-question test that names the part you usually play in your friends' group chat. You answer concrete scenes from group chat life, and the quiz adds up which of seven roles your choices point to. There are no right answers, and the result is meant to be shared and argued with.",
      plainAnswer:
        "It is a free 14-question test that names the part you usually play in your friends' group chat. You answer concrete scenes from group chat life, and the quiz adds up which of seven roles your choices point to. There are no right answers, and the result is meant to be shared and argued with.",
    },
    {
      question: "How many questions are there, and how long does it take?",
      answer:
        "There are 14 questions, each with four options. Most people finish in about two minutes. You can go back and change an answer before you finish, and your progress stays in this browser if you close the tab and come back later.",
      plainAnswer:
        "There are 14 questions, each with four options. Most people finish in about two minutes. You can go back and change an answer before you finish, and your progress stays in this browser if you close the tab and come back later.",
    },
    {
      question: "What do I get at the end?",
      answer:
        "You get one of seven group chat roles with a short description, a three-trait snapshot, and the core aesthetic that pairs with it. You can copy the result link, or download a square or tall card to post in the chat that inspired it.",
      plainAnswer:
        "You get one of seven group chat roles with a short description, a three-trait snapshot, and the core aesthetic that pairs with it. You can copy the result link, or download a square or tall card to post in the chat that inspired it.",
    },
    {
      question: "Is this an accurate personality test or a diagnosis?",
      answer:
        "It is not a diagnosis, a personality assessment, or a verdict on your friendships. The quiz is for fun and uses a small set of everyday scenes, so treat the result as a prompt for a conversation. If it does not fit, retake it and answer as your most honest, least polite self.",
      plainAnswer:
        "It is not a diagnosis, a personality assessment, or a verdict on your friendships. The quiz is for fun and uses a small set of everyday scenes, so treat the result as a prompt for a conversation. If it does not fit, retake it and answer as your most honest, least polite self.",
    },
    {
      question: "Is it free? Do I need to sign up or give an email?",
      answer:
        "It is free, and you do not need an account, an email, or an app. Your answers and result stay in this browser's local storage, and there is a Clear local data button when you want them gone. There is no newsletter.",
      plainAnswer:
        "It is free, and you do not need an account, an email, or an app. Your answers and result stay in this browser's local storage, and there is a Clear local data button when you want them gone. There is no newsletter.",
    },
    {
      question: "Can I share my result?",
      answer:
        "Yes. Copy the result link or download a square or tall card. The link opens this page with your result in the URL, so the person who receives it can see whose role you got and take the quiz themselves.",
      plainAnswer:
        "Yes. Copy the result link or download a square or tall card. The link opens this page with your result in the URL, so the person who receives it can see whose role you got and take the quiz themselves.",
    },
    {
      question: "What does the paired core aesthetic mean?",
      answer:
        'Each role has a fixed partner on the <a href="/quizzes/core-aesthetic-personality-quiz/">Core Aesthetic Personality Quiz</a>: Organizer with Minimalist, Meme Dealer with Y2K, Group Therapist with Coastal Grandmother, Ghost with Dark Academia, Overthinker with Cottagecore, Chaos Agent with Streetwear, and Hype Person with Clean Girl. The pairing is not scored; you can take that quiz to meet the other half.',
      plainAnswer:
        "Each role has a fixed partner on the Core Aesthetic Personality Quiz: Organizer with Minimalist, Meme Dealer with Y2K, Group Therapist with Coastal Grandmother, Ghost with Dark Academia, Overthinker with Cottagecore, Chaos Agent with Streetwear, and Hype Person with Clean Girl. The pairing is not scored; you can take that quiz to meet the other half.",
    },
    {
      question: "What if my role changes, or two of us get the same one?",
      answer:
        "Both happen, and neither is a problem. Roles overlap, and most chats have two people who could share the job. This quiz is for fun, not a fixed fact about you or your friends, so retake it after a big change and see what moves. If the result sounds wrong, clear your local data and start again.",
      plainAnswer:
        "Both happen, and neither is a problem. Roles overlap, and most chats have two people who could share the job. This quiz is for fun, not a fixed fact about you or your friends, so retake it after a big change and see what moves. If the result sounds wrong, clear your local data and start again.",
    },
  ],
  crossTest: {
    label: "Core Aesthetic Personality Quiz",
    href: "/quizzes/core-aesthetic-personality-quiz/",
    cta: "Take the Core Aesthetic Quiz",
  },
  resultKindLabel: "Your group chat role",
  resultRelationLabel: "Your core aesthetic",
  ogImage: "/og/group-chat-role.png",
  page: {
    how: {
      eyebrow: "How it works",
      title: "How the quiz reads your group chat",
      steps: [
        {
          title: "Pick the answer that sounds like your Tuesday.",
          body: "Each question is a small group chat scene: a dead thread, a 9 p.m. plan change, a friend who says 'jk' and means it. Choose the option closest to what you would actually do. Not the answer your therapist would nod at, and not the one that makes you look easygoing. The one you would type before you had time to edit it.",
        },
        {
          title: "The quiz counts the role your answers keep coming back to.",
          body: "Every option belongs to one of seven roles. The test adds up those choices and the role with the most points wins. There are no percentages, rankings, or hidden scoring rules. If two roles tie, the quiz asks one extra question to settle it. Your answers stay on your device and nothing is sent anywhere.",
        },
        {
          title: "You get a role, a short read, and a partner quiz.",
          body: "At the end you get a named role, a summary of how it shows up in real chats, three traits to argue about, and the core aesthetic that pairs with it. You can share the result or download a card. Then take the Core Aesthetic Personality Quiz to see the other side.",
        },
      ],
      callout: {
        label: "The pairing",
        title: "Your role has a fixed partner on the other side.",
        body: "Each group chat role is paired with one core aesthetic. The Organizer meets Minimalist, the Meme Dealer meets Y2K, the Group Therapist meets Coastal Grandmother, and so on down the list. The pairing is a second lens for the same set of habits, not a calculation from your answers. Nothing in this quiz decides which aesthetic you get.",
        extra:
          "The core aesthetic quiz has its own 14 questions and its own results. Taking both gives you two angles on the same person: how you show up in a chat, and which visual world you keep saving to a folder. If the pair feels wrong, that is useful information too. It usually means the role is more settled than the aesthetic, or the other way around.",
        linkLabel: "Take the Core Aesthetic Quiz",
        linkHref: "/quizzes/core-aesthetic-personality-quiz/",
      },
      note: "The group chat role quiz is for fun. It is not a personality assessment, a diagnosis, or a ruling on your friendships, and it cannot tell you what your friends think of you. The roles are shorthand for habits the questions ask about. Ties are settled with one extra question, your answers stay in this browser, and you can retake the quiz or clear your local data at any time. The best result is the one that starts an argument you enjoy.",
    },
    results: {
      eyebrow: "The seven roles",
      title: "Seven jobs in one group chat",
      intro:
        "These cards are a map of the seven roles, not your result. Your result comes from the answers, and it can be any one of these. Read them and see which chats you recognize. Most groups have an Organizer, a Meme Dealer, and at least one person who reads everything and says nothing until the right moment.",
    },
    more: {
      eyebrow: "More tests",
      title: "More ways to overanalyze your group chat",
      intro:
        "FunQuiz has other tests, each with its own questions and results. None of them are calculated from this one, so you can take them in any order. The Core Aesthetic Personality Quiz is the natural next stop if you want to see the visual half of your pairing. The others are a separate detour.",
    },
    faqTitle: "Group Chat Role Quiz FAQ",
  },
};
