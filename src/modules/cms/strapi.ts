import { isFeatureEnabled } from "@/config/features";
import { env } from "@/env";

const STRAPI_URL = env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337";

/**
 * Fetch content from Strapi CMS.
 *
 * Returns null if the CMS feature is disabled.
 */
export async function fetchContent(endpoint: string) {
  if (!isFeatureEnabled("cms")) {
    console.warn("[cms] CMS feature is disabled — skipping fetch.");
    return null;
  }

  const res = await fetch(`${STRAPI_URL}/api/${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch content from Strapi: ${res.statusText}`);
  }

  return res.json();
}