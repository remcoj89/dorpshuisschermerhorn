import { describe, expect, it } from 'vitest';
import { annotateListContinuations } from './list-continuations';

const item = (text: string, level = 1, extra: object = {}) => ({
  _type: 'block',
  listItem: 'number',
  level,
  style: 'normal',
  children: [{ _type: 'span', text }],
  ...extra,
});
const bullet = (text: string) => ({ ...item(text, 2), listItem: 'bullet' });
const continuation = (text: string) => item(text, 1, { style: 'continuation' });
const paragraph = (text: string) => ({ _type: 'block', style: 'normal', children: [{ _type: 'span', text }] });

describe('annotateListContinuations', () => {
  it('als een genummerd item een vervolgtekst is, dan krijgt het het nummer van het lid dat het voortzet', () => {
    const [, , , cont] = annotateListContinuations([item('A'), item('B'), bullet('x'), continuation('vervolg B')]);
    expect(cont).toMatchObject({ continuesItem: 2 });
  });

  it('als er na een vervolgtekst een gewoon lid komt, dan loopt de nummering door', () => {
    const blocks = annotateListContinuations([item('A'), bullet('x'), continuation('vervolg A'), item('B'), continuation('vervolg B')]);
    expect(blocks.map((b: any) => b.continuesItem)).toEqual([undefined, undefined, 1, undefined, 2]);
  });

  it('als een gewone alinea de lijst onderbreekt, dan begint de telling opnieuw', () => {
    const blocks = annotateListContinuations([item('A'), item('B'), paragraph('Artikel 2'), item('C'), continuation('vervolg C')]);
    expect((blocks[4] as any).continuesItem).toBe(1);
  });
});
