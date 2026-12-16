import { defineArrayMember, defineField, defineType } from 'sanity';
import { HomeIcon } from '@sanity/icons/Home';

export const homePage = defineType({
  name: 'homePage',
  title: 'Homepage',
  type: 'document',
  icon: HomeIcon,
  fields: [
    defineField({
      name: 'hero',
      title: 'Bovenaan de pagina',
      type: 'object',
      fields: [
        defineField({ name: 'title', title: 'Titel', type: 'string', validation: (rule) => rule.required() }),
        defineField({ name: 'text', title: 'Tekst', type: 'text', rows: 3 }),
        defineField({
          name: 'buttons',
          title: 'Knoppen',
          type: 'array',
          of: [defineArrayMember({ type: 'callToAction' })],
          validation: (rule) => rule.max(2),
        }),
        defineField({ name: 'image', title: 'Afbeelding', type: 'accessibleImage' }),
      ],
    }),
    defineField({
      name: 'gallery',
      title: 'Afbeeldingen',
      type: 'object',
      fields: [
        defineField({ name: 'title', title: 'Titel', type: 'string' }),
        defineField({
          name: 'images',
          title: 'Afbeeldingen',
          type: 'array',
          of: [defineArrayMember({ type: 'galleryImage' })],
          options: { layout: 'grid' },
        }),
        defineField({
          name: 'source',
          title: 'Bron',
          description: 'Bijvoorbeeld "Impressies: SD-A architecten"',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'focus',
      title: 'Waar we aan werken',
      type: 'object',
      fields: [
        defineField({ name: 'title', title: 'Titel', type: 'string' }),
        defineField({ name: 'intro', title: 'Introductie', type: 'text', rows: 3 }),
        defineField({ name: 'cards', title: 'Kaarten', type: 'array', of: [defineArrayMember({ type: 'card' })] }),
      ],
    }),
    defineField({
      name: 'volunteer',
      title: 'Vrijwilligers en ANBI',
      type: 'object',
      fields: [
        defineField({ name: 'title', title: 'Titel', type: 'string' }),
        defineField({ name: 'text', title: 'Tekst', type: 'text', rows: 3 }),
        defineField({ name: 'button', title: 'Knop', type: 'callToAction' }),
        defineField({
          name: 'aside',
          title: 'Blok ernaast',
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Titel', type: 'string' }),
            defineField({ name: 'text', title: 'Tekst', type: 'text', rows: 3 }),
            defineField({ name: 'link', title: 'Link', type: 'link' }),
          ],
        }),
      ],
    }),
    defineField({ name: 'seo', type: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Homepage' }) },
});
