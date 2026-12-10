"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { IPhoneFrame } from "@/components/iphone-frame";
import featuresData from "@/data/features.json";

type FeatureScreen = { title: string; description: string; screenshot: string };

const screens: FeatureScreen[] = featuresData.features;
const count = screens.length;
const AUTOPLAY_MS = 4500;

/** Signed distance from the active slide, wrapped so the carousel loops. */
function wrappedOffset(index: number, active: number) {
  let d = index - active;
  if (d > count / 2) d -= count;
  if (d < -count / 2) d += count;
  return d;
}

export function AppShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  const go = useCallback((delta: number) => {
    setActive((a) => (a + delta + count) % count);
  }, []);

  // Autoplay: pauses on hover/focus/drag and respects reduced motion.
  // `active` is a dependency so a manual change restarts the timer.
  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = window.setInterval(() => go(1), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion, go, active]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const swipe = info.offset.x + info.velocity.x * 0.2;
    if (swipe < -60) go(1);
    else if (swipe > 60) go(-1);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  };

  const current = screens[active];

  return (
    <section id="screenshots" className="overflow-hidden bg-paper py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <span className="text-sm font-bold uppercase tracking-wider text-sky-700">
            Inside the app
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Studying that feels{" "}
            <span className="relative inline-block">
              <span className="relative z-10">effortless</span>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-1 z-0 h-3 bg-sky" />
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-lg text-neutral-600">
            Visual questions, explanations, translations, flashcards and stats,
            all in a calm, focused interface.
          </p>
        </motion.div>
      </div>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="DEU app screenshots"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        className="relative outline-none"
      >
        {/* Stage: slides are absolutely positioned around the centre phone */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.12}
          dragMomentum={false}
          onDragStart={() => setPaused(true)}
          onDragEnd={onDragEnd}
          className="relative mx-auto h-[540px] w-full cursor-grab touch-pan-y [perspective:1400px] active:cursor-grabbing sm:h-[600px]"
        >
          {screens.map((screen, i) => {
            const offset = wrappedOffset(i, active);
            const abs = Math.abs(offset);
            const visible = abs <= 2;
            return (
              <motion.div
                key={screen.screenshot}
                aria-hidden={offset !== 0}
                onClick={() => offset !== 0 && go(offset)}
                initial={false}
                animate={{
                  x: `calc(-50% + ${offset * 82}%)`,
                  scale: offset === 0 ? 1 : abs === 1 ? 0.85 : 0.72,
                  opacity: visible ? (abs === 0 ? 1 : abs === 1 ? 0.7 : 0.3) : 0,
                  rotateY: offset * -8,
                }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 240, damping: 30, mass: 0.9 }
                }
                style={{ zIndex: 10 - abs, pointerEvents: visible ? "auto" : "none" }}
                className="absolute left-1/2 top-2 w-[235px] sm:w-[262px]"
              >
                <IPhoneFrame>
                  <div className="relative aspect-[1290/2803]">
                    <Image
                      src={screen.screenshot}
                      alt={`DEU app screenshot: ${screen.title}`}
                      fill
                      sizes="262px"
                      draggable={false}
                      priority={abs <= 1}
                      className="pointer-events-none select-none object-cover"
                    />
                  </div>
                </IPhoneFrame>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mt-4 min-h-[96px] max-w-md text-center" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <h3 className="font-display text-xl font-extrabold text-ink">{current.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-neutral-600">
                  {current.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => go(-1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-white text-ink transition-colors hover:bg-sun"
              aria-label="Previous screenshot"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2">
              {screens.map((s, i) => (
                <button
                  key={s.screenshot}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show screenshot ${i + 1}: ${s.title}`}
                  aria-current={active === i}
                  className="group flex h-6 items-center"
                >
                  <span
                    className={`block h-2.5 rounded-full transition-all duration-300 ${
                      active === i ? "w-6 bg-ink" : "w-2.5 bg-ink/15 group-hover:bg-ink/30"
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => go(1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-white text-ink transition-colors hover:bg-sun"
              aria-label="Next screenshot"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
