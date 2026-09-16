import { NextResponse } from "next/server";
import { practice } from "@/lib/site-data";

export const runtime = "nodejs";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  service?: unknown;
  preferredDate?: unknown;
  message?: unknown;
  companyWebsite?: unknown; // honeypot — must stay empty
  loadedAt?: unknown; // ms timestamp from when the form was rendered
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_SECONDS_TO_SUBMIT = 2;

// Very small fixed-window rate limiter, keyed by IP. Resets on cold start,
// which is an acceptable trade-off for a low-traffic contact form and avoids
// pulling in an external store for this project.
const submissionsByIp = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

function isRateLimited(ip: string) {
  const now = Date.now();
  const timestamps = (submissionsByIp.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  timestamps.push(now);
  submissionsByIp.set(ip, timestamps);
  return timestamps.length > RATE_LIMIT_MAX;
}

function str(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later or call us." },
      { status: 429 }
    );
  }

  // Spam signal 1: honeypot field filled in (bots fill every field; real
  // visitors never see it).
  if (str(body.companyWebsite).length > 0) {
    // Respond as if it succeeded so the bot doesn't learn the field is a trap.
    return NextResponse.json({ ok: true });
  }

  // Spam signal 2: submitted implausibly fast after the page rendered.
  const loadedAt = Number(body.loadedAt);
  if (Number.isFinite(loadedAt)) {
    const elapsedSeconds = (Date.now() - loadedAt) / 1000;
    if (elapsedSeconds < MIN_SECONDS_TO_SUBMIT) {
      return NextResponse.json(
        { error: "Please try submitting the form again." },
        { status: 400 }
      );
    }
  }

  const name = str(body.name);
  const email = str(body.email);
  const phone = str(body.phone);
  const service = str(body.service);
  const preferredDate = str(body.preferredDate);
  const message = str(body.message);

  const fieldErrors: string[] = [];
  if (name.length < 2 || name.length > 100) fieldErrors.push("a valid name");
  if (!EMAIL_RE.test(email)) fieldErrors.push("a valid email address");
  if (phone.replace(/\D/g, "").length < 7) fieldErrors.push("a valid phone number");
  if (message.length > 2000) fieldErrors.push("a shorter message (2000 characters max)");

  if (fieldErrors.length > 0) {
    return NextResponse.json(
      { error: `Please provide ${fieldErrors.join(" and ")}.` },
      { status: 400 }
    );
  }

  // In production, wire up an email provider such as Resend (see
  // .env.example) to actually deliver this to the front desk inbox. Without
  // an API key configured, we log the structured submission server-side so
  // nothing is silently lost during development or a demo deployment.
  const submission = {
    name,
    email,
    phone,
    service: service || "Not specified",
    preferredDate: preferredDate || "No preference given",
    message: message || "(no message)",
    receivedAt: new Date().toISOString(),
  };

  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL ?? `no-reply@${new URL(practice.domain).hostname}`,
          to: process.env.CONTACT_TO_EMAIL ?? practice.email,
          reply_to: submission.email,
          subject: `New appointment request from ${submission.name}`,
          text: [
            `Name: ${submission.name}`,
            `Email: ${submission.email}`,
            `Phone: ${submission.phone}`,
            `Reason for visit: ${submission.service}`,
            `Preferred date: ${submission.preferredDate}`,
            `Message: ${submission.message}`,
          ].join("\n"),
        }),
      });
    } catch (error) {
      console.error("Failed to send contact form email via Resend:", error);
      // Don't fail the request over an email delivery hiccup — the
      // submission is still logged below.
    }
  }

  console.log("[contact-form] New submission:", submission);

  return NextResponse.json({ ok: true });
}
