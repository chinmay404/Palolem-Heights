import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAvailability } from "@/lib/data/availability";

const isoDate = /^\d{4}-\d{2}-\d{2}$/;

const querySchema = z.object({
  slug: z.string().min(1).max(60),
  from: z.string().regex(isoDate),
  to: z.string().regex(isoDate),
});

export async function GET(request: NextRequest) {
  const params = Object.fromEntries(request.nextUrl.searchParams);
  const parsed = querySchema.safeParse(params);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid query" }, { status: 400 });
  }
  const { slug, from, to } = parsed.data;

  const spanDays =
    (Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) /
    86_400_000;
  if (!(spanDays > 0) || spanDays > 200) {
    return NextResponse.json({ error: "invalid range" }, { status: 400 });
  }

  const result = await getAvailability(slug, from, to);
  return NextResponse.json(result, {
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}
