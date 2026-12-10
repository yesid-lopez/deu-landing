# DEU – ASO & SEO playbook

Goal: more people find DEU (on Google and in the App Store / Play Store) and install it.

## 1. App Store Connect (iOS)

Apple indexes **Name + Subtitle + Keyword field** of each localization. Words should not be repeated across
these three fields, because repeats are wasted characters.

| Field (limit) | Current | Recommended |
|---|---|---|
| Name (30) | `DEU: Leben in Deutschland 2026` | keep (30/30, strong) |
| Subtitle (30) | `Einbürgerungstest & LiD 2026` (repeats "2026") | `Einbürgerungstest 310 Fragen` (28) |
| Keywords DE (100) | ? | `staatsbürgerschaft,einbürgerung,prüfung,üben,bamf,orientierungskurs,probe,quiz,antworten,deutsch` |
| Keywords EN-GB / EN-US (100) | ? | `citizenship,german,naturalization,exam,practice,bamf,orientation,quiz,questions,passport,integration` |

Other things to do:
- **Add localizations** for Turkish, Arabic, Russian, Ukrainian, Persian and Polish. Each one gives you another 160 indexed
  characters (name + subtitle + keywords), and these groups are the biggest Einbürgerung applicant populations.
  Example TR subtitle: `Vatandaşlık testi 310 soru`.
- **Screenshots:** put the value in the caption text: "All 310 official questions", "Mock exam like the real test",
  "Translate into your language", "Your Bundesland included". The first 3 screenshots decide the install.
- **Ratings:** 4.8 from only 25 DE ratings. Trigger `SKStoreReviewController.requestReview()` right after a user
  **passes a mock exam**, their happiest moment. This is the biggest single lever for ranking and conversion.
- **Promotional text (170):** update for seasonality, e.g. "Neu 2026: alle 310 Fragen + Prüfungsmodus mit Timer".
- **Consistency:** the store currently lists different translation languages (field: 7, description: 10). Align them.

## 2. Google Play

- Title (30): `DEU: Einbürgerungstest 2026`
- Short description (80): `Alle 310 Fragen für Leben in Deutschland & Einbürgerungstest. Prüfungsmodus, offline.`
- Google indexes the **full description**. Repeat "Einbürgerungstest", "Leben in Deutschland Test", "310 Fragen",
  "Probetest", and Bundesland names naturally 3–5 times.

## 3. Website (what this repo now does)

- Title/description target the main search terms (`Einbürgerungstest 2026 App`, `Leben in Deutschland Test`).
- Structured data: `MobileApplication` (with rating and offers), `Organization`, `WebSite`, `FAQPage`.
- `sitemap.xml`, `robots.txt`, `llms.txt`, canonical URLs, generated Open Graph image.
- `apple-itunes-app` meta, which shows the **Smart App Banner** in Safari on iPhone (one-tap install).
- A "Test in numbers" and FAQ section answer the questions people actually Google ("wie viele Fragen
  Einbürgerungstest", "how many correct answers to pass").
- Umami events: `Download App Store` / `Download Google Play`, with `location` = hero | cta | footer | mobile-menu.

## 4. Next SEO steps (highest impact first)

1. **German version of the site at `/de`** with `hreflang`. Most "Einbürgerungstest" searches are in German.
2. **Register the site in Google Search Console** and submit `https://deu.luloai.com/sitemap.xml`.
3. **Programmatic pages:** `/einbuergerungstest/bayern`, `/einbuergerungstest/berlin`, ... (16 pages, one per state, listing
   the 10 state questions + answers). People search "Einbürgerungstest Fragen Bayern". These rank and convert.
4. **Free online practice-test page** (10 random questions + "get all 310 in the app" CTA). This is the most-linked
   content type in this niche.
5. Backlinks: integration-course forums, Reddit r/germany wiki, expat blogs, Volkshochschule resource lists.
