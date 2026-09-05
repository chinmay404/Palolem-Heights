import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { faqs } from "@/content/faq";

const PICK = [
  "How does booking work if I don't pay online?",
  "Is breakfast included?",
  "How far is the beach, honestly?",
  "Which airport should I fly into?",
  "When is the best time to visit Palolem?",
];

export function FaqTeaser() {
  const items = PICK.map((q) => faqs.find((f) => f.q === q)!).filter(Boolean);
  return (
    <section className="border-t border-hairline bg-surface">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-24 sm:px-10 md:grid-cols-12 md:py-32">
        <div className="md:col-span-4">
          <Reveal>
            <p className="label-caps text-muted">Good to know</p>
            <h2 className="mt-4 max-w-[14ch] font-display text-(length:--text-title) leading-[1.15] text-ink">
              The questions guests ask first.
            </h2>
            <Link
              href="/faq"
              className="nav-link label-caps mt-8 inline-flex items-center gap-2.5 text-ink"
            >
              All questions <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
        <Reveal delay={0.08} className="md:col-span-7 md:col-start-6">
          <FaqAccordion items={items} />
        </Reveal>
      </div>
    </section>
  );
}
