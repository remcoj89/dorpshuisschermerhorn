import type { FilterDefault } from '@sanity/client/stega';

// Values our code compares or renders into attributes. Sanity's default filter already skips
// URLs, dates, slugs, *Type/variant fields and seo; these come on top of that.
const SKIP_FIELDS = new Set(['kind', 'breadcrumb', 'style', 'listItem', 'marks', 'alt']);

// Decides per value whether it gets invisible edit info (stega) in draft mode
export const stegaFilter: FilterDefault = (props) =>
  props.sourcePath.some((segment) => typeof segment === 'string' && SKIP_FIELDS.has(segment))
    ? false
    : props.filterDefault(props);
