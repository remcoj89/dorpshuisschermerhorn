import { defineField, defineType } from 'sanity';
import { UserIcon } from '@sanity/icons/User';

export const boardMember = defineType({
  name: 'boardMember',
  title: 'Bestuurslid',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({ name: 'name', title: 'Naam', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'role',
      title: 'Functie',
      description: 'Bijvoorbeeld "Voorzitter"',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'email', title: 'E-mailadres', type: 'string', validation: (rule) => rule.email() }),
    defineField({
      name: 'order',
      title: 'Volgorde',
      description: 'Lager nummer staat eerder. Bijvoorbeeld 1 voor de voorzitter.',
      type: 'number',
      initialValue: 10,
    }),
  ],
  orderings: [{ title: 'Volgorde', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'name', subtitle: 'role' } },
});
