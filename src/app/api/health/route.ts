import { NextResponse } from "next/server";

/**
 * GET /api/health
 * Used by Docker HEALTHCHECK and monitoring tools.
 */
export function GET() {
  return NextResponse.json({ status: "ok", timestamp: new Date().toISOString() });
}
