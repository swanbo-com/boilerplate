import { NextResponse, type NextRequest } from "next/server";

/**
 * Feature-aware middleware.
 *
 * Reads feature flags from process.env (injected by next.config.js at build time).
 * - When auth is ENABLED: uses Clerk middleware for route protection.
 * - When auth is DISABLED: passes all requests through (no login required).
 * - Blocks routes for disabled features with a 404.
 */

const AUTH_ENABLED = process.env.FEATURE_AUTH === "true";
const BILLING_ENABLED = process.env.FEATURE_BILLING === "true";
const CMS_ENABLED = process.env.FEATURE_CMS === "true";
const EMAIL_ENABLED = process.env.FEATURE_EMAIL === "true";

// Routes that are always public regardless of auth
const ALWAYS_PUBLIC = ["/api/health"];

// Feature → blocked route patterns (when feature is OFF)
const FEATURE_ROUTES: Record<string, RegExp[]> = {
  billing: [/^\/api\/test-billing/],
  email: [/^\/api\/test-email/],
  // CMS routes can be added here when CMS pages exist
};

function isBlockedRoute(pathname: string): boolean {
  if (!BILLING_ENABLED) {
    for (const pattern of FEATURE_ROUTES.billing ?? []) {
      if (pattern.test(pathname)) return true;
    }
  }
  if (!EMAIL_ENABLED) {
    for (const pattern of FEATURE_ROUTES.email ?? []) {
      if (pattern.test(pathname)) return true;
    }
  }
  return false;
}

function isPublicRoute(pathname: string): boolean {
  return ALWAYS_PUBLIC.some((p) => pathname.startsWith(p));
}

// ─── Auth-disabled middleware (passthrough) ─────────────────────────────────
async function noAuthMiddleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Block disabled feature routes
  if (isBlockedRoute(pathname)) {
    return NextResponse.json(
      { error: "Feature not enabled" },
      { status: 404 }
    );
  }

  // Block auth pages when auth is disabled
  if (pathname.startsWith("/sign-in") || pathname.startsWith("/sign-up")) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

// ─── Auth-enabled middleware (Clerk) ────────────────────────────────────────
async function authMiddleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Block disabled feature routes
  if (isBlockedRoute(pathname)) {
    return NextResponse.json(
      { error: "Feature not enabled" },
      { status: 404 }
    );
  }

  // Public routes skip auth
  if (isPublicRoute(pathname)) {
    return NextResponse.next();
  }

  // Dynamic import of Clerk middleware (only loaded when auth is enabled)
  const { clerkMiddleware, createRouteMatcher } = await import(
    "@clerk/nextjs/server"
  );

  const isProtectedRoute = createRouteMatcher([
    "/dashboard(.*)",
    "/api(.*)",
  ]);

  return clerkMiddleware(async (auth, request) => {
    if (isPublicRoute(request.nextUrl.pathname)) return;
    if (isProtectedRoute(request)) await auth.protect();
  })(req, {} as any);
}

// ─── Export ─────────────────────────────────────────────────────────────────
export default AUTH_ENABLED ? authMiddleware : noAuthMiddleware;

export const config = {
  matcher: [
    // Skip Next.js internals and static files
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};