/** Shared marketing copy. Single source for the homepage, How It Works and About pages. */

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Features", href: "/#features" },
  { label: "About", href: "/about" },
] as const;

export const STEPS = [
  {
    title: "Submit your product",
    body: "Add a name, a photo and whatever you know: description, specs, price, budget, target country and sales channel.",
  },
  {
    title: "Let AI understand it",
    body: "The AI reads your photo and your notes and describes what it can actually see and confirm, nothing more.",
  },
  {
    title: "Identify missing information",
    body: "Startilo points out what is unknown or unclear, so gaps are visible before any advertising decision is made.",
  },
  {
    title: "Answer relevant marketing questions",
    body: "You get questions specific to your product and business, each with the reason it matters and its priority.",
  },
  {
    title: "Generate a structured strategy",
    body: "A written strategy that separates what is verified from what is assumed, with risks and uncertainties stated.",
  },
  {
    title: "Review and make the final decisions",
    body: "The strategy is a recommendation. You review it, and nothing is published or launched on your behalf.",
  },
] as const;

export const CURRENT_FEATURES = [
  {
    title: "Photo-based product understanding",
    body: "Describes the product from your photo and notes, and marks everything it cannot confirm as unknown.",
  },
  {
    title: "Questions that fit your product",
    body: "Generates the questions your product actually needs answered, with a reason and priority for each.",
  },
  {
    title: "Structured advertising strategy",
    body: "Positioning, audience, creative direction and campaign structure, with assumptions and risks kept separate from facts.",
  },
  {
    title: "Human approval checklist",
    body: "Every strategy comes with a checklist for you to work through before acting on it.",
  },
  {
    title: "French, Arabic and Tunisian Derja",
    body: "Submit and receive output in French, Arabic or Tunisian Derja.",
  },
] as const;

export const PLANNED_FEATURES = [
  {
    title: "Answer questions inside Startilo",
    body: "Answer the generated questions in the app and continue the same analysis. Needs a workflow update first.",
  },
  {
    title: "Strategy review actions",
    body: "Save a strategy, request revisions and mark it as reviewed from your dashboard.",
  },
  {
    title: "Project history",
    body: "A private dashboard with your past analyses and their status.",
  },
] as const;

/** Per-stage detail for the How It Works page. Grounded in what the strategy workflow actually does. */
export const STAGE_DETAILS = [
  {
    heading: "What you provide",
    items: [
      "Product name and a photo (required). JPG, PNG or WEBP, under about 3 MB.",
      "Optional: description, specifications and a product link.",
      "Optional: target country, sales channel, selling price and advertising budget.",
      "The language you want the output in: French, Arabic or Tunisian Derja.",
    ],
    note: "The more you share, the fewer questions you will be asked later.",
  },
  {
    heading: "What you get",
    items: [
      "A description of the product based on your photo and notes.",
      "What is visible in the photo, kept apart from what the seller claims.",
      "Unclear points listed explicitly, including where the photo and your notes disagree.",
      "Nothing is filled in to look complete. Unknown stays unknown.",
    ],
    note: "This is the foundation every later stage builds on.",
  },
  {
    heading: "What you get",
    items: [
      "A clear view of what is unknown or unclear about the product and the business.",
      "Gaps that would change the advice, before any advertising decision is made.",
    ],
    note: "Seeing the gaps early is the point: guessing is how budgets get wasted.",
  },
  {
    heading: "What you get",
    items: [
      "Questions chosen for your product, not a fixed form.",
      "A reason explaining why each question matters.",
      "A priority on each question, so you know where to start.",
    ],
    note: "Answering questions inside Startilo is planned and not available yet.",
  },
  {
    heading: "What the strategy contains",
    items: [
      "Product and business assessment, and the strategy itself.",
      "Tracking readiness: whether you can measure results.",
      "Risks and warnings, and the assumptions the advice relies on.",
      "References to the knowledge the strategy draws on.",
    ],
    note: "Verified information, assumptions and unknowns are kept separate.",
  },
  {
    heading: "What you do",
    items: [
      "Work through a human-approval checklist before acting on anything.",
      "Decide what to use, change or ignore.",
      "Nothing is published, launched or edited on your behalf.",
    ],
    note: "Saving a strategy and marking it as reviewed are planned.",
  },
] as const;

export const ABOUT_PRINCIPLES = [
  {
    title: "Understanding comes first",
    body: "Most weak advertising starts from a weak understanding of the product. Startilo begins there, before any campaign is discussed.",
  },
  {
    title: "Honest about what is unknown",
    body: "When the AI cannot confirm something, it says so. Missing information is shown as missing, not smoothed over.",
  },
  {
    title: "Knowledge for small businesses",
    body: "Structured marketing thinking is usually available only to teams with specialists. Startilo aims to make it accessible to everyone else.",
  },
  {
    title: "You make the decision",
    body: "Every strategy is a recommendation with a checklist. Startilo never publishes, launches or approves anything for you.",
  },
] as const;
