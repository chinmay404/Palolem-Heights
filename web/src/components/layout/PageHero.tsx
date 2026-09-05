import Image from "next/image";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import type { Crumb } from "@/lib/seo";

type Props = {
  kicker: string;
  title: string;
  intro?: string;
  crumbs: Crumb[];
  /** full-bleed photograph behind the heading (night register) */
  image?: { src: string; alt: string; position?: string };
  children?: React.ReactNode;
};

// Inner-page opening. Two registers: a photograph with the night veil, or
// the ivory page with a hairline under the intro. Both share the same
// left-aligned kicker → title → intro rhythm so the site reads as one house.
export function PageHero({ kicker, title, intro, crumbs, image, children }: Props) {
  if (image) {
    return (
      <section className="relative overflow-hidden bg-night">
        <div className="absolute inset-0">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="100vw"
            className="photo-grade object-cover"
            style={{ objectPosition: image.position ?? "50% 50%" }}
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/35 to-night/85"
            aria-hidden="true"
          />
        </div>
        <div className="relative mx-auto max-w-[1440px] px-5 pb-20 pt-32 sm:px-10 md:pb-28 md:pt-48">
          <Breadcrumbs crumbs={crumbs} tone="night" />
          <p className="label-caps mt-10 text-ink-night/75">{kicker}</p>
          <h1 className="mt-3 max-w-[18ch] font-display text-(length:--text-display) leading-[1.12] text-ink-night">
            {title}
          </h1>
          {intro && (
            <p className="mt-5 max-w-lg text-[0.9375rem] leading-relaxed text-ink-night/85">
              {intro}
            </p>
          )}
          {children}
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[1440px] px-5 pb-12 pt-28 sm:px-10 md:pb-16 md:pt-40">
      <Breadcrumbs crumbs={crumbs} />
      <p className="label-caps mt-10 text-muted">{kicker}</p>
      <h1 className="mt-3 max-w-[18ch] font-display text-(length:--text-display) leading-[1.12] text-ink">
        {title}
      </h1>
      {intro && (
        <p className="mt-5 max-w-lg text-[0.9375rem] leading-relaxed text-muted">
          {intro}
        </p>
      )}
      {children}
    </section>
  );
}
