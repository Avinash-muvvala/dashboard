import { createTopicGuide } from "./createTopicGuide";

export const week7Guide = createTopicGuide({
  week: 7,
  title: "Components and JSX",
  topics: [
    "Functional components",
    "JSX syntax and expressions",
    "Component composition",
    "Fragments and children",
    "Build a component-based page",
  ],
  theory:
    "React components are functions that describe interface elements from their props and state. JSX is syntax for describing that interface; expressions go inside braces, while attributes follow JSX naming rules. Composition combines small components into larger pages without duplicating markup.",
  keyPoints: [
    "Component names begin with an uppercase letter.",
    "JSX returns one parent element; fragments group siblings without extra DOM.",
    "Use className for CSS classes and braces for JavaScript expressions.",
  ],
  code: `function PageTitle({ title }) {
  return <h1 className="page-title">{title}</h1>;
}

function App() {
  return (
    <>
      <PageTitle title="My tasks" />
      <main><p>Choose a task to get started.</p></main>
    </>
  );
}`,
  quiz: {
    question: "Why must a React component name start with an uppercase letter?",
    options: [
      "React uses uppercase names to recognize component elements",
      "The browser requires uppercase function names",
      "JSX does not allow lowercase HTML tags",
      "It automatically memoizes the component",
    ],
    correctIndex: 0,
    explanation:
      "JSX treats lowercase names as built-in HTML tags and uppercase names as JavaScript components.",
  },
});
