import { sendTestEmail } from "./actions";

export default function AdminPage() {
  return (
    <div className="flex flex-1 flex-col gap-6 p-4 md:p-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Admin</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Admin-only area. User management and analytics will be implemented here.
        </p>
      </div>

      <section className="max-w-md space-y-3 rounded-xl border bg-background p-4 text-sm">
        <h2 className="text-sm font-medium tracking-tight">Email test</h2>
        <p className="text-xs text-zinc-500">
          Sends a test email using the configured Resend API key to the address in
          <code className="mx-1 rounded bg-zinc-100 px-1 py-0.5 text-[10px] font-mono dark:bg-zinc-900">
            ONBOARDING_TEST_EMAIL
          </code>
          .
        </p>
        <form action={sendTestEmail} className="space-y-2">
          <button
            type="submit"
            className="inline-flex h-9 items-center justify-center rounded-full border border-zinc-300 px-4 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-900"
          >
            Send test email
          </button>
          <p className="text-[11px] text-zinc-500">
            This is safe to run in development; emails will only send if your environment variables are configured.
          </p>
        </form>
      </section>
    </div>
  );
}
