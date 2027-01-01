import type { Quiz } from "./quiz-types";

export const loveLanguageQuiz: Quiz = {
  slug: "love-language",
  kind: "love-language",
  seoTitle: "Love Language Test: Which of the 5 Are You?",
  seoDescription:
    "Take the Love Language Test and see which of the five love languages fits you: words, time, gifts, acts, or touch. 14 questions, a free result.",
  h1: "Love Language Test",
  heroEyebrow: "14 questions · about 2 minutes",
  heroSubtitle:
    "Words, time, gifts, acts, or touch: this love language quiz uses 14 questions to show which language you speak. You may also learn how you show care when no one asks.",
  heroSummary:
    "Take the Love Language Test: 14 questions, 2 minutes, no sign-up. Choose what actually makes you feel cared for to find one of five love languages: words, time, gifts, acts, or touch. You can share the result link or download a card to compare with a partner or friend.",
  heroPrimaryCta: "Start the test",
  heroSecondaryText: "Or take the Attachment Style Quiz",
  heroSecondaryHref: "/quizzes/attachment-style-quiz/",
  trustLine: "Free. No sign-up. No email.",
  quizHeading: "Which love language do you speak?",
  quizIntro:
    "Pick the answer that sounds most like you, not the one that sounds best. Fourteen questions, no timer, and no wrong answers.",
  axes: [
    {
      id: "words",
      label: "Words of Affirmation",
      pair: "anxious",
      pairLabel: "Anxious-Preoccupied",
      blurb: "The sentence you replay the next day.",
      color: "#FFB7C9",
    },
    {
      id: "time",
      label: "Quality Time",
      pair: "secure",
      pairLabel: "Secure",
      blurb: "Hours with nowhere else to be.",
      color: "#FFD24A",
    },
    {
      id: "gifts",
      label: "Receiving Gifts",
      pair: "fearful",
      pairLabel: "Fearful-Avoidant",
      blurb: "Proof that you were on someone's mind.",
      color: "#B9A4FF",
    },
    {
      id: "acts",
      label: "Acts of Service",
      pair: "avoidant",
      pairLabel: "Dismissive-Avoidant",
      blurb: "The task that disappears before you ask.",
      color: "#9CE0C2",
    },
    {
      id: "touch",
      label: "Physical Touch",
      pair: "secure",
      pairLabel: "Secure",
      blurb: "A hand on your back in a crowded room.",
      color: "#FF9C7A",
    },
  ],
  questions: [
    {
      prompt: "You get home after a bad day. The person who knows you best is there. What helps first?",
      options: [
        { text: "Twenty minutes on the couch with no phones and no questions.", axis: "time" },
        { text: "Hearing them say the meeting was not your fault.", axis: "words" },
        { text: "The dishes are done and dinner is handled.", axis: "acts" },
        { text: "A long hug before anyone tries to fix it.", axis: "touch" },
      ],
    },
    {
      prompt: "You send a long voice note about a messy week. Which reply lands best?",
      options: [
        { text: "A message that names the exact thing you did well.", axis: "words" },
        { text: "They keep the next evening free so you can talk or not talk.", axis: "time" },
        {
          text: "They show up and start helping with the one thing you have been avoiding.",
          axis: "acts",
        },
        { text: "A package in the mail with your favorite snack and no explanation.", axis: "gifts" },
      ],
    },
    {
      prompt: "You're on a long drive with someone you love. What's the best part?",
      options: [
        { text: "Their hand on your knee at a red light.", axis: "touch" },
        { text: "They tell you what they actually think of you, out loud.", axis: "words" },
        {
          text: "The weird gas-station snack they bought because it reminded them of you.",
          axis: "gifts",
        },
        { text: "No destination, no rush, just the two of you in the car.", axis: "time" },
      ],
    },
    {
      prompt: "Something good happens to you. Which version of telling someone feels best?",
      options: [
        { text: "They take something off your plate so you can enjoy it.", axis: "acts" },
        { text: "They say exactly why they are proud of you.", axis: "words" },
        { text: "They hug you before you finish the story.", axis: "touch" },
        { text: "They mark the occasion with a small, oddly specific gift.", axis: "gifts" },
      ],
    },
    {
      prompt: "It's your birthday and someone asks what you want. You'd rather have:",
      options: [
        { text: "A whole day where nobody has anywhere else to be.", axis: "time" },
        { text: "One thing you would never buy for yourself.", axis: "gifts" },
        { text: "Someone handling the planning, parking, and cleanup.", axis: "acts" },
        { text: "A long hug while the candles are lit.", axis: "touch" },
      ],
    },
    {
      prompt: "You and someone close to you disagree. After the dust settles, what fixes it for you?",
      options: [
        { text: "They say, 'I get why that hurt,' and mean it.", axis: "words" },
        { text: "They reach for your hand while you both cool down.", axis: "touch" },
        { text: "They clear the evening so you can talk it through properly.", axis: "time" },
        { text: "They fix the thing that caused the mess.", axis: "acts" },
      ],
    },
    {
      prompt: "You're sick and stuck in bed for a few days. What makes you feel looked after?",
      options: [
        { text: "A box of your favorite tea and a new paperback.", axis: "gifts" },
        { text: "They pick up your prescription and take out the trash.", axis: "acts" },
        { text: "A text that says you don't have to be good at being sick.", axis: "words" },
        { text: "They stay for the afternoon, even if you both fall asleep.", axis: "time" },
      ],
    },
    {
      prompt: "You make a mistake at work and you're embarrassed about it. What helps most that evening?",
      options: [
        {
          text: "Someone saying, 'Everyone has done that. You're still good at this.'",
          axis: "words",
        },
        { text: "Someone spending the evening with you and not bringing it up again.", axis: "time" },
        { text: "A small treat they picked up on the way home, just because.", axis: "gifts" },
        { text: "Leaning on someone's shoulder for a while.", axis: "touch" },
      ],
    },
    {
      prompt: "Your flight is delayed and you get home late. What would help most?",
      options: [
        {
          text: "A text that says, 'I don't care how late it is. Tell me when you land.'",
          axis: "words",
        },
        { text: "A hug at arrivals that lasts longer than the trip.", axis: "touch" },
        { text: "A snack and a new magazine waiting on the kitchen table.", axis: "gifts" },
        { text: "Someone handles the ride so you don't have to think about it.", axis: "acts" },
      ],
    },
    {
      prompt: "You're hosting dinner for people you love. Which part makes the night worth it?",
      options: [
        { text: "The two hours at the table after the plates are cleared.", axis: "time" },
        {
          text: "The strange little thing someone brought because it reminded them of you.",
          axis: "gifts",
        },
        { text: "Someone showing up early to chop vegetables and set chairs.", axis: "acts" },
        { text: "A real hug from the person who leaves last.", axis: "touch" },
      ],
    },
    {
      prompt: "You're leaving for a week-long trip tomorrow. What would you most want tonight?",
      options: [
        { text: "A text that says what they will miss about you.", axis: "words" },
        { text: "A long lunch together before you leave.", axis: "time" },
        { text: "Someone finding your charger and topping off the car.", axis: "acts" },
        { text: "A hug at the door that doesn't end on the first try.", axis: "touch" },
      ],
    },
    {
      prompt: "You're moving into a new place this weekend. Which kind of help would you pick?",
      options: [
        {
          text: "A friend saying, 'You're going to be so happy here,' as you unlock the door.",
          axis: "words",
        },
        { text: "Someone spending the first night in a room full of boxes.", axis: "time" },
        { text: "A plant someone grew from a cutting for your new windowsill.", axis: "gifts" },
        { text: "Someone showing up with a drill and hanging the shelves.", axis: "acts" },
      ],
    },
    {
      prompt: "It's a lazy Sunday with no plans. What makes it a good day?",
      options: [
        { text: "A long talk with someone who asks good questions.", axis: "words" },
        { text: "Nowhere to be and all the hours yours together.", axis: "time" },
        { text: "Finding a little something in your bag that someone slipped in.", axis: "gifts" },
        { text: "Falling asleep on the couch with someone.", axis: "touch" },
      ],
    },
    {
      prompt:
        "You've been apart for a few months. The door finally opens. What do you want in the first ten minutes?",
      options: [
        { text: "To hear the first thing they missed about you.", axis: "words" },
        { text: "A small thing they carried back from wherever they were.", axis: "gifts" },
        { text: "To have them take the bags and handle dinner.", axis: "acts" },
        { text: "To hold on for a minute before either of you says anything.", axis: "touch" },
      ],
    },
  ],
  results: [
    {
      axis: "words",
      label: "Words of Affirmation",
      name: "The Sentence Saver",
      hook: "You remember the exact sentence they said three weeks ago, and the tone it came in.",
      summary:
        "You keep a mental folder of things people have said to you: the compliment before the exam, the 'you handled that well' after a hard week, the text that arrived at the right minute. A specific sentence can carry you for days, and a careless one can stick around just as long. You are good at hearing what people mean and at saying the encouraging thing out loud when it counts. The cost is quiet: you can discount a kind action that never got put into words, or go fishing for a compliment you need. Ask for the sentence directly. It works better than waiting.",
      traits: ["Quotes you back", "Says it out loud", "Remembers the tone"],
      color: "#FFB7C9",
      shareLine:
        "I got Words of Affirmation, The Sentence Saver, on the Love Language Test. I still remember what you said in March.",
    },
    {
      axis: "time",
      label: "Quality Time",
      name: "The Long Table",
      hook: "Your favorite hours are the ones with nowhere else to be and nothing to check.",
      summary:
        "Your idea of a good night is not packed. It is a table with room for one more plate, a conversation that loops back on itself, and a phone that stays face down. You are the friend who stays for the last dish, the partner who suggests one more episode, the one who books the whole afternoon instead of a coffee. That presence is how you say love, and it is how you hear it. The cost is that open-ended time can be hard to find. When plans tighten, you can take the short version personally. A shorter hour with full attention still counts.",
      traits: ["Stays for the dishes", "Books the afternoon", "Phone face down"],
      color: "#FFD24A",
      shareLine:
        "I got Quality Time, The Long Table, on the Love Language Test. Put the phone face down and stay for the dishes.",
    },
    {
      axis: "gifts",
      label: "Receiving Gifts",
      name: "The Little Box",
      hook: "You remember the note that came with it long after the price tag.",
      summary:
        "You notice the small things that arrive on purpose: the bookmark from a trip, the cheap candy that tastes like high school, the note tucked in a coat pocket. The item matters less than the evidence that someone saw something and thought of you. You are generous in the same language, and you know what a person would like before they do. The cost is that you can read too much into a present, or spend your way through a feeling. A wrapped gift is not the same as a person showing up. Say what you would like, then let the thought count as much as the object.",
      traits: ["Keeps the note", "Picks the small thing", "Remembers the trip"],
      color: "#B9A4FF",
      shareLine:
        "I got Receiving Gifts, The Little Box, on the Love Language Test. The note outlasts the price tag.",
    },
    {
      axis: "acts",
      label: "Acts of Service",
      name: "The Empty Sink",
      hook: "You notice the full sink before you notice a bouquet on the table.",
      summary:
        "You can walk into a room and spot the one thing that needs doing. A full sink, a lamp waiting to be fixed, the form nobody wants to mail. When someone handles it before you have to ask, you feel it as a kind of sentence: I see your day and I am taking a piece of it. You show love the same way, often without announcing it. The cost is that quiet labor can go unspoken until you are tired and keeping score. You can be appreciated and still need to hear it. Name the task you would like taken off your list, and let someone pick one.",
      traits: ["Sees the full sink", "Fixes it quietly", "Hates a loose end"],
      color: "#9CE0C2",
      shareLine:
        "I got Acts of Service, The Empty Sink, on the Love Language Test. Do the dishes and I will feel loved.",
    },
    {
      axis: "touch",
      label: "Physical Touch",
      name: "The Shoulder Lean",
      hook: "You say more with a shoulder lean than most people say in a paragraph.",
      summary:
        "You read a room with your body. A hand on the small of your back, a hug held a beat too long, feet tangled on the couch, and your whole body gets the memo. You are not dramatic about it; you just know when someone you love is within reach. You offer the same steady contact, especially in crowds, on bad days, and at airports. The cost is that distance can make you feel a little unmoored, and you may read a quick hug as rejection when it was only a busy morning. Say when you want to be held. Most people are glad to be asked.",
      traits: ["Hugs hello twice", "Leans in close", "Stays in reach"],
      color: "#FF9C7A",
      shareLine:
        "I got Physical Touch, The Shoulder Lean, on the Love Language Test. A long hug fixes more than it should.",
    },
  ],
  faqs: [
    {
      question: "What is the Love Language Test?",
      answer:
        "It is a 14-question quiz that matches your answers to one of five ways people feel cared for: Words of Affirmation, Quality Time, Receiving Gifts, Acts of Service, or Physical Touch. It is written for fun and conversation, not as a clinical tool.",
      plainAnswer:
        "It is a 14-question quiz that matches your answers to one of five ways people feel cared for: Words of Affirmation, Quality Time, Receiving Gifts, Acts of Service, or Physical Touch. It is written for fun and conversation, not as a clinical tool.",
    },
    {
      question: "How many questions are there, and how long does it take?",
      answer:
        "There are 14 questions with four options each. It takes about two minutes, there is no timer, and you can go back to change an answer before you finish. Progress is saved in this browser, so you can stop and come back.",
      plainAnswer:
        "There are 14 questions with four options each. It takes about two minutes, there is no timer, and you can go back to change an answer before you finish. Progress is saved in this browser, so you can stop and come back.",
    },
    {
      question: "What do I get when I finish?",
      answer:
        "You get one named love language with a short summary, three traits, and the attachment style paired with it. You can share a link to the result or download a square or tall card. No email needed.",
      plainAnswer:
        "You get one named love language with a short summary, three traits, and the attachment style paired with it. You can share a link to the result or download a square or tall card. No email needed.",
    },
    {
      question: "Is the result accurate? Is this a diagnosis?",
      answer:
        "No. It is a quiz for fun, not a diagnosis, a therapy session, or a verdict on your relationship. Love languages are a popular way to talk about preferences, not a clinical measure, and the result is a conversation starter. If it does not fit, retake the test or ignore it.",
      plainAnswer:
        "No. It is a quiz for fun, not a diagnosis, a therapy session, or a verdict on your relationship. Love languages are a popular way to talk about preferences, not a clinical measure, and the result is a conversation starter. If it does not fit, retake the test or ignore it.",
    },
    {
      question: "Is it free? Do I need to sign up?",
      answer:
        "It is free, needs no account, and does not ask for your email. Your answers stay in this browser, and you can clear them whenever you like. There is no newsletter, no upsell, and nothing to cancel.",
      plainAnswer:
        "It is free, needs no account, and does not ask for your email. Your answers stay in this browser, and you can clear them whenever you like. There is no newsletter, no upsell, and nothing to cancel.",
    },
    {
      question: "How do I share my result?",
      answer:
        "Yes. The result screen has a share link, a short caption, and downloadable cards in square and tall formats. Send it to a friend, compare languages, or use it to start a conversation that is more specific than 'we should communicate better.'",
      plainAnswer:
        "Yes. The result screen has a share link, a short caption, and downloadable cards in square and tall formats. Send it to a friend, compare languages, or use it to start a conversation that is more specific than 'we should communicate better.'",
    },
    {
      question: "What does the attachment style pairing mean?",
      answer:
        "Each love language has a fixed partner on the Attachment Style Quiz: Words of Affirmation with Anxious-Preoccupied, Quality Time and Physical Touch with Secure, Receiving Gifts with Fearful-Avoidant, and Acts of Service with Dismissive-Avoidant. The pairing is not scored. You can <a href=\"/quizzes/attachment-style-quiz/\">take the Attachment Style Quiz</a> to see the other side.",
      plainAnswer:
        "Each love language has a fixed partner on the Attachment Style Quiz: Words of Affirmation with Anxious-Preoccupied, Quality Time and Physical Touch with Secure, Receiving Gifts with Fearful-Avoidant, and Acts of Service with Dismissive-Avoidant. The pairing is not scored. You can take the Attachment Style Quiz to see the other side.",
    },
    {
      question: "Is this the official 5 Love Languages test?",
      answer:
        "No. This is an unofficial quiz and is not affiliated with the authors or publishers of The 5 Love Languages. The questions here were written for this site, and the result is for fun. If you want the book's framework, read the book or visit its official site.",
      plainAnswer:
        "No. This is an unofficial quiz and is not affiliated with the authors or publishers of The 5 Love Languages. The questions here were written for this site, and the result is for fun. If you want the book's framework, read the book or visit its official site.",
    },
  ],
  crossTest: {
    label: "Attachment Style Quiz",
    href: "/quizzes/attachment-style-quiz/",
    cta: "Take the Attachment Style Quiz",
  },
  resultKindLabel: "Your love language",
  resultRelationLabel: "The attachment style that meets it",
  ogImage: "/og/love-language-test.png",
  page: {
    how: {
      eyebrow: "How it works",
      title: "How the test works",
      steps: [
        {
          title: "Answer for the feeling, not the ideal",
          body: "Each question gives you four small scenes. Pick the one that sounds most like what you would actually want on a normal Tuesday, not the one that sounds healthiest. If two options fit, choose the one you would miss more if it disappeared. There is no timer, and the Back button is there when you need it.",
        },
        {
          title: "The count stays out of sight",
          body: "Every option belongs to one of five love languages. The quiz quietly tallies how often your choices land on each, with no trick questions and no reverse scoring. You see the result once all 14 answers are in. If two languages tie, one extra question breaks it, so you still leave with a single answer.",
        },
        {
          title: "Test the result against real life",
          body: "Your result names the language that came up most, describes how it shows up in daily life, and pairs it with an attachment style from the other quiz. Treat it as a hypothesis. Send the result to someone close and ask whether it matches what they see. The interesting part is usually where your answer surprises them.",
        },
      ],
      callout: {
        label: "A quick warning",
        title: "A result is not a rule",
        body: "Plenty of people are a mix of two or three languages, and the mix can shift by person, season, and how tired you are. This test picks the one that came up most in 14 questions. If the result misses, notice what you wanted in a specific moment instead of forcing yourself into a label.",
        extra:
          "This is an unofficial quiz and is not affiliated with the authors or publishers of The 5 Love Languages. The result is for fun, not therapy.",
        linkLabel: "Take the Attachment Style Quiz",
        linkHref: "/quizzes/attachment-style-quiz/",
      },
      note: "Your answers stay in your browser, and you can clear them at any time. This is an unofficial test, not a clinical assessment, and it is not affiliated with the authors or publishers of The 5 Love Languages.",
    },
    results: {
      eyebrow: "The five languages",
      title: "Five ways to feel cared for",
      intro:
        "Each language below is a preference, not a skill. You can give one easily and still need another. Read the card that matched you, then read the other four, because the fastest way to understand a mismatch is to see what the other person was doing all along.",
    },
    more: {
      eyebrow: "Another angle",
      title: "Try the attachment style test",
      intro:
        "Love languages describe what makes you feel cared for. Attachment styles describe how safe you feel asking for it. The Attachment Style Quiz uses the same no-email format, and each of its four results connects to a language on this page.",
    },
    faqTitle: "Love language questions, answered",
  },
};
