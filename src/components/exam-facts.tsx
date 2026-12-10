"use client";

import { motion } from "framer-motion";

/** "The test in numbers": answers the most-searched facts about the exam (great for SEO snippets). */
const facts = [
  { value: "310", label: "questions in the official catalogue", note: "300 general + 10 for your state", bg: "bg-sun" },
  { value: "33", label: "questions in the exam", note: "30 general + 3 about your Bundesland", bg: "bg-sky" },
  { value: "17", label: "correct answers to pass", note: "for German citizenship (Einbürgerung)", bg: "bg-lime" },
  { value: "60", label: "minutes to finish", note: "multiple choice, 4 options each", bg: "bg-ink", invert: true },
];

const states = [
  "Baden-Württemberg", "Bayern", "Berlin", "Brandenburg", "Bremen", "Hamburg",
  "Hessen", "Mecklenburg-Vorpommern", "Niedersachsen", "Nordrhein-Westfalen",
  "Rheinland-Pfalz", "Saarland", "Sachsen", "Sachsen-Anhalt", "Schleswig-Holstein", "Thüringen",
];

export function ExamFacts() {
  return (
    <section id="exam" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-xl">
            <span className="text-sm font-bold uppercase tracking-wider text-sky-700">
              The test in numbers
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Know exactly what&apos;s on the Leben in Deutschland test
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-neutral-600 sm:pb-1">
            DEU&apos;s exam mode uses the same format, so test day holds no
            surprises.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact, index) => (
            <motion.div
              key={fact.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className={`${fact.bg} flex min-h-[210px] flex-col rounded-[1.75rem] p-6 ${fact.invert ? "text-white" : "text-ink"}`}
            >
              <p className="font-display text-6xl font-extrabold leading-none tracking-tight">
                {fact.value}
              </p>
              <div className="mt-auto pt-6">
                <p className="font-display text-lg font-bold leading-tight">{fact.label}</p>
                <p className={`mt-1 text-sm ${fact.invert ? "text-white/70" : "text-ink/65"}`}>
                  {fact.note}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="mt-10 rounded-[1.75rem] bg-paper p-6 sm:p-8"
        >
          <h3 className="font-display text-xl font-extrabold text-ink">
            State questions for all 16 Bundesländer
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {states.map((s) => (
              <li key={s} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-ink shadow-sm">
                {s}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
