import { NextResponse } from "next/server";

import {
  parseAndValidateSubmission,
  sendFormNotificationEmail,
} from "@/lib/form-submission";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ipKey: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const timestamps = (ipRequests.get(ipKey) ?? []).filter(
    (ts) => ts > windowStart,
  );

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ipKey, timestamps);
    return true;
  }

  timestamps.push(now);
  ipRequests.set(ipKey, timestamps);

  // Keep map bounded in long-lived server processes.
  if (ipRequests.size > 500) {
    for (const [key, times] of ipRequests.entries()) {
      const fresh = times.filter((ts) => ts > windowStart);
      if (fresh.length === 0) {
        ipRequests.delete(key);
      } else {
        ipRequests.set(key, fresh);
      }
    }
  }

  return false;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON submission." },
      { status: 400 },
    );
  }

  const parsed = parseAndValidateSubmission(rawBody);
  if (!parsed.ok) {
    return NextResponse.json(
      { ok: false, error: parsed.error },
      { status: 400 },
    );
  }

  if (parsed.isSpamBot) {
    return NextResponse.json(
      { ok: false, error: "Submission could not be processed." },
      { status: 400 },
    );
  }

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many submissions in a short period. Please wait a few minutes and try again.",
      },
      { status: 429 },
    );
  }

  const result = await sendFormNotificationEmail(parsed.data);
  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        code: result.configured ? "DELIVERY_FAILED" : "EMAIL_NOT_CONFIGURED",
        error: result.error,
      },
      { status: result.configured ? 502 : 503 },
    );
  }

  const confirmationMessage =
    parsed.data.kind === "prayer-request"
      ? "Thank you. Your prayer request has been sent to our team."
      : parsed.data.kind === "newsletter"
        ? "Thank you. Your email has been sent to join our subscribers list."
        : "Thank you. Your Get Involved inquiry has been sent to our team.";

  return NextResponse.json(
    { ok: true, message: confirmationMessage },
    { status: 200 },
  );
}
