"use client";

import { motion } from "framer-motion";

import { StoreBadges } from "@/components/store-badges";
import { stats } from "@/lib/site";

export function DownloadCTA() {
  return (
    <section id="download" className="relative overflow-hidden bg-ink py-16 lg:py-24">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[12%] top-0 h-[460px] w-[460px] rounded-full bg-sky/25 blur-[130px]" />
        <div className="absolute bottom-0 right-[8%] h-[420px] w-[420px] rounded-full bg-lime/20 blur-[130px]" />
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sun/10 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-sm font-bold uppercase tracking-wider text-sky">
            Get started
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Your German passport starts with{" "}
            <span className="text-sun">one question a day</span>
          </h2>
          <p className="mt-4 text-lg text-white/70">
            Download DEU for free and practise your first questions in under a
            minute. No account, no subscription, and it works offline.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mt-9"
        >
          <StoreBadges tone="light" location="cta" className="justify-center" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="mt-14 flex items-center justify-center gap-8 sm:gap-14"
        >
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex items-center gap-8 sm:gap-14">
              {i > 0 && <div className="h-10 w-px bg-white/15" />}
              <div className="text-center">
                <span className="block font-display text-2xl font-extrabold text-white sm:text-3xl">
                  {stat.value}
                  {"hasStar" in stat && stat.hasStar && <span className="ml-1 text-sun">★</span>}
                </span>
                <div className="mt-1 text-sm text-white/60">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
