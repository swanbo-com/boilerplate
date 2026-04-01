import { NextResponse } from "next/server";
import { isFeatureEnabled } from "@/config/features";

export async function POST(req: Request) {
  // Block if email feature is disabled
  if (!isFeatureEnabled("email")) {
    return NextResponse.json(
      { error: "Email feature is not enabled. Run `npm run setup` to enable it." },
      { status: 404 }
    );
  }

  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const { sendEmail } = await import("@/modules/email/resend");

    const result = await sendEmail({
      to: email,
      subject: "Test Email from SaaS Starter Kit",
      html: "<p>This is a test email sent from your SaaS starter kit!</p>",
    });

    if (result.success) {
      return NextResponse.json({ success: true, data: result.data });
    }

    return NextResponse.json({ error: result.error }, { status: 500 });
  } catch (error) {
    console.error("[api/test-email] Error:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal Server Error" },
      { status: 500 }
    );
  }
}
