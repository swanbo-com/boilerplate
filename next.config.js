/**
 * Next.js configuration.
 *
 * Reads features.json at build time and injects feature flags into process.env
 * so they are available in Edge middleware (which cannot access the filesystem).
 */
import "./src/env.ts";
import fs from "fs";

let featureFlags = { auth: true, billing: false, cms: false, email: true };
try {
  const raw = fs.readFileSync("./features.json", "utf-8");
  featureFlags = { ...featureFlags, ...JSON.parse(raw) };
} catch {
  // features.json doesn't exist yet — use defaults
}

/** @type {import("next").NextConfig} */
const config = {
  output: "standalone",

  // Inject feature flags so Edge middleware can read them via process.env
  env: {
    FEATURE_AUTH: String(featureFlags.auth ?? true),
    FEATURE_BILLING: String(featureFlags.billing ?? false),
    FEATURE_CMS: String(featureFlags.cms ?? false),
    FEATURE_EMAIL: String(featureFlags.email ?? true),
  },
};

export default config;
