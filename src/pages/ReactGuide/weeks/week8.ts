import { createTopicGuide } from "./createTopicGuide";

export const week8Guide = createTopicGuide({
  week: 8,
  title: "Props and Data Flow",
  topics: [
    "Passing props",
    "Prop types and default values",
    "Lifting state up",
    "Prop drilling and component boundaries",
    "Reusable card and list components",
  ],
  theory:
    "Props are read-only inputs passed from a parent to a child. When sibling components need the same changing value, move that state to their closest shared parent and pass values or callbacks down. Clear component boundaries keep data flow predictable.",
  keyPoints: [
    "Do not mutate props; derive new values instead.",
    "Lift shared state to the nearest common parent.",
    "Pass callbacks when children need to request an update from a parent.",
  ],
  code: `function TaskList({ tasks, onToggle }) {
  return tasks.map((task) => (
    <button key={task.id} onClick={() => onToggle(task.id)}>
      {task.done ? "✓ " : ""}{task.title}
    </button>
  ));
}`,
  quiz: {
    question: "Where should state live when two sibling components need to share it?",
    options: [
      "Inside both siblings independently",
      "In their nearest common parent",
      "In a DOM attribute",
      "Inside the child with more markup",
    ],
    correctIndex: 1,
    explanation:
      "Lifting shared state to the nearest common parent gives both siblings one source of truth.",
  },
});
