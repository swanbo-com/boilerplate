import { redirect } from "next/navigation";
import { isFeatureEnabled } from "@/config/features";
import { env } from "@/env";

/**
 * Dashboard page — conditionally uses auth when enabled.
 *
 * When auth is disabled, the dashboard is publicly accessible.
 * When auth is enabled, it requires a signed-in user.
 */

async function getDashboardData() {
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
    console.error("[dashboard] Failed to fetch dashboard data:", error instanceof Error ? error.message : error);
  }

  // Count enabled features
  const enabledFeatures = (
    ["auth", "billing", "cms", "email"] as const
  ).filter((f) => isFeatureEnabled(f)).length;

  return {
    metrics: [
      {
        label: "Total Users",
        value: String(userCount),
        change: "from database",
      },
      {
        label: "Active Features",
        value: String(enabledFeatures),
        change: `of 4 enabled`,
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
}

export default async function DashboardPage() {
  // Only check auth when the auth feature is enabled
  if (isFeatureEnabled("auth")) {
    try {
      const { auth } = await import("@clerk/nextjs/server");
      const { userId } = await auth();
      if (!userId) redirect("/sign-in");
    } catch (error) {
      console.error("[dashboard] Auth check failed:", error instanceof Error ? error.message : error);
      redirect("/sign-in");
    }
  }

  const data = await getDashboardData();

  return (
    <main className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-medium mb-6">Dashboard</h1>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {data.metrics.map((m) => (
          <div key={m.label} className="rounded-xl border p-5">
            <p className="text-sm text-muted-foreground">{m.label}</p>
            <p className="text-3xl font-medium mt-1">{m.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{m.change}</p>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="rounded-xl border p-5">
        <h2 className="text-base font-medium mb-4">Recent Activity</h2>
        {data.activity.length ? (
          <ul className="space-y-2">
            {data.activity.map((a) => (
              <li
                key={a.id}
                className="flex items-center justify-between text-sm"
              >
                <span className="text-muted-foreground">{a.description}</span>
                <span className="text-xs text-muted-foreground">
                  {new Date(a.timestamp).toLocaleDateString()}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">
            No activity yet. Users will appear here after sign-up.
          </p>
        )}
      </div>
    </main>
  );
}
