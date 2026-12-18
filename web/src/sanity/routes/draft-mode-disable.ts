import type { APIRoute } from 'astro';
import { perspectiveCookieName } from '@sanity/preview-url-secret/constants';
import { DRAFT_MODE_COOKIE } from '../draft-mode';

// Either variant may exist (partitioned inside the Studio iframe, plain when opened directly),
// and a partitioned cookie is only cleared by an expired cookie that is partitioned too
export const GET: APIRoute = () => {
  const headers = new Headers({ Location: '/' });
  for (const name of [DRAFT_MODE_COOKIE, perspectiveCookieName]) {
    const expired = `${name}=; Path=/; Secure; SameSite=None; Max-Age=0`;
    headers.append('Set-Cookie', expired);
    headers.append('Set-Cookie', `${expired}; Partitioned`);
  }
  return new Response(null, { status: 307, headers });
};
