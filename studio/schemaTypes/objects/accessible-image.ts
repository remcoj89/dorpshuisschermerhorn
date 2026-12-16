import { defineField, defineType } from 'sanity';
import { ImageIcon } from '@sanity/icons/Image';

const altField = defineField({
  name: 'alt',
  title: 'Omschrijving van de afbeelding',
  description:
    'Wat is er te zien? Wordt voorgelezen aan blinde en slechtziende bezoekers en helpt Google. Bijvoorbeeld: "Het nieuwe dorpshuis met terras aan het water".',
  type: 'string',
  validation: (rule) => rule.required().error('Een omschrijving is verplicht'),
});

export const accessibleImage = defineType({
  name: 'accessibleImage',
  title: 'Afbeelding',
  type: 'image',
  icon: ImageIcon,
  options: { hotspot: true },
  fields: [altField],
});

export const galleryImage = defineType({
  name: 'galleryImage',
  title: 'Afbeelding',
  type: 'image',
  icon: ImageIcon,
  options: { hotspot: true },
  fields: [
    altField,
    defineField({
      name: 'caption',
      title: 'Onderschrift',
      description: 'Korte tekst onder de afbeelding',
      type: 'string',
    }),
  ],
  preview: { select: { title: 'caption', media: 'asset' } },
});
