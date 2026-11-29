import { createTopicGuide } from "./createTopicGuide";

export const week11Guide = createTopicGuide({
  week: 11,
  title: "Styling and Component Design",
  topics: [
    "CSS Modules",
    "Styled components",
    "Tailwind CSS",
    "CSS-in-JS",
    "Conditional styling and responsive layouts",
  ],
  theory:
    "React supports several styling approaches; the best choice depends on the project and team. Keep styles scoped or consistently named, use semantic class names, and handle responsive behavior with layout rules instead of hard-coded device-specific markup.",
  keyPoints: [
    "CSS Modules scope class names to a module.",
    "Conditional classes should reflect meaningful component state.",
    "Use flexible layout primitives and responsive breakpoints.",
  ],
  code: `function StatusBadge({ online }) {
  const className = online ? "badge badge--online" : "badge";
  return <span className={className}>{online ? "Online" : "Offline"}</span>;
}`,
  quiz: {
    question: "What is a main benefit of CSS Modules?",
    options: [
      "They scope class names to reduce accidental style collisions",
      "They replace React components",
      "They automatically optimize all images",
      "They eliminate the need for responsive styles",
    ],
    correctIndex: 0,
    explanation:
      "CSS Modules generate locally scoped class names, reducing collisions between stylesheets.",
  },
});
