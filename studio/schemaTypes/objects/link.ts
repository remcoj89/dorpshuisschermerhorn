import { defineType } from 'sanity';
import { LinkIcon } from '@sanity/icons/Link';
import { linkFields } from '../shared/link-fields';

export const link = defineType({
  name: 'link',
  title: 'Link',
  type: 'object',
  icon: LinkIcon,
  fields: linkFields,
  preview: { select: { title: 'label' } },
});
