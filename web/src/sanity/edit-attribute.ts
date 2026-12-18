import type { ClientPerspective } from '@sanity/client';
import { createDataAttribute, type CreateDataAttributeProps } from '@sanity/visual-editing/create-data-attribute';
import { studioUrl as defaultStudioUrl } from './studio-url';

// Visual Editing finds text through stega, but images carry no string; a data-sanity attribute
// tells the overlay which document and field they come from. Only rendered in draft mode.
export function editAttribute(
  perspective: ClientPerspective | undefined,
  document: { id: string; type: string },
  path: NonNullable<CreateDataAttributeProps['path']>,
  studioUrl: string = defaultStudioUrl
): string | undefined {
  if (!perspective) return undefined;
  return createDataAttribute({ ...document, path, baseUrl: studioUrl }).toString();
}
