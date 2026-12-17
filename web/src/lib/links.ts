// A link as returned by our GROQ projection (document reference already resolved to its slug)
export interface SanityLink {
  label?: string | null;
  linkType?: 'pagina' | 'document' | 'extern' | string | null;
  pagina?: string | null;
  documentSlug?: string | null;
  url?: string | null;
}

// null when the destination is missing (e.g. a deleted document); callers then skip the link
export function resolveHref(link: SanityLink): string | null {
  switch (link.linkType) {
    case 'pagina':
      return link.pagina || null;
    case 'document':
      return link.documentSlug ? `/${link.documentSlug}/` : null;
    case 'extern':
      return link.url || null;
    default:
      return null;
  }
}

export type ButtonVariant = 'primary' | 'outline';

// Buttons whose destination can't be resolved are left out instead of rendering a dead link
export function toButtons(
  buttons: (SanityLink & { variant?: string | null })[] | null | undefined
): { label: string; href: string; variant: ButtonVariant }[] {
  return (buttons ?? []).flatMap((button) => {
    const href = resolveHref(button);
    if (!href) return [];
    return [{ label: button.label ?? '', href, variant: button.variant === 'outline' ? 'outline' : 'primary' }];
  });
}
