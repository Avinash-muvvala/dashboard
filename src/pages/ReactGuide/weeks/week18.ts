import { createTopicGuide } from "./createTopicGuide";

export const week18Guide = createTopicGuide({
  week: 18,
  title: "Advanced React Projects",
  topics: [
    "Build the E-commerce Store",
    "Add authentication and protected routes",
    "Implement cart persistence and checkout flow",
    "Build the Real-Time Chat Application",
    "Add WebSockets, typing indicators, message history, and presence",
  ],
  theory:
    "A larger application is easier to build when its user journeys and data contracts are explicit. Separate authentication, product, cart, and messaging responsibilities; handle loading and failure states; and treat the server as authoritative for prices, permissions, and saved messages.",
  keyPoints: [
    "Validate prices and permissions on the server, never only in the browser.",
    "Keep cart state consistent when it is persisted or synchronized.",
    "Real-time connections need reconnect, cleanup, and duplicate-message handling.",
  ],
  code: `useEffect(() => {
  const socket = new WebSocket(chatUrl);
  socket.addEventListener("message", handleMessage);
  return () => {
    socket.removeEventListener("message", handleMessage);
    socket.close();
  };
}, [chatUrl]);`,
  quiz: {
    question: "What is an important cleanup for a WebSocket in a React effect?",
    options: [
      "Remove listeners and close the connection",
      "Keep every socket open after unmount",
      "Store the socket in rendered text",
      "Reload the page on every message",
    ],
    correctIndex: 0,
    explanation:
      "Cleaning up listeners and the socket prevents stale handlers and resource leaks.",
  },
});
