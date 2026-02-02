import Link from "next/link";

import { ThemeToggle } from "@/components/theme-toggle";
import { signInAsGuest, signInWithCredentials } from "../actions";

export default function LoginPage() {
  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Sign in to OmniTemplate</h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Continue as a guest or sign in with your preferred provider.
          </p>
        </div>
        <ThemeToggle />
      </header>

      <div className="space-y-4">
        <form action={signInWithCredentials} className="space-y-3">
          <div className="space-y-2">
            <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 outline-none transition-colors focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 outline-none transition-colors focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>
          <button
            type="submit"
            className="inline-flex h-10 w-full items-center justify-center rounded-full bg-foreground px-4 text-sm font-medium text-background shadow-sm transition-colors hover:bg-zinc-900 dark:hover:bg-zinc-50 dark:hover:text-black"
          >
            Sign in with email
          </button>
          <p className="text-xs text-zinc-500 dark:text-zinc-500">
            Use the admin account seeded during setup, or create a user in the database.
          </p>
        </form>

        <div className="relative py-2 text-center text-xs text-zinc-400">
          <span className="relative z-10 bg-background px-2">or</span>
          <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-zinc-200 dark:bg-zinc-800" />
        </div>

        <form action={signInAsGuest} className="space-y-2">
          <button
            type="submit"
            className="inline-flex h-10 w-full items-center justify-center rounded-full bg-foreground px-4 text-sm font-medium text-background shadow-sm transition-colors hover:bg-zinc-900 dark:hover:bg-zinc-50 dark:hover:text-black"
          >
            Continue as guest
          </button>
          <p className="text-xs text-zinc-500 dark:text-zinc-500">
            A temporary account will be created for you. You can upgrade it later.
          </p>
        </form>

        <a
          href="/api/auth/signin/google"
          className="inline-flex h-10 w-full items-center justify-center rounded-full border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
        >
          Continue with Google
        </a>
      </div>

      <p className="text-xs text-zinc-500 dark:text-zinc-500">
        Email/password sign-in uses the seeded admin credentials by default. Upgrade flows are planned next.
      </p>

      <p className="text-xs text-zinc-400">
        <Link href="/" className="underline underline-offset-2">
          Back to landing page
        </Link>
      </p>
    </div>
  );
}
