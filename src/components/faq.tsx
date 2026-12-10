import { JsonLd } from "@/components/json-ld";
import { getFaqs } from "@/lib/faq";
import { getFaqJsonLd } from "@/lib/seo";

export function Faq() {
  const faqs = getFaqs();

  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-paper py-16 lg:py-24">
      <JsonLd data={getFaqJsonLd()} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-bold uppercase tracking-wider text-sky-700">FAQ</p>
        <h2
          id="faq-heading"
          className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
        >
          Einbürgerungstest questions, answered
        </h2>
        <p className="mt-3 text-base text-neutral-600">
          Everything people ask about the Leben in Deutschland test and the DEU app.
        </p>
        <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
          {faqs.map((item, i) => (
            <details key={item.question} className="group py-5" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold text-ink">
                <h3>{item.question}</h3>
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sun text-ink transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 pr-10 text-[15px] leading-relaxed text-neutral-600">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
