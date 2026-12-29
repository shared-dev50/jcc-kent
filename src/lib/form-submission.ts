import { VERIFIED_GET_INVOLVED } from "@/lib/site-content";

export type FormKind = "prayer-request" | "get-involved" | "newsletter";

export interface PrayerSubmissionPayload {
  kind: "prayer-request";
  name: string;
  email: string;
  message: string;
}

export interface GetInvolvedSubmissionPayload {
  kind: "get-involved";
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  interests: string[];
  message: string;
}

export interface NewsletterSubmissionPayload {
  kind: "newsletter";
  email: string;
}

export type ValidatedSubmission =
  | PrayerSubmissionPayload
  | GetInvolvedSubmissionPayload
  | NewsletterSubmissionPayload;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTROL_CHARS_REGEX = /[\u0000-\u001F\u007F]/g;
const MIN_HUMAN_SUBMIT_MS = 1200;

const ALLOWED_INTERESTS = new Set<string>(VERIFIED_GET_INVOLVED.involvementOptions);

export function sanitizeHeaderText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") {
    return "";
  }
  return value.replace(CONTROL_CHARS_REGEX, " ").replace(/\s+/g, " ").trim().slice(0, maxLength);
}

export function sanitizeMultilineText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") {
    return "";
  }
  return value
    .replace(/\r\n/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export interface SubmissionParseResult {
  ok: true;
  isSpamBot: boolean;
  data: ValidatedSubmission;
}

export interface SubmissionParseError {
  ok: false;
  error: string;
}

export function parseAndValidateSubmission(
  rawBody: unknown,
): SubmissionParseResult | SubmissionParseError {
  if (!rawBody || typeof rawBody !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }

  const body = rawBody as Record<string, unknown>;

  // Honeypot check: real visitors leave this hidden field empty.
  const honeypot = typeof body.website === "string" ? body.website.trim() : "";
  if (honeypot.length > 0) {
    return {
      ok: true,
      isSpamBot: true,
      data: {
        kind: "prayer-request",
        name: "bot",
        email: "bot@example.invalid",
        message: "",
      },
    };
  }

  // Basic elapsed-time bot guard when formStartedAt is provided.
  if (typeof body.formStartedAt === "number" && Number.isFinite(body.formStartedAt)) {
    const elapsed = Date.now() - body.formStartedAt;
    if (elapsed >= 0 && elapsed < MIN_HUMAN_SUBMIT_MS) {
      return {
        ok: false,
        error: "Please take a moment to complete the form before submitting.",
      };
    }
  }

  if (body.kind === "prayer-request") {
    const name = sanitizeHeaderText(body.name, 120);
    const email = sanitizeHeaderText(body.email, 254).toLowerCase();
    const message = sanitizeMultilineText(body.message, 3000);

    if (!name) {
      return { ok: false, error: "Please enter your name." };
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      return { ok: false, error: "Please enter a valid email address." };
    }

    return {
      ok: true,
      isSpamBot: false,
      data: {
        kind: "prayer-request",
        name,
        email,
        message,
      },
    };
  }

  if (body.kind === "get-involved") {
    const firstName = sanitizeHeaderText(body.firstName, 80);
    const lastName = sanitizeHeaderText(body.lastName, 80);
    const email = sanitizeHeaderText(body.email, 254).toLowerCase();
    const mobile = sanitizeHeaderText(body.mobile, 30);
    const message = sanitizeMultilineText(body.message, 3000);

    if (!firstName || !lastName) {
      return {
        ok: false,
        error: "Please enter both your first and last name.",
      };
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      return { ok: false, error: "Please enter a valid email address." };
    }
    if (mobile && !/^[0-9+().\-\s]{7,30}$/.test(mobile)) {
      return { ok: false, error: "Please enter a valid phone number." };
    }

    const rawInterests = Array.isArray(body.interests) ? body.interests : [];
    const interests = Array.from(
      new Set(
        rawInterests
          .map((item) => sanitizeHeaderText(item, 80))
          .filter((item) => ALLOWED_INTERESTS.has(item)),
      ),
    );

    return {
      ok: true,
      isSpamBot: false,
      data: {
        kind: "get-involved",
        firstName,
        lastName,
        email,
        mobile,
        interests,
        message,
      },
    };
  }

  if (body.kind === "newsletter") {
    const email = sanitizeHeaderText(body.email, 254).toLowerCase();

    if (!email || !EMAIL_REGEX.test(email)) {
      return { ok: false, error: "Please enter a valid email address." };
    }

    return {
      ok: true,
      isSpamBot: false,
      data: {
        kind: "newsletter",
        email,
      },
    };
  }

  return { ok: false, error: "Unsupported form type." };
}

export function buildNotificationEmail(submission: ValidatedSubmission): {
  subject: string;
  text: string;
  html: string;
  replyTo: string;
} {
  if (submission.kind === "prayer-request") {
    const formName = "Prayer Request Form";
    const subject = `[JCC Kent] ${formName} — ${submission.name}`;
    const messageText = submission.message || "(No additional message provided)";
    const text = [
      `Form: ${formName}`,
      `Name: ${submission.name}`,
      `Email: ${submission.email}`,
      `Prayer Request:`,
      messageText,
    ].join("\n");

    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #161513; line-height: 1.6;">
        <h2 style="margin: 0 0 16px;">${escapeHtml(formName)}</h2>
        <p><strong>Name:</strong> ${escapeHtml(submission.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(submission.email)}</p>
        <p><strong>Prayer Request:</strong></p>
        <p style="white-space: pre-wrap;">${escapeHtml(messageText)}</p>
      </div>
    `.trim();

    return { subject, text, html, replyTo: submission.email };
  }

  if (submission.kind === "newsletter") {
    const formName = "Newsletter Subscription";
    const subject = `[JCC Kent] ${formName} — ${submission.email}`;
    const text = [
      `Form: ${formName}`,
      `Subscriber Email: ${submission.email}`,
    ].join("\n");

    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #161513; line-height: 1.6;">
        <h2 style="margin: 0 0 16px;">${escapeHtml(formName)}</h2>
        <p><strong>Subscriber Email:</strong> ${escapeHtml(submission.email)}</p>
      </div>
    `.trim();

    return { subject, text, html, replyTo: submission.email };
  }

  const formName = "Get Involved Form";
  const fullName = `${submission.firstName} ${submission.lastName}`;
  const subject = `[JCC Kent] ${formName} — ${fullName}`;
  const interestsText =
    submission.interests.length > 0
      ? submission.interests.join(", ")
      : "(None selected)";
  const mobileText = submission.mobile || "(Not provided)";
  const messageText = submission.message || "(No message provided)";

  const text = [
    `Form: ${formName}`,
    `First Name: ${submission.firstName}`,
    `Last Name: ${submission.lastName}`,
    `Email: ${submission.email}`,
    `Mobile Number: ${mobileText}`,
    `Areas of Interest: ${interestsText}`,
    `Message:`,
    messageText,
  ].join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #161513; line-height: 1.6;">
      <h2 style="margin: 0 0 16px;">${escapeHtml(formName)}</h2>
      <p><strong>First Name:</strong> ${escapeHtml(submission.firstName)}</p>
      <p><strong>Last Name:</strong> ${escapeHtml(submission.lastName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(submission.email)}</p>
      <p><strong>Mobile Number:</strong> ${escapeHtml(mobileText)}</p>
      <p><strong>Areas of Interest:</strong> ${escapeHtml(interestsText)}</p>
      <p><strong>Message:</strong></p>
      <p style="white-space: pre-wrap;">${escapeHtml(messageText)}</p>
    </div>
  `.trim();

  return { subject, text, html, replyTo: submission.email };
}

export interface EmailSendResult {
  ok: boolean;
  configured: boolean;
  error?: string;
}

export async function sendFormNotificationEmail(
  submission: ValidatedSubmission,
): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim() || "";
  const fromEmail = process.env.FORM_FROM_EMAIL?.trim() || "";
  const toEmail = process.env.FORM_TO_EMAIL?.trim() || "admin@jcckent.org";

  if (!apiKey || !fromEmail) {
    return {
      ok: false,
      configured: false,
      error:
        "Form email delivery is not yet configured on the server. Please reach us directly at info@jcckent.org while activation is completed.",
    };
  }

  const { subject, text, html, replyTo } = buildNotificationEmail(submission);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: replyTo,
        subject,
        text,
        html,
      }),
    });

    if (!response.ok) {
      console.error(`Form email delivery failed with status ${response.status}`);
      return {
        ok: false,
        configured: true,
        error:
          "We could not deliver your submission right now. Please try again later or email info@jcckent.org.",
      };
    }

    return { ok: true, configured: true };
  } catch {
    console.error("Form email delivery network error");
    return {
      ok: false,
      configured: true,
      error:
        "We could not deliver your submission right now. Please try again later or email info@jcckent.org.",
    };
  }
}
