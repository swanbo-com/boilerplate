import { redirect } from "next/navigation";
import { isFeatureEnabled } from "@/config/features";

export default async function SignUpPage() {
  if (!isFeatureEnabled("auth")) redirect("/");

  const { SignUp } = await import("@clerk/nextjs");

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50">
      <SignUp routing="path" path="/sign-up" signInUrl="/sign-in" />
    </div>
  );
}
