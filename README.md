# 🚀 Clean Modular SaaS Starter Kit

A lightweight, production-ready SaaS starter kit built with **Next.js 16**, **TypeScript**, **shadcn/ui**, and a **modular feature-flag system**.

[![Next.js](https://img.shields.io/badge/Next.js-16.1.7-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

---

## ✨ Features

- **⚡ Next.js 16 (App Router)**: Fast, modern, and scalable architecture.
- **🎨 shadcn/ui + Tailwind CSS**: Clean, accessible, and premium UI components.
- **📦 Modular Architecture**: Drop-in features as modules, not core dependencies.
- **🧩 Feature Flags**: Enable/disable features at setup time — disabled features are never loaded.
- **🔍 Smart Dev Loop**: Automatic dependency check on startup.
- **🐳 Docker Ready**: Multi-stage builds, health checks, and service orchestration.
- **🗄️ Prisma ORM**: Type-safe database access with PostgreSQL.

### Optional Modules (toggle via `npm run setup`)

| Module | Provider | Default |
|--------|----------|---------|
| 🔐 Authentication | [Clerk](https://clerk.com/) | ✅ Enabled |
| 📧 Email | [Resend](https://resend.com/) | ✅ Enabled |
| 💳 Billing | [Lago](https://getlago.com/) | ❌ Disabled |
| 🧠 CMS | [Strapi](https://strapi.io/) | ❌ Disabled |

---

## ⚙️ Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/swanbo-com/boilerplate
cd boilerplate
```

### 2. Install dependencies
```bash
npm install
```

### 3. Interactive Setup
Choose which features to enable:
```bash
npm run setup
```

This creates a `features.json` file that controls which modules are active.
Disabled features are **completely excluded** — no imports, no renders, no API routes.

### 4. Environment Setup
```bash
cp .env.example .env
```

Add keys for your enabled features:
- **Auth**: `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`
- **Email**: `RESEND_API_KEY`
- **Billing**: `LAGO_API_KEY`, `LAGO_URL`
- **CMS**: `NEXT_PUBLIC_STRAPI_URL`

### 5. Database Setup (optional)
```bash
npm run db:generate   # Generate Prisma client
npm run db:push       # Push schema to database
```

### 6. Run Locally
```bash
npm run dev
```

> [!NOTE]
> `npm run dev` automatically checks for outdated packages (throttled to every 4 hours) and cleans stale lock files before starting.

👉 Access the app at: [http://localhost:3000](http://localhost:3000)

---

## 🧩 Feature Flag System

The feature-flag system ensures disabled features are **never loaded, rendered, or executed**.

### How It Works

1. **`npm run setup`** → prompts you to enable/disable features → saves to `features.json`
2. **`src/config/features.ts`** → reads `features.json` as the single source of truth
3. **`next.config.js`** → injects flags into `process.env` for Edge middleware
4. **Middleware** → blocks routes for disabled features, conditionally uses Clerk auth
5. **Modules** → check `isFeatureEnabled()` before executing any logic
6. **Components** → use `<FeatureGate>` for conditional rendering

### API

#### `isFeatureEnabled(name)`
```typescript
import { isFeatureEnabled } from "@/config/features";

if (isFeatureEnabled("billing")) {
  // This code only runs when billing is enabled
}
```

#### `<FeatureGate>` Component
```tsx
import { FeatureGate } from "@/components/feature-gate";

// Only renders when billing is enabled
<FeatureGate feature="billing">
  <BillingDashboard />
</FeatureGate>

// With fallback
<FeatureGate feature="cms" fallback={<p>CMS is not enabled</p>}>
  <CMSEditor />
</FeatureGate>
```

### What Happens When a Feature is Disabled

| Layer | Behavior |
|-------|----------|
| **UI** | Components not rendered, auth buttons hidden |
| **Routes** | API routes return 404, auth pages redirect to `/` |
| **Modules** | Functions return early with error message |
| **Imports** | Dynamic imports — disabled SDKs never loaded |
| **Middleware** | Clerk not loaded when auth is off |

### Changing Features

```bash
# Re-run setup to change features
npm run setup

# Or edit features.json directly
{
  "auth": true,
  "email": true,
  "billing": false,
  "cms": false
}

# Restart dev server to apply changes
npm run dev
```

> [!IMPORTANT]
> After changing `features.json`, you must restart the dev server (`npm run dev`) for changes to take effect. The flags are read at server startup time.

---

## 📁 Project Structure

```text
/src
  /app              # Next.js App Router (pages & layouts)
    /api             # API routes (feature-gated)
    /dashboard       # Dashboard (auth-conditional)
    /(auth)          # Auth pages (hidden when auth is off)
  /components        # Shared React components
    /ui              # shadcn/ui components
    feature-gate.tsx # Conditional rendering component
  /config            # Configuration
    features.ts      # Feature flag source of truth
  /modules           # Domain-specific modules (all feature-gated)
    /billing         # Lago billing integration
    /email           # Resend email integration
    /cms             # Strapi CMS integration
    /auth            # Authentication logic
  /lib               # Core utilities (db, lago client)
/scripts
  setup.js           # Interactive feature setup
  dev.js             # Smart dev server launcher
/prisma
  schema.prisma      # Database schema
```

---

## 🧬 Core Modules

### 🎨 UI Components (shadcn/ui)
> Pre-configured with Tailwind CSS v4 and standard Radix UI.

The boilerplate includes a comprehensive set of premium, accessible UI components built with **shadcn/ui** and **Radix UI**, styled with Tailwind CSS v4.

- **20+ pre-built components** available in `src/components/ui/` (Buttons, Inputs, Dialogs, Dropdowns, Forms, etc.)
- **Responsive Sidebar** (`<Sidebar />`) with mobile sheet support and tooltips.
- **Toast Notifications** pre-configured via `sonner` (use by adding `<Toaster />` to your root layout).
- **Extensible**: Add more components anytime using the standard CLI: `npx shadcn@latest add [component-name]`

### 🔐 Authentication (Clerk)
> Enabled by default. Disable via `npm run setup` if not needed.

- Protected routes (e.g., `/dashboard`)
- Sign in/up with modal UI
- Secure session management
- When disabled: all auth UI removed, routes publicly accessible

### 📧 Email (Resend)
> Enabled by default. Disable via `npm run setup` if not needed.

```typescript
import { sendEmail } from "@/modules/email/resend";

await sendEmail({
  to: "user@example.com",
  subject: "Welcome!",
  html: "<p>Hello!</p>",
});
```

### 💳 Billing (Lago)
> Disabled by default. Enable via `npm run setup`.

Usage-based billing with Lago. Run via Docker:
```bash
docker compose up lago db redis
```

Test the integration:
- [http://localhost:3000/api/test-billing](http://localhost:3000/api/test-billing) (only works when enabled)

### 🧠 CMS (Strapi)
> Disabled by default. Enable via `npm run setup`.

Headless CMS for content management:
```bash
docker compose up strapi
```

```typescript
import { fetchContent } from "@/modules/cms/strapi";
const data = await fetchContent("posts");
```

---

## 🐳 Docker Deployment

Run the full infrastructure:
```bash
docker compose up -d
```

Available services: `app`, `lago`, `strapi`, `db`, `redis` — all with health checks.

---

## 🛠️ Developer Tooling

| Command | Description |
|---------|-------------|
| `npm run setup` | Interactive feature selection |
| `npm run dev` | Smart dev server with update checks |
| `npm run db:generate` | Regenerate Prisma client |
| `npm run db:push` | Push schema to database |
| `npm run db:migrate` | Create and apply migrations |
| `npm run db:studio` | Visual database editor |
| `npm run check` | Linting and type-checking |
| `npm run format:write` | Auto-format with Prettier |

---

## 📚 Documentation

- [Next.js](https://nextjs.org/docs) · [Clerk](https://clerk.com/docs) · [Resend](https://resend.com/docs) · [shadcn/ui](https://ui.shadcn.com) · [Lago](https://doc.getlago.com) · [Strapi](https://docs.strapi.io) · [Prisma](https://www.prisma.io/docs)

---

## 🧠 Philosophy

This starter kit is designed to be:
- ✅ **Lightweight**: No unnecessary bloat or over-engineering.
- ✅ **Modular**: Features are opt-in, not baked-in.
- ✅ **Scalable**: Built on modern standards for easy growth.
- ✅ **Production-ready**: Health checks, env validation, Docker multi-stage builds.