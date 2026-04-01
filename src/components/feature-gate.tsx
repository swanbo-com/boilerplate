import { isFeatureEnabled, type FeatureName } from "@/config/features";

/**
 * FeatureGate — conditionally renders children based on a feature flag.
 *
 * Works in both server and client components (it's a simple conditional).
 *
 * @example
 * ```tsx
 * <FeatureGate feature="billing">
 *   <BillingDashboard />
 * </FeatureGate>
 *
 * <FeatureGate feature="cms" fallback={<p>CMS is disabled</p>}>
 *   <CMSEditor />
 * </FeatureGate>
 * ```
 */
export function FeatureGate({
  feature,
  children,
  fallback = null,
}: {
  feature: FeatureName;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  if (!isFeatureEnabled(feature)) return fallback;
  return <>{children}</>;
}
