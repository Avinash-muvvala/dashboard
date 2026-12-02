import { createTopicGuide } from "./createTopicGuide";

export const week14Guide = createTopicGuide({
  week: 14,
  title: "Global State Management",
  topics: [
    "Context API architecture",
    "Reducer-based state management",
    "Redux Toolkit fundamentals",
    "Zustand fundamentals",
    "When to use local, context, or global state",
  ],
  theory:
    "State belongs as close as possible to the components that use it. Context can provide values across a subtree, while libraries such as Redux Toolkit or Zustand add explicit tools for broader shared state. Choose the simplest scope that supports the feature.",
  keyPoints: [
    "Keep transient UI state local when it has a single owner.",
    "Context is useful for shared values, but frequent updates can rerender consumers.",
    "A state library should make transitions or coordination clearer, not merely add infrastructure.",
  ],
  code: `const initialState = { count: 0 };

function reducer(state, action) {
  if (action.type === "increment") return { count: state.count + 1 };
  if (action.type === "reset") return initialState;
  return state;
}`,
  quiz: {
    question: "What is a useful first rule for choosing where state belongs?",
    options: [
      "Keep it near the components that use it",
      "Put every value in a global store",
      "Store it in a CSS class",
      "Duplicate it in every child",
    ],
    correctIndex: 0,
    explanation:
      "Local ownership reduces unnecessary coupling; lift or globalize state only when sharing requires it.",
  },
});
