import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://yogaonpage.com",
  // With `file`, /work is served from work.html without a redirect to /work/
  build: { format: "file" },
  trailingSlash: "never",
  prefetch: { prefetchAll: true },
  integrations: [react(), sitemap()],
  vite: { plugins: [tailwindcss()] },
});
