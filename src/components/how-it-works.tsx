"use client";

import { motion } from "framer-motion";

const steps = [
  {
    step: "1",
    title: "Pick your Bundesland",
    description:
      "Choose your state once. DEU adds its 10 state questions to the 300 general ones, the same mix as your exam.",
    bg: "bg-sky",
  },
  {
    step: "2",
    title: "Practise a little every day",
    description:
      "Answer a few questions a day, read the explanations, translate when you're stuck and save the tricky ones. Your streak and stats show your progress.",
    bg: "bg-sun",
  },
  {
    step: "3",
    title: "Pass the mock exam",
    description:
      "Take timed 33-question mock tests. When you pass them every time, you're ready to book your Einbürgerungstest.",
    bg: "bg-lime",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative overflow-hidden bg-white py-16 lg:py-24">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="text-sm font-bold uppercase tracking-wider text-sky-700">
            How it works
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            From download to &ldquo;Bestanden&rdquo;
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            No account and no subscription. Open the app and start practising.
          </p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch">
          {steps.map((step, index) => (
            <div key={step.title} className="contents">
              {index > 0 && (
                <div aria-hidden="true" className="hidden items-center justify-center md:flex">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-lg font-extrabold text-white">
                    →
                  </span>
                </div>
              )}
              <motion.article
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className={`${step.bg} flex min-h-[240px] flex-col rounded-[1.75rem] p-7 text-ink`}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white font-display text-lg font-extrabold">
                  {step.step}
                </span>
                <h3 className="mt-5 font-display text-2xl font-extrabold">{step.title}</h3>
                <p className="mt-auto pt-6 text-[15px] leading-relaxed text-ink/80">
                  {step.description}
                </p>
              </motion.article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
