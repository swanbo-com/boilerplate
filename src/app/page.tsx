import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LayoutGrid, Shield, Zap, Mail, CreditCard, FileText } from "lucide-react";
import { isFeatureEnabled } from "@/config/features";

export default function LandingPage() {
  // Build feature cards dynamically based on enabled features
  const featureCards = [
    // Always shown — core tech
    {
      icon: <Zap className="w-8 h-8 text-indigo-500" />,
      title: "Modern Tech",
      description:
        "Built with Next.js 16 App Router, TypeScript, and Tailwind CSS 4.0.",
      always: true,
    },
    {
      icon: <LayoutGrid className="w-8 h-8 text-indigo-500" />,
      title: "UI Library",
      description:
        "Beautifully designed components with shadcn/ui and Radix UI.",
      always: true,
    },
    // Conditional features
    {
      icon: <Shield className="w-8 h-8 text-indigo-500" />,
      title: "Secure Auth",
      description:
        "Ready-to-use authentication with Clerk. Login, signup, and profile management.",
      always: false,
      feature: "auth" as const,
    },
    {
      icon: <Mail className="w-8 h-8 text-indigo-500" />,
      title: "Email Ready",
      description:
        "Integrated with Resend for transactional and marketing emails.",
      always: false,
      feature: "email" as const,
    },
    {
      icon: <CreditCard className="w-8 h-8 text-indigo-500" />,
      title: "Billing",
      description:
        "Usage-based billing with Lago. Subscriptions, invoices, and metering.",
      always: false,
      feature: "billing" as const,
    },
    {
      icon: <FileText className="w-8 h-8 text-indigo-500" />,
      title: "Headless CMS",
      description:
        "Content management with Strapi. Create, edit, and publish content.",
      always: false,
      feature: "cms" as const,
    },
  ];

  const visibleCards = featureCards.filter(
    (c) => c.always || (c.feature && isFeatureEnabled(c.feature))
  );

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900">
      {/* Hero Section */}
      <header className="px-4 py-20 md:py-32 flex flex-col items-center text-center max-w-6xl mx-auto w-full">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          The Ultimate SaaS Starter Kit
        </h1>
        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl">
          Build and ship your next big idea faster than ever with Next.js 16,
          TypeScript, shadcn/ui, and modular feature flags.
        </p>
        <div className="flex gap-4">
          <Button
            size="lg"
            className="rounded-full px-8 bg-indigo-600 hover:bg-indigo-700"
          >
            <Link href="/dashboard">Get Started</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full px-8"
          >
            <Link href="https://github.com/swanbo-com/boilerplate">
              View on GitHub
            </Link>
          </Button>
        </div>
      </header>

      {/* Features Section */}
      <main className="px-4 py-20 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16">
            Everything you need to launch
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
      <footer className="mt-auto py-12 border-t border-slate-200 text-center text-slate-500">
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
    <Card className="border-none shadow-md hover:shadow-lg transition-shadow">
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
