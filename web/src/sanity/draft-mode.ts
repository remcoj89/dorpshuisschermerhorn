import { createHash, timingSafeEqual } from 'node:crypto';
import type { ClientPerspective } from '@sanity/client';
import { perspectiveCookieName } from '@sanity/preview-url-secret/constants';

// httpOnly proof that /api/draft-mode/enable validated the Studio's request. The perspective
// cookie alone is readable and writable from the browser, so it can't unlock drafts by itself.
export const DRAFT_MODE_COOKIE = 'sanity-draft-mode';

export function draftModeToken(readToken: string): string {
  return createHash('sha256').update(`draft-mode:${readToken}`).digest('hex');
}

// "drafts", or a JSON list of release ids + "drafts" when the editor previews a content release
export function parsePerspective(raw: string | undefined): ClientPerspective | undefined {
  if (!raw) return undefined;
  const decoded = decodeURIComponent(raw);
  if (!decoded.startsWith('[')) return decoded as ClientPerspective;
  try {
    return JSON.parse(decoded) as ClientPerspective;
  } catch {
    return 'drafts';
  }
}

interface DraftModeSource {
  isPrerendered: boolean;
  cookies: { get(name: string): { value: string } | undefined };
}

// undefined = published content. Static (live) pages never read cookies, so they never show drafts.
export function draftPerspective(
  { isPrerendered, cookies }: DraftModeSource,
  readToken: string | undefined = import.meta.env.SANITY_API_READ_TOKEN
): ClientPerspective | undefined {
  if (isPrerendered || !readToken) return undefined;

  const proof = cookies.get(DRAFT_MODE_COOKIE)?.value;
  const expected = draftModeToken(readToken);
  if (!proof || proof.length !== expected.length) return undefined;
  if (!timingSafeEqual(Buffer.from(proof), Buffer.from(expected))) return undefined;

  return parsePerspective(cookies.get(perspectiveCookieName)?.value) ?? 'drafts';
}
