import { createTopicGuide } from "./createTopicGuide";

export const week23Guide = createTopicGuide({
  week: 23,
  title: "Portfolio and Full-Stack Projects",
  topics: [
    "Build the professional portfolio website",
    "Add MDX content, SEO, and contact form",
    "Build the full-stack dashboard",
    "Add charts, authentication, and performance checks",
    "Create comprehensive test coverage",
  ],
  theory:
    "A portfolio should demonstrate finished work, explain the decisions behind it, and make it easy to contact you. A full-stack dashboard also requires clear API boundaries, authentication, loading states, and meaningful automated tests.",
  keyPoints: [
    "Describe the user problem, your contribution, and important trade-offs.",
    "Treat contact-form submissions and authentication as server-side responsibilities.",
    "Test critical flows and verify responsive, accessible behavior.",
  ],
  code: `const project = {
  title: "Inventory Dashboard",
  problem: "Teams needed a clear view of stock levels.",
  contribution: "Built searchable charts and role-aware workflows.",
  stack: ["React", "TypeScript", "REST API"],
};`,
  quiz: {
    question: "What makes a portfolio project description useful?",
    options: [
      "It explains the problem, contribution, and decisions",
      "It lists tools without describing the work",
      "It hides the project's limitations",
      "It contains only a screenshot",
    ],
    correctIndex: 0,
    explanation:
      "A concise account of the problem, contribution, and trade-offs helps reviewers understand the work.",
  },
});
