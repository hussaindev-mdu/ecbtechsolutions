"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import { useForm, type FieldPath } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icons";
import { PREFILL_EVENT } from "@/components/ui/QuoteLink";
import {
  ALLOWED_EXTENSIONS,
  contactSchema,
  enquiryTypes,
  validateAttachment,
  type EnquiryType,
} from "@/lib/contact-schema";
import { asset } from "@/lib/base-path";
import { DURATION, EASE } from "@/lib/motion";
import { siteConfig, whatsappHref } from "@/lib/site-config";

const clientSchema = contactSchema.extend({
  attachment: z
    .custom<FileList | null | undefined>()
    .optional()
    .superRefine((files, ctx) => {
      const err = validateAttachment(files?.[0]);
      if (err) ctx.addIssue({ code: "custom", message: err });
    }),
});

type FormInput = z.input<typeof clientSchema>;
type FormOutput = z.output<typeof clientSchema>;

type Status =
  | { kind: "idle" }
  | { kind: "submitting"; progress: number | null }
  | { kind: "success" }
  | { kind: "error"; message: string };

/**
 * Where the form posts. Default: this site's /api/contact route (Vercel / Node hosting).
 * Static hosting (GitHub Pages) has no server, so set NEXT_PUBLIC_CONTACT_ENDPOINT to a form
 * service URL instead, e.g. https://formspree.io/f/xxxxxxx
 */
const CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || asset("/api/contact");

const fieldBase =
  "block w-full rounded-[3px] border bg-bg/60 px-4 text-[0.9375rem] text-ink placeholder:text-muted transition-colors duration-300 focus:border-accent focus:outline-none focus-visible:outline-none";

function fieldClass(invalid: boolean) {
  return `${fieldBase} ${invalid ? "border-danger" : "border-hairline-strong hover:border-white/30"}`;
}

function isEnquiry(v: string | null): v is EnquiryType {
  return !!v && (enquiryTypes as readonly string[]).includes(v);
}

function send(data: FormData, onProgress: (p: number) => void) {
  return new Promise<{ status: number; body: { ok?: boolean; error?: string; fieldErrors?: Record<string, string[]> } }>(
    (resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open("POST", CONTACT_ENDPOINT);
      xhr.setRequestHeader("Accept", "application/json");
      xhr.responseType = "json";
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) onProgress(e.loaded / e.total);
      };
      xhr.onload = () => resolve({ status: xhr.status, body: xhr.response ?? {} });
      xhr.onerror = () => reject(new Error("network"));
      xhr.ontimeout = () => reject(new Error("timeout"));
      xhr.timeout = 120_000;
      xhr.send(data);
    },
  );
}

function Field({
  id,
  errorId,
  label,
  required,
  error,
  hint,
  children,
}: {
  id: string;
  errorId: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-3 text-sm text-ink">
        <span>
          {label}
          {required && (
            <span className="text-accent" aria-hidden>
              {" "}
              *
            </span>
          )}
        </span>
        {hint && <span className="text-xs text-muted">{hint}</span>}
      </label>
      {children}
      {error && (
        <p id={errorId} className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm({ defaultEnquiry }: { defaultEnquiry?: EnquiryType } = {}) {
  const uid = useId();
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const statusRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    reset,
    watch,
    formState: { errors },
  } = useForm<FormInput, unknown, FormOutput>({
    resolver: zodResolver(clientSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      company: "",
      phone: "",
      email: "",
      enquiry: defaultEnquiry ?? ("" as unknown as EnquiryType),
      quantity: "",
      message: "",
      website: "",
    },
  });

  // Pre-select the enquiry type from ?enquiry= or from a QuoteLink on the same page.
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("enquiry");
    if (isEnquiry(fromUrl)) setValue("enquiry", fromUrl);
    const onPrefill = (e: Event) => {
      const v = (e as CustomEvent<string>).detail;
      if (isEnquiry(v)) setValue("enquiry", v, { shouldValidate: true });
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, [setValue]);

  const files = watch("attachment");
  const file = files?.[0];

  const onSubmit = async (values: FormOutput) => {
    setStatus({ kind: "submitting", progress: values.attachment?.[0] ? 0 : null });
    const data = new FormData();
    for (const [key, value] of Object.entries(values)) {
      if (key === "attachment") continue;
      data.append(key, typeof value === "string" ? value : "");
    }
    const attachment = values.attachment?.[0];
    if (attachment) data.append("attachment", attachment);

    try {
      const res = await send(data, (p) => setStatus({ kind: "submitting", progress: attachment ? p : null }));
      if (res.status >= 200 && res.status < 300 && res.body.ok) {
        setStatus({ kind: "success" });
        reset();
        requestAnimationFrame(() => statusRef.current?.focus());
        return;
      }
      if (res.body.fieldErrors) {
        for (const [field, messages] of Object.entries(res.body.fieldErrors)) {
          if (messages?.[0]) setError(field as FieldPath<FormInput>, { message: messages[0] });
        }
      }
      const message =
        res.status === 413
          ? "That file is too large to upload here. Please send it on WhatsApp or by email instead. Your details are still in the form."
          : res.status === 429
            ? "Too many messages in a short time. Please wait a few minutes and try again."
            : (res.body.error ?? "Something went wrong sending your enquiry. Your details are still here, please try again.");
      setStatus({ kind: "error", message });
    } catch {
      setStatus({
        kind: "error",
        message: "We couldn't reach the server. Check your connection and try again. Your details are still in the form.",
      });
    }
  };

  const submitting = status.kind === "submitting";
  const err = (name: keyof FormInput) => errors[name]?.message as string | undefined;
  const ids = (name: string) => ({ id: `${uid}-${name}`, errorId: `${uid}-${name}-error` });

  const f = (name: keyof FormInput) => ({ ...ids(name), error: err(name) });

  const a11y = (name: keyof FormInput) => ({
    id: ids(name).id,
    "aria-invalid": err(name) ? true : undefined,
    "aria-describedby": err(name) ? ids(name).errorId : undefined,
  });

  return (
    <div className="relative">
      <div aria-live="polite" aria-atomic="true">
        <AnimatePresence initial={false}>
          {status.kind === "success" && (
            <motion.div
              ref={statusRef}
              tabIndex={-1}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DURATION.fast, ease: EASE }}
              className="mb-8 flex items-start gap-4 rounded-[3px] border border-success/50 bg-success/10 p-5 focus:outline-none"
            >
              <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-success text-white">
                <Icon name="check" size={16} />
              </span>
              <div>
                <p className="font-medium text-ink">Thank you, your enquiry has been sent.</p>
                <p className="mt-1 text-sm">
                  We usually reply within one working day. For anything urgent, call{" "}
                  <a href={`tel:${siteConfig.phone.tel}`} className="text-ink underline underline-offset-2">
                    {siteConfig.phone.display}
                  </a>
                  .
                </p>
              </div>
            </motion.div>
          )}
          {status.kind === "error" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DURATION.fast, ease: EASE }}
              className="mb-8 rounded-[3px] border border-danger/50 bg-danger/10 p-5 text-sm text-ink"
              role="alert"
            >
              {status.message}{" "}
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                Message us on WhatsApp
              </a>
            </motion.div>
          )}
        </AnimatePresence>
        {submitting && (
          <p className="sr-only">
            {status.progress !== null ? `Uploading, ${Math.round(status.progress * 100)} percent` : "Sending your enquiry"}
          </p>
        )}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-6 sm:grid-cols-2" aria-busy={submitting}>
        {/* Honeypot: hidden from people and assistive tech, bots tend to fill it. */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={`${uid}-website`}>Website</label>
          <input id={`${uid}-website`} type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
        </div>

        <Field {...f("name")} label="Full name" required>
          <input type="text" autoComplete="name" className={`${fieldClass(!!err("name"))} h-12`} {...a11y("name")} {...register("name")} />
        </Field>
        <Field {...f("company")} label="Company name">
          <input type="text" autoComplete="organization" className={`${fieldClass(!!err("company"))} h-12`} {...a11y("company")} {...register("company")} />
        </Field>
        <Field {...f("phone")} label="Phone" required>
          <input
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98945 79904"
            className={`${fieldClass(!!err("phone"))} h-12`}
            {...a11y("phone")}
            {...register("phone")}
          />
        </Field>
        <Field {...f("email")} label="Email" required>
          <input type="email" autoComplete="email" className={`${fieldClass(!!err("email"))} h-12`} {...a11y("email")} {...register("email")} />
        </Field>
        <Field {...f("enquiry")} label="Enquiry type" required>
          <div className="relative">
            <select className={`${fieldClass(!!err("enquiry"))} h-12 appearance-none pr-10`} {...a11y("enquiry")} {...register("enquiry")}>
              <option value="" disabled>
                Choose one
              </option>
              {enquiryTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <Icon name="chevronRight" size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-muted" />
          </div>
        </Field>
        <Field {...f("quantity")} label="Quantity or volume">
          <input
            type="text"
            placeholder="e.g. 500 boards / month"
            className={`${fieldClass(!!err("quantity"))} h-12`}
            {...a11y("quantity")}
            {...register("quantity")}
          />
        </Field>
        <div className="sm:col-span-2">
          <Field {...f("message")} label="Message">
            <textarea
              rows={5}
              placeholder="Tell us about your board, parts list or ESD requirements."
              className={`${fieldClass(!!err("message"))} resize-y py-3 leading-relaxed`}
              {...a11y("message")}
              {...register("message")}
            />
          </Field>
        </div>

        <div className="sm:col-span-2">
          <Field {...f("attachment")}
            label="Gerber, BOM or drawings"
            hint={`${ALLOWED_EXTENSIONS.map((e) => e.toUpperCase()).join(", ")} · max ${siteConfig.uploadMaxMB} MB`}
          >
            <label
              htmlFor={ids("attachment").id}
              className={`flex cursor-pointer items-center gap-4 rounded-[3px] border border-dashed px-4 py-4 transition-colors duration-300 hover:border-accent focus-within:border-accent ${
                err("attachment") ? "border-danger" : "border-hairline-strong"
              }`}
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[3px] bg-surface text-accent">
                <Icon name={file ? "file" : "upload"} size={20} />
              </span>
              <span className="min-w-0 flex-1 text-sm">
                {file ? (
                  <>
                    <span className="block truncate text-ink">{file.name}</span>
                    <span className="text-muted">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                  </>
                ) : (
                  <>
                    <span className="text-ink">Choose a file</span> <span className="text-muted">(optional)</span>
                  </>
                )}
              </span>
              <input
                type="file"
                accept={ALLOWED_EXTENSIONS.map((e) => `.${e}`).join(",")}
                className="sr-only"
                {...a11y("attachment")}
                {...register("attachment")}
              />
            </label>
          </Field>
          {file && !submitting && (
            <button
              type="button"
              onClick={() => setValue("attachment", undefined, { shouldValidate: true })}
              className="mt-2 text-xs text-muted underline underline-offset-2 hover:text-ink"
            >
              Remove file
            </button>
          )}
        </div>

        <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            Fields marked <span className="text-accent">*</span> are required.
          </p>
          <Button type="submit" disabled={submitting} icon={submitting ? undefined : "arrowRight"} className="sm:min-w-52">
            {submitting
              ? status.progress !== null && status.progress < 1
                ? `Uploading ${Math.round(status.progress * 100)}%`
                : "Sending…"
              : "Send enquiry"}
          </Button>
        </div>

        {submitting && status.progress !== null && (
          <div className="h-px w-full overflow-hidden bg-hairline sm:col-span-2" aria-hidden>
            <div
              className="h-full bg-accent transition-[width] duration-200 ease-linear"
              style={{ width: `${Math.round(status.progress * 100)}%` }}
            />
          </div>
        )}
      </form>
    </div>
  );
}
