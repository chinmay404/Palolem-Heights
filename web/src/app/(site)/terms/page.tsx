import type { Metadata } from "next";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "Booking terms for stays at Palolem Heights, Canacona, Goa.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="bg-bg-day">
      <div className="mx-auto max-w-[1400px] px-5 pb-24 pt-32 text-ink-day sm:px-8 md:pt-40">
        <h1 className="font-display text-(length:--text-title) leading-[1.08]">
          Terms &amp; Conditions
        </h1>
        <div className="prose-day mt-8">
          <p>
            These terms cover bookings and stays at Palolem Heights,{" "}
            {site.address.line1}, {site.address.line2}, {site.address.city}. By
            booking through this website you agree to them.
          </p>

          <h2>Bookings made on this website</h2>
          <p>
            A booking request holds your dates but is not final until we
            confirm it — we do that personally, within 24 hours. Payment is
            made at the property (cash or card) unless we agree otherwise in
            writing. Prices are shown in Indian Rupees and include the room and
            continental breakfast; applicable taxes are collected at the
            property where required.
          </p>

          <h2>Bookings made elsewhere</h2>
          <p>
            Reservations made through third-party platforms such as
            Booking.com or MakeMyTrip are governed by that platform's terms,
            including cancellations and refunds. For changes to those
            bookings, contact the platform first.
          </p>

          <h2>Check-in and check-out</h2>
          <ul>
            <li>Check-in: {site.checkIn}. Please tell us your expected arrival time in advance.</li>
            <li>Check-out: {site.checkOut}, so rooms are ready for arriving guests.</li>
            <li>
              If you can't check in during those hours without letting us
              know, we may release the room (no-show).
            </li>
          </ul>

          <h2>Cancellations and changes</h2>
          <p>
            While a request is pending, you can cancel freely — message us
            with your reference. For confirmed bookings, contact us as early
            as you can; we handle changes personally and fairly. Declined or
            cancelled requests release the dates immediately.
          </p>

          <h2>During your stay</h2>
          <p>
            Treat the place like a home you like. Damage beyond normal wear
            may be charged. House rules (quiet hours, pool times, smoking
            areas) are shared at check-in.
          </p>

          <h2>Contact</h2>
          <p>
            Palolem Heights · {site.phonePrimary.display} · {site.email}
          </p>
        </div>
      </div>
    </div>
  );
}
