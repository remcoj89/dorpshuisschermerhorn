import { defineArrayMember, defineField, defineType } from 'sanity';

// Rich text for longer content (Over ons, documents). Mirrors what the site's CSS can display.
export const richText = defineType({
  name: 'richText',
  title: 'Tekst',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Gewone tekst', value: 'normal' },
        { title: 'Kop', value: 'h2' },
        { title: 'Subkop', value: 'h3' },
        { title: 'Bronvermelding (klein, grijs)', value: 'source' },
        // Text after a nested list that still belongs to the numbered item above it (e.g. in the Statuten)
        { title: 'Vervolg van vorig lid (zonder eigen nummer)', value: 'continuation' },
      ],
      lists: [
        { title: 'Opsomming', value: 'bullet' },
        { title: 'Genummerde lijst', value: 'number' },
      ],
      marks: {
        decorators: [
          { title: 'Vet', value: 'strong' },
          { title: 'Cursief', value: 'em' },
        ],
        annotations: [
          defineArrayMember({
            name: 'link',
            title: 'Link',
            type: 'object',
            fields: [
              defineField({
                name: 'href',
                title: 'Adres',
                description: 'Een pagina van deze site (bijv. /beleidsplan/), een webadres of mailto:…',
                type: 'url',
                validation: (rule) =>
                  rule.required().uri({ allowRelative: true, scheme: ['http', 'https', 'mailto', 'tel'] }),
              }),
            ],
          }),
        ],
      },
    }),
    defineArrayMember({ type: 'callout' }),
    defineArrayMember({ type: 'table', title: 'Tabel' }),
  ],
});
