export type BreadcrumbSetting = 'geen' | 'home' | 'anbi' | string | null | undefined;

export function documentBreadcrumb(setting: BreadcrumbSetting, title: string) {
  if (setting === 'anbi') {
    return [{ label: 'Home', href: '/' }, { label: 'ANBI', href: '/anbi/' }, { label: title }];
  }
  if (setting === 'home') return [{ label: 'Home', href: '/' }, { label: title }];
  return null;
}

export interface DocumentListSource {
  kind?: 'document' | 'bestand' | 'geen' | string | null;
  documentSlug?: string | null;
  fileUrl?: string | null;
}

export function documentListHref(item: DocumentListSource): { href?: string; type?: string } {
  if (item.kind === 'document' && item.documentSlug) return { href: `/${item.documentSlug}/` };
  if (item.kind === 'bestand' && item.fileUrl) return { href: item.fileUrl, type: 'application/pdf' };
  return {};
}
