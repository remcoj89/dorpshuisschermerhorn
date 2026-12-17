import { describe, expect, it } from 'vitest';
import { paragraphs } from './text';

describe('paragraphs', () => {
  it('als de tekst een lege regel bevat, dan losse alinea\'s', () => {
    expect(paragraphs('Eerste alinea.\n\nTweede alinea.')).toEqual(['Eerste alinea.', 'Tweede alinea.']);
  });

  it('als er geen tekst is, dan een lege lijst', () => {
    expect(paragraphs(null)).toEqual([]);
    expect(paragraphs('  ')).toEqual([]);
  });
});
