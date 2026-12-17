/**
 * One-off fix after import-static-site: in the Statuten, text that follows a nested list inside the same
 * numbered item ("lid") was imported as a separate numbered item, shifting the numbering after it.
 * This marks exactly those blocks with the "continuation" style.
 *
 *   npx sanity exec migrations/fix-statuten-continuations/index.ts              → dry run
 *   npx sanity exec migrations/fix-statuten-continuations/index.ts -- --execute → patches the draft
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createClient } from '@sanity/client';

const execute = process.argv.includes('--execute');
process.loadEnvFile('.env');

const client = createClient({
  projectId: '4tjgoeqr',
  dataset: 'production',
  apiVersion: '2026-12-01',
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
  // Drafts are only visible in the raw perspective
  perspective: 'raw',
});

const normalize = (text: string) => text.replace(/\s+/g, ' ').trim();
const decode = (html: string) =>
  html.replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&ndash;/g, '–');

async function main() {
  // Text between a closing nested list and the end of its <li> in the original HTML
  const html = readFileSync(resolve('../web/src/content/documenten/statuten/body.html'), 'utf8');
  const continuations = [...html.matchAll(/<\/(?:ul|ol)>\s*([^<\s][\s\S]*?)<\/li>/g)].map((m) => normalize(decode(m[1])));

  const draft = await client.fetch<{ _id: string; body: { _key: string; listItem?: string; level?: number; children?: { text?: string }[] }[] } | null>(
    `*[_id in path("drafts.**") && _type == "documentPage" && slug.current == "statuten"][0]{ _id, body }`
  );
  if (!draft) throw new Error('Concept van de Statuten niet gevonden');

  const matches = draft.body.filter(
    (block) =>
      block.listItem === 'number' &&
      block.level === 1 &&
      continuations.includes(normalize((block.children ?? []).map((child) => child.text ?? '').join('')))
  );

  console.log(`Vervolgteksten in de HTML: ${continuations.length}, gevonden blokken: ${matches.length}`);
  matches.forEach((block) => console.log(' -', block._key, normalize((block.children ?? []).map((c) => c.text).join('')).slice(0, 70)));
  if (matches.length !== continuations.length) throw new Error('Aantal klopt niet; er is niets aangepast');
  if (!execute) return;

  const patch = client.patch(draft._id);
  matches.forEach((block) => patch.set({ [`body[_key=="${block._key}"].style`]: 'continuation' }));
  await patch.commit();
  console.log(`Klaar: ${matches.length} blokken aangepast in ${draft._id}`);
}

main().catch((error) => {
  console.error('[fix-statuten-continuations]', error.message);
  process.exitCode = 1;
});
