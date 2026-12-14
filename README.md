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
  page.tsx                 Home (/): SMT line hero, pillars, why us, stats, testimonials, contact
  pcb-assembly/page.tsx    PCB assembly (/pcb-assembly): services, process, quality, industries, capabilities, FAQ
  components/page.tsx      Electronic components wholesale (/components)
  esd-products/page.tsx    ESD products (/esd-products)
  contact/page.tsx         Contact & quote (/contact)
  api/contact/route.ts     Form handler → Resend email with attachment
  layout.tsx               Fonts, nav, footer, WhatsApp button, LocalBusiness JSON-LD
  sitemap.ts, robots.ts, icon.svg, **/opengraph-image.tsx
components/
  home/                    Home hero (static), process overview tiles, other home sections
  process/                 Click-to-open process viewer (13 scenes), provider and trigger buttons
  pcb/                     PCB assembly page sections
  products/                Components and ESD category grids
  contact/                 Contact section, form, map
  ui/                      Nav, footer, buttons, icons, WhatsApp button, shared bits
lib/
  site-config.ts           Company name, phone, WhatsApp, email, address, map, socials
  process-scenes.ts        The 13 process scenes (id, title, caption)
  frames.ts                Reads public/frames-manifest.json
  contact-schema.ts        Shared zod schema (client + server)
public/
  process-v1/{desktop,mobile,thumb}/sNN-I.webp  Process frames (13 scenes x 6 frames)
  frames-manifest.json     Frame counts, filename patterns, sizes (source of truth)
  images/hero-line-{dark,light}.webp  Home hero images per theme
assets/og/                 Base photos for the generated Open Graph images
```

## Before launch: placeholders

Search the code for `PLACEHOLDER`. You need to replace:

- `lib/site-config.ts`: founding year, public email, street address and postcode, map coordinates, social links.
- `components/home/NumbersBand.tsx`: the four stats.
- `components/home/Testimonials.tsx`: all testimonial text, names and roles (the current ones are invented).
- `components/home/Industries.tsx`: the industries list.
- `components/pcb/Capabilities.tsx`: all capability values.

To use a logo instead of the text wordmark, put the file in `public/` and set `logo: "/logo.svg"` in `site-config.ts`.

## Process viewer

The home hero is static. The process is shown only when a visitor clicks **See our process** (hero, PCB assembly page, footer, or a tile in the "From design to dispatch" section), or opens `/#process`. Scrolling never opens it.

- `components/process/ProcessViewer.tsx`: full-screen dialog that plays 6 frames per scene with cross-fades and a slow zoom, then moves to the next scene and stops after the last. It has a 13-step stepper, play/pause, arrows, swipe, keyboard (Esc, arrows, Home/End, Space) and a focus trap. With `prefers-reduced-motion` it does not autoplay.
- `components/process/ProcessViewerProvider.tsx`: loads the viewer on demand (`next/dynamic`, no SSR) and handles the `#process` hash. `ProcessTrigger.tsx` has `ProcessLink` and `ProcessButton`, which call `useProcessViewer().open(scene?)`.
- No process frames are requested until the viewer opens. The tile thumbnails are small (560px).
- The viewer panels use the theme tokens, so it works in both dark and light themes.

### Changing scenes or frames

- Scene titles and captions: `lib/process-scenes.ts`.
- Frames: `public/process-v1/{desktop,mobile}/sNN-I.webp` (NN = scene 01..13, I = frame 1..6; desktop 1920x1080, mobile 960x540) and `thumb/sNN.webp`. Counts and the URL pattern come from `public/frames-manifest.json` through `lib/frames.ts`.
- When frames change, copy them to a new folder (`process-v2`), update the manifest and the cache rule in `next.config.ts`, so browsers do not show stale cached frames.
- The original video frames are kept locally in `source-frames/` (git-ignored, not deployed).

## Themes (dark / light)

The site has a dark theme (default) and a light theme, switched with the sun/moon button in the header. The choice is saved in the visitor's browser and applied before first paint (script in `app/layout.tsx`).

- **Colours** are CSS variables in `app/globals.css` (`:root` = dark, `[data-theme="light"]` = light). All components use the tokens (`bg-bg`, `text-ink`, `border-hairline`, `bg-surface`, `text-accent`…), so a colour change is made in one place. The palette comes from the logo: azure `#0190f8` and teal `#02b8ac`.
- **Dark islands:** wrap content in `data-theme="dark"` to keep it dark inside the light theme. The service photo cards and the process viewer's caption card use this.
- **Theme-specific images:** use `<ThemedImage src="…" srcLight="…" />`. Until the client supplies light/dark versions, leave `srcLight` out and the same image is used in both themes. The logo already has both versions (`siteConfig.logo.src` / `srcLight`).
- To default to the visitor's system theme instead of dark, change the init script in `app/layout.tsx`.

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
- Optional attachment: PDF, ZIP, XLS or XLSX, up to 15 MB. Up to 3 MB it is attached to the email; larger files are stored in Cloudflare R2 and the email contains a download link (see `cloudflare/contact-worker`).
- Spam protection: a hidden honeypot field, plus in-memory rate limiting of 5 submissions per IP per 10 minutes. The limiter runs per server instance. For a strict global limit, swap `lib/rate-limit.ts` for Upstash Redis (`@upstash/ratelimit`).

> **Upload size on Vercel:** Vercel Functions accept request bodies up to **4.5 MB**, so on Vercel a file between 4.5 and 10 MB will be rejected with a 413. The form keeps everything the user typed and suggests WhatsApp or email instead. To accept the full 10 MB, upload files straight from the browser to Vercel Blob (client uploads) and email a link, or self-host where the body limit is higher.

## Deploying to Vercel

1. Push the repo to GitHub. `source-frames/` (the original full-size frames) is git-ignored and is not needed for deployment.
2. In Vercel, choose **New Project → Import** the repo. The framework preset is detected as Next.js, with no build settings to change.
3. Add the environment variables above under **Settings → Environment Variables** (Production and Preview).
4. Deploy. Then add your domain under **Settings → Domains**, and set `NEXT_PUBLIC_SITE_URL` to it and redeploy.
5. In Resend, verify the sending domain (DNS records) and set `CONTACT_FROM_EMAIL` to an address on it.

Frames are served with a 30-day cache header (`next.config.ts`). Frame folders are versioned (`/process-v1/`); see *Changing scenes or frames* above.

## Deploying to GitHub Pages

The site is published as a static site to the custom domain **https://aiemsindia.com** by the GitHub Actions workflow (`.github/workflows/deploy.yml`, which sets `PAGES_CNAME=aiemsindia.com`). With a custom domain the site is served from the domain root, so no base path is used. Without `PAGES_CNAME`, the build falls back to `https://hussaindev-mdu.github.io/ecbtechsolutions/`.

```bash
npm run deploy        # builds the static export to ./out and pushes it to the gh-pages branch
```

Then in GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → `gh-pages` / root**.

How it works:
- `npm run build:pages` (`scripts/build-pages.mjs`) builds with `GITHUB_PAGES=true`: `output: "export"`, base path `/<repo>` (read from the git remote), `trailingSlash`, unoptimized images. It writes `out/.nojekyll` so GitHub keeps the `_next/` folder.
- `lib/base-path.ts` → `asset()` prefixes frame and image URLs with the base path; `next/link` handles page links itself.
- **No server on GitHub Pages:** the `/api/contact` route is left out of this build (it is moved aside during the build and restored afterwards). Set `NEXT_PUBLIC_CONTACT_ENDPOINT` to a form service URL (e.g. Formspree `https://formspree.io/f/xxxxxxx`) before deploying, or the form shows its error message with the WhatsApp link. File attachments need a paid plan on most form services.
- Headers (long frame caching) and the `/process` redirect only apply on Vercel/Node hosting.
- Custom domain: `PAGES_BASE_PATH= PAGES_CNAME=www.yourdomain.in NEXT_PUBLIC_SITE_URL=https://www.yourdomain.in npm run deploy`.
- The export is mostly process frames (well within GitHub Pages' 1 GB limit).

## Assets notes

- The page background `#020914` is stored in the manifest as `background`.
- Process frames are WebP made from the supplied video frames (13 scenes x 6 frames: desktop 1920x1080 about 8.6 MB total, mobile 960x540 about 3.3 MB). The video's corner watermark was painted out.
- Hero images: `public/images/hero-line-dark.webp` and `hero-line-light.webp`; service card stills: `card-assembly.webp`, `card-sourcing.webp`.
