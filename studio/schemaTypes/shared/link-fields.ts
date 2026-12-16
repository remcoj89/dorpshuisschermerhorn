import { defineField } from 'sanity';
import { SITE_PAGES } from './site-pages';

// Shared by `link` and `callToAction`: a label plus exactly one destination
export const linkFields = [
  defineField({
    name: 'label',
    title: 'Tekst',
    type: 'string',
    validation: (rule) => rule.required(),
  }),
  defineField({
    name: 'linkType',
    title: 'Linkt naar',
    type: 'string',
    initialValue: 'pagina',
    options: {
      list: [
        { title: 'Pagina van de website', value: 'pagina' },
        { title: 'Document', value: 'document' },
        { title: 'Webadres of e-mail', value: 'extern' },
      ],
      layout: 'radio',
      direction: 'horizontal',
    },
    validation: (rule) => rule.required(),
  }),
  defineField({
    name: 'pagina',
    title: 'Pagina',
    type: 'string',
    options: { list: SITE_PAGES },
    hidden: ({ parent }) => parent?.linkType !== 'pagina',
    validation: (rule) =>
      rule.custom((value, { parent }) =>
        (parent as { linkType?: string })?.linkType === 'pagina' && !value ? 'Kies een pagina' : true
      ),
  }),
  defineField({
    name: 'document',
    title: 'Document',
    type: 'reference',
    to: [{ type: 'documentPage' }],
    hidden: ({ parent }) => parent?.linkType !== 'document',
    validation: (rule) =>
      rule.custom((value, { parent }) =>
        (parent as { linkType?: string })?.linkType === 'document' && !value ? 'Kies een document' : true
      ),
  }),
  defineField({
    name: 'url',
    title: 'Webadres of e-mail',
    description: 'Bijvoorbeeld https://www.alkmaar.nl of mailto:info@dorpshuisschermerhorn.nl',
    type: 'url',
    hidden: ({ parent }) => parent?.linkType !== 'extern',
    validation: (rule) =>
      rule.uri({ scheme: ['http', 'https', 'mailto', 'tel'] }).custom((value, { parent }) =>
        (parent as { linkType?: string })?.linkType === 'extern' && !value ? 'Vul een adres in' : true
      ),
  }),
];
