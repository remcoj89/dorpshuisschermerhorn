import { describe, expect, it, vi } from 'vitest';
import { stegaFilter } from './stega';

type FilterProps = Parameters<typeof stegaFilter>[0];

function props(sourcePath: (string | number)[], defaultResult = true): FilterProps {
  return {
    sourcePath,
    resultPath: sourcePath,
    sourceDocument: { _id: 'doc', _type: 'page' },
    value: 'waarde',
    filterDefault: vi.fn(() => defaultResult),
  } as unknown as FilterProps;
}

describe('stegaFilter', () => {
  it('als een veld door onze code wordt vergeleken, dan geen stega', () => {
    expect(stegaFilter(props(['documents', 'items', 0, 'kind']))).toBe(false);
    expect(stegaFilter(props(['breadcrumb']))).toBe(false);
  });

  it('als het Portable Text-opmaak is (style, listItem, marks), dan geen stega', () => {
    expect(stegaFilter(props(['body', 0, 'style']))).toBe(false);
    expect(stegaFilter(props(['body', 0, 'listItem']))).toBe(false);
    expect(stegaFilter(props(['body', 0, 'children', 1, 'marks', 0]))).toBe(false);
  });

  it('als het alt-tekst van een afbeelding is, dan geen stega (komt in een attribuut terecht)', () => {
    expect(stegaFilter(props(['hero', 'image', 'alt']))).toBe(false);
  });

  it('als het gewone tekst is, dan beslist de standaardfilter van Sanity', () => {
    expect(stegaFilter(props(['hero', 'title'], true))).toBe(true);
    expect(stegaFilter(props(['hero', 'title'], false))).toBe(false);
  });
});
