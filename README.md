# 🚀 Clean Modular SaaS Starter Kit

A lightweight, production-ready SaaS starter kit built with **Next.js 16**, **TypeScript**, **Clerk**, **Resend**, **shadcn/ui**, and **Lago** billing.

[![Next.js](https://img.shields.io/badge/Next.js-16.1.7-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Clerk](https://img.shields.io/badge/Auth-Clerk-6C47FF?style=flat-square&logo=clerk)](https://clerk.com/)
[![Resend](https://img.shields.io/badge/Email-Resend-000000?style=flat-square&logo=resend)](https://resend.com/)
[![Lago](https://img.shields.io/badge/Billing-Lago-00D1FF?style=flat-square&logo=lago)](https://getlago.com/)

---

## ✨ Features

- **⚡ Next.js 16 (App Router)**: Fast, modern, and scalable architecture.
- **🔐 Clerk Authentication**: Pre-configured secure login, signup, and user management.
- **📧 Resend Emails**: Simple transactional email integration.
- **🎨 shadcn/ui + Tailwind CSS**: Clean, accessible, and premium UI components.
- **📦 Modular Architecture**: Designed for reusability and easy extension.
- **💳 Lago Billing**: Usage-based billing system ready for integration.
- **🧠 Strapi CMS**: Headless CMS support for content management.
- **🔍 Smart Dev Loop**: Automatic dependency check on startup.
- **🧩 Interactive Setup**: Choose your features on first run.

---

## ⚙️ Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/swanbo-com/boilerplate
cd boilerplate
```

### 2. Interactive Setup
Run the setup script to choose which features you want to enable (Auth, Billing, CMS):
```bash
npm run setup
```

### 3. Install dependencies
```bash
npm install
```

### 4. Environment Setup
Copy the example environment file and add your keys:
```bash
cp .env.example .env
```

Required keys:
- **Clerk**: Authentication and user management.
- **Resend**: Transactional emails.
- **Lago**: Billing (optional).
- **Strapi**: CMS (optional).

### 5. Run Locally
```bash
npm run dev
```
> [!NOTE]
> `npm run dev` will automatically check for outdated packages before starting the server.

👉 Access the app at: [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```text
/src
  /app          # Next.js App Router (pages & layouts)
  /components   # Shared React components
  /modules      # Domain-specific modules
    /auth       # Authentication logic & wrappers
    /email      # Resend utility & templates
    /ui         # UI components (shadcn/ui)
    /billing    # Lago billing integration
    /cms        # CMS integration (Strapi)
  /lib          # Core utilities
  /config       # Global configurations
```

---

## 🧬 Core Modules

### 🔐 Authentication (Clerk)
Provides a complete authentication solution out-of-the-box.
- Protected routes (e.g., `/dashboard`)
- Customizable sign-in/sign-up components
- Secure session management

### 📧 Email (Resend)
Easily send emails from anywhere in your app:
```typescript
import { sendEmail } from '@/modules/email/resend';

await sendEmail({
  to: 'user@example.com',
  subject: 'Welcome!',
  html: '<p>Hello!</p>',
});
```

### 💳 Lago Billing
Lago is included as a powerful optional module for billing and usage-based pricing.
> [!TIP]
> **Official Docs:** [Lago Self-Hosted Guide](https://doc.getlago.com/guide/lago-self-hosted/docker)

### 🐳 Option 1: Quick Setup (Recommended for testing)
Ideal for getting started quickly with Docker.

1. **Prerequisites**: Ensure Docker Desktop is installed and running.
2. **Run Lago**:
   ```bash
   docker run -d --name lago -p 80:80 -p 3001:3000 getlago/lago:latest
   ```
3. **Access Lago**:
   - **Frontend**: [http://localhost](http://localhost)
   - **API**: [http://localhost:3001](http://localhost:3001)

### 🐳 Option 2: Advanced Setup (Full Control)
For a full installation with all services:

1. **Clone & Setup**:
   ```bash
   git clone https://github.com/getlago/lago
   cd lago
   git fetch --tags
   git checkout $(git describe --tags --abbrev=0)
   ```
2. **Environment Configuration**:
   ```bash
   echo "LAGO_RSA_PRIVATE_KEY=\"$(openssl genrsa 2048 | base64 | tr -d '\n')\"" >> .env
   ```
3. **Run Services**:
   ```bash
   docker compose up -d
   ```
4. **Access**:
   - **Frontend**: [http://localhost](http://localhost)
   - **API**: [http://localhost:3000](http://localhost:3000) (default)
   - *Note: If Next.js uses 3000, update `API_PORT=3001` in Lago's `.env`.*

### 🔑 Connecting to your Project
1. Open [http://localhost](http://localhost) and create your organization.
2. Go to **Developers** → **API Keys** and copy your key.
3. Update your project's `.env`:
   ```env
   LAGO_URL=http://localhost:3001
   LAGO_API_KEY=your_api_key_here
   ```

### 🧪 Test Billing
Verify the integration via the test API route:
[http://localhost:3000/api/test-billing](http://localhost:3000/api/test-billing)

---

# 🧠 CMS (Strapi - Optional)

This starter supports Strapi as an optional headless CMS.

## Run Strapi (Docker)

```bash
docker-compose up
Access:
http://localhost:1337/admin

Setup
Create admin account
Create content types (e.g. posts)
Enable public API access
Connect with app

Set:

NEXT_PUBLIC_STRAPI_URL=http://localhost:1337

Use:

- **Official Docs:** [Lago Self-Hosted Guide](https://doc.getlago.com/guide/lago-self-hosted/docker)
- Run via Docker: `docker-compose up -d lago`

### 🧠 Strapi CMS
Headless CMS support for managing your content.
- **Run via Docker:** `docker-compose up -d strapi`
- **Access:** [http://localhost:1337/admin](http://localhost:1337/admin)
- **Usage:**
```typescript
import { fetchContent } from "@/modules/cms/strapi";

const data = await fetchContent("posts");
```

---

## 🐳 Docker Deployment

Run the full starter kit infrastructure (Lago, Strapi, Databases) using Docker Compose:
```bash
docker-compose up -d
```

---

## 🛠️ Developer Tooling

- `npm run check`: Linting and type-checking.
- `npm run format:write`: Auto-format code with Prettier.
- `npm run dev`: Starts dev server with outdated package checks.
- `npm run setup`: Interactive feature selection.

---

## 📚 Documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [Clerk Documentation](https://clerk.com/docs)
- [Resend Documentation](https://resend.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [Lago Documentation](https://doc.getlago.com)
- [Strapi Documentation](https://docs.strapi.io)

---

## 🧠 Philosophy
This starter kit is designed to be:
- ✅ **Lightweight**: No unnecessary bloat or over-engineering.
- ✅ **Modular**: Drop-in features as modules, not core dependencies.
- ✅ **Scalable**: Built on modern standards for easy growth.