import { describe, expect, it } from 'vitest';
import { documentBreadcrumb, documentListHref } from './documents';

describe('documentBreadcrumb', () => {
  it('als het kruimelpad anbi is, dan Home / ANBI / titel', () => {
    expect(documentBreadcrumb('anbi', 'Beleidsplan')).toEqual([
      { label: 'Home', href: '/' },
      { label: 'ANBI', href: '/anbi/' },
      { label: 'Beleidsplan' },
    ]);
  });

  it('als het kruimelpad home is, dan Home / titel', () => {
    expect(documentBreadcrumb('home', 'Brainstorm')).toEqual([{ label: 'Home', href: '/' }, { label: 'Brainstorm' }]);
  });

  it('als het kruimelpad geen is, dan geen kruimelpad', () => {
    expect(documentBreadcrumb('geen', 'Statuten')).toBeNull();
  });
});

describe('documentListHref', () => {
  it('als het een document, een PDF of nog niet beschikbaar is, dan /slug/, de bestands-url met PDF-type, of geen link', () => {
    expect(documentListHref({ kind: 'document', documentSlug: 'beleidsplan' })).toEqual({ href: '/beleidsplan/' });
    expect(documentListHref({ kind: 'bestand', fileUrl: 'https://cdn.sanity.io/files/x/begroting.pdf' })).toEqual({
      href: 'https://cdn.sanity.io/files/x/begroting.pdf',
      type: 'application/pdf',
    });
    expect(documentListHref({ kind: 'geen' })).toEqual({});
  });
});
