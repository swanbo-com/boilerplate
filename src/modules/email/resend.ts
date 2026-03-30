import { isFeatureEnabled } from "@/config/features";
import { env } from "@/env";

/**
 * Send an email via Resend.
 *
 * Returns early if the email feature is disabled or RESEND_API_KEY is missing.
 */
export const sendEmail = async ({
  to,
  subject,
  html,
}: {
  to: string | string[];
  subject: string;
  html: string;
}) => {
  if (!isFeatureEnabled("email")) {
    return { success: false, error: "Email feature is disabled" };
  }

  if (!env.RESEND_API_KEY) {
    console.warn("[email] RESEND_API_KEY not configured — email skipped.");
    return { success: false, error: "Email not configured" };
  }

  // Dynamic import — Resend SDK is only loaded when actually needed
  const { Resend } = await import("resend");
  const resend = new Resend(env.RESEND_API_KEY);

  try {
    const { data, error } = await resend.emails.send({
      from: env.EMAIL_FROM ?? "onboarding@resend.dev",
      to,
      subject,
      html,
    });

    if (error) return { success: false, error };
    return { success: true, data };
  } catch (error) {
    console.error("[email] Failed to send email:", error instanceof Error ? error.message : error);
    return { success: false, error };
  }
};
