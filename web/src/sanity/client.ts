import { createClient, type ClientPerspective, type QueryParams } from '@sanity/client';
import { stegaFilter } from './stega';
import { studioUrl } from './studio-url';

export const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
export const dataset = import.meta.env.PUBLIC_SANITY_DATASET;
if (!projectId || !dataset) {
  throw new Error('PUBLIC_SANITY_PROJECT_ID en PUBLIC_SANITY_DATASET ontbreken (zie web/.env.example)');
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2026-12-01',
  // Builds always want the freshest content, not a CDN-cached copy
  useCdn: false,
  perspective: 'published',
  stega: { enabled: false, studioUrl, filter: stegaFilter },
});

// Without a perspective: published content. With one (draft mode, see draft-mode.ts): drafts,
// plus invisible edit info (stega) in the strings so Visual Editing can draw its overlays.
export async function loadQuery<T>(
  query: string,
  params: QueryParams = {},
  perspective?: ClientPerspective
): Promise<T> {
  try {
    if (!perspective) return await client.fetch<T>(query, params);
    return await client.fetch<T>(query, params, {
      perspective,
      token: import.meta.env.SANITY_API_READ_TOKEN,
      stega: true,
    });
  } catch (error) {
    console.error('[loadQuery]', (error as Error).message);
    throw error;
  }
}

// Fail the build instead of publishing an empty page when a document isn't published (yet)
export function required<T>(value: T | null | undefined, name: string): T {
  if (value == null) throw new Error(`"${name}" is niet gevonden in Sanity. Is het document gepubliceerd?`);
  return value;
}
