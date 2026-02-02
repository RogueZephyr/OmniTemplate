import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;

if (!resendApiKey && process.env.NODE_ENV === "development") {
  // eslint-disable-next-line no-console
  console.warn("RESEND_API_KEY is not set. Email sending is disabled.");
}

const resend = resendApiKey ? new Resend(resendApiKey) : null;

type SendEmailArgs = {
  to: string;
  subject: string;
  html: string;
};

export async function sendEmail({ to, subject, html }: SendEmailArgs) {
  if (!resend) return { error: "Email service not configured" } as const;

  const result = await resend.emails.send({
    from: process.env.EMAIL_FROM ?? "noreply@example.com",
    to,
    subject,
    html,
  });

  return result;
}