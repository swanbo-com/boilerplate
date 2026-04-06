import { NextResponse } from "next/server";
import { isFeatureEnabled } from "@/config/features";

export async function GET() {
  // Block if billing feature is disabled
  if (!isFeatureEnabled("billing")) {
    return NextResponse.json(
      { error: "Billing feature is not enabled. Run `npm run setup` to enable it." },
      { status: 404 }
    );
  }

  try {
    const { createCustomer } = await import("@/modules/billing/lago");
    const data = await createCustomer("test-user@example.com");

    return NextResponse.json({
      message: "Connection to Lago successful!",
      lagoResponse: data,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown Error";
    console.error("LAGO CONNECTION ERROR:", message);
    return NextResponse.json(
      {
        message: "Failed to connect to Lago",
        error: message,
      },
      { status: 500 }
    );
  }
}