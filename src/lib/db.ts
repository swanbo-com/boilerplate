import { PrismaClient } from "@prisma/client";

/**
 * Singleton Prisma client.
 *
 * Prevents multiple connections during Next.js hot-reloads in development.
 * See: https://www.prisma.io/docs/guides/performance-and-optimization/connection-management
 */

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    // Show errors & warnings; add "query" for verbose query debugging
    log: process.env.NODE_ENV === "production" ? ["error"] : ["error", "warn"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;

/**
 * Check if the database is reachable. Use this before running queries
 * to avoid noisy Prisma error logs when the DB isn't configured yet.
 */
let _dbReachable: boolean | null = null;

export async function isDbReachable(): Promise<boolean> {
  // Cache the result for the lifetime of the process (reset on restart)
  if (_dbReachable !== null) return _dbReachable;

  if (!process.env.DATABASE_URL) {
    _dbReachable = false;
    return false;
  }

  try {
    await db.$queryRaw`SELECT 1`;
    _dbReachable = true;
  } catch (error) {
    console.error("[db] Database connection failed:", error instanceof Error ? error.message : error);
    _dbReachable = false;
  }
  return _dbReachable;
}
