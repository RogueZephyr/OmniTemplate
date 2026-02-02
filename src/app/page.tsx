import Image from "next/image";
import Link from "next/link";

import { ThemeToggle } from "@/components/theme-toggle";
import { signInAsGuest } from "./(auth)/actions";

// Cache the landing page as static HTML and revalidate in the background
// to keep loads fast without harming freshness.
export const revalidate = 60;

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-4xl flex-col gap-12 py-10 px-4 bg-white dark:bg-black sm:py-16 sm:px-8 lg:px-16">
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Image
              className="dark:invert"
              src="/next.svg"
              alt="OmniTemplate logo"
              width={32}
              height={32}
              priority
            />
            <span className="text-lg font-semibold tracking-tight">OmniTemplate</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 sm:inline-flex"
            >
              Sign in
            </Link>
            <ThemeToggle />
          </div>
        </header>

        <section className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex-1 space-y-6">
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-black dark:text-zinc-50 sm:text-4xl">
              Production-grade, full-stack Next.js starter for modern SaaS.
            </h1>
            <p className="max-w-xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
              OmniTemplate gives you a batteries-included stack: type-safe database access, RBAC, guest accounts,
              theming, and a scalable architecture ready for thousands of users.
            </p>
            <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center">
              <Link
                href="/login"
                className="inline-flex h-11 items-center justify-center rounded-full bg-foreground px-6 text-sm font-medium text-background shadow-sm transition-colors hover:bg-zinc-900 dark:hover:bg-zinc-50 dark:hover:text-black"
              >
                Get started
              </Link>
              <form action={signInAsGuest} className="sm:inline-flex">
                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-zinc-300 px-6 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
                >
                  Try as guest
                </button>
              </form>
              <p className="text-xs text-zinc-500 dark:text-zinc-500">
                No credit card required. Works on free tiers (Vercel + Neon/Supabase).
              </p>
            </div>
          </div>
          <div className="flex-1 rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
            <p className="mb-2 font-mono text-xs uppercase tracking-wide text-zinc-500">
              OmniStack features
            </p>
            <ul className="space-y-2 list-disc pl-5">
              <li>Next.js App Router with Server Components</li>
              <li>Prisma + PostgreSQL with connection pooling</li>
              <li>NextAuth with RBAC and guest accounts</li>
              <li>Tailwind, shadcn-style components, and dark mode</li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
