export type AnswerId = "desk" | "kin" | "data" | "sms" | "popout";

interface Answer {
  id: AnswerId;
  question: string;
  answer: string;
  name: string;
  note: string;
}

export const answers: Answer[] = [
  {
    id: "desk",
    question: "Have you shipped AI to production?",
    answer: "Yes. Finance, Sales and Customer Success use my data desk every day.",
    name: "Self-serve data assistant",
    note: "Built alone",
  },
  {
    id: "kin",
    question: "Can you build an agent from scratch?",
    answer: "I wrote Kin’s tool loop myself. It lives on my iPhone and talks first.",
    name: "Kin",
    note: "In development",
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
    answer: "F1 went from 61.9% to 97.4%. Then I made the model fit on a phone.",
    name: "Turkish SMS filter",
    note: "On my phone daily",
  },
  {
    id: "popout",
    question: "Do you care how it looks?",
    answer: "This is my surf trip, cut and drawn by an app I made.",
    name: "Popout",
    note: "All on device",
  },
];
