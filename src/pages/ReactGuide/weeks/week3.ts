import { createTopicGuide } from "./createTopicGuide";

export const week3Guide = createTopicGuide({
  week: 3,
  title: "CSS Layout and Responsive Design",
  topics: [
    "Flexbox alignment and distribution",
    "CSS Grid columns and rows",
    "Mobile-first media queries",
    "Responsive images and overflow",
    "Keyboard focus and color contrast",
  ],
  theory:
    "Responsive layouts adapt content to the available space instead of assuming one screen size. Flexbox is useful for arranging items along one axis; Grid handles rows and columns together. Start with a readable small-screen layout, then add media queries when the content needs more room.",
  keyPoints: [
    "Use Flexbox for one-dimensional alignment and Grid for two-dimensional layouts.",
    "Add breakpoints where the content stops fitting, not for specific device models.",
    "Test keyboard focus, contrast, zoom, and narrow viewports.",
  ],
  code: `.lesson-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 48rem) {
  .lesson-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}`,
  quiz: {
    question: "Which layout tool is designed for rows and columns together?",
    options: [
      "CSS Grid",
      "Float",
      "Text-align",
      "Position: fixed",
    ],
    correctIndex: 0,
    explanation:
      "CSS Grid is a two-dimensional layout system for arranging content in rows and columns.",
  },
});
