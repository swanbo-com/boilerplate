import "./globals.css";

import { type Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { isFeatureEnabled } from "@/config/features";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SaaS Starter Kit",
  description:
    "A lightweight, modular SaaS starter kit built with Next.js, TypeScript, and modern tooling.",
};

/**
 * Root layout — conditionally wraps with ClerkProvider when auth is enabled.
 * When auth is disabled, the header shows no auth UI and no Clerk code is loaded.
 */
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const authEnabled = isFeatureEnabled("auth");

  const inner = (
    <>
      <header className="flex justify-between items-center p-4 h-16 max-w-7xl mx-auto w-full">
        <Link href="/" className="text-xl font-bold tracking-tight">
          SaaS<span className="text-indigo-600">Starter</span>
        </Link>
        <div className="flex items-center gap-4">
          {authEnabled ? <AuthButtons /> : null}
        </div>
      </header>
      {children}
    </>
  );

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {authEnabled ? await wrapWithClerk(inner) : inner}
      </body>
    </html>
  );
}

// ─── Auth UI (only imported when auth is enabled) ───────────────────────────

async function wrapWithClerk(children: React.ReactNode) {
  const {
    ClerkProvider,
  } = await import("@clerk/nextjs");

  return <ClerkProvider>{children}</ClerkProvider>;
}

async function AuthButtons() {
  const { Show, SignInButton, SignUpButton, UserButton } = await import(
    "@clerk/nextjs"
  );

  return (
    <>
      <Show when="signed-out">
        <SignInButton mode="modal">
          <Button variant="ghost">Sign In</Button>
        </SignInButton>
        <SignUpButton mode="modal">
          <Button className="bg-indigo-600 hover:bg-indigo-700">
            Sign Up
          </Button>
        </SignUpButton>
      </Show>
      <Show when="signed-in">
        <Link href="/dashboard" className="text-sm font-medium mr-4">
          Dashboard
        </Link>
        <UserButton />
      </Show>
    </>
  );
}