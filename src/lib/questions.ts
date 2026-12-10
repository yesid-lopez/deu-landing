export interface SampleQuestion {
  topic: string;
  question: string;
  translation: string;
  options: string[];
  correct: number;
  explanation: string;
}

/** Real questions from the official Leben in Deutschland catalogue, used by the playable hero card. */
export const sampleQuestions: SampleQuestion[] = [
  {
    topic: "Politics & Democracy",
    question:
      "In Deutschland dürfen Menschen offen etwas gegen die Regierung sagen, weil …",
    translation:
      "In Germany, people may openly criticise the government because …",
    options: [
      "hier Religionsfreiheit gilt.",
      "die Menschen Steuern zahlen.",
      "die Menschen das Wahlrecht haben.",
      "hier Meinungsfreiheit gilt.",
    ],
    correct: 3,
    explanation:
      "Freedom of expression (Art. 5 Grundgesetz) protects the right to criticise the government.",
  },
  {
    topic: "Federal States",
    question: "Wie viele Bundesländer hat die Bundesrepublik Deutschland?",
    translation: "How many federal states does Germany have?",
    options: ["14", "15", "16", "17"],
    correct: 2,
    explanation:
      "Germany has 16 Bundesländer, including the city-states Berlin, Hamburg and Bremen.",
  },
  {
    topic: "History",
    question: "Wann wurde die Mauer in Berlin gebaut?",
    translation: "When was the Berlin Wall built?",
    options: ["1953", "1956", "1959", "1961"],
    correct: 3,
    explanation:
      "The GDR began building the Berlin Wall on 13 August 1961. It fell on 9 November 1989.",
  },
  {
    topic: "Politics & Democracy",
    question: "Was ist Deutschland nicht?",
    translation: "What is Germany not?",
    options: [
      "eine Demokratie",
      "ein Rechtsstaat",
      "eine Monarchie",
      "ein Sozialstaat",
    ],
    correct: 2,
    explanation:
      "Germany is a democratic, social federal state under the rule of law. It has no king or queen.",
  },
];
