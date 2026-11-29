import { createTopicGuide } from "./createTopicGuide";

export const week13Guide = createTopicGuide({
  week: 13,
  title: "Advanced Hooks",
  topics: [
    "useContext and useReducer",
    "useCallback and useMemo",
    "useId and hook dependency arrays",
    "Custom hooks for reusable behavior",
    "Choosing the right hook for a problem",
  ],
  theory:
    "Advanced hooks help organize shared state and expensive calculations, but should solve a real problem rather than be added by default. useReducer models state transitions, useContext reads shared values, and memoization hooks can avoid work when dependencies remain unchanged.",
  keyPoints: [
    "Use reducers when state transitions are related or complex.",
    "Memoization is an optimization, not a correctness requirement.",
    "Custom hooks share stateful logic while keeping each caller's state independent.",
  ],
  code: `import { useCallback, useState } from "react";

function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  const toggle = useCallback(() => {
    setValue((current) => !current);
  }, []);
  return [value, toggle];
}`,
  quiz: {
    question: "When is useReducer often clearer than several useState calls?",
    options: [
      "When related state changes follow explicit transitions",
      "Whenever a component renders text",
      "Only when there are no event handlers",
      "When state should be stored in the DOM",
    ],
    correctIndex: 0,
    explanation:
      "A reducer centralizes related state transitions into a predictable function.",
  },
});
