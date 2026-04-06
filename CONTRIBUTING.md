# Contributing

Guidelines for contributing to the SaaS Starter Kit.

## Setup

```bash
git clone https://github.com/swanbo-com/boilerplate
cd boilerplate
npm install
npm run setup    # Choose which features to enable
cp .env.example .env
npm run dev
```

## Before Submitting

Run the quality checks:

```bash
npm run check         # Lint + type check
npm run format:write  # Auto-format
```

Both must pass. The CI pipeline runs these on every PR.

## Code Style

- **TypeScript strict mode** — no `any`, no `@ts-ignore`
- **Prettier** handles formatting (auto-sorts Tailwind classes)
- **ESLint** with Next.js recommended rules
- Follow existing patterns in the codebase

## Branch Naming

```
feature/short-description
fix/short-description
docs/short-description
```

## Pull Requests

1. Create a feature branch from `main`
2. Make your changes
3. Run `npm run check` and `npm run format:write`
4. Push and open a PR against `main`
5. Describe what changed and why in the PR description

## Adding a New Feature Module

See the [Technical Guide](docs/GUIDE.md#adding-a-new-feature-module) for the step-by-step process.

## Adding UI Components

```bash
npx shadcn@latest add [component-name]
```

Components go in `src/components/ui/`. Don't modify the shadcn defaults unless the change is intentional and documented.
