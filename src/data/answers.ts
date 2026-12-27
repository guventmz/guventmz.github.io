export type AnswerId = "desk" | "broke" | "radar" | "kin" | "team" | "popout";

interface Answer {
  id: AnswerId;
  question: string;
  answer: string;
  name: string;
  note?: string;
  more?: string;
}

export const answers: Answer[] = [
  {
    id: "desk",
    question: "What have you shipped?",
    answer: "An AI data desk. These teams ask it for data every day.",
    name: "Self-serve data desk",
    note: "My idea, built alone",
    more: "How it works",
  },
  {
    id: "broke",
    question: "What broke?",
    answer: "My agent could write different SQL for the same question.",
    name: "Self-serve data desk",
    note: "In production",
    more: "How I fixed it",
  },
  {
    id: "radar",
    question: "How do you know the model is right?",
    answer: "I graded 127 of its picks by hand, then tested changes against them.",
    name: "Opportunity Radar",
    note: "Found ideas worth building, now retired",
    more: "How I test",
  },
  {
    id: "kin",
    question: "What have you built from scratch?",
    answer: "Kin, an agent on my iPhone. I wrote its tool loop myself.",
    name: "Kin",
    note: "In development",
    more: "How it works",
  },
  {
    id: "team",
    question: "What does your team rely on?",
    answer: "200+ pipelines, and MCP servers that let Claude work with them.",
    name: "Insider One",
    note: "Since 2021",
    more: "The numbers",
  },
  {
    id: "popout",
    question: "Do you care how it looks?",
    answer: "This is my surf trip, cut and drawn by an app I made.",
    name: "Popout",
    note: "All on device",
    more: "How it works",
  },
];
