// Documents that exist exactly once. Their _id equals their type name.
export const PAGE_SINGLETONS = [
  { type: 'homePage', title: 'Homepage' },
  { type: 'aboutPage', title: 'Over ons' },
  { type: 'volunteersPage', title: 'Vrijwilligers' },
  { type: 'talentCardPage', title: 'Talentenkaart' },
  { type: 'anbiPage', title: 'ANBI' },
] as const;

export const SINGLETON_TYPES = new Set<string>([...PAGE_SINGLETONS.map((s) => s.type), 'siteSettings']);
