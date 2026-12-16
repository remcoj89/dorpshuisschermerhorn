import { SITE_PAGES } from '../../schemaTypes/shared/site-pages';

const PAGE_PATHS = new Set(SITE_PAGES.map((page) => page.value));

// Reference to a document that may only exist as a draft yet; the Studio does the same
export const draftSafeReference = (id: string, type: string) => ({
  _type: 'reference',
  _ref: id,
  _weak: true,
  _strengthenOnPublish: { type },
});

export function toLink(source: { label: string; href: string }, documentIds: Record<string, string>) {
  const { label, href } = source;
  if (/^(https?|mailto|tel):/.test(href)) return { label, linkType: 'extern', url: href };
  if (PAGE_PATHS.has(href)) return { label, linkType: 'pagina', pagina: href };

  const slug = href.replace(/^\/|\/$/g, '');
  const documentId = documentIds[slug];
  if (documentId) return { label, linkType: 'document', document: draftSafeReference(documentId, 'documentPage') };

  throw new Error(`Link "${label}" naar ${href} hoort bij geen pagina of document`);
}

interface DocumentSource {
  meta: { title: string; description: string };
  header: { title: string; intro: string[]; breadcrumb?: { label: string; href?: string }[] | null };
}

// Only the Statuten are locked: they're a notarial deed and may not change without the board
const LOCKED_SLUGS = new Set(['statuten']);

export function toDocumentPage(slug: string, source: DocumentSource, body: unknown[]) {
  const crumbPaths = source.header.breadcrumb?.map((crumb) => crumb.href) ?? [];
  const breadcrumb = crumbPaths.includes('/anbi/') ? 'anbi' : crumbPaths.length ? 'home' : 'geen';

  return {
    _type: 'documentPage',
    vergrendeld: LOCKED_SLUGS.has(slug),
    title: source.meta.title,
    slug: { _type: 'slug', current: slug },
    heading: source.header.title !== source.meta.title ? source.header.title : undefined,
    intro: source.header.intro.join('\n\n') || undefined,
    breadcrumb,
    body,
    seo: { _type: 'seo', description: source.meta.description },
  };
}
