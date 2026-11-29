import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { isEmailConfigured, sendContactEmails } from "@/lib/email";
import { rateLimit } from "@/lib/rate-limit";
import { contactRequestSchema } from "@/lib/validation/contact";

// Nodemailer needs the Node.js runtime (not Edge).
export const runtime = "nodejs";

/** Forms submitted faster than this are almost certainly bots. */
const MIN_FILL_TIME_MS = 3000;
const MAX_BODY_BYTES = 20_000;

type ApiResponse = { ok: true } | { ok: false; message: string; fieldErrors?: Record<string, string[]> };

function reply(body: ApiResponse, status: number, headers?: HeadersInit) {
  return NextResponse.json(body, { status, headers });
}

function clientIp(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

/** POST /api/contact — validates the inquiry and sends the emails. */
export async function POST(request: NextRequest) {
  // 1) Basic abuse protection
  const limit = rateLimit(`contact:${clientIp(request)}`);
  if (!limit.allowed) {
    return reply(
      { ok: false, message: "Too many messages sent. Please try again in a few minutes, or call us directly." },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) {
    return reply({ ok: false, message: "Your message is too long." }, 413);
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return reply({ ok: false, message: "Invalid request." }, 400);
  }

  // 2) Server-side validation (never trust the browser)
  const parsed = contactRequestSchema.safeParse(json);
  if (!parsed.success) {
    return reply(
      { ok: false, message: "Please check the highlighted fields.", fieldErrors: z.flattenError(parsed.error).fieldErrors },
      422,
    );
  }

  const { website, startedAt, ...data } = parsed.data;

  // 3) Spam traps: pretend success so bots don't learn anything
  if (website || Date.now() - startedAt < MIN_FILL_TIME_MS) {
    return reply({ ok: true }, 200);
  }

  // 4) Send the emails
  if (!isEmailConfigured()) {
    console.error("[contact] SMTP environment variables are missing — see .env.example");
    return reply({ ok: false, message: "Our contact form is temporarily unavailable. Please call or WhatsApp us instead." }, 503);
  }

  try {
    await sendContactEmails(data);
    return reply({ ok: true }, 200);
  } catch (error) {
    console.error("[contact] Failed to send email:", error);
    return reply(
      { ok: false, message: "Sorry, we couldn't send your message right now. Please try again or contact us by phone." },
      502,
    );
  }
}
