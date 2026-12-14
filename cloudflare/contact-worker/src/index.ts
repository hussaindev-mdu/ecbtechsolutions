/**
 * Contact form Worker: receives the website's enquiry form (multipart, with an optional file) and emails it
 * to hello@aiemsindia.com through the Resend API, with the customer's address as Reply-To.
 *
 * Validation reuses the website's own rules (lib/contact-schema.ts), so the form and the Worker always agree.
 * Responses match what components/contact/ContactForm.tsx expects: { ok } or { error, fieldErrors } as JSON.
 */
import { z } from "zod";
import {
  contactSchema,
  formatPhoneE164,
  MAX_UPLOAD_BYTES,
  validateAttachment,
} from "../../../lib/contact-schema";
import { siteConfig } from "../../../lib/site-config";

interface Env {
  UPLOADS: R2Bucket;
  /** Worker secret:  npx wrangler secret put RESEND_API_KEY */
  RESEND_API_KEY: string;
  PUBLIC_URL: string;
  CONTACT_TO_EMAIL: string;
  CONTACT_FROM_EMAIL: string;
  CONTACT_FROM_NAME: string;
  ALLOWED_ORIGINS: string;
}

/** Attach up to 3 MB (Base64 grows ~1.37x); larger files are stored in R2 and linked instead. */
const MAX_ATTACH_BYTES = 3 * 1024 * 1024;
const TEXT_FIELDS = ["name", "company", "phone", "email", "enquiry", "quantity", "message", "website"] as const;

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/** Base64-encode bytes without blowing the call stack on large files. */
function toBase64(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) {
    bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(bin);
}

/** "Name <email>" with characters that would break the header stripped from the name. */
function mailbox(email: string, name?: string) {
  return name ? `${name.replace(/[<>"\r\n]/g, "")} <${email}>` : email;
}

function corsHeaders(req: Request, env: Env): Record<string, string> {
  const origin = req.headers.get("Origin") ?? "";
  const allowed = env.ALLOWED_ORIGINS.split(",").map((s) => s.trim());
  return allowed.includes(origin)
    ? {
        "Access-Control-Allow-Origin": origin,
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers": "Accept, Content-Type",
        "Access-Control-Max-Age": "86400",
        Vary: "Origin",
      }
    : { Vary: "Origin" };
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const cors = corsHeaders(req, env);
    const json = (body: unknown, status = 200) =>
      new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...cors } });

    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    // Download link for large attachments: /files/<random id>/<file name>
    if (req.method === "GET") {
      const m = new URL(req.url).pathname.match(/^\/files\/([0-9a-f-]{36})\/(.+)$/);
      if (!m) return new Response("Not found", { status: 404 });
      const obj = await env.UPLOADS.get(`${m[1]}/${decodeURIComponent(m[2])}`);
      if (!obj) return new Response("Not found", { status: 404 });
      return new Response(obj.body, {
        headers: {
          "Content-Type": obj.httpMetadata?.contentType ?? "application/octet-stream",
          "Content-Disposition": `attachment; filename="${m[2].replace(/"/g, "")}"`,
          "Cache-Control": "private, no-store",
          "X-Robots-Tag": "noindex",
        },
      });
    }
    if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);
    if (!cors["Access-Control-Allow-Origin"]) return json({ error: "Forbidden." }, 403);

    const length = Number(req.headers.get("Content-Length") ?? 0);
    if (length > MAX_UPLOAD_BYTES + 256 * 1024) {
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

    const entry = form.get("attachment");
    const file = entry instanceof File && entry.size > 0 ? entry : null;
    const fileError = validateAttachment(file);
    if (fileError) return json({ error: fileError, fieldErrors: { attachment: [fileError] } }, 400);

    const d = parsed.data;

    // Small files are attached; large ones are stored in R2 and linked (random, unguessable address).
    let link: string | null = null;
    if (file && file.size > MAX_ATTACH_BYTES) {
      const key = `${crypto.randomUUID()}/${file.name.replace(/[^\w.\- ]+/g, "_")}`;
      try {
        await env.UPLOADS.put(key, file.stream(), { httpMetadata: { contentType: file.type || "application/octet-stream" } });
        link = `${env.PUBLIC_URL}/files/${key.split("/")[0]}/${encodeURIComponent(key.split("/")[1])}`;
      } catch (e) {
        console.error("[contact] upload failed", e);
        return json({ error: "We couldn't upload your file just now. Please try again, or send it on WhatsApp." }, 502);
      }
    }
    const rows: [string, string][] = [
      ["Name", d.name],
      ["Company", d.company || "–"],
      ["Phone", formatPhoneE164(d.phone)],
      ["Email", d.email],
      ["Enquiry type", d.enquiry],
      ["Quantity / volume", d.quantity || "–"],
      ["Attachment", file ? `${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)${link ? " – download link below" : ""}` : "None"],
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
        ${link ? `<p style="margin:20px 0 0;font-size:14px"><a href="${link}" style="color:#0b66cc">Download attached file (${escapeHtml(file!.name)})</a></p>` : ""}
        <h3 style="margin:24px 0 8px;font-size:14px;color:#6b7280">Message</h3>
        <p style="white-space:pre-wrap;font-size:14px;line-height:1.6;margin:0">${escapeHtml(message)}</p>
      </div>`;
    const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}${link ? `\nDownload: ${link}` : ""}\n\nMessage:\n${message}`;

    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: mailbox(env.CONTACT_FROM_EMAIL, env.CONTACT_FROM_NAME),
          to: env.CONTACT_TO_EMAIL.split(",").map((s) => s.trim()),
          reply_to: mailbox(d.email, d.name),
          subject: `Website enquiry: ${d.enquiry} from ${d.name}${d.company ? ` (${d.company})` : ""}`,
          html,
          text,
          attachments:
            file && !link ? [{ filename: file.name, content: toBase64(await file.arrayBuffer()) }] : undefined,
        }),
      });
      if (!res.ok) {
        console.error("[contact] resend failed", res.status, await res.text());
        return json({ error: "We couldn't send your enquiry just now. Please try again, or call or WhatsApp us." }, 502);
      }
    } catch (e) {
      console.error("[contact] send failed", e instanceof Error ? e.message : e);
      return json({ error: "We couldn't send your enquiry just now. Please try again, or call or WhatsApp us." }, 502);
    }

    return json({ ok: true });
  },
};
