import { createTopicGuide } from "./createTopicGuide";

export const week17Guide = createTopicGuide({
  week: 17,
  title: "Data Fetching and Async Flows",
  topics: [
    "TanStack Query and query caching",
    "SWR and request deduplication",
    "Suspense for data",
    "Optimistic updates",
    "Pagination and infinite scrolling",
  ],
  theory:
    "Server state has a lifecycle that differs from local UI state: it is fetched, cached, refreshed, and can become stale. A data-fetching library can coordinate that lifecycle and expose loading and error states. Optimistic updates should be reversible if the server rejects a change.",
  keyPoints: [
    "Use stable query keys that include every input affecting the result.",
    "Invalidate or update cached data after mutations.",
    "For optimistic updates, retain enough previous state to roll back on failure.",
  ],
  code: `const query = useQuery({
  queryKey: ["todos", userId],
  queryFn: () => fetchTodos(userId),
});

if (query.isPending) return <Spinner />;
if (query.isError) return <p role="alert">Could not load todos.</p>;`,
  quiz: {
    question: "What should a query key include?",
    options: [
      "Inputs that change which server data is requested",
      "Only the component's CSS class",
      "A random value on every render",
      "The current browser window size",
    ],
    correctIndex: 0,
    explanation:
      "A stable key must identify the request and include variables that affect its result.",
  },
});
