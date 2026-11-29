import { createTopicGuide } from "./createTopicGuide";

export const week2Guide = createTopicGuide({
  week: 2,
  title: "CSS Fundamentals",
  topics: [
    "Selectors and the cascade",
    "The CSS box model",
    "Typography, colors, and units",
    "Spacing and borders",
    "Specificity and maintainable styles",
  ],
  theory:
    "CSS controls how semantic HTML is presented. Rules combine selectors with declarations; the cascade resolves competing rules using origin, importance, specificity, and source order. The box model determines how content, padding, borders, and margins contribute to an element's size.",
  keyPoints: [
    "Use box-sizing: border-box to make declared dimensions include padding and borders.",
    "Prefer reusable classes over long, deeply nested selectors.",
    "Use relative units and design tokens to keep styles adaptable.",
  ],
  code: `:root {
  font-family: system-ui, sans-serif;
  color: #172033;
  background: #f4f7fb;
}

* {
  box-sizing: border-box;
}

.card {
  max-width: 32rem;
  padding: 1.5rem;
  border: 1px solid #d9e0ec;
  border-radius: 1rem;
  background: white;
}`,
  quiz: {
    question: "Which parts are included by box-sizing: border-box?",
    options: [
      "Content only",
      "Content and margin",
      "Content, padding, and border",
      "Padding and margin only",
    ],
    correctIndex: 2,
    explanation:
      "With border-box, an element's declared width and height include its content, padding, and border.",
  },
});
