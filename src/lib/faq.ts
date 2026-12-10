import { site, translationLanguages } from "@/lib/site";

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Written to answer the exact questions people type into Google and AI
 * assistants about the test. Each answer also appears in FAQPage JSON-LD.
 */
export function getFaqs(): FaqItem[] {
  return [
    {
      question: "What is the Leben in Deutschland test (Einbürgerungstest)?",
      answer:
        "The Leben in Deutschland test, also called the Einbürgerungstest, is the official multiple-choice test about politics, history, law and society in Germany. You need it for German citizenship (Einbürgerung), and the same test closes the Orientierungskurs of the integration course.",
    },
    {
      question: "How many questions are in the Einbürgerungstest?",
      answer:
        "The official question catalogue has 310 questions: 300 general questions plus 10 questions for each Bundesland. In the exam you answer 33 of them, 30 general and 3 about your state, in 60 minutes.",
    },
    {
      question: "How many answers do I need to pass?",
      answer:
        "For German citizenship you need at least 17 of 33 correct answers. DEU's exam mode gives you the same 33 questions under a timer, so you know whether you would pass before test day.",
    },
    {
      question: "Does DEU include the questions for my Bundesland?",
      answer:
        "Yes. Pick your state in DEU, and the 10 state questions for all 16 Bundesländer, from Baden-Württemberg to Thüringen, are added to your practice and mock tests.",
    },
    {
      question: "Can I study the questions in my own language?",
      answer: `Yes. The exam is in German, but DEU translates every question and answer with one tap into ${translationLanguages.join(", ")} and more. Every answer also comes with an explanation, so you understand why it is correct.`,
    },
    {
      question: "Is the DEU app free?",
      answer:
        "Yes. DEU is free on iPhone, iPad and Android, with all 310 questions, mock tests and translations included. An optional one-time in-app purchase removes ads. There is no subscription.",
    },
    {
      question: "Does DEU work offline?",
      answer:
        "Yes. All questions, explanations and mock tests work without an internet connection, and you don't need an account.",
    },
    {
      question: "How long should I study for the Einbürgerungstest?",
      answer:
        "Most people are ready after 2 to 4 weeks of short daily practice. Practise a few questions every day, save the ones you get wrong, and take mock tests until you pass them every time.",
    },
    {
      question: "Who makes DEU?",
      answer: `DEU: Leben in Deutschland 2026 is made by ${site.company}. For support or feedback, email ${site.supportEmail}.`,
    },
  ];
}
