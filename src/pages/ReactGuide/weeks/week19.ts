import { createTopicGuide } from "./createTopicGuide";

export const week19Guide = createTopicGuide({
  week: 19,
  title: "Deployment Foundations",
  topics: [
    "Production builds and build commands",
    "Vercel deployment",
    "Netlify deployment",
    "Environment variables",
    "Preview deployments",
  ],
  theory:
    "A production build bundles and optimizes the application for deployment. Hosting platforms can build from a repository and provide preview URLs, but environment variables and build settings must be configured for each environment. Never place secrets in client-side variables.",
  keyPoints: [
    "Test the production build locally before deploying.",
    "Use preview deployments to review changes before release.",
    "Anything bundled into a client application can be inspected by users.",
  ],
  code: `// Example Vite configuration
export default defineConfig({
  build: {
    sourcemap: false,
  },
});`,
  quiz: {
    question: "Which value should not be placed in a client-side environment variable?",
    options: [
      "A public API base URL",
      "A private service credential",
      "A public feature flag",
      "A non-sensitive app title",
    ],
    correctIndex: 1,
    explanation:
      "Client bundles are visible to users, so private credentials must remain on a trusted server.",
  },
});
