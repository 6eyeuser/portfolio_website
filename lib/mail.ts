export type MailResult =
  | { ok: true }
  | { ok: false; reason: "not_configured" | "provider_error" };

type ContactMail = {
  name: string;
  email: string;
  message: string;
};

/**
 * Sends the contact message through Resend. Message bodies are never logged.
 */
export async function sendContactEmail(input: ContactMail): Promise<MailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !from || !to) return { ok: false, reason: "not_configured" };

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: input.email,
        subject: `Portfolio contact from ${input.name}`,
        text: `From: ${input.name} <${input.email}>\n\n${input.message}`,
      }),
    });

    return response.ok ? { ok: true } : { ok: false, reason: "provider_error" };
  } catch {
    return { ok: false, reason: "provider_error" };
  }
}
