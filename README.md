# OmniTemplate

OmniTemplate is a production-grade, full-stack Next.js starter focused on speed, type safety, and scalable defaults.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS
- Prisma + PostgreSQL
- NextAuth v5 (RBAC + guest accounts)
- React Hook Form + Zod
- next-themes
- Resend

## Quick start
```bash
npm install
cp .env.example .env
npm run setup
npm run dev
```

Open `http://localhost:3000`.

## Environment variables
Required for local development:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Primary database connection string |
| `DIRECT_DATABASE_URL` | Direct connection for migrations |
| `NEXTAUTH_URL` | Base URL for NextAuth |
| `AUTH_URL` | Base URL for Auth.js (NextAuth v5) |
| `AUTH_SECRET` | Secret used by NextAuth |

Optional (but recommended):

| Variable | Purpose |
| --- | --- |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth secret |
| `RESEND_API_KEY` | Resend API key for emails |
| `EMAIL_FROM` | From address used by Resend |
| `ONBOARDING_TEST_EMAIL` | Address for admin email test |

## Database setup
You need a PostgreSQL database. Use local Postgres or a hosted provider.

Local Postgres example:
```
DATABASE_URL=postgresql://postgres:password@localhost:5432/omni
DIRECT_DATABASE_URL=postgresql://postgres:password@localhost:5432/omni
```

Hosted providers (Neon/Supabase) example:
```
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DB_NAME?sslmode=require
DIRECT_DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DB_NAME?sslmode=require
```

After setting env vars:
```bash
npm run db:generate
npm run db:push
```

## Auth setup (NextAuth v5)
- Credentials sign-in is enabled for users that exist in the database.
- Google OAuth is enabled only when `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are set.
- The login page is at `/login`.

## First run checklist
1. `npm install`
2. Set `DATABASE_URL` and `DIRECT_DATABASE_URL` in `.env`.
3. `npm run setup` (generates `AUTH_SECRET`, pushes schema, optional admin seed)
4. `npm run dev`
5. Visit `/login` and sign in.

## Common errors
- `Environment variable not found: DATABASE_URL`
  - Set `DATABASE_URL` and restart the dev server.
- `P1001: Can't reach database server`
  - Confirm the DB host is reachable and the port is open.
- Google sign-in not available
  - Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in `.env`.

## Useful scripts
- `npm run dev` - start the dev server
- `npm run lint` - lint the project
- `npm run setup` - create `.env`, generate secret, push schema, seed admin
- `npm run db:generate` - Prisma client generation
- `npm run db:push` - push schema to the database
- `npm run test:e2e` - run Playwright tests

## Project structure
- `src/app` - App Router routes and layouts
- `src/components` - shared UI and forms
- `src/lib` - Prisma, auth, email, utilities
- `prisma/schema.prisma` - database schema
