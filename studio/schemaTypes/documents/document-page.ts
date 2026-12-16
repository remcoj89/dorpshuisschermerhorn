import { defineField, defineType, type FieldDefinition } from 'sanity';
import { DocumentTextIcon } from '@sanity/icons/DocumentText';
import { isAdministrator, isLockedFor } from '../../lib/permissions';

// Every field becomes read-only for non-administrators once the document is locked
const lockable = (fields: FieldDefinition[]): FieldDefinition[] =>
  fields.map((field) => ({
    ...field,
    readOnly: ({ currentUser, document }) =>
      isLockedFor(currentUser, document as { vergrendeld?: boolean } | undefined),
  }));

export const documentPage = defineType({
  name: 'documentPage',
  title: 'Document',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: 'vergrendeld',
      title: 'Vergrendeld',
      description: 'Alleen een beheerder kan een vergrendeld document wijzigen, depubliceren of verwijderen.',
      type: 'boolean',
      initialValue: false,
      readOnly: ({ currentUser }) => !isAdministrator(currentUser),
      // Editors only see the switch when it is on, so they know why they can't edit
      hidden: ({ currentUser, value }) => !isAdministrator(currentUser) && !value,
    }),
    ...lockable([
      defineField({
        name: 'title',
        title: 'Naam',
        description: 'Gebruikt in menu\'s, het kruimelpad en het browsertabblad. Bijvoorbeeld "Statuten".',
        type: 'string',
        validation: (rule) => rule.required(),
      }),
      defineField({
        name: 'slug',
        title: 'Webadres',
        description: 'Het laatste deel van het adres, bijvoorbeeld "statuten" → dorpshuisschermerhorn.nl/statuten/',
        type: 'slug',
        options: { source: 'title', maxLength: 60 },
        validation: (rule) => rule.required(),
      }),
      defineField({
        name: 'heading',
        title: 'Titel op de pagina',
        description: 'Laat leeg om de naam te gebruiken',
        type: 'string',
      }),
      defineField({ name: 'intro', title: 'Introductie', type: 'text', rows: 2 }),
      defineField({
        name: 'breadcrumb',
        title: 'Kruimelpad',
        description: 'Het pad boven de titel, bijvoorbeeld "Home / ANBI / Beleidsplan"',
        type: 'string',
        initialValue: 'geen',
        options: {
          list: [
            { title: 'Geen', value: 'geen' },
            { title: 'Home / …', value: 'home' },
            { title: 'Home / ANBI / …', value: 'anbi' },
          ],
          layout: 'radio',
        },
      }),
      defineField({ name: 'body', title: 'Inhoud', type: 'richText' }),
      defineField({ name: 'seo', type: 'seo' }),
    ]),
  ],
  preview: {
    select: { title: 'title', slug: 'slug.current', locked: 'vergrendeld' },
    prepare: ({ title, slug, locked }) => ({
      title: locked ? `🔒 ${title}` : title,
      subtitle: slug ? `/${slug}/` : undefined,
    }),
  },
});
