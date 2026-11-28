# EMS Solutions India — website

Marketing site for EMS Solutions India, Coimbatore: PCB assembly (EMS), electronic components wholesale and ESD products.

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · react-hook-form + zod · Resend.

```bash
nvm use            # Node 24 (any Node >= 20.9 works)
npm install
cp .env.example .env.local   # fill in the values, see below
npm run dev        # http://localhost:3000
npm run build && npm start   # production build
```

## Structure

```
app/
  page.tsx                 Home (/)
  process/page.tsx         SMT process (/process)
  contact/page.tsx         Contact & quote (/contact)
  api/contact/route.ts     Form handler → Resend email with attachment
  layout.tsx               Fonts, nav, footer, WhatsApp button, LocalBusiness JSON-LD
  sitemap.ts, robots.ts, icon.svg, **/opengraph-image.tsx
components/
  scroll-sequence/         <ScrollSequence/>, frame loader, useRangeFade
  home/                    Hero and home sections
  process/                 Line flythrough, captions, stepper, capabilities, CTA
  contact/                 Contact section, form, map
  ui/                      Nav, footer, buttons, icons, WhatsApp button, shared bits
lib/
  site-config.ts           Company name, phone, WhatsApp, email, address, map, socials
  process-steps.ts         Process captions and their scroll ranges
  frames.ts                Reads public/frames-manifest.json
  contact-schema.ts        Shared zod schema (client + server)
public/
  frames/{pcb,line}/{desktop,mobile}/frame-XXXX.webp
  frames-manifest.json     Frame counts, filename patterns, sizes (source of truth)
  finished.webp, line-exploded.webp, line-exploded-mobile.webp
assets/og/                 Base photos for the generated Open Graph images
```

## Before launch: placeholders

Search the code for `PLACEHOLDER`. You need to replace:

- `lib/site-config.ts`: founding year, public email, street address and postcode, map coordinates, social links.
- `components/home/NumbersBand.tsx`: the four stats.
- `components/home/Testimonials.tsx`: all testimonial text, names and roles (the current ones are invented).
- `components/home/Industries.tsx`: the industries list.
- `components/process/Capabilities.tsx`: all capability values.

To use a logo instead of the text wordmark, put the file in `public/` and set `logo: "/logo.svg"` in `site-config.ts`.

## Scroll sequences

`<ScrollSequence sequence="pcb" | "line" scrollLength={vh} finalImage? portrait? focusX?>` pins a full-viewport canvas for `scrollLength` vh of scrolling and maps scroll progress to a frame index. Frame counts and paths always come from `public/frames-manifest.json`. Never hard-code them.

- It loads frames only on the page that renders the sequence. The first frame is loaded first, then the rest nearest-first, in the direction of scroll.
- Frames are fetched as compressed blobs and decoded with `createImageBitmap`. Only a memory-budgeted window of frames around the current position is kept decoded (about 160 MB on desktop, 56 MB on mobile), so scrubbing stays smooth without exhausting memory on phones.
- Below 768px it uses the `mobile` frame set. In portrait viewports the frames are drawn into a band at the top (`portrait.aspect`, `portrait.focusX`) and the text sits below it.
- Overlays read progress with `useSequenceProgress()`. `useRangeFade(progress, start, end)` gives an overlay its fade in and out.
- `prefers-reduced-motion`: no frames are loaded. Home shows `finished.webp`; Process shows the first line frame and the stages as a list.

### Tuning the process captions

Edit `lib/process-steps.ts`. Each step has a `start` and `end` between 0 and 1, the fraction of the pinned scroll on `/process`.

1. Run `npm run dev` and open **`/process?debug`**. A readout in the top-left shows the live `progress` value and frame number.
2. Scroll until a machine comes into view and note the progress value. Set that step's `start` there, and its `end` where the next machine takes over.
3. Ranges should not overlap. Steps with a `step` number also appear in the bottom stepper, and clicking a step scrolls to 30% into its range.

The overall speed is the `scrollLength` prop (600vh on /process, 220vh on the home hero). A larger value scrubs more slowly.

## Environment variables

| Name | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | yes | Resend API key |
| `CONTACT_TO_EMAIL` | yes | Where enquiries are delivered ([OWNER EMAIL]). Comma-separate several addresses. |
| `CONTACT_FROM_EMAIL` | recommended | Sender, e.g. `EMS Solutions India <quotes@yourdomain.in>`. It must be on a domain verified in Resend. The fallback `onboarding@resend.dev` only delivers to the Resend account owner's address. |
| `NEXT_PUBLIC_SITE_URL` | yes in production | Canonical URL, e.g. `https://www.emssolutionsindia.com`. Used by the sitemap, Open Graph and JSON-LD. |

If `RESEND_API_KEY` or `CONTACT_TO_EMAIL` is missing, the form shows a friendly "temporarily unavailable, please call or WhatsApp" message and the server logs the cause.

## Contact form

- Validated on the client (react-hook-form + zod) and again in `/api/contact` with the same schema.
- Phone must be an Indian mobile number: optional `+91`, `91` or `0`, then 10 digits starting 6–9.
- Optional attachment: PDF, ZIP, XLSX or CSV, up to 10 MB. It is sent as an email attachment.
- Spam protection: a hidden honeypot field, plus in-memory rate limiting of 5 submissions per IP per 10 minutes. The limiter runs per server instance. For a strict global limit, swap `lib/rate-limit.ts` for Upstash Redis (`@upstash/ratelimit`).

> **Upload size on Vercel:** Vercel Functions accept request bodies up to **4.5 MB**, so on Vercel a file between 4.5 and 10 MB will be rejected with a 413. The form keeps everything the user typed and suggests WhatsApp or email instead. To accept the full 10 MB, upload files straight from the browser to Vercel Blob (client uploads) and email a link, or self-host where the body limit is higher.

## Deploying to Vercel

1. Push the repo to GitHub. `source-frames/` (the original full-size frames) is git-ignored and is not needed for deployment.
2. In Vercel, choose **New Project → Import** the repo. The framework preset is detected as Next.js, with no build settings to change.
3. Add the environment variables above under **Settings → Environment Variables** (Production and Preview).
4. Deploy. Then add your domain under **Settings → Domains**, and set `NEXT_PUBLIC_SITE_URL` to it and redeploy.
5. In Resend, verify the sending domain (DNS records) and set `CONTACT_FROM_EMAIL` to an address on it.

Frames are served with a 30-day cache header (`next.config.ts`). If you ever replace frame files, put them in a new folder (e.g. `/frames/pcb-v2/`) and update the manifest pattern, so visitors don't get stale cached frames.

## Assets notes

- The page background `#020914` is sampled from the border of PCB frame 1, so the sequences have no visible edges. It is also stored in the manifest as `background`.
- The watermark in the bottom-right of the source frames was removed by inpainting before export. The originals are in `source-frames/` (local only).
