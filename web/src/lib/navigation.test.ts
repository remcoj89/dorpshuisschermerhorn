import { describe, expect, it } from 'vitest';
import { getAriaCurrent } from './navigation';

describe('getAriaCurrent', () => {
  it('als het huidige pad gelijk is aan de href, dan "page"', () => {
    expect(getAriaCurrent('/over-ons/', { label: 'Over ons', href: '/over-ons/' })).toBe('page');
  });

  it('als het pad geen trailing slash heeft, dan telt het toch als dezelfde pagina', () => {
    expect(getAriaCurrent('/over-ons', { label: 'Over ons', href: '/over-ons/' })).toBe('page');
  });

  it('als het pad een onderliggende pagina van het item is, dan "true"', () => {
    const anbi = { label: 'ANBI', href: '/anbi/', childPaths: ['/beleidsplan/'] };
    expect(getAriaCurrent('/beleidsplan/', anbi)).toBe('true');
  });

  it('als het pad niet bij het item hoort, dan undefined', () => {
    const anbi = { label: 'ANBI', href: '/anbi/', childPaths: ['/beleidsplan/'] };
    expect(getAriaCurrent('/statuten/', anbi)).toBeUndefined();
  });

  it('als het item Home is, dan is het alleen actief op de homepage zelf', () => {
    const home = { label: 'Home', href: '/' };
    expect(getAriaCurrent('/', home)).toBe('page');
    expect(getAriaCurrent('/over-ons/', home)).toBeUndefined();
  });
});
