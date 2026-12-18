import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import sitemap from '@astrojs/sitemap';

// One codebase, two deployments:
// - live (default): static HTML, rebuilt after each publish in Sanity
// - preview (PREVIEW=true): server-rendered on Netlify, so the Studio's Presentation tool can
//   show drafts with Visual Editing. Test it locally with `npm run dev:preview`.
const isPreview = process.env.PREVIEW === 'true';

// Draft mode routes only exist where pages are rendered per request; the live site has none
const draftModeRoutes = {
  name: 'draft-mode-routes',
  hooks: {
    'astro:config:setup': ({ injectRoute }) => {
      if (!isPreview) return;
      injectRoute({ pattern: '/api/draft-mode/enable/', entrypoint: './src/sanity/routes/draft-mode-enable.ts', prerender: false });
      injectRoute({ pattern: '/api/draft-mode/disable/', entrypoint: './src/sanity/routes/draft-mode-disable.ts', prerender: false });
    },
  },
};

export default defineConfig({
  site: 'https://dorpshuisschermerhorn.nl',
  trailingSlash: 'always',
  output: isPreview ? 'server' : 'static',
  adapter: isPreview ? netlify() : undefined,
  integrations: [draftModeRoutes, ...(isPreview ? [] : [sitemap()])],
  vite: {
    // Build-time flag for code that differs between the two deployments (e.g. noindex on preview)
    define: { 'import.meta.env.PREVIEW': JSON.stringify(isPreview) },
    optimizeDeps: {
      // Pre-bundle the Visual Editing overlays (and the CommonJS React they use); only `astro dev` needs this
      include: [
        '@sanity/visual-editing/enable-visual-editing',
        'react',
        'react-dom',
        'react-dom/client',
        'react/compiler-runtime',
        'react/jsx-runtime',
      ],
    },
  },
});
