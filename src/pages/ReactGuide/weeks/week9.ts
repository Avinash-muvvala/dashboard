import { createTopicGuide } from "./createTopicGuide";

export const week9Guide = createTopicGuide({
  week: 9,
  title: "State and Core Hooks",
  topics: [
    "useState hook",
    "useEffect hook",
    "useRef hook",
    "Rules of Hooks",
    "State updates and re-rendering",
  ],
  theory:
    "Hooks let function components use React features. useState stores values that affect rendering, useEffect synchronizes with external systems, and useRef stores a mutable value without requesting a render. Hooks must be called at the top level of a component or custom hook.",
  keyPoints: [
    "Use functional state updates when the next value depends on the previous value.",
    "Effects need correct dependencies and cleanup for subscriptions or timers.",
    "Changing a ref does not trigger a render.",
  ],
  code: `import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount((current) => current + 1)}>
      Count: {count}
    </button>
  );
}`,
  quiz: {
    question: "What happens when a state setter updates a different value?",
    options: [
      "React schedules a render with the new state",
      "The component's props are mutated",
      "The browser reloads the page",
      "The state changes without updating the UI",
    ],
    correctIndex: 0,
    explanation:
      "React schedules the component to render again using its updated state.",
  },
});
