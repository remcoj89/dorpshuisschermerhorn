import { defineArrayMember, defineField, defineType } from 'sanity';
import { BlockContentIcon } from '@sanity/icons/BlockContent';
import { CalendarIcon } from '@sanity/icons/Calendar';
import { ClipboardIcon } from '@sanity/icons/Clipboard';
import { DocumentIcon } from '@sanity/icons/Document';
import { InfoOutlineIcon } from '@sanity/icons/InfoOutline';

export const card = defineType({
  name: 'card',
  title: 'Kaart',
  type: 'object',
  icon: BlockContentIcon,
  fields: [
    defineField({ name: 'title', title: 'Titel', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'text',
      title: 'Tekst',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required().max(300).warning('Houd kaarten kort: maximaal ± 300 tekens'),
    }),
  ],
  preview: { select: { title: 'title', subtitle: 'text' } },
});

export const pageHeader = defineType({
  name: 'pageHeader',
  title: 'Paginakop',
  type: 'object',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Kleine tekst boven de titel',
      description: 'Optioneel',
      type: 'string',
    }),
    defineField({ name: 'title', title: 'Titel', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'intro', title: 'Introductie', type: 'text', rows: 3 }),
  ],
});

export const seo = defineType({
  name: 'seo',
  title: 'Zoekmachines (Google)',
  type: 'object',
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: 'title',
      title: 'Titel in Google en het browsertabblad',
      description: 'Laat leeg om de paginatitel te gebruiken. "| Stichting Dorpshuis Schermerhorn" wordt automatisch toegevoegd.',
      type: 'string',
      validation: (rule) => rule.max(60).warning('Google toont ongeveer 60 tekens'),
    }),
    defineField({
      name: 'description',
      title: 'Omschrijving in Google',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.required().max(160).warning('Google toont ongeveer 160 tekens'),
    }),
  ],
});

export const programItem = defineType({
  name: 'programItem',
  title: 'Programma-onderdeel',
  type: 'object',
  icon: CalendarIcon,
  fields: [
    defineField({
      name: 'time',
      title: 'Tijd',
      description: 'Optioneel, bijvoorbeeld 20:00',
      type: 'string',
      validation: (rule) =>
        rule.regex(/^([01]\d|2[0-3]):[0-5]\d$/, { name: 'tijd' }).error('Gebruik uu:mm, bijvoorbeeld 20:00'),
    }),
    defineField({ name: 'item', title: 'Onderdeel', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'by', title: 'Door', description: 'Bijvoorbeeld "door Martin"', type: 'string' }),
  ],
  preview: { select: { title: 'item', subtitle: 'time' } },
});

export const taskGroup = defineType({
  name: 'taskGroup',
  title: 'Groep taken',
  type: 'object',
  icon: ClipboardIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Kopje',
      description: 'Optioneel, bijvoorbeeld "Nu: Bouwteam"',
      type: 'string',
    }),
    defineField({
      name: 'items',
      title: 'Taken',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      validation: (rule) => rule.min(1),
    }),
  ],
  preview: {
    select: { title: 'title', items: 'items' },
    prepare: ({ title, items }) => ({ title: title || 'Taken', subtitle: `${items?.length ?? 0} taken` }),
  },
});

export const callout = defineType({
  name: 'callout',
  title: 'Uitgelicht blok',
  type: 'object',
  icon: InfoOutlineIcon,
  fields: [
    defineField({ name: 'title', title: 'Titel', type: 'string' }),
    defineField({ name: 'text', title: 'Tekst', type: 'text', rows: 4, validation: (rule) => rule.required() }),
  ],
  preview: { select: { title: 'title', subtitle: 'text' } },
});

export const documentListItem = defineType({
  name: 'documentListItem',
  title: 'Document in de lijst',
  type: 'object',
  icon: DocumentIcon,
  fields: [
    defineField({ name: 'label', title: 'Naam', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'kind',
      title: 'Soort',
      type: 'string',
      initialValue: 'document',
      options: {
        list: [
          { title: 'Document op de website', value: 'document' },
          { title: 'PDF-bestand', value: 'bestand' },
          { title: 'Nog niet beschikbaar', value: 'geen' },
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'document',
      title: 'Document',
      type: 'reference',
      to: [{ type: 'documentPage' }],
      hidden: ({ parent }) => parent?.kind !== 'document',
    }),
    defineField({
      name: 'file',
      title: 'PDF-bestand',
      type: 'file',
      options: { accept: 'application/pdf' },
      hidden: ({ parent }) => parent?.kind !== 'bestand',
    }),
    defineField({
      name: 'note',
      title: 'Toelichting',
      description: 'Bijvoorbeeld "Volgt na afloop van het eerste boekjaar"',
      type: 'string',
    }),
  ],
  preview: { select: { title: 'label', subtitle: 'note' } },
});
