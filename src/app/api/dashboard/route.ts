import { NextResponse } from "next/server";
import { env } from "@/env";

export type DashboardData = {
  metrics: {
    label: string;
    value: string;
    change: string;
  }[];
  activity: {
    id: string;
    description: string;
    timestamp: string;
  }[];
};

/**
 * GET /api/dashboard
 *
 * Returns real data from Prisma when the DB is reachable.
 * Falls back to zero-state when the DB is unreachable — errors are logged for debugging.
 */
export async function GET(): Promise<NextResponse<DashboardData>> {
  let userCount = 0;
  let recentUsers: { id: string; email: string; createdAt: Date }[] = [];

  try {
    const { db, isDbReachable } = await import("@/lib/db");

    if (await isDbReachable()) {
      [userCount, recentUsers] = await Promise.all([
        db.user.count(),
        db.user.findMany({
          orderBy: { createdAt: "desc" },
          take: 5,
          select: { id: true, email: true, createdAt: true },
        }),
      ]);
    }
  } catch (error) {
    console.error("[api/dashboard] Failed to query database:", error instanceof Error ? error.message : error);
  }

  const data: DashboardData = {
    metrics: [
      {
        label: "Total Users",
        value: String(userCount),
        change: "from database",
      },
      {
        label: "Active Features",
        value: "—",
        change: "run npm run setup",
      },
      {
        label: "Environment",
        value: env.NODE_ENV ?? "unknown",
        change: "current mode",
      },
    ],
    activity: recentUsers.map((u) => ({
      id: u.id,
      description: `User ${u.email} joined`,
      timestamp: u.createdAt.toISOString(),
    })),
  };

  return NextResponse.json(data);
}