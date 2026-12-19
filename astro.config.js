import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  site: "https://yogaonpage.com",
  // With `file`, /work is served from work.html without a redirect to /work/
  build: { format: "file" },
  trailingSlash: "never",
  prefetch: { prefetchAll: true },
  // Downloaded at build time and served from this site
  fonts: [
    {
      name: "Space Grotesk",
      cssVariable: "--font-space-grotesk",
      provider: fontProviders.google(),
      weights: ["400 700"],
      styles: ["normal"],
      fallbacks: ["system-ui", "sans-serif"],
    },
    {
      name: "JetBrains Mono",
      cssVariable: "--font-jetbrains-mono",
      provider: fontProviders.google(),
      weights: ["400 500"],
      styles: ["normal"],
      fallbacks: ["monospace"],
    },
  ],
  integrations: [react(), sitemap()],
  vite: { plugins: [tailwindcss()] },
});
