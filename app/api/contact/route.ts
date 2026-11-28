import { NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { contactSchema, formatPhoneE164, MAX_UPLOAD_BYTES, validateAttachment } from "@/lib/contact-schema";
import { rateLimit } from "@/lib/rate-limit";
import { siteConfig } from "@/lib/site-config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TEXT_FIELDS = ["name", "company", "phone", "email", "enquiry", "quantity", "message", "website"] as const;

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function json(body: unknown, status = 200, headers?: HeadersInit) {
  return NextResponse.json(body, { status, headers });
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  const limit = rateLimit(`contact:${ip}`);
  if (!limit.ok) {
    return json({ error: "Too many requests. Please try again in a few minutes." }, 429, {
      "Retry-After": String(limit.retryAfter),
    });
  }

  const length = Number(req.headers.get("content-length") ?? 0);
  if (length > MAX_UPLOAD_BYTES + 512 * 1024) {
    return json({ error: `Attachments must be ${siteConfig.uploadMaxMB} MB or smaller.` }, 413);
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return json({ error: "Invalid form submission." }, 400);
  }

  const raw: Record<string, string> = {};
  for (const key of TEXT_FIELDS) {
    const v = form.get(key);
    raw[key] = typeof v === "string" ? v : "";
  }

  // Honeypot filled: pretend success so bots learn nothing.
  if (raw.website) return json({ ok: true });

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return json(
      { error: "Please check the highlighted fields.", fieldErrors: z.flattenError(parsed.error).fieldErrors },
      400,
    );
  }

  const fileEntry = form.get("attachment");
  const file = fileEntry instanceof File && fileEntry.size > 0 ? fileEntry : null;
  const fileError = validateAttachment(file);
  if (fileError) return json({ error: fileError, fieldErrors: { attachment: [fileError] } }, 400);

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "EMS Solutions India <onboarding@resend.dev>";
  if (!apiKey || !to) {
    console.error("[contact] RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
    return json({ error: "Our enquiry form is temporarily unavailable. Please call or WhatsApp us." }, 503);
  }

  const d = parsed.data;
  const phone = formatPhoneE164(d.phone);
  const rows: [string, string][] = [
    ["Name", d.name],
    ["Company", d.company || "–"],
    ["Phone", phone],
    ["Email", d.email],
    ["Enquiry type", d.enquiry],
    ["Quantity / volume", d.quantity || "–"],
    ["Attachment", file ? `${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)` : "None"],
  ];
  const message = d.message || "–";

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;color:#0e1624;max-width:640px">
      <h2 style="margin:0 0 16px;font-size:18px">New ${escapeHtml(d.enquiry)} enquiry</h2>
      <table cellpadding="8" style="border-collapse:collapse;width:100%;font-size:14px">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="border-bottom:1px solid #e5e7eb;color:#6b7280;width:160px">${k}</td><td style="border-bottom:1px solid #e5e7eb">${escapeHtml(v)}</td></tr>`,
          )
          .join("")}
      </table>
      <h3 style="margin:24px 0 8px;font-size:14px;color:#6b7280">Message</h3>
      <p style="white-space:pre-wrap;font-size:14px;line-height:1.6;margin:0">${escapeHtml(message)}</p>
    </div>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${message}`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: to.split(",").map((s) => s.trim()),
      replyTo: d.email,
      subject: `Website enquiry: ${d.enquiry} from ${d.name}${d.company ? ` (${d.company})` : ""}`,
      html,
      text,
      attachments: file ? [{ filename: file.name, content: Buffer.from(await file.arrayBuffer()) }] : undefined,
    });
    if (error) {
      console.error("[contact] Resend error", error);
      return json({ error: "We couldn't send your enquiry just now. Please try again, or call or WhatsApp us." }, 502);
    }
  } catch (e) {
    console.error("[contact] send failed", e);
    return json({ error: "We couldn't send your enquiry just now. Please try again, or call or WhatsApp us." }, 502);
  }

  return json({ ok: true });
}
