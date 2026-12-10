/**
 * Single source of truth for DEU marketing facts, store links and SEO copy.
 * Keep every claim here in sync with the live App Store listing.
 */
export const site = {
  name: "DEU",
  appName: "DEU: Leben in Deutschland 2026",
  tagline: "Pass the Einbürgerungstest on your first try",
  /** ~60 chars. Default <title>: leads with the two highest-volume search terms. */
  title: "Einbürgerungstest 2026 App – Leben in Deutschland Test | DEU",
  titleTemplate: "%s | DEU – Einbürgerungstest App",
  /** ~155 chars. Meta description + Open Graph. */
  description:
    "Practice all 310 official Leben in Deutschland questions for 2026. Mock exams with timer, all 16 Bundesländer, explanations & translations. Free on iOS & Android.",
  privacyDescription:
    "Privacy policy for DEU: Leben in Deutschland 2026 by Lulo. No account required; your study progress stays on your device.",
  keywords: [
    "Einbürgerungstest",
    "Einbürgerungstest 2026",
    "Einbürgerungstest App",
    "Einbürgerungstest Fragen",
    "Einbürgerungstest üben",
    "Leben in Deutschland Test",
    "Leben in Deutschland Fragen",
    "Leben in Deutschland 2026",
    "LiD Test",
    "310 Fragen Einbürgerungstest",
    "Orientierungskurs Test",
    "German citizenship test",
    "German citizenship test app",
    "German naturalization test",
    "Life in Germany test",
    "Einbürgerungstest Bundesland",
    "Einbürgerungstest Probetest",
  ],
  locale: "en_US",
  language: "en",
  category: "education",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://deu.luloai.com",
  appStoreUrl:
    "https://apps.apple.com/de/app/deu-leben-in-deutschland-2026/id6746731600",
  appStoreId: "6746731600",
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.lulo.deu",
  playStoreId: "com.lulo.deu",
  rating: { value: "4.8", count: 25 },
  supportEmail: "saradrada@luloai.com",
  company: "Lulo",
  companyUrl: "https://www.luloai.com",
  logo: "/DEU.png",
} as const;

export const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#screenshots", label: "Screenshots" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#faq", label: "FAQ" },
] as const;

export const stats = [
  { value: "310", label: "Questions" },
  { value: "16", label: "Bundesländer" },
  { value: site.rating.value, label: "Rating", hasStar: true },
] as const;

/** Languages offered for one-tap question translation (per App Store description). */
export const translationLanguages = [
  "English",
  "Turkish",
  "Arabic",
  "Russian",
  "Persian",
  "Polish",
  "Romanian",
  "Spanish",
  "Italian",
] as const;

/** Factual feature list for structured data and AI agents. */
export const appFeatures = [
  "All 310 official Leben in Deutschland / Einbürgerungstest questions (300 general + 10 per Bundesland)",
  "State mode for all 16 Bundesländer",
  "Exam mode: 33-question mock test with timer, just like the real test",
  "Explanation for every answer",
  "One-tap translation into 9+ languages",
  "Visual questions with image preview",
  "Flashcards for key German vocabulary",
  "Saved questions, progress stats and study streaks",
  "Works offline, no account needed",
] as const;

export function absoluteUrl(path = "/"): string {
  const base = site.url.replace(/\/$/, "");
  if (!path || path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
