import { describe, expect, it } from 'vitest';
import { resolveHref, toButtons } from './links';

describe('resolveHref', () => {
  it('als de link naar een pagina wijst, dan dat pad', () => {
    expect(resolveHref({ linkType: 'pagina', pagina: '/over-ons/' })).toBe('/over-ons/');
  });

  it('als de link naar een document wijst, dan /slug/', () => {
    expect(resolveHref({ linkType: 'document', documentSlug: 'statuten' })).toBe('/statuten/');
  });

  it('als de link extern is, dan die url', () => {
    expect(resolveHref({ linkType: 'extern', url: 'mailto:info@example.com' })).toBe('mailto:info@example.com');
  });

  it('als het doel ontbreekt, dan null', () => {
    expect(resolveHref({ linkType: 'document', documentSlug: null })).toBeNull();
    expect(resolveHref({ linkType: 'pagina' })).toBeNull();
  });
});

describe('toButtons', () => {
  it('als een knop geen geldig doel heeft, dan overgeslagen; anders label, href en variant (standaard primary)', () => {
    expect(
      toButtons([
        { label: 'Over ons', linkType: 'pagina', pagina: '/over-ons/', variant: 'outline' },
        { label: 'Weg', linkType: 'document', documentSlug: null },
        { label: 'Mail', linkType: 'extern', url: 'mailto:info@example.com', variant: null },
      ])
    ).toEqual([
      { label: 'Over ons', href: '/over-ons/', variant: 'outline' },
      { label: 'Mail', href: 'mailto:info@example.com', variant: 'primary' },
    ]);
  });
});
