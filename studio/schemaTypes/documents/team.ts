import { defineArrayMember, defineField, defineType } from 'sanity';
import { UsersIcon } from '@sanity/icons/Users';

export const team = defineType({
  name: 'team',
  title: 'Team',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Naam',
      description: 'Let op: deze naam komt ook als keuze in het formulier en in de Google Sheet terecht.',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'description', title: 'Korte omschrijving', type: 'text', rows: 2 }),
    defineField({
      name: 'tags',
      title: 'Labels',
      description: 'Korte trefwoorden op de kaart',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'taskGroups',
      title: 'Taken',
      description: 'Uitklapbare lijst "Alle taken" op de kaart',
      type: 'array',
      of: [defineArrayMember({ type: 'taskGroup' })],
    }),
    defineField({
      name: 'order',
      title: 'Volgorde',
      description: 'Lager nummer staat eerder',
      type: 'number',
      initialValue: 10,
    }),
  ],
  orderings: [{ title: 'Volgorde', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'name', subtitle: 'description' } },
});
