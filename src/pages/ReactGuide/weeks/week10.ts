import { createTopicGuide } from "./createTopicGuide";

export const week10Guide = createTopicGuide({
  week: 10,
  title: "Events and Forms",
  topics: [
    "Event handling and SyntheticEvent",
    "Controlled components",
    "Form validation",
    "Handling multiple inputs",
    "Build the Task Manager form",
  ],
  theory:
    "React event handlers are functions passed to props such as onClick and onSubmit. A controlled form stores input values in React state, making validation and submission behavior explicit. Prevent the browser's default form submission when handling it in the application.",
  keyPoints: [
    "Pass a handler function; do not call it while rendering.",
    "Use value and onChange together for a controlled input.",
    "Validate and normalize values before saving them.",
  ],
  code: `import { useState } from "react";

function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");

  function submit(event) {
    event.preventDefault();
    const value = title.trim();
    if (value) onAdd(value);
    setTitle("");
  }

  return <form onSubmit={submit}>
    <input value={title} onChange={(event) => setTitle(event.target.value)} />
    <button type="submit">Add task</button>
  </form>;
}`,
  quiz: {
    question: "What does preventDefault do in a React form submit handler?",
    options: [
      "Stops the browser's default form navigation",
      "Clears all input values automatically",
      "Prevents React from rendering",
      "Validates every field",
    ],
    correctIndex: 0,
    explanation:
      "preventDefault stops the browser's normal form submission so the app can handle the submission.",
  },
});
