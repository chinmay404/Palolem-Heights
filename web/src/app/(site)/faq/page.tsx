import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBand } from "@/components/sections/CtaBand";
import { faqs, faqGroups } from "@/content/faq";
import { whatsappUrl } from "@/content/site";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Questions — booking, rooms, arriving, Palolem",
  description:
    "Answers before you ask: how request-to-book works, what is in the kitchenette, whether the pool is private, which airport to use, when to visit Palolem and how far the beach really is.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
      />
      <PageHero
        kicker="Good to know"
        title="Questions guests ask before they arrive."
        intro="If yours is not here, WhatsApp us — a person who is actually in the building will answer."
        crumbs={[{ name: "Questions", path: "/faq" }]}
      />

      <div className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-10">
        {faqGroups.map((g) => (
          <section key={g} className="grid gap-8 border-t border-hairline py-14 md:grid-cols-12 md:py-20">
            <Reveal className="md:col-span-3">
              <h2 className="font-display text-(length:--text-heading) text-ink">{g}</h2>
            </Reveal>
            <Reveal delay={0.06} className="md:col-span-8 md:col-start-5">
              <FaqAccordion items={faqs.filter((f) => f.group === g)} />
            </Reveal>
          </section>
        ))}

        <Reveal>
          <div className="flex flex-col gap-6 border-t border-hairline py-10 md:flex-row md:items-center md:justify-between">
            <p className="max-w-xl font-display text-xl leading-snug text-ink sm:text-2xl">
              Something else? Ask the house directly.
            </p>
            <a
              href={whatsappUrl("Hi! I have a question before booking:")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid"
            >
              WhatsApp us
            </a>
          </div>
        </Reveal>
      </div>

      <CtaBand />
    </>
  );
}
