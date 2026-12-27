import { buildContactEmail } from "@/lib/email/contact-email-template";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextRequest, NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 8_192;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const EXPECTED_TURNSTILE_ACTION = "contact";
const DEFAULT_FROM_EMAIL = "Yan Kaiky Portfolio <contato@yankaiky.com.br>";
const DEFAULT_TO_EMAIL = "yankaiky@icloud.com";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
  turnstileToken?: unknown;
}

interface TurnstileVerifyResponse {
  success: boolean;
  action?: string;
  hostname?: string;
  "error-codes"?: string[];
}

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: NextRequest): string {
  const cfIp = req.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwarded) return forwarded;

  return "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

async function getEnvVar(key: string): Promise<string | undefined> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    const envRecord = ctx.env as unknown as Record<string, unknown>;
    const cfVal = envRecord[key];
    if (typeof cfVal === "string" && cfVal.length > 0) {
      return cfVal;
    }
  } catch {
    // Outside Cloudflare runtime (e.g., local `next dev`), fallback to process.env.
  }
  return process.env[key];
}

async function verifyTurnstile(
  token: string,
  clientIp: string,
): Promise<boolean> {
  const secret = await getEnvVar("TURNSTILE_SECRET");
  const rawHostnames = (await getEnvVar("TURNSTILE_HOSTNAMES")) ?? "";
  const expectedHostnames = new Set(
    rawHostnames
      .split(",")
      .map((h) =>
        h
          .trim()
          .replace(/^https?:\/\//i, "")
          .replace(/\/.*$/, "")
          .toLowerCase(),
      )
      .filter(Boolean),
  );

  // In production, Turnstile verification must fail closed if misconfigured.
  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      console.error("[contact] Turnstile failed: TURNSTILE_SECRET is missing");
      return false;
    }
    return true;
  }

  if (expectedHostnames.size === 0) {
    console.error("[contact] Turnstile failed: TURNSTILE_HOSTNAMES is empty");
    return false;
  }

  if (token.length === 0 || token.length > 2048) {
    console.error("[contact] Turnstile failed: invalid token length");
    return false;
  }

  try {
    const body = new URLSearchParams({
      secret,
      response: token,
    });
    if (clientIp !== "unknown") {
      body.set("remoteip", clientIp);
    }

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        signal: AbortSignal.timeout(10_000),
        body,
      },
    );

    if (!res.ok) {
      console.error(`[contact] Turnstile siteverify HTTP ${res.status}`);
      return false;
    }

    const result = (await res.json()) as TurnstileVerifyResponse;
    const hostname = result.hostname?.toLowerCase() ?? "";

    if (!result.success) {
      console.error(
        "[contact] Turnstile rejected:",
        result["error-codes"] ?? [],
      );
      return false;
    }

    if (result.action !== EXPECTED_TURNSTILE_ACTION) {
      console.error(
        `[contact] Turnstile action mismatch: got "${result.action ?? ""}"`,
      );
      return false;
    }

    if (!expectedHostnames.has(hostname)) {
      console.error(`[contact] Turnstile hostname mismatch: got "${hostname}"`);
      return false;
    }

    return true;
  } catch (err) {
    console.error("[contact] Turnstile fetch error:", err);
    return false;
  }
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const contentType = req.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { error: "unsupported_media_type" },
      { status: 415 },
    );
  }

  const contentLength = Number(req.headers.get("content-length") ?? 0);
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "payload_too_large" }, { status: 413 });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  let rawText: string;
  try {
    rawText = await req.text();
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }

  if (rawText.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "payload_too_large" }, { status: 413 });
  }

  let payload: ContactPayload;
  try {
    payload = JSON.parse(rawText) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  // Honeypot field: bots filling hidden input receive a silent 200 without sending email.
  if (
    typeof payload.website === "string" &&
    payload.website.trim().length > 0
  ) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const name =
    typeof payload.name === "string"
      ? payload.name.replace(/[\r\n]+/g, " ").trim()
      : "";
  const email =
    typeof payload.email === "string"
      ? payload.email.replace(/[\r\n]+/g, "").trim()
      : "";
  const message =
    typeof payload.message === "string" ? payload.message.trim() : "";
  const turnstileToken =
    typeof payload.turnstileToken === "string"
      ? payload.turnstileToken.trim()
      : "";

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json({ error: "invalid_name" }, { status: 400 });
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }
  if (message.length < 10 || message.length > 2000) {
    return NextResponse.json({ error: "invalid_message" }, { status: 400 });
  }

  const turnstileValid = await verifyTurnstile(turnstileToken, clientIp);
  if (!turnstileValid) {
    return NextResponse.json({ error: "turnstile_failed" }, { status: 403 });
  }

  const resendApiKey = await getEnvVar("RESEND_API_KEY");
  const fromEmail =
    (await getEnvVar("RESEND_FROM_EMAIL")) || DEFAULT_FROM_EMAIL;
  const toEmail = (await getEnvVar("RESEND_TO_EMAIL")) || DEFAULT_TO_EMAIL;

  if (!resendApiKey) {
    console.error("[contact] Resend failed: RESEND_API_KEY is missing");
    return NextResponse.json({ error: "service_unavailable" }, { status: 503 });
  }

  const { subject, html, text } = buildContactEmail({
    name,
    email,
    message,
  });

  try {
    const emailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        html,
        text,
      }),
    });

    if (!emailRes.ok) {
      const reason = await emailRes.text().catch(() => "");
      console.error(`[contact] Resend rejected (${emailRes.status}):`, reason);
      return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("[contact] Resend fetch error:", err);
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }
}
