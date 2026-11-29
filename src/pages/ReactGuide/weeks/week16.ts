import { createTopicGuide } from "./createTopicGuide";

export const week16Guide = createTopicGuide({
  week: 16,
  title: "Component Architecture Patterns",
  topics: [
    "Compound components",
    "Render props",
    "Higher-order components",
    "Controlled versus uncontrolled components",
    "Composition versus inheritance",
  ],
  theory:
    "Component patterns are ways to share behavior and keep APIs understandable. Composition is the default in React: components receive children or explicit slots, while controlled components receive their value from a parent and report changes through callbacks.",
  keyPoints: [
    "Prefer composition when it makes responsibilities and data flow clear.",
    "Controlled components let the parent own the source of truth.",
    "Use abstractions only when they simplify repeated, related behavior.",
  ],
  code: `function Dialog({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div role="dialog" aria-modal="true">
      <button onClick={onClose}>Close</button>
      {children}
    </div>
  );
}`,
  quiz: {
    question: "In a controlled component, who owns the current input value?",
    options: [
      "The parent component through props and callbacks",
      "The browser only",
      "A global variable",
      "The CSS stylesheet",
    ],
    correctIndex: 0,
    explanation:
      "A controlled component receives its value from its parent and notifies the parent of changes.",
  },
});
