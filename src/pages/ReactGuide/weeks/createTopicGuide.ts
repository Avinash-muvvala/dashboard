export type TopicQuiz = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type TopicGuide = {
  week: number;
  title: string;
  topics: string[];
  theory: string;
  keyPoints: string[];
  code: string;
  quizzes: TopicQuiz[];
};

type TopicGuideInput = Omit<TopicGuide, "quizzes"> & {
  quiz: TopicQuiz;
};

export const createTopicGuide = ({
  quiz,
  ...guide
}: TopicGuideInput): TopicGuide => ({
  ...guide,
  quizzes: [quiz],
});
