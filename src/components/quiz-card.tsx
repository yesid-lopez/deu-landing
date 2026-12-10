"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Languages, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { sampleQuestions } from "@/lib/questions";

const letters = ["A", "B", "C", "D"];

/** A playable Leben in Deutschland question, styled after the app's practice screen. */
export function QuizCard() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [translated, setTranslated] = useState(false);

  const q = sampleQuestions[index];
  const answered = picked !== null;
  const isCorrect = picked === q.correct;

  const next = () => {
    setPicked(null);
    setTranslated(false);
    setIndex((i) => (i + 1) % sampleQuestions.length);
  };

  return (
    <div className="flex h-[620px] flex-col p-4 pt-14">
      <div className="flex items-center justify-between px-1">
        <span className="rounded-full bg-coral px-3 py-1 text-[11px] font-bold text-white">
          {q.topic}
        </span>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-neutral-400">
            {index + 1}/{sampleQuestions.length}
          </span>
          <button
            type="button"
            onClick={() => setTranslated((t) => !t)}
            aria-pressed={translated}
            aria-label="Translate question to English"
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full shadow-sm transition-colors",
              translated ? "bg-ink text-white" : "bg-white text-ink"
            )}
          >
            <Languages className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-4 min-h-[84px] px-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={`${index}-${translated}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="text-center font-display text-[19px] font-semibold leading-snug text-ink"
          >
            {translated ? q.translation : q.question}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="mt-3 flex flex-col gap-2.5">
        {q.options.map((option, i) => {
          const showCorrect = answered && i === q.correct;
          const showWrong = answered && i === picked && !isCorrect;
          return (
            <button
              key={option}
              type="button"
              disabled={answered}
              onClick={() => setPicked(i)}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-[14px] font-medium shadow-sm transition-all duration-200",
                !answered && "bg-white text-ink hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98]",
                showCorrect && "bg-correct text-white",
                showWrong && "bg-wrong text-white",
                answered && !showCorrect && !showWrong && "bg-white text-ink opacity-50"
              )}
            >
              <span
                className={cn(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
                  showCorrect || showWrong ? "bg-white/25" : "bg-paper text-neutral-500"
                )}
              >
                {showCorrect ? <Check className="h-3.5 w-3.5" /> : showWrong ? <X className="h-3.5 w-3.5" /> : letters[i]}
              </span>
              {option}
            </button>
          );
        })}
      </div>

      <div className="mt-auto">
        <AnimatePresence mode="wait" initial={false}>
          {answered ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl bg-white p-3.5 shadow-sm"
            >
              <p className={cn("text-[13px] font-bold", isCorrect ? "text-correct" : "text-wrong")}>
                {isCorrect ? "Richtig! Correct." : "Not quite. Here is why:"}
              </p>
              <p className="mt-1 text-[12px] leading-relaxed text-neutral-600">
                {q.explanation}
              </p>
              <button
                type="button"
                onClick={next}
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full bg-ink py-2.5 text-[13px] font-bold text-white transition-transform active:scale-95"
              >
                Next question
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ) : (
            <motion.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pb-2 text-center text-[12px] font-semibold text-neutral-400"
            >
              Tap an answer. Real exam question.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
