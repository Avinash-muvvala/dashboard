import { reactWeeks, type TopicGuide } from "./weeks";

export const topicGuides = reactWeeks.reduce<Record<number, TopicGuide>>(
  (guides, guide) => {
    guides[guide.week] = guide;
    return guides;
  },
  {},
);
