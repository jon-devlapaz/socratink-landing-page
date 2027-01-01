const headline = { lead: "Understand what", stress: "you’re building", end: "." } as const;

export const site = {
  name: "Socratink",
  tagline: `${headline.lead} ${headline.stress}${headline.end}`,
  description:
    "Talk through a hard idea with an AI tutor. See what you can explain on your own.",
  features: [
    "A skill map that shows what you can do with help and on your own",
    "Questions about your reasoning, with hints and direct answers on request",
    "Typed or dictated explanations",
    "Conversation history across devices when signed in",
  ],
  url: "https://socratink.ai",
  appUrl: "https://app.socratink.ai/",
  year: new Date().getFullYear(),
  pronunciation: {
    respell: "so-cre-tink",
    syllables: ["soʊ", "krə", "tɪŋk"],
  },
} as const;

export const hero = {
  title: headline,
  body: "Bring the question your project raised. Explain it in your own words, get pushed where it’s thin, and keep the card.",
  primary: { label: "Start with your question", href: site.appUrl },
  secondary: { label: "See how it works", href: "#how-it-works" },
  subline: "No account needed to start.",
} as const;

/* An example card in the hero, as a learner's card looks in the app. Illustration only: nothing on it is a control. */
export const heroCard = {
  caption: "An example card: a builder's question, their answer in their own words, and what the tutor asked next.",
  project: "Your orders app",
  number: "Card 01",
  topic: "Indexes",
  state: "Draft",
  question: "My list of orders loads slower every week. Why would the same query get slower as the table grows?",
  answerLabel: "In your words · With help",
  answer: {
    before: "It has to look at every row, so more rows means ",
    noticed: "more to read before it finds mine",
    after: ".",
  },
  noteLabel: "To think about",
  note: "A phone book is sorted by name. What would you have to keep sorted so the database can skip straight to one row?",
} as const;

export const mapChapter = {
  title: "A map of\nwhat you know",
  body: "Bring a question to your tutor. Your map shows where you needed help, so you can choose what to practice next.",
} as const;

export const speakChapter = {
  title: "Put it in\nyour own words",
  body: "Type or speak. Ask for a hint or the answer when you want one.",
} as const;

export const keepChapter = {
  title: "Pick up where\nyou left off",
  body: "Reopen a conversation in History. Sign in to continue on another device.",
} as const;

export const inkArtwork = {
  hero: {
    label: "Living ink",
    reshape: "Click or press Enter to reshape. Escape returns to the sphere.",
    pause: "Press Space to pause animation.",
    play: "Press Space to resume animation.",
  },
  studies: [
    { id: "map", name: "Map", description: "A crescent of ink above a bent trunk. One long branch tapers to the right." },
    { id: "speak", name: "Speak", description: "A broad brushstroke, a pause, and a smaller answering gesture. The first voice remains its own." },
    { id: "teacher", name: "Teacher", description: "An anchored ink stone and a smaller companion settling beside it. Separate forms, held in quiet relation." },
  ],
} as const;

export const supportEmail = "socratink.ai@gmail.com";

export const contact = {
  title: "Contact Socratink",
  description: "Get help with Socratink or report an accessibility problem.",
  introduction: "For help with the site or the tutor, email us at",
  accessibilityTitle: "Report an accessibility problem",
  accessibilityBody: "Tell us which page you were on, what you tried to do, and what happened.",
  accessibilityAction: "Email about accessibility",
  accessibilitySubject: "Accessibility problem",
} as const;

export const footer = {
  links: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Accessibility", href: "/contact#accessibility" },
    { label: "Email support", href: `mailto:${supportEmail}` },
  ],
  legalNote: "All rights reserved.",
} as const;

export const notFound = {
  cue: "404",
  title: "Page not found",
  body: "Check the address for a typo, or head back to the home page.",
  action: { label: "Back to Socratink", href: "/" },
} as const;
