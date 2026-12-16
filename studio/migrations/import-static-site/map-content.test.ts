import { describe, expect, it } from 'vitest';
import { toDocumentPage, toLink } from './map-content';

const documentIds = { statuten: 'doc-statuten', beleidsplan: 'doc-beleidsplan' };

describe('toLink', () => {
  it('als de link naar een vaste pagina wijst, dan linkType pagina', () => {
    expect(toLink({ label: 'Over ons', href: '/over-ons/' }, documentIds)).toMatchObject({
      label: 'Over ons',
      linkType: 'pagina',
      pagina: '/over-ons/',
    });
  });

  it('als de link een mailto- of webadres is, dan linkType extern', () => {
    expect(toLink({ label: 'Mail', href: 'mailto:info@example.com?subject=Hoi' }, documentIds)).toMatchObject({
      linkType: 'extern',
      url: 'mailto:info@example.com?subject=Hoi',
    });
  });

  it('als de link naar een document wijst, dan een weak referentie naar dat document', () => {
    expect(toLink({ label: 'Statuten', href: '/statuten/' }, documentIds)).toMatchObject({
      linkType: 'document',
      document: {
        _type: 'reference',
        _ref: 'doc-statuten',
        _weak: true,
        _strengthenOnPublish: { type: 'documentPage' },
      },
    });
  });

  it('als de link nergens naar te herleiden is, dan een fout', () => {
    expect(() => toLink({ label: 'Weg', href: '/bestaat-niet/' }, documentIds)).toThrow('/bestaat-niet/');
  });
});

describe('toDocumentPage', () => {
  const source = (overrides: object = {}) => ({
    meta: { title: 'Beleidsplan', description: 'Het beleidsplan.' },
    header: { title: 'Beleidsplan', intro: ['Aanloopfase.'] },
    ...overrides,
  });

  it('als het de statuten zijn, dan vergrendeld; anders niet', () => {
    expect(toDocumentPage('statuten', source(), []).vergrendeld).toBe(true);
    expect(toDocumentPage('beleidsplan', source(), []).vergrendeld).toBe(false);
  });

  it('als het kruimelpad via ANBI loopt, dan anbi; alleen Home → home; geen → geen', () => {
    const crumbs = (...labels: string[]) => ({
      header: { title: 'X', intro: [], breadcrumb: labels.map((label) => ({ label, href: label === 'Home' ? '/' : '/anbi/' })) },
    });
    expect(toDocumentPage('beleidsplan', source(crumbs('Home', 'ANBI')), []).breadcrumb).toBe('anbi');
    expect(toDocumentPage('brainstorm', source(crumbs('Home')), []).breadcrumb).toBe('home');
    expect(toDocumentPage('statuten', source(), []).breadcrumb).toBe('geen');
  });

  it('als de titel op de pagina afwijkt van de naam, dan heading gevuld; anders leeg', () => {
    const brainstorm = source({
      meta: { title: 'Brainstorm 2026–2035', description: '…' },
      header: { title: 'Dorpshuis Schermerhorn 2026–2035', intro: [] },
    });
    expect(toDocumentPage('brainstorm', brainstorm, []).heading).toBe('Dorpshuis Schermerhorn 2026–2035');
    expect(toDocumentPage('beleidsplan', source(), []).heading).toBeUndefined();
  });
});
