"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import { navLinks, site } from "@/lib/site";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observers = navLinks.map((link) => {
      const el = document.getElementById(link.href.replace("#", ""));
      if (!el) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(link.href);
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      observer.observe(el);
      return observer;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? "border-b border-ink/[0.06] bg-white/90 shadow-sm shadow-ink/[0.03] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[68px] items-center justify-between">
          <Link href="/" className="group flex items-center gap-2.5">
            <Image
              src={site.logo}
              alt="DEU app icon"
              width={36}
              height={36}
              className="h-9 w-9 rounded-xl shadow-sm transition-transform duration-300 group-hover:-rotate-6"
            />
            <span className="font-display text-lg font-extrabold tracking-tight text-ink">
              DEU
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-[15px] font-bold tracking-tight transition-colors duration-200 ${
                  activeSection === link.href ? "text-ink" : "text-ink/55 hover:text-ink"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#download"
              data-umami-event="Nav Get the App"
              className="ml-4 inline-flex h-10 items-center rounded-full bg-sun px-5 text-sm font-extrabold text-ink transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-sun/40 active:scale-[0.97]"
            >
              Get the App
            </a>
          </div>

          <motion.button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            className="rounded-xl p-2.5 text-ink transition-colors hover:bg-ink/5 md:hidden"
            onClick={() => setMobileMenuOpen((open) => !open)}
            whileTap={{ scale: 0.92 }}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </motion.button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="overflow-hidden md:hidden"
            >
              <div className="flex flex-col gap-1 border-t border-ink/[0.06] pb-5 pt-3">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl px-4 py-2.5 text-[15px] font-bold text-ink/70 hover:text-ink"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mt-2 flex gap-2 px-4">
                  <a
                    href={site.appStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-umami-event="Download App Store"
                    data-umami-event-location="mobile-menu"
                    className="flex h-11 flex-1 items-center justify-center rounded-full bg-ink text-sm font-bold text-white"
                  >
                    iPhone
                  </a>
                  <a
                    href={site.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-umami-event="Download Google Play"
                    data-umami-event-location="mobile-menu"
                    className="flex h-11 flex-1 items-center justify-center rounded-full bg-sun text-sm font-bold text-ink"
                  >
                    Android
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
