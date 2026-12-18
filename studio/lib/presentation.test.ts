import { describe, expect, it } from 'vitest';
import { documentPageLocations, PAGE_LOCATIONS } from './presentation';

describe('documentPageLocations', () => {
  it('als het document een slug heeft, dan zijn eigen pagina', () => {
    expect(documentPageLocations({ title: 'Statuten', slug: 'statuten' })).toEqual({
      locations: [{ title: 'Statuten', href: '/statuten/' }],
    });
  });

  it('als de slug nog ontbreekt, dan geen locatie maar een uitleg', () => {
    expect(documentPageLocations({ title: 'Nieuw', slug: null })).toEqual({
      message: 'Vul eerst een slug in, dan krijgt dit document een eigen pagina.',
      tone: 'caution',
    });
  });
});

describe('PAGE_LOCATIONS', () => {
  it('als content op meerdere pagina’s staat, dan alle pagina’s', () => {
    expect(PAGE_LOCATIONS.boardMember.map((l) => l.href)).toEqual(['/over-ons/', '/anbi/']);
  });

  it('als het om de homepage of een mededeling gaat, dan de homepage', () => {
    expect(PAGE_LOCATIONS.homePage[0].href).toBe('/');
    expect(PAGE_LOCATIONS.event[0].href).toBe('/');
  });
});
