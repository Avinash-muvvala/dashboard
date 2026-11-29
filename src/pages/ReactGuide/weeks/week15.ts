import { createTopicGuide } from "./createTopicGuide";

export const week15Guide = createTopicGuide({
  week: 15,
  title: "React Router",
  topics: [
    "Route configuration",
    "Dynamic routes",
    "Nested routes",
    "Protected routes",
    "Navigation guards and route-level layouts",
  ],
  theory:
    "A client-side router maps URLs to interface views without a full document reload. Dynamic segments represent resource identifiers, nested routes share layouts, and protected routes check access before rendering restricted content.",
  keyPoints: [
    "Use URL path segments for navigable resources and search parameters for filters.",
    "Nested routes let parent layouts render child content through an outlet.",
    "Authorization must also be enforced by the server, not only by client-side guards.",
  ],
  code: `const router = createBrowserRouter([
  {
    path: "/projects/:projectId",
    element: <ProjectLayout />,
    children: [{ index: true, element: <ProjectOverview /> }],
  },
]);`,
  quiz: {
    question: "What does a dynamic route segment such as :projectId provide?",
    options: [
      "A value from the matched URL path",
      "A server-side authorization rule",
      "A CSS class name",
      "An automatically loaded component",
    ],
    correctIndex: 0,
    explanation:
      "A dynamic segment captures part of the URL so the route can display the matching resource.",
  },
});
