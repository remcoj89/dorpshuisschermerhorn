import { defineArrayMember, defineField, defineType } from 'sanity';
import { CogIcon } from '@sanity/icons/Cog';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Instellingen',
  type: 'document',
  icon: CogIcon,
  groups: [
    { name: 'organisatie', title: 'Organisatie', default: true },
    { name: 'footer', title: 'Onderkant website' },
  ],
  fields: [
    defineField({
      name: 'organizationName',
      title: 'Naam stichting',
      type: 'string',
      group: 'organisatie',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'kvk', title: 'KvK-nummer', type: 'string', group: 'organisatie' }),
    defineField({ name: 'rsin', title: 'RSIN / fiscaal nummer', type: 'string', group: 'organisatie' }),
    defineField({
      name: 'email',
      title: 'Algemeen e-mailadres',
      type: 'string',
      group: 'organisatie',
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: 'visitAddress',
      title: 'Adres',
      description: 'Elke regel komt op een eigen regel op de website',
      type: 'text',
      rows: 2,
      group: 'organisatie',
    }),
    defineField({
      name: 'postalAddressLabel',
      title: 'Kopje boven het postadres',
      description: 'Bijvoorbeeld "Postadres tijdens de bouw:". Laat leeg als er geen apart postadres is.',
      type: 'string',
      group: 'organisatie',
    }),
    defineField({ name: 'postalAddress', title: 'Postadres', type: 'text', rows: 2, group: 'organisatie' }),
    defineField({
      name: 'footerLinks',
      title: 'Links onder "Documenten"',
      type: 'array',
      group: 'footer',
      of: [defineArrayMember({ type: 'link' })],
    }),
  ],
  preview: { prepare: () => ({ title: 'Instellingen' }) },
});
