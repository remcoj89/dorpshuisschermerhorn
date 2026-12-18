import { describe, expect, it } from 'vitest';
import { perspectiveCookieName } from '@sanity/preview-url-secret/constants';
import { DRAFT_MODE_COOKIE, draftModeToken, draftPerspective, parsePerspective } from './draft-mode';

const READ_TOKEN = 'sk-test-token';

function cookies(values: Record<string, string>) {
  return { get: (name: string) => (name in values ? { value: values[name] } : undefined) };
}

const enabled = {
  [DRAFT_MODE_COOKIE]: draftModeToken(READ_TOKEN),
  [perspectiveCookieName]: 'drafts',
};

describe('parsePerspective', () => {
  it('als er geen waarde is, dan undefined', () => {
    expect(parsePerspective(undefined)).toBeUndefined();
    expect(parsePerspective('')).toBeUndefined();
  });

  it('als het een losse perspectief-naam is, dan die naam', () => {
    expect(parsePerspective('drafts')).toBe('drafts');
  });

  it('als het een (url-gecodeerde) JSON-lijst is, dan die lijst (content releases)', () => {
    expect(parsePerspective(encodeURIComponent('["rABC","drafts"]'))).toEqual(['rABC', 'drafts']);
  });

  it('als de JSON ongeldig is, dan terugvallen op drafts', () => {
    expect(parsePerspective('[kapot')).toBe('drafts');
  });
});

describe('draftModeToken', () => {
  it('als het token gelijk is, dan dezelfde waarde; het token zelf staat er niet in', () => {
    expect(draftModeToken(READ_TOKEN)).toBe(draftModeToken(READ_TOKEN));
    expect(draftModeToken(READ_TOKEN)).not.toContain(READ_TOKEN);
    expect(draftModeToken('ander-token')).not.toBe(draftModeToken(READ_TOKEN));
  });
});

describe('draftPerspective', () => {
  it('als de Studio conceptmodus heeft aangezet, dan het perspectief uit de cookie', () => {
    expect(draftPerspective({ isPrerendered: false, cookies: cookies(enabled) }, READ_TOKEN)).toBe('drafts');
  });

  it('als alleen de bewijs-cookie er is, dan standaard drafts', () => {
    const only = cookies({ [DRAFT_MODE_COOKIE]: draftModeToken(READ_TOKEN) });
    expect(draftPerspective({ isPrerendered: false, cookies: only }, READ_TOKEN)).toBe('drafts');
  });

  it('als de pagina statisch wordt gebouwd (live site), dan nooit concepten', () => {
    expect(draftPerspective({ isPrerendered: true, cookies: cookies(enabled) }, READ_TOKEN)).toBeUndefined();
  });

  it('als iemand zelf alleen de perspectief-cookie zet, dan geen concepten', () => {
    const forged = cookies({ [perspectiveCookieName]: 'drafts' });
    expect(draftPerspective({ isPrerendered: false, cookies: forged }, READ_TOKEN)).toBeUndefined();
  });

  it('als de bewijs-cookie niet klopt, dan geen concepten', () => {
    const forged = cookies({ ...enabled, [DRAFT_MODE_COOKIE]: 'verzonnen' });
    expect(draftPerspective({ isPrerendered: false, cookies: forged }, READ_TOKEN)).toBeUndefined();
  });

  it('als er geen leestoken is ingesteld, dan geen concepten', () => {
    expect(draftPerspective({ isPrerendered: false, cookies: cookies(enabled) }, undefined)).toBeUndefined();
  });
});
