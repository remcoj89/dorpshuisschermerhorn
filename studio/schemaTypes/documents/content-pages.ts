import { defineArrayMember, defineField, defineType } from 'sanity';
import { DocumentIcon } from '@sanity/icons/Document';

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'Over ons',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({ name: 'header', title: 'Paginakop', type: 'pageHeader' }),
    defineField({ name: 'story', title: 'Verhaal en missie', type: 'richText' }),
    defineField({
      name: 'board',
      title: 'Bestuur',
      description: 'De bestuursleden zelf beheer je onder "Bestuur" in het menu links.',
      type: 'object',
      fields: [
        defineField({ name: 'title', title: 'Titel', type: 'string' }),
        defineField({ name: 'intro', title: 'Introductie', type: 'text', rows: 2 }),
      ],
    }),
    defineField({ name: 'seo', type: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Over ons' }) },
});

export const volunteersPage = defineType({
  name: 'volunteersPage',
  title: 'Vrijwilligers',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({ name: 'header', title: 'Paginakop', type: 'pageHeader' }),
    defineField({
      name: 'roles',
      title: 'Waar kun je mee helpen?',
      type: 'object',
      fields: [
        defineField({ name: 'title', title: 'Titel', type: 'string' }),
        defineField({ name: 'intro', title: 'Introductie', type: 'text', rows: 3 }),
        defineField({ name: 'cards', title: 'Kaarten', type: 'array', of: [defineArrayMember({ type: 'card' })] }),
      ],
    }),
    defineField({
      name: 'signup',
      title: 'Aanmelden',
      type: 'object',
      fields: [
        defineField({ name: 'title', title: 'Titel', type: 'string' }),
        defineField({ name: 'text', title: 'Tekst', type: 'text', rows: 3 }),
        defineField({
          name: 'buttons',
          title: 'Knoppen',
          type: 'array',
          of: [defineArrayMember({ type: 'callToAction' })],
          validation: (rule) => rule.max(2),
        }),
      ],
    }),
    defineField({ name: 'seo', type: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Vrijwilligers' }) },
});

export const talentCardPage = defineType({
  name: 'talentCardPage',
  title: 'Talentenkaart',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({ name: 'header', title: 'Paginakop', type: 'pageHeader' }),
    defineField({
      name: 'formLinkLabel',
      title: 'Tekst van de link naar het formulier',
      description: 'Staat onder de introductie, bijvoorbeeld "Direct naar het formulier"',
      type: 'string',
    }),
    defineField({
      name: 'teams',
      title: 'Teams',
      description: 'De teams zelf beheer je onder "Teams" in het menu links. Ze verschijnen ook als keuze in het formulier.',
      type: 'object',
      fields: [
        defineField({ name: 'eyebrow', title: 'Kleine tekst boven de titel', type: 'string' }),
        defineField({ name: 'title', title: 'Titel', type: 'string' }),
        defineField({ name: 'intro', title: 'Introductie', type: 'text', rows: 3 }),
      ],
    }),
    defineField({
      name: 'form',
      title: 'Formulier',
      description: 'De vragen in het formulier zijn gekoppeld aan de Google Sheet en kunnen daarom niet hier worden aangepast.',
      type: 'object',
      fields: [
        defineField({ name: 'title', title: 'Titel', type: 'string' }),
        defineField({
          name: 'unknownTeamOption',
          title: 'Extra keuze bij de teams',
          description: 'Bijvoorbeeld "Weet ik nog niet"',
          type: 'string',
        }),
        defineField({ name: 'successTitle', title: 'Titel na versturen', type: 'string' }),
        defineField({ name: 'successText', title: 'Tekst na versturen', type: 'text', rows: 3 }),
      ],
    }),
    defineField({ name: 'seo', type: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Talentenkaart' }) },
});

export const anbiPage = defineType({
  name: 'anbiPage',
  title: 'ANBI',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({ name: 'header', title: 'Paginakop', type: 'pageHeader' }),
    defineField({
      name: 'generalTitle',
      title: 'Titel boven de algemene gegevens',
      description: 'Naam, RSIN, KvK, adres en e-mail komen uit "Instellingen".',
      type: 'string',
    }),
    defineField({ name: 'goalTitle', title: 'Titel doelstelling', type: 'string' }),
    defineField({ name: 'goal', title: 'Doelstelling', type: 'text', rows: 3 }),
    defineField({ name: 'policyTitle', title: 'Titel beleidsplan', type: 'string' }),
    defineField({ name: 'policy', title: 'Hoofdlijnen beleidsplan', type: 'richText' }),
    defineField({
      name: 'boardTitle',
      title: 'Titel bestuurssamenstelling',
      description: 'De bestuursleden komen uit "Bestuur".',
      type: 'string',
    }),
    defineField({ name: 'rewardTitle', title: 'Titel beloningsbeleid', type: 'string' }),
    defineField({ name: 'reward', title: 'Beloningsbeleid', type: 'text', rows: 2 }),
    defineField({
      name: 'documents',
      title: 'Documenten',
      type: 'object',
      fields: [
        defineField({ name: 'title', title: 'Titel', type: 'string' }),
        defineField({ name: 'intro', title: 'Introductie', type: 'text', rows: 2 }),
        defineField({
          name: 'items',
          title: 'Documenten',
          type: 'array',
          of: [defineArrayMember({ type: 'documentListItem' })],
        }),
      ],
    }),
    defineField({ name: 'seo', type: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'ANBI' }) },
});
