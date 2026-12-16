import { describe, expect, it } from 'vitest';
import { htmlToRichText } from './html-to-rich-text';

// Plain text of a block, for readable assertions
const text = (block: any) => block.children.map((child: any) => child.text).join('');

describe('htmlToRichText', () => {
  it('als de HTML een gewone alinea is, dan één block met stijl normal', () => {
    const [block, ...rest] = htmlToRichText('<p>Het dorpshuis is van het dorp.</p>');
    expect(rest).toHaveLength(0);
    expect(block).toMatchObject({ _type: 'block', style: 'normal' });
    expect(text(block)).toBe('Het dorpshuis is van het dorp.');
  });

  it('als er een h2 of h3 in staat, dan stijl h2 of h3', () => {
    const blocks = htmlToRichText('<h2>Missie</h2><h3>Artikel 1</h3>');
    expect(blocks.map((b: any) => b.style)).toEqual(['h2', 'h3']);
  });

  it('als er een link in staat, dan een link-annotatie met dezelfde href', () => {
    const [block] = htmlToRichText('<p>Lees ons <a href="/beleidsplan/">beleidsplan</a>.</p>') as any[];
    expect(block.markDefs).toEqual([expect.objectContaining({ _type: 'link', href: '/beleidsplan/' })]);
    const linked = block.children.find((c: any) => c.text === 'beleidsplan');
    expect(linked.marks).toEqual([block.markDefs[0]._key]);
  });

  it('als een lijst een geneste lijst bevat, dan krijgen de geneste items level 2', () => {
    const blocks = htmlToRichText(
      '<ol><li>De stichting heeft organen:<ul><li>het bestuur;</li><li>de raad van toezicht.</li></ul></li></ol>'
    ) as any[];
    expect(blocks.map((b) => [b.listItem, b.level, text(b)])).toEqual([
      ['number', 1, 'De stichting heeft organen:'],
      ['bullet', 2, 'het bestuur;'],
      ['bullet', 2, 'de raad van toezicht.'],
    ]);
  });

  it('als een alinea een <br> bevat, dan staat er een regelovergang in de tekst', () => {
    const [block] = htmlToRichText('<p>EBW Notarissen<br>\nPostbus 243</p>');
    expect(text(block)).toBe('EBW Notarissen\nPostbus 243');
  });

  it('als een alinea class source heeft, dan stijl source en blijft vet behouden', () => {
    const [block] = htmlToRichText(
      '<p class="source"><strong>Bron / context:</strong> Gemeente Alkmaar.</p>'
    ) as any[];
    expect(block.style).toBe('source');
    expect(block.children[0]).toMatchObject({ text: 'Bron / context:', marks: ['strong'] });
  });

  it('als er een aside.callout in staat, dan een callout-object met titel en tekst', () => {
    const blocks = htmlToRichText(
      '<aside class="callout">\n  <p class="callout__title">Centrale vraag</p>\n  <p>Wat kan een dorpshuis betekenen?</p>\n</aside>'
    );
    expect(blocks).toEqual([
      expect.objectContaining({ _type: 'callout', title: 'Centrale vraag', text: 'Wat kan een dorpshuis betekenen?' }),
    ]);
  });

  it('als er een tabel in staat, dan een table-object met alle rijen als cellen', () => {
    const blocks = htmlToRichText(
      '<div class="table-wrap"><table><thead><tr><th scope="col">Ontwikkeling</th><th scope="col">Betekenis</th></tr></thead>' +
        '<tbody><tr><th scope="row">Vergrijzing</th><td>Meer ouderen wonen thuis.</td></tr></tbody></table></div>'
    ) as any[];
    expect(blocks).toHaveLength(1);
    expect(blocks[0]._type).toBe('table');
    expect(blocks[0].rows.map((row: any) => row.cells)).toEqual([
      ['Ontwikkeling', 'Betekenis'],
      ['Vergrijzing', 'Meer ouderen wonen thuis.'],
    ]);
    expect(blocks[0].rows.every((row: any) => row._type === 'tableRow' && row._key)).toBe(true);
  });
});
