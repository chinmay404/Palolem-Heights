// Central env access. The site must work with NO env vars (demo mode):
// marketing pages render from seed content and booking falls back to WhatsApp.

export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";

// Supports both legacy anon keys and the newer sb_publishable_ keys.
export const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  "";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

// Canonical origin, no trailing slash (a slash here becomes "//" in every
// sitemap, canonical and OG URL). Production must be the www host, which is
// where the apex redirects.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.palolemheights.com"
).replace(/\/+$/, "");

export const resendApiKey = process.env.RESEND_API_KEY ?? "";
export const bookingNotifyEmail = process.env.BOOKING_NOTIFY_EMAIL ?? "";
export const isEmailConfigured = Boolean(resendApiKey);

// Booking engine mode. "ota" shows the under-work panel on /book and sends
// guests to Booking.com / MakeMyTrip / WhatsApp; "live" runs the request-to-
// book flow. Defaults to "ota" until the owner flips it, because a live flow
// with an unreachable database is worse than an honest panel.
export const bookingMode: "ota" | "live" =
  process.env.NEXT_PUBLIC_BOOKING_MODE === "live" ? "live" : "ota";

// Search Console / Bing verification tokens, if the owner has them.
export const googleSiteVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "";
export const bingSiteVerification =
  process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ?? "";

// Meta (Facebook) Pixel for ad attribution. Off under `next dev` so local
// browsing doesn't pollute the owner's ad data; set the env var to "" to turn
// it off in a deployment.
export const metaPixelId =
  process.env.NODE_ENV === "production"
    ? (process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "1598701578704260")
    : "";

// Google Tag Manager container. Off under `next dev`, like the pixel; set the
// env var to "" to turn it off in a deployment.
export const gtmId =
  process.env.NODE_ENV === "production"
    ? (process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-53JXWFP2")
    : "";
