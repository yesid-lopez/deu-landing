"use client";

import { motion } from "framer-motion";

import { IPhoneFrame } from "@/components/iphone-frame";
import { QuizCard } from "@/components/quiz-card";
import { StoreBadges } from "@/components/store-badges";
import { stats } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-white pt-16">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-10 h-[480px] w-[480px] rounded-full bg-sky/45 blur-[120px]" />
        <div className="absolute -right-28 bottom-0 h-[420px] w-[420px] rounded-full bg-lime/45 blur-[120px]" />
        <div className="absolute left-[48%] top-16 h-[240px] w-[240px] rounded-full bg-sun/40 blur-[90px]" />
      </div>

      {/* Shapes echoing the app icon */}
      <span aria-hidden="true" className="absolute left-[9%] top-28 hidden h-8 w-8 rounded-full bg-sun lg:block" />
      <span aria-hidden="true" className="absolute right-[16%] top-36 hidden h-5 w-10 bg-sky lg:block" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
          <div className="text-center lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full bg-sun-100 px-4 py-1.5 text-xs font-bold sm:text-sm text-ink"
            >
              <span className="h-2 w-2 rounded-full bg-correct" />
              Einbürgerungstest &amp; LiD 2026
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="font-display text-[2.35rem] font-extrabold leading-[1.02] min-[400px]:text-[2.6rem] tracking-tight text-ink sm:text-6xl lg:text-[4.5rem]"
            >
              Pass the{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Einbürgerungstest</span>
                <span aria-hidden="true" className="absolute inset-x-0 bottom-1 z-0 h-3 bg-sun sm:h-5" />
              </span>{" "}
              on your first try.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="mx-auto mt-7 max-w-lg text-lg leading-relaxed text-neutral-600 sm:text-xl lg:mx-0"
            >
              All 310 official questions, realistic 33-question mock exams and
              your Bundesland&apos;s questions, with an explanation for every
              answer and a one-tap translation into your language.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-9"
            >
              <StoreBadges location="hero" className="justify-center lg:justify-start" />
              <p className="mt-3 text-[13px] font-semibold text-neutral-500">
                Free · Works offline · No account needed
              </p>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="mt-10 flex items-center justify-center gap-6 sm:gap-8 lg:justify-start"
            >
              {stats.map((stat, i) => (
                <div key={stat.label} className="flex items-center gap-6 sm:gap-8">
                  {i > 0 && <div className="h-9 w-px bg-ink/10" />}
                  <div>
                    <dd className="flex items-center gap-1.5 font-display text-2xl font-extrabold text-ink">
                      {stat.value}
                      {"hasStar" in stat && stat.hasStar && <StarIcon />}
                    </dd>
                    <dt className="mt-0.5 text-[13px] font-semibold text-neutral-500">
                      {stat.label}
                    </dt>
                  </div>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="absolute -left-2 top-6 z-30 hidden -rotate-12 rounded-2xl bg-sun px-4 py-2.5 text-sm font-bold text-ink shadow-xl shadow-ink/10 lg:block">
              Try a real exam question
              <span className="ml-1.5">↘</span>
            </div>

            <IPhoneFrame className="w-[320px] rotate-[-2deg] sm:w-[340px] lg:rotate-[-3deg]">
              <QuizCard />
            </IPhoneFrame>

            <div className="absolute -bottom-3 right-0 z-30 hidden rotate-6 rounded-2xl bg-lime px-4 py-2.5 text-sm font-extrabold text-ink shadow-xl shadow-lime/40 lg:block">
              Tap 文A to translate
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function StarIcon() {
  return (
    <svg className="h-5 w-5 fill-current text-sun-600" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

export default Hero;
