import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LayoutGrid,
  Shield,
  Zap,
  Mail,
  CreditCard,
  FileText,
} from "lucide-react";
import { isFeatureEnabled } from "@/config/features";

export default function LandingPage() {
  // Build feature cards dynamically based on enabled features
  const featureCards = [
    // Always shown — core tech
    {
      icon: <Zap className="h-8 w-8 text-indigo-500" />,
      title: "Modern Tech",
      description:
        "Built with Next.js 16 App Router, TypeScript, and Tailwind CSS 4.0.",
      always: true,
    },
    {
      icon: <LayoutGrid className="h-8 w-8 text-indigo-500" />,
      title: "UI Library",
      description:
        "Beautifully designed components with shadcn/ui and Radix UI.",
      always: true,
    },
    // Conditional features
    {
      icon: <Shield className="h-8 w-8 text-indigo-500" />,
      title: "Secure Auth",
      description:
        "Ready-to-use authentication with Clerk. Login, signup, and profile management.",
      always: false,
      feature: "auth" as const,
    },
    {
      icon: <Mail className="h-8 w-8 text-indigo-500" />,
      title: "Email Ready",
      description:
        "Integrated with Resend for transactional and marketing emails.",
      always: false,
      feature: "email" as const,
    },
    {
      icon: <CreditCard className="h-8 w-8 text-indigo-500" />,
      title: "Billing",
      description:
        "Usage-based billing with Lago. Subscriptions, invoices, and metering.",
      always: false,
      feature: "billing" as const,
    },
    {
      icon: <FileText className="h-8 w-8 text-indigo-500" />,
      title: "Headless CMS",
      description:
        "Content management with Strapi. Create, edit, and publish content.",
      always: false,
      feature: "cms" as const,
    },
  ];

  const visibleCards = featureCards.filter(
    (c) => c.always || (c.feature && isFeatureEnabled(c.feature)),
  );

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {/* Hero Section */}
      <header className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-20 text-center md:py-32">
        <h1 className="mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent md:text-7xl">
          The Ultimate SaaS Starter Kit
        </h1>
        <p className="mb-10 max-w-2xl text-lg text-slate-600 md:text-xl">
          Build and ship your next big idea faster than ever with Next.js 16,
          TypeScript, shadcn/ui, and modular feature flags.
        </p>
        <div className="flex gap-4">
          <Button
            size="lg"
            className="rounded-full bg-indigo-600 px-8 hover:bg-indigo-700"
          >
            <Link href="/dashboard">Get Started</Link>
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-8">
            <Link href="https://github.com/swanbo-com/boilerplate">
              View on GitHub
            </Link>
          </Button>
        </div>
      </header>

      {/* Features Section */}
      <main className="bg-white px-4 py-20 shadow-sm">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-16 text-center text-3xl font-bold">
            Everything you need to launch
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visibleCards.map((card) => (
              <FeatureCard
                key={card.title}
                icon={card.icon}
                title={card.title}
                description={card.description}
              />
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 py-12 text-center text-slate-500">
        <p>
          © {new Date().getFullYear()} SaaS Starter Kit. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Card className="border-none shadow-md transition-shadow hover:shadow-lg">
      <CardHeader className="pb-2">
        <div className="mb-4">{icon}</div>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-slate-600">{description}</p>
      </CardContent>
    </Card>
  );
}
