import nodemailer, { type Transporter } from "nodemailer";
import tls from "node:tls";

/**
 * Trust the operating system's certificate store as well as Node's built-in one.
 * Antivirus tools that inspect encrypted traffic (e.g. Kaspersky) install their own
 * root certificate into Windows; without this, Node rejects the connection with
 * "self-signed certificate in certificate chain". Verification stays fully on.
 * tls.getCACertificates needs Node 22.15+; on older versions Node's defaults are used.
 */
function trustedCAs(): string[] | undefined {
  const get = (tls as { getCACertificates?: (type: string) => string[] }).getCACertificates;
  if (typeof get !== "function") return undefined;
  try {
    return [...new Set([...get("default"), ...get("system")])];
  } catch {
    return undefined;
  }
}

/**
 * SMTP configuration, read once from environment variables (.env.local).
 * Same approach as Rashidi-Web's backend/src/lib/mailer.js.
 */
const bool = (value: string | undefined, fallback = false) =>
  value === undefined || value === ""
    ? fallback
    : ["1", "true", "yes", "on"].includes(value.toLowerCase());

export const mailConfig = {
  host: process.env.SMTP_HOST,
  port: Number.parseInt(process.env.SMTP_PORT || "587", 10),
  secure: bool(process.env.SMTP_SECURE), // true for port 465, false for 587 (STARTTLS)
  user: process.env.SMTP_USER,
  password: process.env.SMTP_PASSWORD,
  from: process.env.MAIL_FROM || "Spintex Website <no-reply@spin-tex.com>",
  to: process.env.MAIL_TO, // inbox that receives contact-form messages
};

let transporter: Transporter | null = null;

export function isMailConfigured() {
  return Boolean(mailConfig.host && mailConfig.to);
}

function getTransporter() {
  transporter ??= nodemailer.createTransport({
    host: mailConfig.host,
    port: mailConfig.port,
    secure: mailConfig.secure,
    auth: mailConfig.user ? { user: mailConfig.user, pass: mailConfig.password } : undefined,
    tls: { ca: trustedCAs() },
  });
  return transporter;
}

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export type Enquiry = {
  name: string;
  email: string;
  phone: string;
  message: string;
  locale: "en" | "ar";
  attachment?: { filename: string; content: Buffer; contentType: string };
};

/** Emails a contact-form enquiry to the company inbox. Throws if delivery fails. */
export async function sendEnquiry(enquiry: Enquiry) {
  const rows: [string, string][] = [
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Phone", enquiry.phone],
    ["Language", enquiry.locale === "ar" ? "Arabic" : "English"],
    ["Attachment", enquiry.attachment?.filename ?? "—"],
  ];

  const html = `
    <div style="font-family:Inter,Segoe UI,Arial,sans-serif;color:#000000">
      <h2 style="margin:0 0 16px;color:#A87A44">New enquiry — Spintex website</h2>
      <table style="border-collapse:collapse;width:100%;max-width:620px">
        ${rows
          .map(
            ([label, value]) => `
          <tr>
            <td style="padding:8px 12px;background:#F5EEE6;font-weight:600;width:140px">${label}</td>
            <td style="padding:8px 12px;border-bottom:1px solid #E5E7EB">${escapeHtml(value)}</td>
          </tr>`,
          )
          .join("")}
      </table>
      <h3 style="margin:24px 0 8px">Message</h3>
      <p style="white-space:pre-wrap;line-height:1.6;background:#FAFAFA;padding:16px;border-left:3px solid #A87A44">${escapeHtml(
        enquiry.message,
      )}</p>
    </div>`;

  return getTransporter().sendMail({
    from: mailConfig.from,
    to: mailConfig.to,
    replyTo: { name: enquiry.name, address: enquiry.email },
    subject: `[Website enquiry] ${enquiry.name}`,
    html,
    text: rows.map(([label, value]) => `${label}: ${value}`).join("\n") + `\n\n${enquiry.message}`,
    attachments: enquiry.attachment ? [enquiry.attachment] : [],
  });
}
