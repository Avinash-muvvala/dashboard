import { createTopicGuide } from "./createTopicGuide";

export const week21Guide = createTopicGuide({
  week: 21,
  title: "Performance and Accessibility",
  topics: [
    "Code splitting and lazy loading",
    "Performance budgets",
    "Lighthouse audits",
    "Keyboard navigation and semantic HTML",
    "Accessibility testing and fixes",
  ],
  theory:
    "A fast and accessible interface delivers content efficiently and supports different ways of interacting. Measure performance before optimizing, split code at meaningful route boundaries, use semantic HTML, and ensure keyboard and assistive-technology users can complete the same tasks.",
  keyPoints: [
    "Use profiling and performance measurements to find real bottlenecks.",
    "Semantic controls provide keyboard behavior and accessibility information.",
    "Check focus order, visible focus, labels, contrast, and error announcements.",
  ],
  code: `const SettingsPage = lazy(() => import("./SettingsPage"));

<Suspense fallback={<p>Loading settings...</p>}>
  <SettingsPage />
</Suspense>`,
  quiz: {
    question: "Which is the best first step before optimizing a slow interface?",
    options: [
      "Measure and identify the bottleneck",
      "Memoize every component",
      "Remove all semantic HTML",
      "Increase every image's resolution",
    ],
    correctIndex: 0,
    explanation:
      "Measurement identifies the actual bottleneck and prevents unnecessary complexity.",
  },
});
