import { isFeatureEnabled } from "@/config/features";
import { env } from "@/env";

/**
 * Lago billing client — null when billing feature is disabled or
 * LAGO_API_KEY is not configured.
 *
 * Always guard before use:
 *   if (!lago) return { error: "Billing not configured" };
 */
let lago: ReturnType<typeof import("lago-javascript-client").Client> | null =
  null;

if (isFeatureEnabled("billing") && env.LAGO_API_KEY) {
  // Only import Lago SDK when billing is actually enabled
  const { Client } = await import("lago-javascript-client");
  lago = Client(env.LAGO_API_KEY, { baseUrl: env.LAGO_URL });
}

export { lago };