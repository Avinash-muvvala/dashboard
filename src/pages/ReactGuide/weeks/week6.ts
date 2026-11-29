import { createTopicGuide } from "./createTopicGuide";

export const week6Guide = createTopicGuide({
  week: 6,
  title: "Frontend Foundations Project and Review",
  topics: [
    "Build a semantic HTML page",
    "Style the page with responsive CSS",
    "Add interactions with JavaScript",
    "Handle empty input and error states",
    "Refactor and explain the finished project",
  ],
  theory:
    "A small frontend project brings HTML, CSS, and JavaScript together. Start with semantic structure, make the layout responsive, and then add behavior with focused event handlers. Keep rendering separate from data transformations, handle empty input, and test the interface with keyboard and narrow-screen use.",
  keyPoints: [
    "Build structure with semantic HTML before adding visual styles.",
    "Keep layout rules responsive and avoid relying on fixed widths.",
    "Use small functions and browser devtools to test edge cases.",
  ],
  code: `const tasks = [];

function addTask(title) {
  const cleanTitle = title.trim();
  if (!cleanTitle) return tasks;
  return [...tasks, { id: crypto.randomUUID(), title: cleanTitle, done: false }];
}

console.log(addTask("Build a responsive task list"));`,
  quiz: {
    question: "What should you create first when starting a frontend project?",
    options: [
      "A semantic HTML structure",
      "A fixed-width layout",
      "A complex state manager",
      "A minified production bundle",
    ],
    correctIndex: 0,
    explanation:
      "Start with meaningful HTML structure, then add responsive styling and behavior.",
  },
});
