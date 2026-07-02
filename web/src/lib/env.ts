// Central env access. The site must work with NO env vars (demo mode):
// marketing pages render from seed content and booking falls back to WhatsApp.

export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";

// Supports both legacy anon keys and the newer sb_publishable_ keys.
export const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  "";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://palolemheights.com";

export const resendApiKey = process.env.RESEND_API_KEY ?? "";
export const bookingNotifyEmail = process.env.BOOKING_NOTIFY_EMAIL ?? "";
export const isEmailConfigured = Boolean(resendApiKey);
