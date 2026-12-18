import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/**
 * The site is fully prerendered (no ISR/revalidation), so prerendered pages are read-only data.
 * They are served from Workers static assets (the `ASSETS` binding declared in wrangler.jsonc).
 * Without this, OpenNext falls back to a "dummy" cache that cannot find prerendered pages,
 * so any request that misses the Cloudflare edge cache (e.g. uptime monitors) can fail with a 500.
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
