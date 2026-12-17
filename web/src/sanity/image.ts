import { createImageUrlBuilder } from '@sanity/image-url';
import { dataset, projectId } from './client';

const builder = createImageUrlBuilder({ projectId, dataset });

export interface SanityImage {
  alt?: string | null;
  asset?: {
    _id: string;
    metadata?: { dimensions?: { width?: number | null; height?: number | null } | null } | null;
  } | null;
  hotspot?: unknown;
  crop?: unknown;
}

// <img> attributes for a Sanity image, never wider than maxWidth and never upscaled
export function imageProps(image: SanityImage | null | undefined, maxWidth: number) {
  if (!image?.asset) return null;
  const original = image.asset.metadata?.dimensions;
  const width = Math.min(original?.width ?? maxWidth, maxWidth);
  const height =
    original?.width && original.height ? Math.round((original.height / original.width) * width) : undefined;
  return {
    src: builder.image(image as Parameters<typeof builder.image>[0]).width(width).fit('max').auto('format').url(),
    width,
    height,
    alt: image.alt ?? '',
  };
}
