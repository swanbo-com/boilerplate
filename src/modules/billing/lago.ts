import { isFeatureEnabled } from "@/config/features";
import { env } from "@/env";

/**
 * Create a customer in Lago.
 *
 * Returns early if billing feature is disabled or Lago is not configured.
 */
export async function createCustomer(email: string) {
  if (!isFeatureEnabled("billing")) {
    return { error: "Billing feature is disabled" };
  }

  if (!env.LAGO_API_KEY || !env.LAGO_URL) {
    console.warn("[billing] Lago not configured — skipping createCustomer.");
    return { error: "Billing not configured" };
  }

  const res = await fetch(`${env.LAGO_URL}/api/v1/customers`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.LAGO_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      customer: {
        external_id: email,
        email: email,
      },
    }),
  });

  return res.json();
}