// Fails when the default build contains analytics or tracking code.
// The privacy promise is "no analytics, no tracking pixels"; this keeps a dependency from breaking it silently.
// The one exception is the Vercel page-view counter in the hosted production build, behind the same
// VERCEL_ENV flag as vite.config.ts; every other build, and every other tracker, stays forbidden.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const DIST = "dist";

const HOSTED = process.env.VERCEL_ENV === "production";

const HOSTED_ANALYTICS = ["_vercel/insights", "vercel-scripts.com"];

const FORBIDDEN = [
  "google-analytics",
  "googletagmanager",
  "googlesyndication",
  "doubleclick",
  "analytics.google",
  "plausible",
  "segment.com",
  "segment.io",
  "cdn.segment",
  "mixpanel",
  "posthog",
  "hotjar",
  "fullstory",
  "heap-analytics",
  "heapanalytics",
  "amplitude.com",
  "matomo",
  "clarity.ms",
  "sentry.io",
  "datadoghq",
  "newrelic",
  "_vercel/insights",
  "_vercel/speed-insights",
  "vercel-scripts.com",
  "sendBeacon",
];

const needles = HOSTED
  ? FORBIDDEN.filter((needle) => !HOSTED_ANALYTICS.includes(needle))
  : FORBIDDEN;

function* files(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* files(path);
    else yield path;
  }
}

let scanned = 0;
const hits = [];
try {
  for (const path of files(DIST)) {
    const text = readFileSync(path).toString("latin1");
    scanned++;
    for (const needle of needles) {
      if (text.toLowerCase().includes(needle.toLowerCase())) {
        hits.push(`${path}: ${needle}`);
      }
    }
  }
} catch (error) {
  console.error(
    `Cannot read ${DIST}/ (run "pnpm build" first): ${error.message}`,
  );
  process.exit(2);
}

if (scanned === 0) {
  console.error(`${DIST}/ is empty (run "pnpm build" first).`);
  process.exit(2);
}
if (hits.length > 0) {
  console.error(
    `Analytics or tracking references found in the build:\n${hits.join("\n")}`,
  );
  process.exit(1);
}
console.log(
  `Dist check passed: ${scanned} files, ${
    HOSTED
      ? "only the Vercel page-view counter is allowed"
      : "no analytics references"
  }.`,
);
