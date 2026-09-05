import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { site, whatsappUrl, defaultWhatsappMessage } from "@/content/site";
import { bookingMode } from "@/lib/env";

export function CtaBand() {
  return (
    <section className="border-t border-hairline-night bg-night">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-24 sm:px-10 md:grid-cols-12 md:py-32">
        <div className="md:col-span-7">
          <Reveal>
            <p className="label-caps text-muted-night">Reservations</p>
            <h2 className="mt-4 max-w-[20ch] font-display text-(length:--text-title) leading-[1.15] text-ink-night">
              The hill is waiting. Pick your dates.
            </h2>
            <p className="mt-5 max-w-md text-[0.9375rem] text-muted-night">
              {bookingMode === "live"
                ? "Request your stay online and we confirm personally within 24 hours — or just message us, the kettle's already on."
                : "Message us and a person confirms within the hour by day — or reserve on Booking.com or MakeMyTrip. Direct booking here is coming soon."}
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button href="/book" variant="solid-night">
                Check availability
              </Button>
              <Button
                href={whatsappUrl(defaultWhatsappMessage)}
                variant="ghost-night"
                external
              >
                WhatsApp us
              </Button>
            </div>
            <p className="label-caps mt-9 text-muted-night/80">
              Check-in {site.checkIn} · Check-out {site.checkOut} · Pay at the
              property
            </p>
          </Reveal>
        </div>

        <Reveal clip delay={0.1} className="md:col-span-4 md:col-start-9">
          <div className="relative mx-auto aspect-square max-w-sm overflow-hidden rounded-[2px]">
            <Image
              src="/images/sign-lamplight.jpg"
              alt="The Palolem Heights sign in lamplight on the stone wall by the pool"
              fill
              sizes="(min-width: 768px) 30vw, 80vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
