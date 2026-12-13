/**
 * Static export for GitHub Pages → ./out
 *
 *   npm run build:pages            # served at https://<user>.github.io/<repo>/
 *   PAGES_BASE_PATH= npm run build:pages   # custom domain (served from the root)
 *
 * GitHub Pages has no server, so the /api/contact route is moved aside during the build
 * (and always restored). Set NEXT_PUBLIC_CONTACT_ENDPOINT to a form service for the contact form.
 */
import { execSync, spawnSync } from "node:child_process";
import { existsSync, renameSync, writeFileSync, copyFileSync } from "node:fs";

function repoName() {
  try {
    const url = execSync("git remote get-url origin", { encoding: "utf8" }).trim();
    return url.replace(/\.git$/, "").split("/").pop();
  } catch {
    return "";
  }
}
function repoOwner() {
  try {
    const url = execSync("git remote get-url origin", { encoding: "utf8" }).trim();
    return url.replace(/\.git$/, "").split(/[/:]/).slice(-2, -1)[0];
  } catch {
    return "";
  }
}

const repo = repoName();
// A custom domain (PAGES_CNAME) serves the site from the domain root, so it needs no base path.
const cname = process.env.PAGES_CNAME;
const basePath = process.env.PAGES_BASE_PATH ?? (cname ? "" : repo ? `/${repo}` : "");
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? (cname ? `https://${cname}` : null) ?? (repoOwner() ? `https://${repoOwner()}.github.io${basePath}` : undefined);

const API = "app/api";
const API_OFF = ".api-disabled-for-pages";
const moved = existsSync(API);
if (moved) renameSync(API, API_OFF);

let status = 1;
try {
  console.log(`Building static export for GitHub Pages (basePath "${basePath || "/"}")…`);
  const res = spawnSync("npx", ["next", "build"], {
    stdio: "inherit",
    env: {
      ...process.env,
      GITHUB_PAGES: "true",
      PAGES_BASE_PATH: basePath,
      ...(siteUrl ? { NEXT_PUBLIC_SITE_URL: siteUrl } : {}),
      NEXT_TELEMETRY_DISABLED: "1",
    },
  });
  status = res.status ?? 1;
} finally {
  if (moved) renameSync(API_OFF, API);
}

if (status === 0) {
  // Without this, GitHub Pages' Jekyll step drops the _next/ folder.
  writeFileSync("out/.nojekyll", "");
  // Serve the custom 404 for unknown paths.
  if (existsSync("out/404/index.html")) copyFileSync("out/404/index.html", "out/404.html");
  if (cname) writeFileSync("out/CNAME", cname + "\n");
  console.log(`\nStatic site ready in ./out (site URL: ${siteUrl ?? "unset"})`);
}
process.exit(status);
