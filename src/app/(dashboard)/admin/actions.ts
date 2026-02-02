"use server";

import { sendEmail } from "@/lib/email";

export async function sendTestEmail() {
  const to = process.env.ONBOARDING_TEST_EMAIL;

  if (!to) {
    // No test email configured; treat as a no-op so the button is safe by default.
    return;
  }

  await sendEmail({
    to,
    subject: "OmniTemplate test email",
    html: `<p>Your OmniTemplate Resend configuration is working.</p>`,
  });
}
