/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_SANITY_PROJECT_ID: string;
  readonly PUBLIC_SANITY_DATASET: string;
  // Server-only Viewer token; needed to read drafts in draft mode
  readonly SANITY_API_READ_TOKEN?: string;
  // Studio that Visual Editing overlays link to (default http://localhost:3333)
  readonly SANITY_STUDIO_URL?: string;
  // true on the preview deployment (set in astro.config.mjs from PREVIEW=true)
  readonly PREVIEW: boolean;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
