import { createTopicGuide } from "./createTopicGuide";

export const week20Guide = createTopicGuide({
  week: 20,
  title: "Testing and CI/CD",
  topics: [
    "React Testing Library",
    "Component and user-flow tests",
    "GitHub Actions",
    "Automated build and test checks",
    "Deployment previews and release workflow",
  ],
  theory:
    "Frontend tests are most valuable when they verify user-visible behavior rather than component implementation details. Continuous integration can run lint, tests, and production builds for each change, providing quick feedback before deployment.",
  keyPoints: [
    "Query elements the way a user would: by role, label, and visible text.",
    "Test important outcomes and failure states, not every internal function.",
    "Keep CI steps deterministic and fail the workflow when checks fail.",
  ],
  code: `test("adds a task", async () => {
  render(<TaskForm onAdd={onAdd} />);
  await user.type(screen.getByLabelText(/task title/i), "Review hooks");
  await user.click(screen.getByRole("button", { name: /add task/i }));
  expect(onAdd).toHaveBeenCalledWith("Review hooks");
});`,
  quiz: {
    question: "What should a React Testing Library test primarily verify?",
    options: [
      "User-observable behavior",
      "Private component variables",
      "The exact number of internal hooks",
      "The implementation's source-code formatting",
    ],
    correctIndex: 0,
    explanation:
      "Tests should focus on what users can observe and do, keeping them resilient to refactoring.",
  },
});
