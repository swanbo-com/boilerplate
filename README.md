# SaaS Starter Kit

A lightweight, production-ready SaaS boilerplate built with **Next.js 16**, **TypeScript**, **shadcn/ui**, and a **modular feature-flag system** that completely excludes disabled features from your bundle.

[![Next.js](https://img.shields.io/badge/Next.js-16.1.7-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Prisma](https://img.shields.io/badge/Prisma-5.22-2D3748?style=flat-square&logo=prisma)](https://www.prisma.io/)

---

## Why This Stack

Every dependency was chosen for a specific reason — no filler.

| Technology                   | Why                                                                                                                                               |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Next.js 16 (App Router)**  | Server Components by default reduce client JS. App Router enables nested layouts, streaming, and co-located API routes. Turbopack makes dev fast. |
| **React 19**                 | Server Components, Actions, `use()` hook — the latest primitives for building with less client-side JS.                                           |
| **TypeScript (strict mode)** | Catches bugs at compile time. `noUncheckedIndexAccess` prevents common undefined errors.                                                          |
| **Tailwind CSS v4**          | Utility-first CSS with zero runtime. v4 uses native CSS layers and `@theme` directive — faster builds, smaller output.                            |
| **shadcn/ui + Radix UI**     | Unstyled, accessible primitives (Radix) with copy-paste components (shadcn). You own the code — no dependency lock-in.                            |
| **Prisma**                   | Type-safe database queries generated from your schema. Auto-complete in your editor, migrations, and a visual studio.                             |
| **Zod + @t3-oss/env**        | Environment variables validated at startup with TypeScript types — not at runtime when something breaks.                                          |
| **Clerk**                    | Drop-in auth with session management, social logins, and protected routes. No custom auth code to maintain.                                       |
| **Resend**                   | Developer-first email API. Simple SDK, React email support, good deliverability.                                                                  |
| **Lago**                     | Open-source, usage-based billing. Self-hostable via Docker — no vendor lock-in for metering.                                                      |
| **Strapi**                   | Open-source headless CMS. Self-hostable, REST & GraphQL APIs, admin panel included.                                                               |

---

## Features

- **Feature Flag System** — Enable/disable entire modules at setup time. Disabled features are never imported, rendered, or bundled.
- **26 UI Components** — Buttons, dialogs, forms, tables, sidebars, toasts, and more. All accessible, all customizable.
- **Type-Safe Environment** — Every env variable validated with Zod schemas before your app starts.
- **Smart Dev Server** — Automatic dependency update checks (throttled), stale lock file cleanup, Turbopack.
- **Docker Ready** — Multi-stage Dockerfile, health checks, standalone output, docker-compose for all services.
- **Database Layer** — Prisma singleton with connection checking. Graceful fallback when DB is unreachable.
- **Feature-Aware Middleware** — Routes for disabled features return 404. Auth middleware only loads when auth is on.

### Optional Modules

Toggle via `npm run setup` — disabled modules have zero runtime cost.

| Module         | Provider                      | Default  | What It Does                                            |
| -------------- | ----------------------------- | -------- | ------------------------------------------------------- |
| Authentication | [Clerk](https://clerk.com/)   | Enabled  | Protected routes, sign-in/up modals, session management |
| Email          | [Resend](https://resend.com/) | Enabled  | Transactional email sending with simple API             |
| Billing        | [Lago](https://getlago.com/)  | Disabled | Usage-based metering and invoicing (self-hosted)        |
| CMS            | [Strapi](https://strapi.io/)  | Disabled | Headless content management with admin UI               |

---

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/swanbo-com/boilerplate
cd boilerplate
npm install
```

### 2. Choose your features

```bash
npm run setup
```

Interactive prompts let you enable/disable auth, email, billing, and CMS. Selections are saved to `features.json`.

### 3. Configure environment

```bash
cp .env.example .env
```

Only fill in keys for features you enabled:

| Feature | Required Variables                                      |
| ------- | ------------------------------------------------------- |
| Auth    | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` |
| Email   | `RESEND_API_KEY`, `EMAIL_FROM`                          |
| Billing | `LAGO_API_KEY`, `LAGO_URL`                              |
| CMS     | `NEXT_PUBLIC_STRAPI_URL`                                |

All variables are optional — the app starts without them and logs warnings for missing keys.

### 4. Database (optional)

```bash
npm run db:generate   # Generate Prisma client from schema
npm run db:push       # Push schema to your database
```

### 5. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Note:** `npm run dev` checks for outdated packages every 4 hours and cleans stale `.next/dev/lock` files automatically.

---

## Project Structure

```
src/
  app/                          # Next.js App Router
    api/
      health/route.ts           # Health check endpoint (always on)
      dashboard/route.ts        # Dashboard metrics API
      test-email/route.ts       # Email integration test (feature-gated)
      test-billing/route.ts     # Billing integration test (feature-gated)
    (auth)/
      sign-in/[[...sign-in]]/   # Clerk sign-in (hidden when auth off)
      sign-up/[[...sign-up]]/   # Clerk sign-up (hidden when auth off)
    dashboard/page.tsx          # Dashboard with metrics and user activity
    layout.tsx                  # Root layout — conditionally wraps ClerkProvider
    page.tsx                    # Landing page with dynamic feature cards
    globals.css                 # Theme (CSS variables, dark mode, Tailwind v4)

  components/
    ui/                         # 26 shadcn/ui components (buttons, forms, etc.)
    feature-gate.tsx            # Conditional rendering based on feature flags

  config/
    features.ts                 # Feature flag reader — single source of truth

  hooks/
    use-mobile.ts               # useIsMobile() — responsive breakpoint hook

  lib/
    db.ts                       # Prisma client singleton + connection check
    lago.ts                     # Lago SDK client singleton
    utils.ts                    # cn() — Tailwind class merge utility

  modules/                      # Feature-gated domain modules
    auth/index.ts               # Clerk re-exports
    email/resend.ts             # sendEmail() function
    billing/lago.ts             # createCustomer() function
    cms/strapi.ts               # fetchContent() function
    ui/index.ts                 # UI component barrel exports

  env.ts                        # Type-safe env validation (Zod + @t3-oss/env)
  proxy.ts                      # Middleware — feature-aware route protection

scripts/
  setup.js                      # Interactive feature toggle CLI
  dev.js                        # Smart dev server launcher

prisma/
  schema.prisma                 # Database schema (User model starter)
```

---

## Feature Flag System

The core architectural pattern. Disabled features are excluded at every layer — not just hidden with `display: none`.

### How it works

```
npm run setup → features.json → next.config.js (env injection) → middleware + modules + components
```

1. `npm run setup` saves your choices to `features.json`
2. `next.config.js` reads the file at build/dev startup and injects flags into `process.env`
3. `src/config/features.ts` exposes `isFeatureEnabled()` as the runtime API
4. Middleware blocks routes for disabled features (returns 404)
5. Modules check their flag before executing any logic
6. `<FeatureGate>` component conditionally renders UI

### Usage

```typescript
// Check in server or client code
import { isFeatureEnabled } from "@/config/features";

if (isFeatureEnabled("billing")) {
  const customer = await createCustomer(email);
}
```

```tsx
// Conditional rendering in components
import { FeatureGate } from "@/components/feature-gate";

<FeatureGate feature="billing" fallback={<p>Billing is not enabled</p>}>
  <BillingDashboard />
</FeatureGate>;
```

### What happens when a feature is disabled

| Layer          | Behavior                                  |
| -------------- | ----------------------------------------- |
| **Bundle**     | SDK never imported (dynamic imports)      |
| **Middleware** | Routes return 404                         |
| **UI**         | Components not rendered, nav items hidden |
| **Modules**    | Functions return early with warning       |
| **Auth pages** | `/sign-in`, `/sign-up` redirect to `/`    |

### Changing features

```bash
npm run setup          # Re-run interactive setup
# OR edit features.json directly, then restart:
npm run dev
```

> **Important:** Changes to `features.json` require a dev server restart — flags are read at startup.

---

## UI Components

26 pre-built components from shadcn/ui, all in `src/components/ui/`:

| Category     | Components                                                                                                         |
| ------------ | ------------------------------------------------------------------------------------------------------------------ |
| **Forms**    | Button (6 variants, 4 sizes), Input, Textarea, Label, Checkbox, Switch, Select, Form (React Hook Form integration) |
| **Layout**   | Card, Sidebar (responsive + mobile sheet), Tabs, Separator, ScrollArea                                             |
| **Overlays** | Dialog, Sheet, DropdownMenu, Popover, Tooltip, Command (palette)                                                   |
| **Data**     | Table, Progress, Badge, Avatar, Skeleton                                                                           |
| **Feedback** | Alert, Sonner (toast notifications)                                                                                |

### Adding more components

```bash
npx shadcn@latest add [component-name]
```

Components are copied into your project — you own and customize the code directly.

### Styling approach

- **Radix UI** provides unstyled, accessible primitives (keyboard nav, ARIA, focus management)
- **Tailwind CSS** handles all visual styling via utility classes
- **CVA (class-variance-authority)** manages component variants (e.g., button sizes, colors)
- **cn()** utility merges Tailwind classes intelligently (handles conflicts like `p-2` + `p-4`)

---

## Architecture Decisions

### Why feature flags instead of separate templates

Separate boilerplate repos for "with auth" / "without auth" drift out of sync. Feature flags keep one codebase where disabled code is excluded at build time — not maintained in parallel.

### Why dynamic imports in modules

```typescript
// modules/email/resend.ts
const { Resend } = await import("resend");
```

SDKs for disabled features are never loaded into memory. `import("resend")` only executes when the email module's function is actually called.

### Why Prisma singleton pattern

```typescript
// lib/db.ts
const globalForPrisma = globalThis as { prisma?: PrismaClient };
export const prisma = globalForPrisma.prisma ?? new PrismaClient();
```

Next.js hot-reloads create new module instances. Without the singleton, you'd open a new database connection on every file save during development.

### Why `@t3-oss/env-nextjs` for env vars

Accessing `process.env.SOME_KEY` gives you `string | undefined` — no validation, easy to typo. The T3 env module validates all variables against Zod schemas at startup and provides typed access.

### Why `output: "standalone"` in Next.js config

Produces a self-contained build without `node_modules`. The Docker image copies only the built output — final image is ~150MB instead of ~1GB.

### Why middleware for route protection

A single `proxy.ts` file handles all routing logic: feature gating, auth protection, public routes. No scattered `if (!auth)` checks in individual pages.

---

## Database

### Schema

The starter includes a minimal `User` model:

```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

Extend it with your domain models — posts, subscriptions, orders, etc.

### Commands

| Command               | What it does                                                            |
| --------------------- | ----------------------------------------------------------------------- |
| `npm run db:generate` | Regenerates the Prisma client after schema changes                      |
| `npm run db:push`     | Pushes schema to database (no migration history — good for prototyping) |
| `npm run db:migrate`  | Creates a migration file and applies it (use for production)            |
| `npm run db:studio`   | Opens Prisma Studio — visual database editor at localhost:5555          |

### Connection handling

The app starts even without `DATABASE_URL` set. `isDbReachable()` checks connectivity before querying — the dashboard shows a fallback state instead of crashing.

---

## API Routes

| Endpoint            | Method | Feature Gate      | Purpose                                    |
| ------------------- | ------ | ----------------- | ------------------------------------------ |
| `/api/health`       | GET    | None (always on)  | Health check — returns `{ status: "ok" }`  |
| `/api/dashboard`    | GET    | Auth (if enabled) | Dashboard metrics and recent user activity |
| `/api/test-email`   | POST   | Email             | Send a test email via Resend               |
| `/api/test-billing` | GET    | Billing           | Test Lago connection                       |

---

## Docker

### Build and run

```bash
docker build -t saas-starter .
docker run -p 3000:3000 -e DATABASE_URL="..." saas-starter
```

### With services (billing, CMS)

```bash
docker compose up -d              # All services
docker compose up lago db redis   # Billing stack only
docker compose up strapi          # CMS only
```

### Services in docker-compose

| Service  | Port | Purpose               |
| -------- | ---- | --------------------- |
| `lago`   | 3001 | Billing API           |
| `strapi` | 1337 | CMS admin + API       |
| `db`     | 5432 | PostgreSQL (for Lago) |
| `redis`  | 6379 | Cache (for Lago)      |

### Health checks

All services have health checks configured. The app's `/api/health` endpoint is used by Docker's `HEALTHCHECK` directive (30s interval, 10s timeout, 3 retries).

---

## Production Deployment

Deployment infrastructure lives in a separate repo: [swanbo-com/deployment](https://github.com/swanbo-com/deployment)

Pull it, copy the required files into your project, configure GitHub Secrets, and push to deploy.

See the **[Deployment Guide](docs/DEPLOYMENT.md)** for step-by-step instructions.

---

## Scripts Reference

| Command                | Description                                            |
| ---------------------- | ------------------------------------------------------ |
| `npm run setup`        | Interactive feature selection — writes `features.json` |
| `npm run dev`          | Smart dev server (update checks + Turbopack)           |
| `npm run build`        | Production build                                       |
| `npm run start`        | Start production server                                |
| `npm run preview`      | Build + start (test production locally)                |
| `npm run check`        | Run ESLint + TypeScript type check                     |
| `npm run lint`         | ESLint only                                            |
| `npm run lint:fix`     | ESLint with auto-fix                                   |
| `npm run typecheck`    | TypeScript check only                                  |
| `npm run format:check` | Check Prettier formatting                              |
| `npm run format:write` | Auto-format all files                                  |
| `npm run db:generate`  | Regenerate Prisma client                               |
| `npm run db:push`      | Push schema to database                                |
| `npm run db:migrate`   | Create and apply migration                             |
| `npm run db:studio`    | Open Prisma Studio                                     |

---

## Environment Variables

All variables are defined and validated in `src/env.ts`.

### Server-only

| Variable           | Required        | Used by                               |
| ------------------ | --------------- | ------------------------------------- |
| `DATABASE_URL`     | No              | Prisma — PostgreSQL connection string |
| `CLERK_SECRET_KEY` | When auth on    | Clerk backend authentication          |
| `LAGO_API_KEY`     | When billing on | Lago API authentication               |
| `LAGO_URL`         | When billing on | Lago API base URL                     |
| `RESEND_API_KEY`   | When email on   | Resend email sending                  |
| `EMAIL_FROM`       | When email on   | Sender address for emails             |
| `NODE_ENV`         | No              | `development` / `test` / `production` |

### Public (exposed to browser)

| Variable                            | Required     | Used by                      |
| ----------------------------------- | ------------ | ---------------------------- |
| `NEXT_PUBLIC_APP_URL`               | No           | Base URL for the application |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | When auth on | Clerk frontend SDK           |
| `NEXT_PUBLIC_CLERK_SIGN_IN_URL`     | When auth on | Sign-in page path            |
| `NEXT_PUBLIC_CLERK_SIGN_UP_URL`     | When auth on | Sign-up page path            |
| `NEXT_PUBLIC_STRAPI_URL`            | When CMS on  | Strapi API endpoint          |

---

## Extending the Boilerplate

### Add a new feature module

1. Create `src/modules/yourfeature/index.ts`
2. Add the feature key to `Features` interface in `src/config/features.ts`
3. Add it to the setup prompts in `scripts/setup.js`
4. Gate your routes in `src/proxy.ts`
5. Use `isFeatureEnabled("yourfeature")` in your module code

### Add a new UI component

```bash
npx shadcn@latest add [component-name]
```

### Add a new API route

Create `src/app/api/your-route/route.ts`. If it belongs to a feature, add the route pattern to the blocked routes in `src/proxy.ts`.

### Add a new page

Create `src/app/your-page/page.tsx`. All pages are Server Components by default — add `"use client"` only if you need browser APIs or interactivity.

---

## Dependencies

### Runtime (what ships to production)

| Package                                   | Purpose                        |
| ----------------------------------------- | ------------------------------ |
| `next`, `react`, `react-dom`              | Core framework                 |
| `@clerk/nextjs`                           | Authentication (feature-gated) |
| `resend`                                  | Email API (feature-gated)      |
| `lago-javascript-client`                  | Billing SDK (feature-gated)    |
| `@prisma/client`                          | Database ORM                   |
| `@t3-oss/env-nextjs`                      | Env validation                 |
| `zod`                                     | Schema validation              |
| `@radix-ui/*` (11 packages)               | Accessible UI primitives       |
| `class-variance-authority`                | Component variant system       |
| `clsx` + `tailwind-merge`                 | Class name utilities           |
| `lucide-react`                            | Icon library (580+ icons)      |
| `react-hook-form` + `@hookform/resolvers` | Form state + validation        |
| `cmdk`                                    | Command palette                |
| `sonner`                                  | Toast notifications            |
| `tw-animate-css`                          | CSS animations for Tailwind    |
| `shadcn`                                  | Component CLI                  |

### Development only

| Package                                    | Purpose                             |
| ------------------------------------------ | ----------------------------------- |
| `typescript` + `typescript-eslint`         | Type safety + lint rules            |
| `eslint` + `eslint-config-next`            | Code linting                        |
| `prettier` + `prettier-plugin-tailwindcss` | Formatting + Tailwind class sorting |
| `tailwindcss` + `@tailwindcss/postcss`     | CSS framework                       |
| `prisma`                                   | ORM CLI + migration tools           |
| `npm-check-updates`                        | Dependency update checker           |

---

## Documentation

| Document | What it covers |
|---|---|
| [Technical Guide](docs/GUIDE.md) | Architecture deep-dive, request lifecycle, module patterns, adding new features |
| [Deployment Guide](docs/DEPLOYMENT.md) | Server setup, CI/CD pipeline, blue/green deploys, rollback, troubleshooting |
| [Contributing](CONTRIBUTING.md) | How to run locally, code style, PR process |

### External References

- [Next.js](https://nextjs.org/docs) | [React](https://react.dev/) | [TypeScript](https://www.typescriptlang.org/docs/)
- [Tailwind CSS v4](https://tailwindcss.com/docs) | [shadcn/ui](https://ui.shadcn.com/) | [Radix UI](https://www.radix-ui.com/)
- [Prisma](https://www.prisma.io/docs) | [Clerk](https://clerk.com/docs) | [Resend](https://resend.com/docs)
- [Lago](https://doc.getlago.com/) | [Strapi](https://docs.strapi.io/)

---

## Philosophy

- **Modular, not monolithic** — Features are opt-in. Disabled code doesn't exist in your bundle.
- **Own your code** — UI components are copied in, not imported from a package. Customize freely.
- **Type-safe everywhere** — Strict TypeScript, validated env vars, typed database queries.
- **Production from day one** — Docker builds, health checks, error handling, graceful degradation.
- **No magic** — Read any file and understand what it does. No hidden config, no framework abstractions.
