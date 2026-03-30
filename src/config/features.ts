import fs from "fs";
import path from "path";

/**
 * Feature flags — configured via `npm run setup`, persisted in features.json.
 *
 * This is the SINGLE SOURCE OF TRUTH for feature toggles.
 * All modules, components, and routes read from here.
 */

export interface Features {
  auth: boolean;
  billing: boolean;
  cms: boolean;
  email: boolean;
}

export type FeatureName = keyof Features;

const DEFAULTS: Features = {
  auth: true,
  billing: false,
  cms: false,
  email: true,
};

function loadFeatures(): Features {
  try {
    const filePath = path.resolve(process.cwd(), "features.json");
    if (!fs.existsSync(filePath)) return DEFAULTS;
    const raw = fs.readFileSync(filePath, "utf-8");
    return { ...DEFAULTS, ...JSON.parse(raw) } as Features;
  } catch (error) {
    console.warn("[features] Failed to load features.json, using defaults:", error instanceof Error ? error.message : error);
    return DEFAULTS;
  }
}

/** Resolved feature flags for the current process */
export const features: Features = loadFeatures();

/**
 * Check if a feature is enabled.
 *
 * @example
 * ```ts
 * import { isFeatureEnabled } from "@/config/features";
 *
 * if (isFeatureEnabled("billing")) {
 *   // billing-specific logic
 * }
 * ```
 */
export function isFeatureEnabled(name: FeatureName): boolean {
  return features[name];
}
