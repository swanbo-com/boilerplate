import { redirect } from "next/navigation";
import { isFeatureEnabled } from "@/config/features";

export default async function SignInPage() {
  if (!isFeatureEnabled("auth")) redirect("/");

  const { SignIn } = await import("@clerk/nextjs");

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50">
      <SignIn routing="path" path="/sign-in" signUpUrl="/sign-up" />
    </div>
  );
}
