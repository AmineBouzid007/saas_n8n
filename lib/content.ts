/** Shared marketing copy. Single source for the homepage and the future How It Works page. */

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "How It Works", href: "/#how-it-works" },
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
