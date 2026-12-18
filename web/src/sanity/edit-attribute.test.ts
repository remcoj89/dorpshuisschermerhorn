import { describe, expect, it } from 'vitest';
import { editAttribute } from './edit-attribute';

const home = { id: 'homePage', type: 'homePage' };

describe('editAttribute', () => {
  it('als conceptmodus uit staat (live site), dan geen attribuut', () => {
    expect(editAttribute(undefined, home, 'hero.image')).toBeUndefined();
  });

  it('als conceptmodus aan staat, dan document, type, veld en Studio-adres', () => {
    const value = editAttribute('drafts', home, 'hero.image', 'http://localhost:3333');
    expect(value).toContain('id=homePage');
    expect(value).toContain('type=homePage');
    expect(value).toContain('path=hero.image');
    expect(value).toContain(`base=${encodeURIComponent('http://localhost:3333')}`);
  });

  it('als het een item in een lijst is, dan verwijst het pad naar dat item via _key', () => {
    const value = editAttribute('drafts', home, ['gallery', 'images', { _key: 'abc' }], 'http://localhost:3333');
    expect(value).toContain('path=gallery.images:abc');
  });
});
