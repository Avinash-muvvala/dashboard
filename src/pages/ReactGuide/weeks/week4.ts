import { createTopicGuide } from "./createTopicGuide";

export const week4Guide = createTopicGuide({
  week: 4,
  title: "Modern JavaScript Syntax and Data",
  topics: [
    "let, const, and template literals",
    "Arrow functions and default parameters",
    "Destructuring and spread syntax",
    "map, filter, and reduce",
    "Optional chaining and nullish coalescing",
  ],
  theory:
    "Modern JavaScript syntax helps express transformations clearly. Prefer const unless a binding must be reassigned, use array methods to derive new data, and use optional chaining and nullish coalescing when a value may be absent. These patterns are useful when preparing data for UI components.",
  keyPoints: [
    "const prevents rebinding; it does not freeze objects or arrays.",
    "map and filter return new arrays; reduce combines values into one result.",
    "Use ?? when only null and undefined should trigger a fallback.",
  ],
  code: `const users = [
  { name: "Ava", active: true },
  { name: "Noah", active: false },
];

const activeNames = users
  .filter((user) => user.active)
  .map(({ name }) => name);
const displayName = users[2]?.name ?? "Guest";

console.log(activeNames, displayName);`,
  quiz: {
    question: "Which array method transforms every item into a new array?",
    options: ["filter", "map", "find", "some"],
    correctIndex: 1,
    explanation:
      "map calls a transform function for each element and returns the resulting array.",
  },
});
