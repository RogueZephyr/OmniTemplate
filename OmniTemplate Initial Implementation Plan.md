# OmniTemplate Initial Implementation Plan
## Problem Statement
We need to turn the empty `OmniTemplate` repository into a production-ready, full-stack Next.js 15+ template (OmniStack) that matches the provided architecture and design document. The implementation must follow the specified tech stack (Next.js App Router, TypeScript, Tailwind, shadcn/ui, Prisma + PostgreSQL, NextAuth v5, React Hook Form + Zod, next-themes, Resend) and directory structure, prioritizing type safety and scalability.
## Current State
* Repository root at `D:/Coding/OmniTemplate`.
* Git repository initialized with `main` branch.
* Single file `README.md` describing OmniTemplate goals.
* No application code, dependencies, or configuration files exist yet.
## Proposed Changes
### 1. Scaffold the Next.js Application Foundation
* Use `create-next-app` in the existing directory to generate a Next.js 15+ project configured with:
    * TypeScript enabled.
    * App Router + `src/` directory layout.
    * Tailwind CSS and ESLint preconfigured.
    * Import alias `@/*`.
* Verify that the generated structure fits the desired layout and adjust config files if necessary (e.g., `tsconfig.json`, `next.config.js`, `tailwind.config.js`).
### 2. Align Directory Layout with OmniStack Design
* Ensure we have the following base structure under `src/`:
    * `src/app/` with route groups:
        * `(auth)/` for login/register/error flows.
        * `(dashboard)/` containing:
        * `dashboard/` for regular user app area.
        * `admin/` for admin-only routes.
        * `api/` for any route handlers we choose to keep (while preferring Server Actions for mutations).
        * `page.tsx` as the landing page.
    * `src/components/` with subfolders:
        * `ui/` for shadcn primitives.
        * `forms/` for form compositions.
        * `theme-toggle.tsx` for theme switching.
    * `src/lib/` for shared logic:
        * `db.ts` (Prisma client singleton with dev hot-reload safety).
        * `auth.ts` (NextAuth v5 config with RBAC and guest accounts).
        * `utils.ts` (helpers such as `cn`).
        * `email.ts` (Resend-backed `sendEmail` wrapper).
    * `src/types/` for global/shared TypeScript types.
* Create empty placeholder files and minimal implementations where appropriate so the structure compiles.
### 3. Add and Configure Core Dependencies
* Install and configure core libraries:
    * Prisma and `@prisma/client`.
    * NextAuth v5 + Prisma adapter.
    * React Hook Form + Zod.
    * `next-themes` for theming.
    * Resend SDK for emails.
    * shadcn/ui tooling (CLI) and its Radix/utility dependencies.
* Initialize Tailwind (if not already done by the scaffold) and ensure it is wired to the App Router with proper content paths.
* Set up global styles, font configuration, and base layout (e.g., app-wide layout and providers file).
### 4. Implement Database Schema with Prisma
* Create `prisma/schema.prisma` with:
    * `UserRole` enum (`ADMIN`, `USER`).
    * `User` model including fields for RBAC, guest support (`isGuest`), banning, and standard audit fields.
    * Standard NextAuth `Account` and `Session` models.
    * Any supporting models needed for future extension while keeping scope minimal for the first pass.
* Configure environment variables and Prisma datasource to support:
    * Direct connection string for migrations (`directUrl`).
    * Pooled connection string for runtime in production.
* Run `prisma generate` to produce the Prisma client.
### 5. Configure Auth with NextAuth v5 and RBAC
* Implement `src/lib/auth.ts` with:
    * NextAuth v5 configuration using the Prisma adapter.
    * Support for credentials login (email/password) and at least one OAuth provider (e.g., Google), wired but gated behind environment variables.
    * Session callback that injects `role`, `isGuest`, and `banned` flags into the session.
* Implement guest account strategy:
    * Server action or handler that creates a `User` with `isGuest: true`, `email: null`, generated display name, and `USER` role.
    * Conversion flow to upgrade a guest account to a full account by attaching an email/password and flipping `isGuest` to `false`.
* Add middleware or route protection utility to restrict `/admin` to `role === 'ADMIN'` and protect dashboard routes to authenticated users.
### 6. UI Shell, Theme Engine, and Basic Pages
* Implement global layout under `src/app` with:
    * `ThemeProvider` wired to `next-themes`.
    * Base typography and container components.
* Add a simple, on-brand landing page at `src/app/page.tsx` describing OmniTemplate and linking to auth/dashboard.
* Implement auth flows under `(auth)/`:
    * Sign-in page supporting credentials, OAuth, and a "Try as Guest" action.
    * Optional registration or "Upgrade from Guest" flow.
* Implement base dashboard layout under `(dashboard)/dashboard`:
    * Shared layout with header/sidebar.
    * Placeholder content demonstrating authenticated UI.
* Implement `/admin` section under `(dashboard)/admin`:
    * Placeholder admin table listing users (wired later to Prisma queries).
    * Basic role-based guard using session.
### 7. Email Abstraction and Resend Integration
* Implement `src/lib/email.ts` with a `sendEmail` function that accepts `to`, `subject`, and `html`.
* Wire it to Resend via an API key from environment variables, but keep implementation small and easily replaceable.
* Use `sendEmail` for at least one flow (e.g., welcome email or magic link stub) to validate integration.
### 8. Setup Script and Developer Onboarding
* Add `.env.example` capturing:
    * Database URLs (direct and pooled).
    * NextAuth secrets and URLs.
    * OAuth provider keys (placeholders).
    * Resend API key.
* Implement a `setup.js` script at the repo root that:
    * Copies `.env.example` to `.env` if it does not exist.
    * Generates a high-entropy `AUTH_SECRET` for NextAuth.
    * Prompts for the DB connection string.
    * Runs `prisma db push`.
    * Optionally seeds an admin user.
### 9. Quality and Developer Experience
* Ensure TypeScript strict mode is enabled in `tsconfig.json`.
* Configure ESLint and (optionally) Prettier for consistent formatting.
* Add basic npm scripts to run:
    * Development server.
    * Linting.
    * Prisma migrations and seeding.
* Verify the project builds and runs locally with a minimal happy path: landing page, sign-in (or guest sign-in), and access to a protected dashboard route.
