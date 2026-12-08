import { z } from "zod";
import { siteConfig } from "./site-config";

export const enquiryTypes = ["PCB Design", "PCB Fabrication", "PCB Assembly", "3D Printing", "Electronic Components", "ESD Products", "Industrial Consumables", "Other"] as const;
export type EnquiryType = (typeof enquiryTypes)[number];

/** Indian mobile: optional +91 / 91 / 0 prefix, then 10 digits starting 6–9. Spaces and dashes allowed. */
const INDIAN_MOBILE = /^(?:\+?91|0)?[6-9]\d{9}$/;

export function normalizePhone(value: string) {
  return value.replace(/[\s\-()]/g, "");
}

export function formatPhoneE164(value: string) {
  const digits = normalizePhone(value).replace(/^\+?91|^0/, "");
  return `+91${digits.slice(-10)}`;
}

/** Text fields, shared by the client form and the /api/contact route. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(120),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone number")
    .refine((v) => INDIAN_MOBILE.test(normalizePhone(v)), "Enter a valid Indian mobile number, e.g. +91 98945 79904"),
  email: z.string().trim().min(1, "Please enter your email").email("Enter a valid email address").max(200),
  enquiry: z.enum(enquiryTypes, { message: "Please choose an enquiry type" }),
  quantity: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().max(5000, "Please keep your message under 5000 characters").optional().or(z.literal("")),
  /** Honeypot: real users never see or fill this. */
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactFields = z.infer<typeof contactSchema>;

export const ALLOWED_EXTENSIONS = ["pdf", "zip", "xlsx", "csv"] as const;
export const MAX_UPLOAD_BYTES = siteConfig.uploadMaxMB * 1024 * 1024;

/** Returns an error message, or null when the attachment is acceptable. */
export function validateAttachment(file: { name: string; size: number } | null | undefined): string | null {
  if (!file || file.size === 0) return null;
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (!(ALLOWED_EXTENSIONS as readonly string[]).includes(ext)) {
    return "Attach a PDF, ZIP, XLSX or CSV file";
  }
  if (file.size > MAX_UPLOAD_BYTES) return `File must be ${siteConfig.uploadMaxMB} MB or smaller`;
  return null;
}
