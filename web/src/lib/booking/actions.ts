"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { z } from "zod";
import { createAnonClient } from "@/lib/supabase/anon";
import { isSupabaseConfigured } from "@/lib/env";
import {
  notifyOwnerOfRequest,
  sendBookingReceivedEmail,
} from "@/lib/email/send";

const isoDate = /^\d{4}-\d{2}-\d{2}$/;

const bookingSchema = z.object({
  slug: z.string().min(1).max(60),
  checkIn: z.string().regex(isoDate),
  checkOut: z.string().regex(isoDate),
  guests: z.coerce.number().int().min(1).max(10),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(32).optional().or(z.literal("")),
  country: z.string().trim().max(80).optional().or(z.literal("")),
  requests: z.string().trim().max(2000).optional().or(z.literal("")),
  // Honeypot — humans never see or fill this field.
  website: z.literal("").or(z.undefined()),
});

export type BookingResult =
  | {
      ok: true;
      ref: string;
      email: string;
      roomName: string;
      checkIn: string;
      checkOut: string;
      nights: number;
      totalAmountInr: number;
    }
  | { ok: false; code: string; message: string };

const ERROR_MESSAGES: Record<string, string> = {
  UNAVAILABLE:
    "Those dates just filled up. Pick different dates, or message us on WhatsApp — we sometimes have flexibility.",
  DUPLICATE_REQUEST:
    "We already have a pending request from you for these dates. We'll confirm it within 24 hours — or reach us on WhatsApp.",
  RATE_LIMITED: "Too many requests from this device. Please try again in an hour or contact us on WhatsApp.",
  DATES_IN_PAST: "Check-in can't be in the past.",
  STAY_TOO_LONG: "For stays longer than 30 nights, message us directly — we'll arrange a long-stay rate.",
  TOO_FAR_AHEAD: "We accept bookings up to 18 months ahead.",
  INVALID_GUESTS: "That's more guests than this room sleeps.",
  NOT_CONFIGURED:
    "Online booking isn't connected yet — message us on WhatsApp and we'll confirm your dates right away.",
  UNKNOWN: "Something went wrong on our side. Please try again, or message us on WhatsApp.",
};

function errorResult(code: string): BookingResult {
  return { ok: false, code, message: ERROR_MESSAGES[code] ?? ERROR_MESSAGES.UNKNOWN };
}

async function clientFingerprint(): Promise<string> {
  const h = await headers();
  const ip =
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    h.get("x-real-ip") ??
    "unknown";
  const ua = h.get("user-agent") ?? "";
  return createHash("sha256")
    .update(`${ip}|${ua}|palolem-heights-v1`)
    .digest("hex")
    .slice(0, 48);
}

export async function submitBooking(
  _prev: BookingResult | null,
  formData: FormData,
): Promise<BookingResult> {
  const parsed = bookingSchema.safeParse({
    slug: formData.get("slug"),
    checkIn: formData.get("checkIn"),
    checkOut: formData.get("checkOut"),
    guests: formData.get("guests"),
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") ?? "",
    country: formData.get("country") ?? "",
    requests: formData.get("requests") ?? "",
    website: (formData.get("website") as string) ?? "",
  });

  if (!parsed.success) {
    // Includes tripped honeypots — fail without detail.
    return errorResult("UNKNOWN");
  }
  const input = parsed.data;

  if (!isSupabaseConfigured) return errorResult("NOT_CONFIGURED");

  const supabase = createAnonClient();
  const { data, error } = await supabase.rpc("create_booking", {
    p_slug: input.slug,
    p_check_in: input.checkIn,
    p_check_out: input.checkOut,
    p_guests: input.guests,
    p_guest_name: input.name,
    p_guest_email: input.email,
    p_guest_phone: input.phone || null,
    p_guest_country: input.country || null,
    p_special_requests: input.requests || null,
    p_fingerprint: await clientFingerprint(),
  });

  if (error) {
    const known = Object.keys(ERROR_MESSAGES).find((code) =>
      error.message?.includes(code),
    );
    return errorResult(known ?? "UNKNOWN");
  }

  const result = data as {
    ref: string;
    room_name: string;
    check_in: string;
    check_out: string;
    nights: number;
    total_amount_inr: number;
  };

  // Notifications are best-effort; the booking is already stored.
  await Promise.allSettled([
    sendBookingReceivedEmail({
      to: input.email,
      guestName: input.name,
      ref: result.ref,
      roomName: result.room_name,
      checkIn: result.check_in,
      checkOut: result.check_out,
      nights: result.nights,
      totalAmountInr: result.total_amount_inr,
    }),
    notifyOwnerOfRequest({
      guestName: input.name,
      guestEmail: input.email,
      guestPhone: input.phone || "—",
      ref: result.ref,
      roomName: result.room_name,
      checkIn: result.check_in,
      checkOut: result.check_out,
      nights: result.nights,
      guests: input.guests,
      requests: input.requests || "—",
      totalAmountInr: result.total_amount_inr,
    }),
  ]);

  return {
    ok: true,
    ref: result.ref,
    email: input.email,
    roomName: result.room_name,
    checkIn: result.check_in,
    checkOut: result.check_out,
    nights: result.nights,
    totalAmountInr: result.total_amount_inr,
  };
}

export async function lookupBooking(ref: string, email: string) {
  if (!isSupabaseConfigured) return null;
  const supabase = createAnonClient();
  const { data, error } = await supabase.rpc("get_booking_by_ref", {
    p_ref: ref,
    p_email: email,
  });
  if (error || !data) return null;
  return data as {
    ref: string;
    status: "pending" | "confirmed" | "declined" | "cancelled" | "completed";
    check_in: string;
    check_out: string;
    nights: number;
    guests: number;
    guest_name: string;
    room_name: string;
    room_slug: string;
    total_amount_inr: number;
    payment_status: string;
    created_at: string;
  };
}
