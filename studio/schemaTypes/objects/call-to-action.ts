import { defineField, defineType } from 'sanity';
import { LinkIcon } from '@sanity/icons/Link';
import { linkFields } from '../shared/link-fields';

export const callToAction = defineType({
  name: 'callToAction',
  title: 'Knop',
  type: 'object',
  icon: LinkIcon,
  fields: [
    ...linkFields,
    defineField({
      name: 'variant',
      title: 'Uitstraling',
      type: 'string',
      initialValue: 'primary',
      options: {
        list: [
          { title: 'Gevulde knop (belangrijkste actie)', value: 'primary' },
          { title: 'Omlijnde knop', value: 'outline' },
        ],
        layout: 'radio',
      },
    }),
  ],
  preview: { select: { title: 'label', subtitle: 'variant' } },
});
