import { createTopicGuide } from "./createTopicGuide";

export const week24Guide = createTopicGuide({
  week: 24,
  title: "Production Review and Launch",
  topics: [
    "Deploy the portfolio and dashboard",
    "Fix Lighthouse and accessibility issues",
    "Verify CI/CD and preview deployments",
    "Document projects and architecture decisions",
    "Complete the final production checklist",
  ],
  theory:
    "A reliable launch includes more than a successful build: verify routes, accessibility, error handling, environment configuration, and deployment previews. Document how to run and test each project so others can reproduce your work.",
  keyPoints: [
    "Run final build, lint, test, and accessibility checks before release.",
    "Verify the deployed application and its important user journeys.",
    "Document setup steps, decisions, known limits, and ownership.",
  ],
  code: `npm run lint
npm run test
npm run build

# After deployment, verify the production URL and key workflows.`,
  quiz: {
    question: "What should a final production checklist verify?",
    options: [
      "Build and tests pass, configuration is correct, and key user flows work",
      "Only that the development server starts",
      "That no one can reproduce the project",
      "That all warnings are hidden",
    ],
    correctIndex: 0,
    explanation:
      "A launch checklist validates both technical readiness and the user workflows that matter.",
  },
});
