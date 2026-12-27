export type AnswerId = "desk" | "tools" | "kin" | "radar" | "data" | "sms" | "popout";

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
    question: "Have you shipped AI to production?",
    answer: "Yes. Finance, Sales and Customer Success use my assistant every day.",
    name: "Self-serve data assistant",
    note: "Built alone",
    more: "How it works",
  },
  {
    id: "tools",
    question: "Does your team use what you build?",
    answer: "Every day. Analysts and engineers work with MCP servers and skills I built.",
    name: "Internal AI tools",
    note: "Insider One",
    more: "More",
  },
  {
    id: "kin",
    question: "Can you build an agent from scratch?",
    answer: "I wrote Kin’s tool loop myself. It lives on my iPhone and talks first.",
    name: "Kin",
    note: "In development",
    more: "How it works",
  },
  {
    id: "radar",
    question: "Who checks the model’s work?",
    answer: "Code decides, and a second model checks only the doubtful posts.",
    name: "Opportunity Radar",
    note: "Ran for 12 weeks, now retired",
    more: "How it works",
  },
  {
    id: "data",
    question: "What about the data underneath?",
    answer: "I maintain 200+ pipelines, more than 100 of them running daily.",
    name: "Insider One",
    note: "Since 2021",
  },
  {
    id: "sms",
    question: "Do you measure your models?",
    answer: "Yes, and on senders the model has never seen.",
    name: "Turkish SMS filter",
    more: "How it works",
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
