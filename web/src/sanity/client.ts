import { createClient, type QueryParams } from '@sanity/client';

export const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
export const dataset = import.meta.env.PUBLIC_SANITY_DATASET;
if (!projectId || !dataset) {
  throw new Error('PUBLIC_SANITY_PROJECT_ID en PUBLIC_SANITY_DATASET ontbreken (zie web/.env.example)');
}

const useDrafts = import.meta.env.SANITY_BUILD_WITH_DRAFTS === 'true';

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2026-12-01',
  // Builds always want the freshest content, not a CDN-cached copy
  useCdn: false,
  perspective: useDrafts ? 'drafts' : 'published',
  token: useDrafts ? import.meta.env.SANITY_API_READ_TOKEN : undefined,
});

export async function loadQuery<T>(query: string, params: QueryParams = {}): Promise<T> {
  try {
    return await client.fetch<T>(query, params);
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
