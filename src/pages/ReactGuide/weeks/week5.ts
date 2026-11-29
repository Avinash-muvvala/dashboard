import { createTopicGuide } from "./createTopicGuide";

export const week5Guide = createTopicGuide({
  week: 5,
  title: "Functions, Async JavaScript, and Tooling",
  topics: [
    "Function scope and closures",
    "Callbacks and Promises",
    "async and await with error handling",
    "Fetch API and response checks",
    "ES modules, npm, and Vite",
  ],
  theory:
    "Functions organize behavior and create lexical scopes; closures retain access to variables from the scope where a function was created. Promise-based work lets the interface remain responsive during network requests. async/await makes this flow easier to read, while ES modules and npm scripts keep project code organized and repeatable.",
  keyPoints: [
    "A closure keeps access to its lexical environment after the outer function returns.",
    "Always handle rejected requests and check response.ok for HTTP errors.",
    "Use named exports and package.json scripts to keep project structure clear.",
  ],
  code: `export function createCounter() {
  let count = 0;
  return () => ++count;
}

export async function loadLessons() {
  try {
    const response = await fetch("/api/lessons");
    if (!response.ok) throw new Error(\`Request failed: \${response.status}\`);
    return await response.json();
  } catch (error) {
    console.error("Could not load lessons", error);
    throw error;
  }
}

const nextCount = createCounter();
console.log(nextCount());
export const makeTitle = (name = "Learner") => \`Hello, \${name}\`;`,
  quiz: {
    question: "Does fetch reject automatically when a server returns HTTP 404?",
    options: [
      "Yes, all non-2xx responses reject",
      "No, check response.ok",
      "Only when using await",
      "Only when the response has no body",
    ],
    correctIndex: 1,
    explanation:
      "fetch usually resolves for HTTP error statuses, so check response.ok and handle the status explicitly.",
  },
});
