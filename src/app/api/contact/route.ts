import { NextResponse } from "next/server";
import { isMailConfigured, sendEnquiry } from "@/lib/mailer";

export const runtime = "nodejs"; // nodemailer needs Node.js APIs

const MAX_FILE_MB = 5;
const ALLOWED_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
];

// Simple per-IP rate limit: 5 messages per 15 minutes (same limits as Rashidi-Web).
// In-memory, so it resets on restart and is per server instance.
const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const text = (form: FormData, key: string, max: number) =>
  String(form.get(key) ?? "").trim().slice(0, max);

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { success: false, error: "rate_limited" },
      { status: 429 },
    );
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ success: false, error: "invalid_request" }, { status: 400 });
  }

  // Honeypot: real visitors never see this field. Pretend success so bots learn nothing.
  if (text(form, "hp_confirm", 200)) {
    console.warn("[contact] Spam trap field was filled in: message dropped (ip %s)", ip);
    return NextResponse.json({ success: true });
  }

  const name = text(form, "name", 120);
  const email = text(form, "email", 200).toLowerCase();
  const phone = text(form, "phone", 40);
  const message = text(form, "message", 4000);
  const locale = form.get("locale") === "ar" ? "ar" : "en";

  if (!name || !phone || !message || !EMAIL_RE.test(email)) {
    return NextResponse.json({ success: false, error: "validation" }, { status: 400 });
  }

  let attachment;
  const file = form.get("file");
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      return NextResponse.json({ success: false, error: "file_too_large" }, { status: 400 });
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json({ success: false, error: "file_type" }, { status: 400 });
    }
    attachment = {
      filename: file.name.slice(0, 150),
      content: Buffer.from(await file.arrayBuffer()),
      contentType: file.type,
    };
  }

  if (!isMailConfigured()) {
    console.error("[contact] SMTP is not configured: set SMTP_HOST and MAIL_TO in .env.local");
    return NextResponse.json({ success: false, error: "not_configured" }, { status: 503 });
  }

  // Unlike Rashidi-Web there is no database here, so the email is the only copy of
  // the message: if sending fails, tell the visitor instead of pretending it worked.
  try {
    const info = await sendEnquiry({ name, email, phone, message, locale, attachment });
    console.info("[contact] Enquiry sent: %s", info.response);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[contact] Failed to send enquiry:", (error as Error).message);
    return NextResponse.json({ success: false, error: "send_failed" }, { status: 502 });
  }
}
