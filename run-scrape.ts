import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { ALL_FIELD_NAMES } from "@/lib/fields";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const field = searchParams.get("field"); // optional single-field filter
  const q = searchParams.get("q"); // optional keyword search

  const where: Record<string, unknown> = {
    matchedFields: { isEmpty: false },
  };

  if (field && (ALL_FIELD_NAMES as string[]).includes(field)) {
    where.matchedFields = { has: field };
  }

  if (q) {
    where.OR = [
      { title: { contains: q, mode: "insensitive" } },
      { company: { contains: q, mode: "insensitive" } },
      { location: { contains: q, mode: "insensitive" } },
    ];
  }

  const jobs = await prisma.job.findMany({
    where,
    orderBy: { firstSeenAt: "desc" },
    take: 200,
  });

  return NextResponse.json({ count: jobs.length, jobs });
}
