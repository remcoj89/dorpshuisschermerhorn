/**
 * One-off import of the static site's content (web/src/content) into Sanity, as drafts.
 *
 *   npx sanity exec migrations/import-static-site/index.ts             → dry run, writes nothing
 *   npx sanity exec migrations/import-static-site/index.ts -- --execute → uploads assets, creates drafts
 *
 * Needs SANITY_API_WRITE_TOKEN in studio/.env. Refuses to run when the dataset already has content.
 */
import { createReadStream, readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { basename, resolve } from 'node:path';
import { createClient } from '@sanity/client';
import { htmlToRichText } from './html-to-rich-text';
import { draftSafeReference, toDocumentPage, toLink } from './map-content';

const execute = process.argv.includes('--execute');
const contentDir = resolve('../web/src/content');
const assetDir = resolve('../web/public');

process.loadEnvFile('.env');
const token = process.env.SANITY_API_WRITE_TOKEN;
if (!token) throw new Error('SANITY_API_WRITE_TOKEN ontbreekt in studio/.env');

const client = createClient({
  projectId: '4tjgoeqr',
  dataset: 'production',
  apiVersion: '2026-12-01',
  token,
  useCdn: false,
});

const readJson = (path: string) => JSON.parse(readFileSync(`${contentDir}/${path}`, 'utf8'));
const key = () => randomUUID().slice(0, 12);
const withKeys = <T extends object>(items: T[], type?: string) =>
  items.map((item) => ({ ...(type ? { _type: type } : {}), ...item, _key: key() }));
const cta = (button: { label: string; href: string; variant: string }, documentIds: Record<string, string>) => ({
  _type: 'callToAction',
  ...toLink(button, documentIds),
  variant: button.variant,
});

const TYPES = [
  'siteSettings', 'homePage', 'aboutPage', 'volunteersPage', 'talentCardPage', 'anbiPage',
  'documentPage', 'event', 'boardMember', 'team',
];

async function uploadAsset(kind: 'image' | 'file', publicPath: string) {
  const path = `${assetDir}${decodeURIComponent(publicPath)}`;
  if (!execute) return { _type: 'reference', _ref: `dry-run:${basename(path)}` };
  // Sanity deduplicates identical files, so re-uploading returns the same asset
  const asset = await client.assets.upload(kind, createReadStream(path), { filename: basename(path) });
  return { _type: 'reference', _ref: asset._id };
}

async function main() {
  const existing = await client.fetch<number>('count(*[_type in $types])', { types: TYPES });
  if (existing > 0) {
    throw new Error(`De dataset bevat al ${existing} document(en) van deze types. Import afgebroken om dubbelingen te voorkomen.`);
  }

  // --- Source content ---------------------------------------------------------
  const site = readJson('site/nl.json');
  const home = readJson('homepage/nl.json');
  const about = readJson('over-ons/nl.json');
  const volunteers = readJson('vrijwilligers/nl.json');
  const talent = readJson('talentenkaart/nl.json');
  const anbi = readJson('anbi/nl.json');
  const { leden } = readJson('bestuur/nl.json');
  const { teams } = readJson('teams/nl.json');
  const documentSlugs = ['statuten', 'beleidsplan', 'brainstorm-2026-2035', 'privacyverklaring'];

  // Documents get their (generated) ids up front, so links can reference them
  const documentIds = Object.fromEntries(documentSlugs.map((slug) => [slug, randomUUID()]));

  // --- Assets -------------------------------------------------------------------
  const heroImage = await uploadAsset('image', home.hero.image.src);
  const galleryAssets = await Promise.all(
    home.gallery.images.map((image: { src: string }) => uploadAsset('image', image.src))
  );
  const begroting = anbi.documents.items.find((item: { type?: string }) => item.type === 'application/pdf');
  const begrotingAsset = await uploadAsset('file', begroting.href);

  // --- Documents ----------------------------------------------------------------
  const documents: Record<string, unknown>[] = [
    {
      _id: 'siteSettings',
      _type: 'siteSettings',
      organizationName: site.footer.orgName,
      kvk: site.footer.kvk,
      rsin: site.footer.rsin,
      email: site.footer.contactEmail,
      visitAddress: site.footer.visitAddress.join('\n'),
      postalAddressLabel: site.footer.postalAddress.label,
      postalAddress: site.footer.postalAddress.lines.join('\n'),
      footerLinks: withKeys(
        site.footer.documentsNav.map((link: { label: string; href: string }) => toLink(link, documentIds)),
        'link'
      ),
    },
    {
      _id: 'homePage',
      _type: 'homePage',
      hero: {
        title: home.hero.title,
        text: home.hero.text,
        buttons: withKeys(home.hero.buttons.map((b: any) => cta(b, documentIds))),
        image: { _type: 'accessibleImage', asset: heroImage, alt: home.hero.image.alt },
      },
      gallery: {
        title: home.gallery.title,
        images: home.gallery.images.map((image: any, i: number) => ({
          _type: 'galleryImage',
          _key: key(),
          asset: galleryAssets[i],
          alt: image.alt,
          caption: image.caption,
        })),
        source: home.gallery.source,
      },
      focus: { ...home.focus, cards: withKeys(home.focus.cards, 'card') },
      volunteer: {
        title: home.volunteer.title,
        text: home.volunteer.text,
        button: cta(home.volunteer.button, documentIds),
        aside: {
          title: home.volunteer.aside.title,
          text: home.volunteer.aside.text,
          link: { _type: 'link', ...toLink(home.volunteer.aside.link, documentIds) },
        },
      },
      seo: { _type: 'seo', description: home.meta.description },
    },
    {
      _id: 'aboutPage',
      _type: 'aboutPage',
      header: { _type: 'pageHeader', title: about.header.title, intro: about.header.intro.join('\n\n') },
      story: htmlToRichText(about.story.bodyHtml),
      board: { title: about.board.title, intro: about.board.intro },
      seo: { _type: 'seo', description: about.meta.description },
    },
    {
      _id: 'volunteersPage',
      _type: 'volunteersPage',
      header: { _type: 'pageHeader', title: volunteers.header.title, intro: volunteers.header.intro.join('\n\n') },
      roles: { ...volunteers.roles, cards: withKeys(volunteers.roles.cards, 'card') },
      signup: {
        title: volunteers.signup.title,
        text: volunteers.signup.text,
        buttons: withKeys(volunteers.signup.buttons.map((b: any) => cta(b, documentIds))),
      },
      seo: { _type: 'seo', description: volunteers.meta.description },
    },
    {
      _id: 'talentCardPage',
      _type: 'talentCardPage',
      header: {
        _type: 'pageHeader',
        eyebrow: talent.header.eyebrow,
        title: talent.header.title,
        intro: talent.header.intro.join('\n\n'),
      },
      formLinkLabel: talent.header.link.label,
      teams: { eyebrow: talent.teams.eyebrow, title: talent.teams.title, intro: talent.teams.intro },
      form: {
        title: talent.form.title,
        unknownTeamOption: talent.form.unknownTeamOption,
        successTitle: talent.form.success.title,
        successText: talent.form.success.text,
      },
      seo: { _type: 'seo', title: talent.meta.title, description: talent.meta.description },
    },
    {
      _id: 'anbiPage',
      _type: 'anbiPage',
      header: { _type: 'pageHeader', title: anbi.header.title, intro: anbi.header.intro.join('\n\n') },
      generalTitle: anbi.general.title,
      goalTitle: anbi.details.goalTitle,
      goal: anbi.details.goal,
      policyTitle: anbi.details.policyTitle,
      policy: htmlToRichText(`<p>${anbi.details.policyHtml}</p>`),
      boardTitle: anbi.details.boardTitle,
      rewardTitle: anbi.details.rewardTitle,
      reward: anbi.details.reward,
      documents: {
        title: anbi.documents.title,
        intro: anbi.documents.intro,
        items: anbi.documents.items.map((item: { label: string; href?: string; type?: string; note: string }) => {
          const base = { _type: 'documentListItem', _key: key(), label: item.label, note: item.note };
          if (!item.href) return { ...base, kind: 'geen' };
          if (item.type === 'application/pdf') {
            return { ...base, kind: 'bestand', file: { _type: 'file', asset: begrotingAsset } };
          }
          const slug = item.href.replace(/^\/|\/$/g, '');
          return { ...base, kind: 'document', document: draftSafeReference(documentIds[slug], 'documentPage') };
        }),
      },
      seo: { _type: 'seo', title: anbi.meta.title, description: anbi.meta.description },
    },
    ...documentSlugs.map((slug) => {
      const source = readJson(`documenten/${slug}/nl.json`);
      const body = htmlToRichText(readFileSync(`${contentDir}/documenten/${slug}/body.html`, 'utf8'));
      return { _id: documentIds[slug], ...toDocumentPage(slug, source, body) };
    }),
    {
      _id: randomUUID(),
      _type: 'event',
      label: home.announcement.label,
      title: home.announcement.title,
      // Donderdag 19 november 2026, 20.00 uur Nederlandse tijd (CET, UTC+1)
      start: '2026-11-19T19:00:00.000Z',
      text: home.announcement.text,
      programTitle: home.announcement.programTitle,
      program: withKeys(home.announcement.program, 'programItem'),
    },
    ...leden.map((lid: { naam: string; functie: string; email: string }, i: number) => ({
      _id: randomUUID(),
      _type: 'boardMember',
      name: lid.naam,
      role: lid.functie,
      email: lid.email,
      order: i + 1,
    })),
    ...teams.map((team: any, i: number) => ({
      _id: randomUUID(),
      _type: 'team',
      name: team.naam,
      description: team.omschrijving,
      tags: team.tags,
      taskGroups: withKeys(
        team.taken.map((group: { titel?: string; items: string[] }) => ({ title: group.titel, items: group.items })),
        'taskGroup'
      ),
      order: i + 1,
    })),
  ];

  // Everything goes in as a draft, so nothing is live until it's published in the Studio
  const drafts: Record<string, unknown>[] = documents.map((doc) => ({ ...doc, _id: `drafts.${doc._id}` }));

  const summary = drafts.reduce<Record<string, number>>((acc, doc) => {
    acc[doc._type as string] = (acc[doc._type as string] ?? 0) + 1;
    return acc;
  }, {});
  console.log(execute ? 'Importeren:' : 'Dry run (er wordt niets geschreven):', summary);
  const richTextTypes = drafts
    .filter((doc) => doc._type === 'documentPage')
    .map((doc) => ({
      slug: (doc.slug as { current: string }).current,
      blocks: (doc.body as { _type: string }[]).reduce<Record<string, number>>((acc, b) => {
        acc[b._type] = (acc[b._type] ?? 0) + 1;
        return acc;
      }, {}),
    }));
  console.log('Inhoud documenten:', JSON.stringify(richTextTypes));

  if (!execute) return;

  const transaction = client.transaction();
  drafts.forEach((doc) => transaction.create(doc as { _id: string; _type: string }));
  const result = await transaction.commit();
  console.log(`Klaar: ${result.results.length} concepten aangemaakt.`);
}

main().catch((error) => {
  console.error('[import-static-site]', error.message);
  process.exitCode = 1;
});
