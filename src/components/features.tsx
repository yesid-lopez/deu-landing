"use client";

import { motion } from "framer-motion";
import {
  BookOpenCheck,
  Bookmark,
  Image as ImageIcon,
  Languages,
  Layers,
  Lightbulb,
  MapPin,
  Timer,
  WifiOff,
} from "lucide-react";

const features = [
  {
    title: "All 310 official questions",
    description:
      "The complete 2026 Leben in Deutschland catalogue: politics, history, law and society, sorted by topic, with a filter for questions you haven't studied yet.",
    icon: BookOpenCheck,
    tone: "bg-sun",
  },
  {
    title: "Mock exams like the real test",
    description:
      "33 questions, a timer and pass/fail scoring, just like the exam. Keep a mock-test streak going until passing feels routine.",
    icon: Timer,
    tone: "bg-sky",
  },
  {
    title: "Your Bundesland included",
    description:
      "Pick one of the 16 states and its 10 state questions are added to your practice. Bayern, Berlin, NRW and the rest are all covered.",
    icon: MapPin,
    tone: "bg-lime",
  },
  {
    title: "Understand, don't memorise",
    description:
      "Every answer explains why it's correct, with the legal or historical background, so the knowledge sticks.",
    icon: Lightbulb,
    tone: "bg-coral",
  },
  {
    title: "Translate with one tap",
    description:
      "The exam is in German, but you can study in English, Turkish, Arabic, Russian, Persian, Polish, Romanian, Spanish, Italian and more.",
    icon: Languages,
    tone: "bg-sky",
  },
];

const extras = [
  { label: "Visual questions", icon: ImageIcon },
  { label: "Vocabulary flashcards", icon: Layers },
  { label: "Saved questions", icon: Bookmark },
  { label: "100% offline", icon: WifiOff },
];

export function Features() {
  return (
    <section id="features" className="relative overflow-hidden bg-white py-16 lg:py-24">
      <div className="relative mx-auto grid max-w-7xl items-start gap-14 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:sticky lg:top-28"
        >
          <span className="text-sm font-bold uppercase tracking-wider text-sky-700">
            Features
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Everything you need for the{" "}
            <span className="relative inline-block">
              <span className="relative z-10">Einbürgerungstest</span>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-1 z-0 h-3 bg-lime" />
            </span>
          </h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-neutral-600">
            Built only for the Leben in Deutschland test. Study for ten minutes
            a day and walk into the exam knowing you&apos;ll pass.
          </p>
          <ul className="mt-8 grid max-w-sm grid-cols-2 gap-3">
            {extras.map(({ label, icon: Icon }) => (
              <li key={label} className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Icon className="h-4 w-4 text-sky-700" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="flex flex-col gap-4">
          {features.map(({ title, description, icon: Icon, tone }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="flex gap-5 rounded-[1.75rem] bg-paper p-5 sm:gap-7 sm:p-6"
            >
              <div className={`${tone} flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl sm:h-16 sm:w-16`}>
                <Icon className="h-7 w-7 text-ink sm:h-8 sm:w-8" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-xl font-extrabold text-ink sm:text-2xl">
                  {title}
                </h3>
                <p className="mt-2 max-w-md text-[15px] leading-relaxed text-neutral-600">
                  {description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
