import { createTopicGuide } from "./createTopicGuide";

export const week12Guide = createTopicGuide({
  week: 12,
  title: "React Fundamentals Projects",
  topics: [
    "Complete the Task Manager App",
    "Build the Weather Dashboard",
    "API integration and async state",
    "Error handling and conditional rendering",
    "Review component structure and responsive design",
  ],
  theory:
    "Project work ties component composition, props, state, forms, and effects together. Represent loading, success, empty, and error states explicitly so users understand what the application is doing. Keep network logic separate from presentation where practical.",
  keyPoints: [
    "Model the main user workflow before building the components.",
    "Render distinct loading, empty, success, and error states.",
    "Test keyboard use and narrow layouts as well as the happy path.",
  ],
  code: `function WeatherPanel({ status, weather, error }) {
  if (status === "loading") return <p>Loading weather...</p>;
  if (status === "error") return <p role="alert">{error}</p>;
  if (!weather) return <p>Search for a city.</p>;
  return <section><h2>{weather.city}</h2><p>{weather.temperature}°</p></section>;
}`,
  quiz: {
    question: "Why should an API-backed view handle more than the success state?",
    options: [
      "Requests can be pending, fail, or return no results",
      "React requires four components per page",
      "The browser does not support successful requests",
      "It prevents props from changing",
    ],
    correctIndex: 0,
    explanation:
      "Network requests have loading, error, and empty outcomes that should be communicated to users.",
  },
});
