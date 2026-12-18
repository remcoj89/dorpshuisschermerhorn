import type { APIRoute } from 'astro';
import { createClient } from '@sanity/client';
import { validatePreviewUrl } from '@sanity/preview-url-secret';
import { perspectiveCookieName } from '@sanity/preview-url-secret/constants';
import { DRAFT_MODE_COOKIE, draftModeToken } from '../draft-mode';

// The Studio's Presentation tool calls this with a one-time secret; only then do we unlock drafts
export const GET: APIRoute = async ({ request, cookies, redirect }) => {
  const token = import.meta.env.SANITY_API_READ_TOKEN;
  if (!token) return new Response('SANITY_API_READ_TOKEN ontbreekt', { status: 500 });

  const client = createClient({
    projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID,
    dataset: import.meta.env.PUBLIC_SANITY_DATASET,
    apiVersion: '2026-12-01',
    useCdn: false,
    token,
  });
  const { isValid, redirectTo = '/', studioPreviewPerspective } = await validatePreviewUrl(client, request.url);
  if (!isValid) return new Response('Ongeldig geheim', { status: 401 });

  // Inside the Studio this page is a cross-site iframe: Safari only keeps partitioned cookies there
  const partitioned =
    request.headers.get('sec-fetch-dest') === 'iframe' && request.headers.get('sec-fetch-site') === 'cross-site';
  const options = { path: '/', sameSite: 'none', secure: true, partitioned } as const;

  cookies.set(DRAFT_MODE_COOKIE, draftModeToken(token), { ...options, httpOnly: true });
  cookies.set(perspectiveCookieName, studioPreviewPerspective ?? 'drafts', { ...options, httpOnly: false });

  return redirect(redirectTo, 307);
};
