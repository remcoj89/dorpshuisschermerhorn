/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_SANITY_PROJECT_ID: string;
  readonly PUBLIC_SANITY_DATASET: string;
  // Server-only Viewer token; needed to read drafts
  readonly SANITY_API_READ_TOKEN?: string;
  // Local check only: build the site from drafts instead of published content
  readonly SANITY_BUILD_WITH_DRAFTS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
