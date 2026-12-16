import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import sitemap from '@astrojs/sitemap';

// One codebase, two deployments:
// - live (default): static HTML, rebuilt after each publish in Sanity
// - preview (PREVIEW=true): server-rendered on Netlify, so the Studio can show drafts
const isPreview = process.env.PREVIEW === 'true';

export default defineConfig({
  site: 'https://dorpshuisschermerhorn.nl',
  trailingSlash: 'always',
  output: isPreview ? 'server' : 'static',
  adapter: isPreview ? netlify() : undefined,
  integrations: isPreview ? [] : [sitemap()],
});
