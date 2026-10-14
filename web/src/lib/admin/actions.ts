"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { sendStatusUpdateEmail } from "@/lib/email/send";

// All queries here run as the signed-in admin's session. RLS (is_admin())
// is the enforcement layer — a non-admin session simply matches zero rows.

async function adminClient() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");
  return supabase;
}

export async function setBookingStatus(
  bookingId: string,
  status: "confirmed" | "declined" | "cancelled" | "completed",
  note?: string,
): Promise<{ ok: boolean; error?: string }> {
  const parsed = z.string().uuid().safeParse(bookingId);
  if (!parsed.success) return { ok: false, error: "Invalid booking" };

  const supabase = await adminClient();

  const { data: updated, error } = await supabase
    .from("bookings")
    .update({ status, admin_note: note?.slice(0, 2000) || null })
    .eq("id", bookingId)
    .in("status", ["pending", "confirmed"])
    .select(
      "ref, guest_name, guest_email, check_in, check_out, guests, total_amount_inr, room_types(name)",
    )
    .single();

  if (error || !updated) {
    return { ok: false, error: error?.message ?? "Booking not found" };
  }

  if (status === "confirmed" || status === "declined") {
    const room = updated.room_types as unknown as { name: string } | null;
    await sendStatusUpdateEmail({
      to: updated.guest_email,
      guestName: updated.guest_name,
      ref: updated.ref,
      roomName: room?.name ?? "Room",
      checkIn: updated.check_in,
      checkOut: updated.check_out,
      nights:
        (new Date(updated.check_out).getTime() -
          new Date(updated.check_in).getTime()) /
        86_400_000,
      totalAmountInr: updated.total_amount_inr,
      status,
      note,
    });
  }

  revalidatePath("/admin");
  return { ok: true };
}

const blockSchema = z.object({
  roomTypeId: z.string().uuid().nullable(),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  reason: z.string().trim().max(300).optional(),
});

export async function addBlockedDates(input: {
  roomTypeId: string | null;
  startDate: string;
  endDate: string;
  reason?: string;
}): Promise<{ ok: boolean; error?: string }> {
  const parsed = blockSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Invalid block" };
  if (parsed.data.endDate < parsed.data.startDate)
    return { ok: false, error: "End date before start date" };

  const supabase = await adminClient();
  const { error } = await supabase.from("blocked_dates").insert({
    room_type_id: parsed.data.roomTypeId,
    start_date: parsed.data.startDate,
    end_date: parsed.data.endDate,
    reason: parsed.data.reason || null,
  });
  if (error) return { ok: false, error: error.message };

  revalidatePath("/admin");
  return { ok: true };
}

export async function removeBlockedDates(
  blockId: string,
): Promise<{ ok: boolean; error?: string }> {
  const parsed = z.string().uuid().safeParse(blockId);
  if (!parsed.success) return { ok: false, error: "Invalid block" };

  const supabase = await adminClient();
  const { error } = await supabase
    .from("blocked_dates")
    .delete()
    .eq("id", blockId);
  if (error) return { ok: false, error: error.message };

  revalidatePath("/admin");
  return { ok: true };
}

const roomUpdateSchema = z.object({
  basePriceInr: z.coerce.number().int().min(500).max(200000),
  totalUnits: z.coerce.number().int().min(0).max(50),
  maxGuests: z.coerce.number().int().min(1).max(10),
});

export async function updateRoomSettings(
  roomTypeId: string,
  input: { basePriceInr: number; totalUnits: number; maxGuests: number },
): Promise<{ ok: boolean; error?: string }> {
  const idParsed = z.string().uuid().safeParse(roomTypeId);
  const parsed = roomUpdateSchema.safeParse(input);
  if (!idParsed.success || !parsed.success)
    return { ok: false, error: "Invalid values" };

  const supabase = await adminClient();
  const { error } = await supabase
    .from("room_types")
    .update({
      base_price_inr: parsed.data.basePriceInr,
      total_units: parsed.data.totalUnits,
      max_guests: parsed.data.maxGuests,
    })
    .eq("id", roomTypeId);
  if (error) return { ok: false, error: error.message };

  // The rate shows up on the home page, /rooms, each room page, /book, JSON-LD
  // and llms.txt — refresh every cached page rather than chase the list.
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
}
