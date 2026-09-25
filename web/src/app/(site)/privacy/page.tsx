import type { Metadata } from "next";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Palolem Heights handles your data.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="bg-bg-day">
      <div className="mx-auto max-w-[1400px] px-5 pb-24 pt-32 text-ink-day sm:px-8 md:pt-40">
        <h1 className="font-display text-(length:--text-title) leading-[1.08]">
          Privacy Policy
        </h1>
        <div className="prose-day mt-8">
          <p>
            Short version: we collect only what a booking needs, we never sell
            it, and you can ask us to delete it.
          </p>

          <h2>What we collect</h2>
          <ul>
            <li>
              <strong>Booking details</strong> — name, email, phone, country,
              dates, guest count and any requests you send. Used to manage
              your stay and to contact you about it.
            </li>
            <li>
              <strong>Technical basics</strong> — a hashed, non-reversible
              fingerprint of your connection when you submit a booking, used
              only to prevent spam and abuse.
            </li>
          </ul>

          <h2>Meta Pixel</h2>
          <p>
            This site uses the Meta Pixel, a small piece of code from Meta
            (Facebook and Instagram). When you visit, your browser tells Meta
            which pages you viewed, along with technical details such as your
            IP address, browser and device, and any Meta cookies already on
            it. We use this to measure how our ads perform and to show our ads
            to people who have visited. Meta handles this data under its own{" "}
            <a
              href="https://www.facebook.com/privacy/policy/"
              target="_blank"
              rel="noopener noreferrer"
            >
              privacy policy
            </a>
            . To stop it, change your{" "}
            <a
              href="https://www.facebook.com/adpreferences/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Meta ad preferences
            </a>{" "}
            or block third-party trackers in your browser. The pixel is
            switched off on booking status pages.
          </p>

          <h2>What we don't do</h2>
          <ul>
            <li>No selling or renting of personal data, ever.</li>
            <li>
              No marketing emails unless you explicitly ask to hear from us.
            </li>
          </ul>

          <h2>Where it lives</h2>
          <p>
            Booking data is stored with our database provider (Supabase) with
            access restricted to the property's management. Transactional
            emails (booking confirmations) are delivered by our email
            provider. Both act as processors on our behalf.
          </p>

          <h2>Bookings made elsewhere</h2>
          <p>
            If you book via Booking.com, MakeMyTrip or another platform, their
            privacy policies govern the data you give them; we receive only
            what's needed to host your stay.
          </p>

          <h2>Your choices</h2>
          <p>
            Want your data corrected or deleted after your stay? Email{" "}
            {site.email} with your booking reference and we'll take care of it.
          </p>
        </div>
      </div>
    </div>
  );
}
