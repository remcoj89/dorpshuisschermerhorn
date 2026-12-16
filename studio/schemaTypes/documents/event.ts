import { defineArrayMember, defineField, defineType } from 'sanity';
import { BellIcon } from '@sanity/icons/Bell';

export const event = defineType({
  name: 'event',
  title: 'Mededeling',
  type: 'document',
  icon: BellIcon,
  description: 'Verschijnt op de homepage tot de datum voorbij is en verdwijnt daarna vanzelf.',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      initialValue: 'Mededeling',
      description: 'Kleine tekst boven de titel',
    }),
    defineField({ name: 'title', title: 'Titel', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'start',
      title: 'Datum en begintijd',
      description: 'Op de website verschijnt dit als bijvoorbeeld "Donderdag 19 november, 20.00 uur".',
      type: 'datetime',
      options: { dateFormat: 'D MMMM YYYY', timeFormat: 'HH:mm' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'end',
      title: 'Eindtijd',
      description: 'Optioneel. Zonder eindtijd verdwijnt de mededeling aan het eind van de dag.',
      type: 'datetime',
      options: { dateFormat: 'D MMMM YYYY', timeFormat: 'HH:mm' },
      validation: (rule) =>
        rule.custom((end, { document }) => {
          const start = document?.start as string | undefined;
          return start && end && new Date(end) < new Date(start) ? 'De eindtijd ligt vóór de begintijd' : true;
        }),
    }),
    defineField({ name: 'text', title: 'Tekst', type: 'text', rows: 4 }),
    defineField({ name: 'programTitle', title: 'Titel programma', type: 'string', initialValue: 'Programma' }),
    defineField({
      name: 'program',
      title: 'Programma',
      description: 'Optioneel',
      type: 'array',
      of: [defineArrayMember({ type: 'programItem' })],
    }),
  ],
  orderings: [
    { title: 'Datum, nieuwste eerst', name: 'startDesc', by: [{ field: 'start', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'title', start: 'start' },
    prepare: ({ title, start }) => ({
      title,
      subtitle: start
        ? new Date(start).toLocaleString('nl-NL', { dateStyle: 'full', timeStyle: 'short' })
        : 'Geen datum',
    }),
  },
});
