import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Find my booking",
  description: "Look up the status of your Palolem Heights booking request.",
};

async function lookup(formData: FormData) {
  "use server";
  const ref = String(formData.get("ref") ?? "")
    .trim()
    .toUpperCase();
  const email = String(formData.get("email") ?? "").trim();
  if (!/^PH-[A-Z2-9]{6}$/.test(ref) || !email) {
    redirect("/booking/lookup?error=1");
  }
  redirect(`/booking/${ref}?email=${encodeURIComponent(email)}`);
}

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function LookupPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;

  return (
    <div className="bg-bg-day">
      <div className="mx-auto max-w-md px-5 pb-28 pt-32 sm:px-8 md:pt-40">
        <h1 className="font-display text-(length:--text-title) leading-[1.08] text-ink-day">
          Find my booking
        </h1>
        <p className="mt-3 text-muted-day">
          Enter the reference from your confirmation screen or email, plus the
          email you booked with.
        </p>

        {sp.error && (
          <p
            role="alert"
            className="mt-5 rounded-[2px] border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-ink-day"
          >
            That doesn't look like a valid reference (format: PH-XXXXXX).
          </p>
        )}

        <form action={lookup} className="mt-8 space-y-4">
          <label className="block text-sm">
            <span className="text-muted-day">Booking reference</span>
            <input
              required
              name="ref"
              placeholder="PH-K3F7QA"
              maxLength={9}
              className="mt-1.5 w-full rounded-[2px] border border-hairline-day bg-transparent px-4 py-3 font-mono uppercase text-ink-day outline-none placeholder:text-muted-day/60 focus:border-primary-deep"
            />
          </label>
          <label className="block text-sm">
            <span className="text-muted-day">Email used for the booking</span>
            <input
              required
              type="email"
              name="email"
              className="mt-1.5 w-full rounded-[2px] border border-hairline-day bg-transparent px-4 py-3 text-ink-day outline-none focus:border-primary-deep"
            />
          </label>
          <button type="submit" className="btn btn-solid w-full">
            Check status
          </button>
        </form>
      </div>
    </div>
  );
}
