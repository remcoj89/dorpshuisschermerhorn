import { defineLocations, type DocumentLocation, type DocumentLocationsState } from 'sanity/presentation';

// Where each fixed piece of content shows up on the website. Keep in sync with web/src/pages.
export const PAGE_LOCATIONS = {
  homePage: [{ title: 'Homepage', href: '/' }],
  event: [{ title: 'Homepage', href: '/' }],
  aboutPage: [{ title: 'Over ons', href: '/over-ons/' }],
  volunteersPage: [{ title: 'Vrijwilligers', href: '/vrijwilligers/' }],
  talentCardPage: [{ title: 'Talentenkaart', href: '/talentenkaart/' }],
  anbiPage: [{ title: 'ANBI', href: '/anbi/' }],
  boardMember: [
    { title: 'Over ons', href: '/over-ons/' },
    { title: 'ANBI', href: '/anbi/' },
  ],
  team: [{ title: 'Talentenkaart', href: '/talentenkaart/' }],
  // The footer is on every page
  siteSettings: [{ title: 'Homepage', href: '/' }],
} satisfies Record<string, DocumentLocation[]>;

export function documentPageLocations(doc: { title?: string | null; slug?: string | null }): DocumentLocationsState {
  if (!doc.slug) {
    return { message: 'Vul eerst een slug in, dan krijgt dit document een eigen pagina.', tone: 'caution' };
  }
  return { locations: [{ title: doc.title || 'Document', href: `/${doc.slug}/` }] };
}

export const locations = {
  ...Object.fromEntries(
    Object.entries(PAGE_LOCATIONS).map(([type, pages]) => [type, defineLocations({ locations: pages })])
  ),
  documentPage: defineLocations({
    select: { title: 'title', slug: 'slug.current' },
    resolve: (doc) => (doc ? documentPageLocations(doc) : null),
  }),
};
