import { NextResponse } from "next/server";
import { z } from "zod";
import { hashIp } from "@/lib/hash";
import { sendContactEmail } from "@/lib/mail";
import { checkRateLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .max(200, "Email is too long.")
    .email("Enter a valid email address."),
  message: z
    .string()
    .trim()
    .min(20, "Message must be at least 20 characters.")
    .max(2000, "Message must be 2000 characters or fewer."),
  website: z.string().max(200).optional(),
  turnstileToken: z.string().max(2048).optional(),
});

function fail(error: string, status: number, fields?: Record<string, string>) {
  return NextResponse.json({ ok: false, error, fields }, { status });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");

  if (origin) {
    try {
      if (new URL(origin).host !== host) return fail("forbidden", 403);
    } catch {
      return fail("forbidden", 403);
    }
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return fail("invalid_input", 400);
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fields[key]) fields[key] = issue.message;
    }
    return fail("invalid_input", 422, fields);
  }

  const { name, email, message, website, turnstileToken } = parsed.data;

  // Honeypot: a real visitor never fills this field. Accept and drop silently.
  if (website && website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";
  const ipHash = hashIp(ip);

  const limit = checkRateLimit(ipHash);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  const human = await verifyTurnstile(turnstileToken, ip === "unknown" ? null : ip);
  if (!human) return fail("bot_check_failed", 400);

  const result = await sendContactEmail({ name, email, message });

  if (result.ok) return NextResponse.json({ ok: true });

  if (result.reason === "not_configured") {
    // Development keeps the UI path testable; production reports the real state.
    if (process.env.NODE_ENV !== "production") {
      return NextResponse.json({ ok: true, delivered: false });
    }
    return fail("email_not_configured", 503);
  }

  return fail("delivery_failed", 502);
}
