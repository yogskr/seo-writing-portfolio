import { readFileSync } from "node:fs";

import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

import { toBuiltFilePath } from "./src/lib/urls.js";

const NOINDEX_TAG = '<meta name="robots" content="noindex';

export default defineConfig({
  site: "https://yogaonpage.com",
  // With `file`, /work is served from work.html without a redirect to /work/
  build: { format: "file" },
  trailingSlash: "never",
  prefetch: { prefetchAll: true },
  integrations: [react(), sitemap({ filter: isIndexable })],
  markdown: { shikiConfig: { theme: "nord" } },
  vite: { plugins: [tailwindcss()] },
});

/** The sitemap is written after the pages, so their HTML can be checked. */
function isIndexable(pageUrl) {
  const builtFile = new URL(
    `./dist/${toBuiltFilePath(pageUrl)}`,
    import.meta.url,
  );

  return !readFileSync(builtFile, "utf8").includes(NOINDEX_TAG);
}
